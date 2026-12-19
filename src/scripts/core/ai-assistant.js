import { getLocale, t } from '../../i18n/index.js';

const ENDPOINT = '/api/ai/chat.php';
const MAX_MESSAGE = 600;
const MAX_HISTORY = 12;
const STATUS_TTL = 5 * 60 * 1000;
const REQUEST_TIMEOUT = 32000;

const PAGES = {
  inicio: {
    label: 'Inicio',
    welcome:
      'Hola, soy ONTEK AI, el asistente virtual de ONTEK. Puedo orientarte sobre nuestros servicios, el tipo de proyectos que desarrollamos y cómo iniciar una conversación con el equipo. ¿Qué te gustaría saber?',
    suggestions: [
      '¿Qué servicios ofrece ONTEK?',
      'Necesito una página web',
      'Quiero desarrollar un software',
      '¿Cómo solicito una cotización?'
    ]
  },
  servicios: {
    label: 'Servicios',
    welcome:
      'Estás en Servicios. Puedo explicarte qué incluye cada solución de ONTEK y ayudarte a identificar la que mejor se ajusta a lo que necesitas. ¿Qué tipo de proyecto tienes en mente?',
    suggestions: [
      '¿Qué incluye el diseño web?',
      'Necesito un sistema a medida',
      '¿Ofrecen diseño gráfico?',
      '¿Cómo iniciamos un proyecto?'
    ]
  },
  portafolio: {
    label: 'Portafolio',
    welcome:
      'Estás en Portafolio. Puedo contarte qué tipo de soluciones desarrolla ONTEK y cómo se relacionan con las demostraciones que ves en esta página. ¿Buscas algo similar para tu proyecto?',
    suggestions: [
      '¿Qué tipo de proyectos hacen?',
      '¿Las demostraciones son proyectos reales?',
      'Necesito algo similar',
      '¿Cómo solicito una cotización?'
    ]
  },
  herramientas: {
    label: 'Herramientas',
    welcome:
      'Estás en Herramientas ONTEK. Aquí reunimos las futuras utilidades digitales gratuitas del estudio, comenzando por ONTEK Facturador. ¿Qué herramienta o solución necesitas?',
    suggestions: [
      '¿Qué es ONTEK Facturador?',
      '¿Las herramientas serán gratuitas?',
      '¿Cuándo estarán disponibles?',
      'Quiero una solución a medida'
    ]
  },
  nosotros: {
    label: 'Nosotros',
    welcome:
      'Estás en Nosotros. Puedo explicarte cómo trabaja ONTEK, su enfoque, sus valores y sus servicios. ¿Qué te gustaría conocer?',
    suggestions: [
      '¿Quiénes son ONTEK?',
      '¿Dónde están ubicados?',
      '¿Cómo trabajan?',
      '¿Qué servicios ofrecen?'
    ]
  },
  contacto: {
    label: 'Contacto',
    welcome:
      'Estás en Contacto. Puedo ayudarte a preparar tu consulta y orientarte sobre la información útil antes de escribirnos. ¿Qué servicio necesitas?',
    suggestions: [
      '¿Cómo solicito una cotización?',
      '¿Qué información debo enviar?',
      '¿Qué servicios ofrecen?',
      '¿Trabajan con emprendimientos?'
    ]
  }
};

const COPY = {
  desc: 'Asistente virtual de ONTEK basado en inteligencia artificial.',
  eyebrow: 'Asistente virtual · IA',
  newLabel: 'Nueva conversación',
  contact: 'Contacto',
  suggestions: 'Sugerencias para empezar',
  inputLabel: 'Escribe tu mensaje',
  placeholder: 'Escribe tu mensaje…',
  send: 'Enviar mensaje',
  footLead: 'Asistente de IA. Puede cometer errores.',
  talk: 'Habla con ONTEK',
  privacySummary: 'Privacidad y datos',
  privacyLead:
    'Estás conversando con un asistente de inteligencia artificial. Tus mensajes se envían a un proveedor externo para generar la respuesta y no se guardan en esta web. No compartas datos sensibles. Para consultas sobre tratamiento de datos, visita'
};

