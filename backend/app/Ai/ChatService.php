<?php

declare(strict_types=1);

namespace Ontek\Ai;

final class ChatService
{
    public function __construct(
        private readonly AiConfig $config,
        private readonly KnowledgeBase $knowledge,
        private readonly RateLimiter $limiter,
        private readonly OpenAiCompatibleProvider $provider
    ) {
    }

    /**
     * @return array{ok: bool, configured: bool, provider: string|null, model: string|null}
     */
    public function status(): array
    {
        $configured = $this->config->isConfigured();

        return [
            'ok' => true,
            'configured' => $configured,
            'provider' => $configured ? $this->config->provider : null,
            'model' => $configured ? $this->config->model : null,
        ];
    }

    /**
     * @param array<string, mixed> $payload
     * @return array{ok: bool, reply: string}
     */
    public function chat(array $payload, string $clientIp): array
    {
        if (!$this->config->isConfigured()) {
            throw new AiException('not_configured', 503);
        }

        $message = Validator::message($payload['message'] ?? null);
        $history = Validator::history($payload['history'] ?? null);
        $context = Validator::context($payload['context'] ?? null);
        $locale = Validator::locale($payload['locale'] ?? null);

        $this->limiter->consume($clientIp);

        $messages = [
            ['role' => 'system', 'content' => $this->knowledge->prompt($context, $locale)],
        ];

        foreach ($history as $item) {
            $messages[] = $item;
        }

        $messages[] = ['role' => 'user', 'content' => $message];

        return [
            'ok' => true,
            'reply' => $this->provider->complete($messages),
        ];
    }
}
