<?php

declare(strict_types=1);

namespace Ontek\Ai;

/**
 * Validación de la entrada pública del endpoint. Rechaza mensajes vacíos,
 * demasiado largos, roles desconocidos y contextos no permitidos.
 */
final class Validator
{
    public const MAX_MESSAGE = 600;

    private const MAX_HISTORY_ITEMS = 10;
    private const MAX_HISTORY_CONTENT = 1200;
    private const CONTEXTS = ['inicio', 'servicios', 'portafolio', 'nosotros', 'contacto'];
    private const LOCALES = ['icr', 'es-CO', 'en'];

    public static function message(mixed $value): string
    {
        $message = Text::clean($value, 4000);

        if ($message === '' || mb_strlen($message, 'UTF-8') > self::MAX_MESSAGE) {
            throw new AiException('invalid_request', 422);
        }

        return $message;
    }

    /**
     * @return list<array{role: string, content: string}>
     */
    public static function history(mixed $value): array
    {
        if (!is_array($value)) {
            return [];
        }

        $history = [];

        foreach (array_slice($value, -self::MAX_HISTORY_ITEMS) as $item) {
            if (!is_array($item)) {
                continue;
            }

            $role = $item['role'] ?? '';
            $content = Text::clean($item['content'] ?? '', self::MAX_HISTORY_CONTENT);

            if (!in_array($role, ['user', 'assistant'], true) || $content === '') {
                continue;
            }

            $history[] = ['role' => $role, 'content' => $content];
        }

        return array_slice($history, -self::MAX_HISTORY_ITEMS);
    }

    public static function context(mixed $value): string
    {
        return is_string($value) && in_array($value, self::CONTEXTS, true) ? $value : 'inicio';
    }

    public static function locale(mixed $value): string
    {
        return is_string($value) && in_array($value, self::LOCALES, true) ? $value : 'es-CO';
    }
}
