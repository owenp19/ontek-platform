<?php

declare(strict_types=1);

namespace Ontek\Ai;

/**
 * Límite por cliente y tope diario global para controlar abuso y consumo.
 * Usa archivos con flock en storage/cache (nunca dentro de public/).
 */
final class RateLimiter
{
    public function __construct(
        private readonly string $directory,
        private readonly int $maxRequests,
        private readonly int $windowSeconds,
        private readonly int $dailyLimit
    ) {
    }

    public function consume(string $clientKey): void
    {
        $this->ensureDirectory();

        $hash = hash('sha256', $clientKey);
        $now = time();

        $this->mutate(
            $this->directory . '/window_' . $hash . '.json',
            function (array &$data) use ($now): void {
                if (($data['reset'] ?? 0) <= $now) {
                    $data = ['count' => 0, 'reset' => $now + $this->windowSeconds];
                }

                if (($data['count'] ?? 0) >= $this->maxRequests) {
                    throw new AiException(
                        'rate_limited',
                        429,
                        max(1, (int) ($data['reset'] ?? $now) - $now)
                    );
                }

                $data['count'] = (int) ($data['count'] ?? 0) + 1;
            }
        );

        if ($this->dailyLimit <= 0) {
            return;
        }

        $this->mutate(
            $this->directory . '/daily_' . gmdate('Ymd', $now) . '.json',
            function (array &$data) use ($now): void {
                $count = (int) ($data['count'] ?? 0);

                if ($count >= $this->dailyLimit) {
                    $tomorrow = gmmktime(0, 0, 0, (int) gmdate('n', $now), (int) gmdate('j', $now) + 1, (int) gmdate('Y', $now));
                    throw new AiException('rate_limited', 429, max(1, $tomorrow - $now));
                }

                $data['count'] = $count + 1;
            }
        );
    }

    private function ensureDirectory(): void
    {
        if (is_dir($this->directory)) {
            return;
        }

        if (!@mkdir($this->directory, 0700, true) && !is_dir($this->directory)) {
            throw new AiException('unavailable', 503);
        }
    }

    /**
     * @param callable(array<string, int|string|array<mixed>>): void $mutator
     */
    private function mutate(string $path, callable $mutator): void
    {
        $handle = @fopen($path, 'c+');

        if ($handle === false) {
            throw new AiException('unavailable', 503);
        }

        try {
            if (!flock($handle, LOCK_EX)) {
                throw new AiException('unavailable', 503);
            }

            $raw = stream_get_contents($handle);
            $decoded = is_string($raw) && $raw !== '' ? json_decode($raw, true) : [];
            $data = is_array($decoded) ? $decoded : [];

            $mutator($data);

            rewind($handle);
            ftruncate($handle, 0);
            fwrite($handle, json_encode($data) ?: '{}');
            fflush($handle);
        } finally {
            flock($handle, LOCK_UN);
            fclose($handle);
        }
    }
}
