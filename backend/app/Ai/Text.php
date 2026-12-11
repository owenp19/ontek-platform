<?php

declare(strict_types=1);

namespace Ontek\Ai;

/**
 * Normaliza texto no confiable antes de usarlo o devolverlo.
 * El frontend renderiza siempre con textContent; aquí solo se limpian
 * caracteres de control, se valida UTF-8 y se limita la longitud.
 */
final class Text
{
    public static function clean(mixed $value, int $maxLength): string
    {
        if (!is_string($value)) {
            return '';
        }

        if (!mb_check_encoding($value, 'UTF-8')) {
            $value = mb_convert_encoding($value, 'UTF-8', 'UTF-8');
        }

        $value = str_replace(["\r\n", "\r"], "\n", $value);
        $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value) ?? '';
        $value = trim($value);

        if ($value === '') {
            return '';
        }

        return mb_substr($value, 0, $maxLength, 'UTF-8');
    }

    public static function reply(string $value): string
    {
        $value = self::clean($value, 4000);
        $value = preg_replace('/\n{3,}/', "\n\n", $value) ?? $value;

        return trim($value);
    }
}
