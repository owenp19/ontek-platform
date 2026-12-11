<?php

declare(strict_types=1);

namespace Ontek\Ai;

/**
 * Configuración del asistente leída exclusivamente desde el entorno.
 * La clave nunca se devuelve, registra ni incluye en respuestas.
 */
final class AiConfig
{
    private function __construct(
        public readonly string $provider,
        public readonly string $apiKey,
        public readonly string $model,
        public readonly string $baseUrl,
        public readonly int $timeout,
        public readonly int $maxOutputTokens,
        public readonly int $rateLimitMax,
        public readonly int $rateLimitWindow,
        public readonly int $dailyRequestLimit
    ) {
    }

    public static function fromEnvironment(): self
    {
        return new self(
            strtolower(self::env('AI_PROVIDER')),
            self::env('AI_API_KEY'),
            self::env('AI_MODEL'),
            rtrim(self::env('AI_BASE_URL'), '/'),
            self::intEnv('AI_TIMEOUT', 20, 5, 45),
            self::intEnv('AI_MAX_OUTPUT_TOKENS', 400, 64, 1200),
            self::intEnv('AI_RATE_LIMIT_MAX', 20, 1, 120),
            self::intEnv('AI_RATE_LIMIT_WINDOW', 600, 60, 3600),
            self::intEnv('AI_DAILY_REQUEST_LIMIT', 200, 0, 10000)
        );
    }

    public function isConfigured(): bool
    {
        if ($this->provider !== 'openai-compatible') {
            return false;
        }

        if ($this->apiKey === '' || $this->model === '' || $this->baseUrl === '') {
            return false;
        }

        $scheme = parse_url($this->baseUrl, PHP_URL_SCHEME);
        $host = parse_url($this->baseUrl, PHP_URL_HOST);

        return is_string($scheme)
            && strtolower($scheme) === 'https'
            && is_string($host)
            && $host !== '';
    }

    private static function env(string $key): string
    {
        $value = $_ENV[$key] ?? $_SERVER[$key] ?? getenv($key);

        return is_string($value) ? trim($value) : '';
    }

    private static function intEnv(string $key, int $default, int $min, int $max): int
    {
        $raw = self::env($key);
        $value = $raw === '' ? $default : (int) $raw;

        return max($min, min($max, $value));
    }
}