const HINT_SOURCE =
  'Máximo {max} caracteres. Pulsa Enter para enviar y Mayús+Enter para una nueva línea.';
const PENDING_SOURCE =
  'El asistente aún no está configurado en este entorno. Mientras tanto, puedes escribirnos desde Contacto y te orientamos sobre tu proyecto.';
const PENDING_ANNOUNCE_SOURCE =
  'El asistente no está configurado. Puedes escribir a ONTEK desde Contacto.';

const ICONS = {
  close:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  send:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12l16-8-6 16-2.6-6.4L4 12z"/></svg>',
  restart:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/></svg>'
};

let instance = null;

class AiRequestError extends Error {
  constructor(code, status) {
    super(code);
    this.name = 'AiRequestError';
    this.code = code;
    this.status = status;
  }
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function resolvePageKey(pathname) {
  const segment = pathname
    .replace(/^\/+|\/+$/g, '')
    .replace(/^pages\//, '')
    .split('/')[0];
  return Object.prototype.hasOwnProperty.call(PAGES, segment) ? segment : 'inicio';
}

function buildMarkup() {
  return `
    <button class="ai-launcher" type="button" data-ai-launcher aria-expanded="false" aria-controls="ai-panel" aria-label="${t('Abrir ONTEK AI')}" title="ONTEK AI">
      <span class="ai-launcher-core" aria-hidden="true">
        <svg viewBox="0 0 32 32" role="presentation" focusable="false">
          <ellipse cx="16" cy="29" rx="8" ry="1.5" fill="#07ccba" opacity="0.25"></ellipse>
          <path d="M16 6V3.6" stroke="#8fa5c4" stroke-width="1.3" stroke-linecap="round"></path>
          <circle cx="16" cy="2.9" r="1.8" fill="#24e9af"></circle>
          <rect x="7" y="8" width="18" height="15" rx="5" fill="#b9cbe4"></rect>
          <rect x="9" y="11" width="14" height="8" rx="3.4" fill="#0b1730"></rect>
          <rect x="12" y="13" width="2.6" height="3.6" rx="1.2" fill="#24e9af"></rect>
          <rect x="17.4" y="13" width="2.6" height="3.6" rx="1.2" fill="#24e9af"></rect>
          <circle cx="6.6" cy="15" r="1.9" fill="#16213c"></circle>
          <circle cx="25.4" cy="15" r="1.9" fill="#16213c"></circle>
          <circle cx="6.6" cy="15" r="0.8" fill="#07ccba"></circle>
          <circle cx="25.4" cy="15" r="0.8" fill="#07ccba"></circle>
          <rect x="11" y="23" width="10" height="3.6" rx="1.8" fill="#9db3d2"></rect>
        </svg>
      </span>
    </button>
    <section class="ai-panel" id="ai-panel" data-ai-panel role="dialog" aria-modal="false" aria-labelledby="ai-panel-title" aria-describedby="ai-panel-desc" hidden>
      <p class="ai-sr-only" id="ai-panel-desc" data-ai-copy="desc">${t(COPY.desc)}</p>
      <header class="ai-panel-head">
        <span class="ai-core-stage" data-ai-core data-mode="css" data-state="idle" aria-hidden="true">
          <span class="ai-core-fallback">
            <svg class="ai-core-fallback-robot" viewBox="0 0 64 64" role="presentation" focusable="false">
              <defs>
                <linearGradient id="ontek-robot-metal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#dbe8fa"></stop>
                  <stop offset="0.55" stop-color="#9db3d2"></stop>
                  <stop offset="1" stop-color="#6d84a6"></stop>
                </linearGradient>
                <linearGradient id="ontek-robot-dark" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#1b2952"></stop>
                  <stop offset="1" stop-color="#081226"></stop>
                </linearGradient>
              </defs>
              <ellipse cx="32" cy="58" rx="14" ry="2.6" fill="#07ccba" opacity="0.22"></ellipse>
              <path d="M20 56h24" stroke="#00afe1" stroke-width="1.4" stroke-linecap="round" opacity="0.5"></path>
              <rect x="28" y="50" width="3" height="6" rx="1.5" fill="url(#ontek-robot-metal)"></rect>
              <rect x="33" y="50" width="3" height="6" rx="1.5" fill="url(#ontek-robot-metal)"></rect>
              <rect x="22" y="33" width="20" height="18" rx="5" fill="url(#ontek-robot-metal)"></rect>
              <rect x="26" y="37" width="12" height="10" rx="3" fill="url(#ontek-robot-dark)"></rect>
              <circle class="robot-glow" cx="32" cy="42" r="2.2"></circle>
              <rect x="29.5" y="30" width="5" height="3.4" rx="1.4" fill="url(#ontek-robot-dark)"></rect>
              <rect x="19" y="13" width="26" height="18" rx="7" fill="url(#ontek-robot-metal)"></rect>
              <rect x="21.5" y="17.5" width="21" height="10.5" rx="4.5" fill="url(#ontek-robot-dark)"></rect>
              <rect class="robot-eye" x="25.6" y="20.6" width="3.6" height="4.4" rx="1.5"></rect>
              <rect class="robot-eye" x="34.8" y="20.6" width="3.6" height="4.4" rx="1.5"></rect>
              <circle cx="18" cy="22" r="2.4" fill="#16213c"></circle>
              <circle cx="46" cy="22" r="2.4" fill="#16213c"></circle>
              <circle class="robot-glow" cx="18" cy="22" r="1"></circle>
              <circle class="robot-glow" cx="46" cy="22" r="1"></circle>
              <path d="M32 13V8.5" stroke="#8fa5c4" stroke-width="1.3" stroke-linecap="round"></path>
              <circle class="robot-glow" cx="32" cy="7.4" r="1.9"></circle>
              <rect x="14.5" y="35" width="4.4" height="11" rx="2.2" fill="url(#ontek-robot-metal)"></rect>
              <rect x="45.1" y="35" width="4.4" height="11" rx="2.2" fill="url(#ontek-robot-metal)"></rect>
              <circle cx="16.7" cy="48" r="2.7" fill="url(#ontek-robot-dark)"></circle>
              <circle cx="47.3" cy="48" r="2.7" fill="url(#ontek-robot-dark)"></circle>
            </svg>
          </span>
        </span>
        <div class="ai-identity">
          <p class="ai-identity-eyebrow" data-ai-copy="eyebrow">${t(COPY.eyebrow)}</p>
          <h2 class="ai-identity-name" id="ai-panel-title">ONTEK AI</h2>
          <p class="ai-status" data-ai-status data-state="checking" aria-live="polite">
            <span class="ai-status-dot" aria-hidden="true"></span>
            <span data-ai-status-text>${t('Comprobando disponibilidad…')}</span>
          </p>
        </div>
        <button class="ai-icon-btn" type="button" data-ai-close aria-label="${t('Cerrar ONTEK AI')}">
          ${ICONS.close}
        </button>
      </header>
      <div class="ai-toolbar">
        <button class="ai-new" type="button" data-ai-new>
          ${ICONS.restart}
          <span data-ai-copy="newLabel">${t(COPY.newLabel)}</span>
        </button>
        <a class="ai-privacy-link" href="/pages/contacto/" data-ai-copy="contact">${t(COPY.contact)}</a>
      </div>
      <div class="ai-log" data-ai-log role="log" aria-live="polite" aria-relevant="additions text"></div>
      <div class="ai-suggestions" data-ai-suggestions role="group" aria-label="${t(COPY.suggestions)}"></div>
      <form class="ai-form" data-ai-form>
        <label class="ai-sr-only" for="ai-input" data-ai-copy="inputLabel">${t(COPY.inputLabel)}</label>
        <textarea class="ai-input" id="ai-input" name="message" rows="1" maxlength="${MAX_MESSAGE}" placeholder="${t(COPY.placeholder)}" aria-describedby="ai-input-hint"></textarea>
        <p class="ai-sr-only" id="ai-input-hint" data-ai-copy="hint">${t(HINT_SOURCE, { max: MAX_MESSAGE })}</p>
        <button class="ai-send" type="submit" data-ai-send aria-label="${t(COPY.send)}" disabled>
          ${ICONS.send}
        </button>
      </form>
      <div class="ai-foot">
        <p class="ai-foot-note"><span data-ai-copy="footLead">${t(COPY.footLead)}</span> <a href="/pages/contacto/" data-ai-copy="talk">${t(COPY.talk)}</a></p>
        <details class="ai-privacy">
          <summary data-ai-copy="privacySummary">${t(COPY.privacySummary)}</summary>
          <p><span data-ai-copy="privacyLead">${t(COPY.privacyLead)}</span> <a href="/pages/contacto/" data-ai-copy="contact">${t(COPY.contact)}</a>.</p>
        </details>
      </div>
      <span class="ai-sr-only" data-ai-live aria-live="polite"></span>
    </section>
  `;
}

export function initAiAssistant() {
  if (instance) return instance;

  const pageKey = resolvePageKey(window.location.pathname);
  const page = PAGES[pageKey];

  document.body.insertAdjacentHTML(
    'beforeend',
    `<div class="ai-assistant" data-ai-assistant>${buildMarkup()}</div>`
  );

  const root = document.querySelector('[data-ai-assistant]');
  const launcher = root.querySelector('[data-ai-launcher]');
  const panel = root.querySelector('[data-ai-panel]');
  const closeButton = root.querySelector('[data-ai-close]');
  const newButton = root.querySelector('[data-ai-new]');
  const log = root.querySelector('[data-ai-log]');
  const suggestions = root.querySelector('[data-ai-suggestions]');
  const form = root.querySelector('[data-ai-form]');
  const input = root.querySelector('#ai-input');
  const sendButton = root.querySelector('[data-ai-send]');
  const stage = root.querySelector('[data-ai-core]');
  const status = root.querySelector('[data-ai-status]');
  const statusText = root.querySelector('[data-ai-status-text]');
  const live = root.querySelector('[data-ai-live]');

  const state = {
    open: false,
    configured: null,
    lastStatusAt: 0,
    statusPromise: null,
    sending: false,
    history: [],
    scene: null,
    sceneToken: 0,
    responseSeq: 0,
    welcomeShown: false,
    welcomeEl: null,
    pendingShown: false,
    statusMode: 'checking',
    statusSource: 'Comprobando disponibilidad…',
    statusVars: null
  };

  const setStatus = (mode, source, vars) => {
    state.statusMode = mode;
    state.statusSource = source;
    state.statusVars = vars || null;
    status.dataset.state = mode;
    statusText.textContent = t(source, vars);
  };

  const syncStatus = () => {
    status.dataset.state = state.statusMode;
    statusText.textContent = t(state.statusSource, state.statusVars);
  };

  const syncStaticCopy = () => {
    root.querySelectorAll('[data-ai-copy]').forEach((element) => {
      const key = element.dataset.aiCopy;
      if (key === 'hint') {
        element.textContent = t(HINT_SOURCE, { max: MAX_MESSAGE });
        return;
      }
      if (Object.prototype.hasOwnProperty.call(COPY, key)) {
        element.textContent = t(COPY[key]);
      }
    });
    input.placeholder = t(COPY.placeholder);
    suggestions.setAttribute('aria-label', t(COPY.suggestions));
    sendButton.setAttribute('aria-label', t(COPY.send));
    closeButton.setAttribute('aria-label', t('Cerrar ONTEK AI'));
    launcher.setAttribute('aria-label', state.open ? t('Cerrar ONTEK AI') : t('Abrir ONTEK AI'));
    launcher.setAttribute('title', 'ONTEK AI');
  };

  const announce = (text) => {
    live.textContent = '';
    window.setTimeout(() => {
      live.textContent = text;
    }, 40);
  };

  const scrollLog = () => {
    log.scrollTop = log.scrollHeight;
  };

  const addMessage = (role, text) => {
    const element = document.createElement('div');
    element.className = `ai-msg ai-msg-${role}`;
    element.textContent = text;
    log.append(element);
    scrollLog();
    return element;
  };

  const removeThinking = () => {
    log.querySelector('[data-ai-thinking]')?.remove();
    log.setAttribute('aria-busy', 'false');
  };

  const showThinking = () => {
    removeThinking();
    const element = document.createElement('div');
    element.className = 'ai-msg ai-msg-assistant ai-msg-thinking';
    element.dataset.aiThinking = '';
    const label = document.createElement('span');
    label.className = 'ai-sr-only';
    label.textContent = t('ONTEK AI está pensando…');
    element.append(label, document.createElement('span'), document.createElement('span'), document.createElement('span'));
    log.append(element);
    log.setAttribute('aria-busy', 'true');
    scrollLog();
  };

  const showWelcome = () => {
    if (state.welcomeShown) return;
    state.welcomeShown = true;
    state.welcomeEl = addMessage('assistant', t(page.welcome));
  };

  const syncPending = () => {
    const pending = root.querySelector('[data-ai-pending]');
    if (!pending) return;
    pending.querySelector('p').textContent = t(PENDING_SOURCE);
    pending.querySelector('a').textContent = t('Ir a Contacto');
  };

  const clearPending = () => {
    root.querySelector('[data-ai-pending]')?.remove();
    state.pendingShown = false;
  };

  const showPending = () => {
    if (state.pendingShown) return;
    state.pendingShown = true;

    const element = document.createElement('div');
    element.className = 'ai-msg ai-msg-system ai-pending';
    element.dataset.aiPending = '';

    const text = document.createElement('p');
    text.textContent = t(PENDING_SOURCE);

    const link = document.createElement('a');
    link.className = 'ai-pending-link';
    link.href = '/pages/contacto/';
    link.textContent = t('Ir a Contacto');

    element.append(text, link);
    log.append(element);
    scrollLog();
    announce(t(PENDING_ANNOUNCE_SOURCE));
  };

  const syncComposer = () => {
    const blocked = state.configured !== true;
    input.disabled = blocked;
    sendButton.disabled = blocked || state.sending || input.value.trim() === '';
  };

  const hideSuggestions = () => {
    suggestions.innerHTML = '';
    suggestions.hidden = true;
  };

  const renderSuggestions = () => {
    suggestions.innerHTML = '';
    page.suggestions.forEach((source) => {
      const text = t(source);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'ai-suggestion';
      button.textContent = text;
      button.addEventListener('click', () => {
        if (state.configured !== true || state.sending) return;
        input.value = text;
        hideSuggestions();
        void sendMessage(text);
      });
      suggestions.append(button);
    });
    suggestions.hidden = false;
  };

  const showUnavailable = () => {
    state.configured = false;
    clearPending();
    showPending();
    hideSuggestions();
    syncComposer();
    setStatus('offline', 'Configuración pendiente');
    setCoreState('error');
  };

  const showAvailable = () => {
    state.configured = true;
    clearPending();
    syncComposer();
    setStatus('online', 'Disponible · IA conectada');
    setCoreState('idle');
  };

  const setCoreState = (name) => {
    stage.dataset.state = name;
    state.scene?.setState(name);
  };

  const disposeScene = () => {
    state.sceneToken += 1;
    state.scene?.dispose();
    state.scene = null;
    stage.querySelectorAll('canvas').forEach((canvas) => canvas.remove());
    stage.dataset.mode = 'css';
    setCoreState('idle');
  };

  const ensureScene = async () => {
    if (state.scene || state.configured !== true || !state.open) return;
    const token = (state.sceneToken += 1);

    if (prefersReducedMotion()) {
      stage.dataset.mode = 'static';
    }

    try {
      const { createAiCoreScene } = await import('../three/ai-core-scene.js');
      if (token !== state.sceneToken || !state.open || state.configured !== true) return;

      const scene = createAiCoreScene(stage, { reducedMotion: prefersReducedMotion() });
      if (!stage.querySelector('canvas')) {
        scene.dispose();
        throw new Error('canvas-missing');
      }

      state.scene = scene;
      stage.dataset.mode = 'webgl';
      scene.start();
    } catch {
      stage.dataset.mode = 'css';
    }
  };

  const checkStatus = (force = false) => {
    if (!force && state.configured !== null && Date.now() - state.lastStatusAt < STATUS_TTL) {
      return Promise.resolve(state.configured);
    }
    if (state.statusPromise) return state.statusPromise;

    setStatus('checking', 'Comprobando disponibilidad…');

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6000);

    state.statusPromise = fetch(`${ENDPOINT}?status=1`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
      credentials: 'same-origin',
      signal: controller.signal
    })
      .then((response) => {
        if (!response.ok) throw new Error('status-http');
        return response.json();
      })
      .then((data) => {
        const configured = data?.ok === true && data?.configured === true;
        state.lastStatusAt = Date.now();
        if (configured) {
          showAvailable();
        } else {
          showUnavailable();
        }
        return configured;
      })
      .catch(() => {
        state.lastStatusAt = Date.now();
        showUnavailable();
        return false;
      })
      .finally(() => {
        window.clearTimeout(timer);
        state.statusPromise = null;
      });

    return state.statusPromise;
  };

