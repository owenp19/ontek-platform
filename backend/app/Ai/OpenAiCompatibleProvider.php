<?php

declare(strict_types=1);

namespace Ontek\Ai;

/**
 * Adaptador para proveedores compatibles con el protocolo OpenAI
 * (/chat/completions). La clave permanece siempre en el servidor.
 * No sigue redirecciones, solo permite HTTPS y aplica timeouts.
 */
final class OpenAiCompatibleProvider
{
    public function __construct(private readonly AiConfig $config)
    {
    }

    /**
     * @param list<array{role: string, content: string}> $messages
     */
    public function complete(array $messages): string
    {
        $payload = [
            'model' => $this->config->model,
            'messages' => $messages,
            'temperature' => 0.4,
            'max_tokens' => $this->config->maxOutputTokens,
            'stream' => false,
        ];

        try {
            $body = json_encode($payload, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE);
        } catch (\JsonException) {
            throw new AiException('provider_error', 502);
        }

        $handle = curl_init($this->config->baseUrl . '/chat/completions');

        if ($handle === false) {
            throw new AiException('provider_error', 502);
        }

        curl_setopt_array($handle, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $body,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_HTTPHEADER => [
                'Authorization: Bearer ' . $this->config->apiKey,
                'Content-Type: application/json',
                'Accept: application/json',
            ],
            CURLOPT_CONNECTTIMEOUT => min(5, $this->config->timeout),
            CURLOPT_TIMEOUT => $this->config->timeout,
            CURLOPT_FOLLOWLOCATION => false,
            CURLOPT_MAXREDIRS => 0,
            CURLOPT_SSL_VERIFYPEER => true,
            CURLOPT_SSL_VERIFYHOST => 2,
            CURLOPT_PROTOCOLS => CURLPROTO_HTTPS,
            CURLOPT_USERAGENT => 'ONTEK-AI/1.0',
        ]);

        $raw = curl_exec($handle);
        $errno = curl_errno($handle);
        $status = (int) curl_getinfo($handle, CURLINFO_RESPONSE_CODE);
        curl_close($handle);

        if ($errno === CURLE_OPERATION_TIMEDOUT) {
            throw new AiException('timeout', 504);
        }

        if (!is_string($raw) || $errno !== 0) {
            throw new AiException('provider_error', 502);
        }

        if ($status < 200 || $status >= 300) {
            throw new AiException($status === 429 ? 'rate_limited' : 'provider_error', $status === 429 ? 429 : 502);
        }

        try {
            $decoded = json_decode($raw, true, 32, JSON_THROW_ON_ERROR);
        } catch (\JsonException) {
            throw new AiException('provider_error', 502);
        }

        $content = $decoded['choices'][0]['message']['content'] ?? null;

        if (is_array($content)) {
            $parts = [];
            foreach ($content as $part) {
                if (is_array($part) && is_string($part['text'] ?? null)) {
                    $parts[] = $part['text'];
                }
            }
            $content = implode("\n", $parts);
        }

        if (!is_string($content)) {
            throw new AiException('provider_error', 502);
        }

        $reply = Text::reply($content);

        if ($reply === '') {
            throw new AiException('provider_error', 502);
        }

        return $reply;
    }
}
