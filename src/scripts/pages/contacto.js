import { initAiAssistant } from '../core/ai-assistant.js';
import { initFooterYear } from '../core/footer.js';
import { initHeader } from '../core/header.js';
import { initHero3D } from '../core/hero3d.js';
import { initMotion } from '../core/motion.js';

function setError(input, message) {
  const field = input.closest('[data-field]') || input.parentElement;
  const describedBy = input.getAttribute('aria-describedby');
  const error =
    (describedBy && document.getElementById(describedBy)) ||
    (field ? field.querySelector('.field-error') : null);
  if (error) error.textContent = message;
  if (message) {
    input.setAttribute('aria-invalid', 'true');
    field?.classList.add('has-error');
  } else {
    input.removeAttribute('aria-invalid');
    field?.classList.remove('has-error');
  }
}

function getMessage(input) {
  const v = input.value.trim();
  const name = input.name;
  if (input.type === 'checkbox') {
    return input.checked ? '' : 'Debes aceptar la política de tratamiento de datos para continuar.';
  }
  if (input.hasAttribute('required') && !v) {
    const labels = {
      name: 'Ingresa tu nombre completo.',
      email: 'Ingresa tu correo electrónico.',
      service: 'Selecciona el servicio de interés.',
      message: 'Describe brevemente tu proyecto.'
    };
    return labels[name] || 'Este campo es obligatorio.';
  }
  if (name === 'name' && v && v.length < 2) return 'Ingresa un nombre válido.';
  if (name === 'email' && v) {
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if (!ok) return 'Ingresa un correo electrónico válido (ejemplo: nombre@dominio.com).';
  }
  if (name === 'message' && v && v.length < 20) return 'Cuéntanos un poco más (mínimo 20 caracteres).';
  if ((name === 'name' || name === 'company') && v.length > 120) return 'Este campo es demasiado largo.';
  if (name === 'message' && v.length > 2000) return 'El mensaje es demasiado largo.';
  return '';
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form) return;

  const submitButton = form.querySelector('.contact-submit');
  const submitLabel = submitButton?.querySelector('.contact-submit-label');
  const idleLabel = submitLabel?.textContent || 'Enviar consulta';

  const fields = Array.from(form.querySelectorAll('input, select, textarea'));

  const validateField = (input) => {
    const message = getMessage(input);
    setError(input, message);
    return !message;
  };

  fields.forEach((input) => {
    const eventName = input.type === 'checkbox' || input.tagName === 'SELECT' ? 'change' : 'input';
    input.addEventListener(eventName, () => {
      if (input.getAttribute('aria-invalid') === 'true' || input.type === 'checkbox') {
        validateField(input);
      }
    });
    input.addEventListener('blur', () => {
      if (input.value || input.type === 'checkbox') validateField(input);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    status.hidden = true;
    status.textContent = '';
    status.className = 'form-status';

    let firstInvalid = null;
    fields.forEach((input) => {
      const ok = validateField(input);
      if (!ok && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      firstInvalid.focus({ preventScroll: false });
      status.hidden = false;
      status.className = 'form-status is-info';
      status.textContent = 'Revisa los campos marcados para continuar. El envío en línea aún no está disponible.';
      return;
    }

    // No simular envío exitoso ni enviar datos a ningún endpoint.
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.classList.add('is-loading');
      submitButton.setAttribute('aria-busy', 'true');
      if (submitLabel) submitLabel.textContent = 'Preparando consulta…';
    }

    window.setTimeout(() => {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.classList.remove('is-loading');
        submitButton.removeAttribute('aria-busy');
        if (submitLabel) submitLabel.textContent = idleLabel;
      }

      status.hidden = false;
      status.className = 'form-status is-info';
      status.textContent = 'Tu mensaje está listo, pero el envío en línea todavía no está disponible. Cuando se integre el canal de contacto, podrás enviarlo desde aquí. No se ha transmitido ni almacenado tu información.';
    }, 450);
  });
}

const init = () => {
  initHeader();
  initFooterYear();
  initMotion();
  initHero3D();
  initContactForm();
  initAiAssistant();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}