  const describeError = (error) => {
    if (error?.name === 'AbortError') {
      return t(
        'La respuesta está tardando más de lo esperado. Inténtalo de nuevo en un momento o escríbenos desde Contacto.'
      );
    }
    if (error instanceof AiRequestError) {
      if (error.code === 'rate_limited' || error.status === 429) {
        return t(
          'He recibido varias solicitudes seguidas. Espera un momento y vuelve a intentarlo, o escríbenos desde Contacto.'
        );
      }
      if (error.code === 'not_configured' || error.status === 503) {
        return t(
          'El asistente no está disponible en este momento. Puedes escribirnos desde Contacto y te orientamos.'
        );
      }
      return t(
        'No pude obtener una respuesta ahora mismo. Inténtalo de nuevo en un momento o escríbenos desde Contacto.'
      );
    }
    return t(
      'No pude conectar con el asistente. Revisa tu conexión e inténtalo de nuevo, o escríbenos desde Contacto.'
    );
  };

  const handleError = (error) => {
    if (error instanceof AiRequestError && error.code === 'not_configured') {
      showUnavailable();
    } else {
      setStatus('busy', 'Con problemas de conexión');
    }
    setCoreState('error');
    addMessage('system', describeError(error));

    const sequence = state.responseSeq;
    window.setTimeout(() => {
      if (state.responseSeq === sequence && state.configured === true) {
        setStatus('online', 'Disponible · IA conectada');
        setCoreState('idle');
      }
    }, 2600);
  };

