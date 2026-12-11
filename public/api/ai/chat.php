<?php

declare(strict_types=1);

/**
 * ONTEK AI — endpoint REST.
 * Docroot recomendado: public/. Backend, storage y .env quedan fuera.
 */

$root = dirname(__DIR__, 3);
$autoload = $root . '/vendor/autoload.php';

$fail = static function (int $status, string $code, string $message): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=UTF-8');
    header('Cache-Control: no-store, max-age=0');
    header('X-Content-Type-Options: nosniff');
    header('Referrer-Policy: no-referrer');
    header('X-Robots-Tag: noindex');
    echo json_encode(
        ['ok' => false, 'configured' => false, 'code' => $code, 'message' => $message],
        JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES
    );
    exit;
};

if (!is_file($autoload)) {
    $fail(503, 'not_configured', 'El asistente aún no está configurado. Puedes escribirnos desde Contacto.');
}

require $autoload;

try {
    if (class_exists(\Dotenv\Dotenv::class)) {
        \Dotenv\Dotenv::createImmutable($root)->safeLoad();
    }

    $config = \Ontek\Ai\AiConfig::fromEnvironment();
    $knowledge = new \Ontek\Ai\KnowledgeBase($root . '/backend/data/knowledge-base.json');
    $limiter = new \Ontek\Ai\RateLimiter(
        $root . '/storage/cache/ai-rate',
        $config->rateLimitMax,
        $config->rateLimitWindow,
        $config->dailyRequestLimit
    );
    $service = new \Ontek\Ai\ChatService(
        $config,
        $knowledge,
        $limiter,
        new \Ontek\Ai\OpenAiCompatibleProvider($config)
    );

    (new \Ontek\Ai\AiEndpoint($service))->handle();
} catch (\Throwable $throwable) {
    error_log('[ONTEK AI] ' . $throwable::class . ' at ' . $throwable->getFile() . ':' . $throwable->getLine());
    $fail(500, 'server_error', 'El asistente no está disponible en este momento.');
}
