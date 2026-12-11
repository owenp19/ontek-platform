<?php

declare(strict_types=1);

namespace Ontek\Ai;

/**
 * Error controlado del asistente. El código se traduce a un mensaje
 * público genérico; nunca se expone el detalle interno al visitante.
 */
final class AiException extends \RuntimeException
{
    public function __construct(
        public readonly string $errorCode,
        public readonly int $statusCode,
        public readonly int $retryAfter = 0
    ) {
        parent::__construct($errorCode);
    }
}