  const finishResponse = () => {
    const sequence = (state.responseSeq += 1);
    setCoreState('responding');
    state.scene?.pulse();
    window.setTimeout(() => {
      if (state.responseSeq === sequence && state.configured === true) {
        setCoreState('idle');
      }
    }, 1500);
  };

  const sendMessage = async (rawText) => {
    const message = String(rawText || '').trim().slice(0, MAX_MESSAGE);
    if (!message || state.sending || state.configured !== true) return;

    state.sending = true;
    state.responseSeq += 1;
    hideSuggestions();
    addMessage('user', message);
    announce(t('Mensaje enviado. ONTEK AI está pensando.'));

    const history = state.history.slice(-MAX_HISTORY);
    state.history.push({ role: 'user', content: message });
    state.history = state.history.slice(-MAX_HISTORY);

    input.value = '';
    input.style.height = '';
    syncComposer();
    setCoreState('thinking');
    showThinking();

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message, history, context: pageKey, locale: getLocale() }),
        cache: 'no-store',
        credentials: 'same-origin',
        signal: controller.signal
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data || data.ok !== true || typeof data.reply !== 'string') {
        throw new AiRequestError(data?.code || 'provider_error', response.status);
      }

      const reply = data.reply.trim().slice(0, 4000);
      if (!reply) throw new AiRequestError('empty_reply', 502);

      removeThinking();
      state.history.push({ role: 'assistant', content: reply });
      state.history = state.history.slice(-MAX_HISTORY);
      addMessage('assistant', reply);
      announce(t('ONTEK AI ha respondido.'));
      finishResponse();
    } catch (error) {
      removeThinking();
      handleError(error);
    } finally {
      window.clearTimeout(timer);
      state.sending = false;
      syncComposer();
    }
  };

  const openPanel = () => {
    if (state.open) return;
    state.open = true;
    root.classList.add('is-open');
    panel.hidden = false;
    launcher.setAttribute('aria-expanded', 'true');
    launcher.setAttribute('aria-label', t('Cerrar ONTEK AI'));
    showWelcome();
    syncComposer();

    checkStatus().then((configured) => {
      if (configured) {
        void ensureScene().then(() => {
          if (state.open && state.scene) state.scene.greet();
        });
      }
      if (state.open && !input.disabled) {
        input.focus({ preventScroll: true });
      }
    });

    document.addEventListener('keydown', onDocumentKeydown);
    window.setTimeout(() => input.focus({ preventScroll: true }), 60);
  };

  const closePanel = () => {
    if (!state.open) return;
    state.open = false;
    root.classList.remove('is-open');
    panel.hidden = true;
    launcher.setAttribute('aria-expanded', 'false');
    launcher.setAttribute('aria-label', t('Abrir ONTEK AI'));
    window.clearTimeout(listenTimer);
    disposeScene();
    document.removeEventListener('keydown', onDocumentKeydown);

    const focusInside = panel.contains(document.activeElement);
    if (focusInside) launcher.focus({ preventScroll: true });
  };

  const resetConversation = () => {
    state.responseSeq += 1;
    state.history = [];
    state.sending = false;
    state.welcomeShown = false;
    state.welcomeEl = null;
    state.pendingShown = false;
    log.innerHTML = '';
    removeThinking();
    clearPending();
    setCoreState('idle');
    showWelcome();
    if (state.configured === true) {
      renderSuggestions();
    } else {
      hideSuggestions();
      showPending();
    }
    setStatus(
      state.configured === null ? 'checking' : state.configured ? 'online' : 'offline',
      state.configured === null
        ? 'Comprobando disponibilidad…'
        : state.configured
          ? 'Disponible · IA conectada'
          : 'Configuración pendiente'
    );
    syncComposer();
    input.focus({ preventScroll: true });
  };

  function onDocumentKeydown(event) {
    if (event.key === 'Escape' && state.open) {
      event.preventDefault();
      closePanel();
    }
  }

  const resizeInput = () => {
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight, 104)}px`;
  };

  let listenTimer = 0;

  const nudgeListening = () => {
    if (state.configured !== true || state.sending) return;
    setCoreState('listening');
    window.clearTimeout(listenTimer);
    listenTimer = window.setTimeout(() => {
      if (!state.sending && state.configured === true) setCoreState('idle');
    }, 1400);
  };

  launcher.addEventListener('click', () => {
    if (state.open) {
      closePanel();
    } else {
      openPanel();
    }
  });

  closeButton.addEventListener('click', closePanel);
  newButton.addEventListener('click', resetConversation);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    void sendMessage(input.value);
  });

  input.addEventListener('input', () => {
    resizeInput();
    syncComposer();
    nudgeListening();
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      void sendMessage(input.value);
    }
  });

  form.addEventListener('click', () => {
    input.focus({ preventScroll: true });
  });

  renderSuggestions();
  syncComposer();

  window.addEventListener('ontek:localechange', () => {
    syncStaticCopy();
    syncStatus();
    syncPending();
    if (state.welcomeEl?.isConnected) {
      state.welcomeEl.textContent = t(page.welcome);
    }
    const thinkingLabel = log.querySelector('[data-ai-thinking] .ai-sr-only');
    if (thinkingLabel) {
      thinkingLabel.textContent = t('ONTEK AI está pensando…');
    }
    if (!suggestions.hidden) {
      renderSuggestions();
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (!state.scene) return;
    if (document.hidden) {
      state.scene.stop();
    } else if (state.open) {
      state.scene.start();
    }
  });

  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => {
    if (!state.open) return;
    disposeScene();
    if (state.configured === true) void ensureScene();
  });

  window.addEventListener('pagehide', () => disposeScene(), { once: true });

  instance = {
    root,
    open: openPanel,
    close: closePanel,
    reset: resetConversation,
    send: (text) => sendMessage(text),
    checkStatus,
    get state() {
      return { ...state, page: pageKey };
    }
  };

  return instance;
}
