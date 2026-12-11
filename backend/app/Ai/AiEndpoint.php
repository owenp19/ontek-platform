<?php

declare(strict_types=1);

namespace Ontek\Ai;

/**
 * Endpoint HTTP del asistente: solo JSON, mismo origen, cuerpo limitado,
 * errores genéricos y cabeceras seguras.
 */
final class AiEndpoint
{
    private const MAX_BODY_BYTES = 32768;

    public function __construct(private readonly ChatService $service)
    {
    }

    public function handle(): void
    {
        $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

        if ($method === 'GET') {
            if (!isset($_GET['status'])) {
                $this->methodNotAllowed();
                return;
            }

            $this->json(200, $this->service->status());
            return;
        }

        if ($method !== 'POST') {
            $this->methodNotAllowed();
            return;
        }

        try {
            $this->assertSameOrigin();
            $this->assertJsonContentType();
            $payload = $this->readJsonBody();
            $result = $this->service->chat($payload, $this->clientIp());
            $this->json(200, $result);
        } catch (AiException $exception) {
            $headers = $exception->retryAfter > 0
                ? ['Retry-After: ' . $exception->retryAfter]
                : [];
            $this->json(
                $exception->statusCode,
                [
                    'ok' => false,
                    'code' => $exception->errorCode,
                    'message' => $this->publicMessage($exception->errorCode),
                ],
                $headers
            );
        } catch (\Throwable $throwable) {
            error_log('[ONTEK AI] ' . $throwable::class . ' at ' . $throwable->getFile() . ':' . $throwable->getLine());
            $this->json(500, [
                'ok' => false,
                'code' => 'server_error',
                'message' => 'El asistente no está disponible en este momento. Inténtalo más tarde o escríbenos desde Contacto.',
            ]);
        }
    }

    private function assertSameOrigin(): void
    {
        $origin = $_SERVER['HTTP_ORIGIN'] ?? '';

        if ($origin !== '') {
            $originHost = parse_url($origin, PHP_URL_HOST);
            $host = (string) ($_SERVER['HTTP_HOST'] ?? '');
            $hostName = preg_replace('/:\d+$/', '', $host) ?? $host;

            if (!is_string($originHost) || $originHost === '' || !hash_equals(strtolower($hostName), strtolower($originHost))) {
                throw new AiException('forbidden', 403);
            }
        }

        $fetchSite = (string) ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '');

        if ($fetchSite !== '' && !in_array($fetchSite, ['same-origin', 'none'], true)) {
            throw new AiException('forbidden', 403);
        }
    }

    private function assertJsonContentType(): void
    {
        $contentType = strtolower(trim(explode(';', (string) ($_SERVER['CONTENT_TYPE'] ?? ''))[0]));

        if ($contentType !== 'application/json') {
            throw new AiException('unsupported_media_type', 415);
        }
    }

    /**
     * @return array<string, mixed>
     */
    private function readJsonBody(): array
    {
        $declaredLength = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);

        if ($declaredLength > self::MAX_BODY_BYTES) {
            throw new AiException('payload_too_large', 413);
        }

        $raw = file_get_contents('php://input', false, null, 0, self::MAX_BODY_BYTES + 1);

        if (!is_string($raw) || $raw === '') {
            throw new AiException('invalid_request', 400);
        }

        if (strlen($raw) > self::MAX_BODY_BYTES) {
            throw new AiException('payload_too_large', 413);
        }

        try {
            $decoded = json_decode($raw, true, 16, JSON_THROW_ON_ERROR);
        } catch (\JsonException) {
            throw new AiException('invalid_request', 400);
        }

        if (!is_array($decoded)) {
            throw new AiException('invalid_request', 400);
        }

        return $decoded;
    }

    private function clientIp(): string
    {
        $ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '');

        return filter_var($ip, FILTER_VALIDATE_IP) !== false ? $ip : 'unknown';
    }

    private function methodNotAllowed(): void
    {
        $this->json(
            405,
            [
                'ok' => false,
                'code' => 'method_not_allowed',
                'message' => 'Método no permitido.',
            ],
            ['Allow: GET, POST']
        );
    }

    private function publicMessage(string $code): string
    {
        return match ($code) {
            'invalid_request', 'unsupported_media_type', 'payload_too_large' => 'El mensaje no es válido. Revisa el texto e inténtalo de nuevo.',
            'forbidden' => 'La solicitud no está permitida.',
            'rate_limited' => 'Has alcanzado el límite de mensajes por ahora. Inténtalo más tarde o escríbenos desde Contacto.',
            'not_configured' => 'El asistente aún no está configurado. Puedes escribirnos desde Contacto.',
            'timeout' => 'La respuesta tardó demasiado. Inténtalo de nuevo en un momento o escríbenos desde Contacto.',
            'unavailable' => 'El asistente no está disponible en este momento. Inténtalo más tarde o escríbenos desde Contacto.',
            default => 'No pude obtener una respuesta en este momento. Inténtalo de nuevo o escríbenos desde Contacto.',
        };
    }

    /**
     * @param array<string, mixed> $payload
     * @param list<string> $headers
     */
    private function json(int $status, array $payload, array $headers = []): void
    {
        http_response_code($status);
        header('Content-Type: application/json; charset=UTF-8');
        header('Cache-Control: no-store, max-age=0');
        header('X-Content-Type-Options: nosniff');
        header('Referrer-Policy: no-referrer');
        header('X-Robots-Tag: noindex');
        header("Content-Security-Policy: default-src 'none'; frame-ancestors 'none'");

        foreach ($headers as $header) {
            header($header);
        }

        $encoded = json_encode(
            $payload,
            JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE
        );

        echo is_string($encoded) ? $encoded : '{"ok":false,"code":"server_error"}';
        exit;
    }
}
