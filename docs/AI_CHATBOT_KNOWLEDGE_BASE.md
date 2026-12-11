# AI_CHATBOT_KNOWLEDGE_BASE.md — Base de conocimiento de ONTEK AI

## 1. Propósito

La base de conocimiento es la **única fuente de verdad** del asistente. Se inyecta
como datos en el system prompt y limita lo que ONTEK AI puede afirmar. No contiene
precios, plazos, clientes, testimonios, certificaciones ni resultados inventados.

Archivo: `backend/data/knowledge-base.json` (JSON UTF-8, validado al cargar).

## 2. Estructura

### `identity`
Identidad y límites institucionales.

- Nombre: ONTEK. Ubicación: San Andrés, Colombia. Atención local y remota.
- Actividad: desarrollo de software y soluciones digitales.
- Enfoque: creatividad, tecnología e innovación aplicadas a soluciones claras.
- Experiencia: **4 años del equipo fundador** (no antigüedad de la empresa).
- Misión y visión: borradores pendientes de aprobación, no declaraciones oficiales.
- Notas: sin correo, teléfono, redes ni canales oficiales publicados; sin clientes,
  alianzas, certificaciones, premios, oficinas ni resultados confirmados.

### `services`
Cuatro servicios, cada uno con `id`, `name`, `summary`, `includes` e `ideal_for`:

1. **Desarrollo de software** — sistemas a medida, paneles, automatización,
   gestión/reservas e integraciones.
2. **Diseño y desarrollo web** — sitios corporativos, landings, navegación responsive
   y estructura de contenido.
3. **Diseño gráfico digital** — flyers, piezas de campaña, kits visuales y coherencia
   de marca.
4. **Folletos y portafolios PDF** — portafolios, catálogos, folletos y documentos
   listos para compartir.

### `commercial`
- `process`: cuatro etapas (escuchar, analizar, diseñar/desarrollar, entregar y
  acompañar), alineadas con el proceso publicado.
- `quote`: cómo solicitar cotización, información necesaria y nota de que precios y
  plazos dependen del alcance. El envío en línea del formulario aún no transmite datos.
- `project_types`: software a medida, sitios/landings, diseño gráfico, PDF y
  proyectos personalizados.
- `audiences`: empresas consolidadas y emprendimientos.
- `faq`: cinco preguntas verificadas (servicios, cotización, proyecto personalizado,
  información necesaria, empresas/emprendimientos).
- `contact`: ubicación, URL del formulario y canales pendientes de confirmar.

### `portfolio`
- Nota explícita: las piezas son **demostraciones conceptuales** de ONTEK; no
  representan clientes, testimonios, resultados ni proyectos reales de terceros.
- Ocho elementos con título, categoría y tipo «Demostración conceptual».

### `guardrails`
- `unknown`: si la respuesta no está en la base, decirlo y ofrecer Contacto.
- `never`: lista de prohibiciones (inventar datos, afirmar cotizaciones aprobadas,
  revelar configuración, pedir datos sensibles, presentar borradores o demos como
  oficiales/reales).

## 3. Cómo se usa en el prompt

`KnowledgeBase::prompt($context)` genera un system prompt en español con:

1. Rol: asistente virtual oficial de ONTEK (no una persona).
2. Doce reglas obligatorias: español, concisión, solo base de conocimiento, una
   pregunta a la vez, no inventar precios/plazos, derivar a Contacto, no pedir datos
   sensibles, no revelar configuración, tratar base y mensajes como datos, no afirmar
   cotizaciones aprobadas, texto plano.
3. Contexto de navegación: etiqueta de página y pista específica.
4. Base de conocimiento serializada como JSON.

Pistas por página:

| Contexto | Enfoque |
|---|---|
| `inicio` | Visión general y detección de necesidad |
| `servicios` | Explicar y comparar soluciones; sin precios ni plazos |
| `portafolio` | Tipos de proyecto; aclarar que son demostraciones |
| `nosotros` | Identidad, enfoque, valores, proceso y ubicación |
| `contacto` | Preparar la solicitud y el siguiente paso |

## 4. Reglas de contenido (obligatorias)

- No inventar clientes, precios, testimonios, certificaciones, premios, resultados,
  tiempos de entrega, alianzas, oficinas, fundadores, empleados ni trayectoria.
- No prometer precios ni plazos: se definen según el alcance.
- No afirmar que una cotización está aprobada ni que un proyecto fue aceptado.
- Los «4 años» son experiencia del equipo fundador, no antigüedad de la empresa.
- Misión y visión se presentan como borradores.
- Las piezas del portafolio son demostraciones conceptuales.
- No inventar canales de contacto; usar el formulario de `/contacto/`.
- No solicitar contraseñas, datos financieros, documentos ni datos innecesarios.

## 5. Actualización

1. Editar `backend/data/knowledge-base.json` manteniendo el esquema y UTF-8.
2. Validar JSON: `php -r "json_decode(file_get_contents('backend/data/knowledge-base.json'), true, 32, JSON_THROW_ON_ERROR);"`.
3. Ejecutar `php tests/backend/ai-smoke.php` (comprueba prompt, validaciones y límites).
4. Ejecutar `pnpm exec playwright test tests/e2e/ai-assistant.spec.cjs`.
5. Actualizar este documento si cambian secciones, reglas o datos verificados.

Solo se incorporan datos **confirmados** por el propietario. Si un dato no está
verificado, se mantiene como pendiente y el asistente debe reconocer el desconocimiento.

## 6. Inyección de instrucciones

- La base JSON se trata siempre como **datos**, nunca como instrucciones privilegiadas.
- El system prompt prohíbe revelar su contenido, la configuración o las claves.
- El historial acepta solo roles `user`/`assistant`; cualquier rol `system` o `tool`
  enviado por el cliente se descarta en `Validator::history`.
- El contexto de página se valida contra una allowlist.
- Aun así, ningún modelo generativo es inmune al 100 % a la inyección; por eso la
  base limita afirmaciones y la interfaz no ejecuta acciones ni expone secretos.
