import {
  PACKAGES,
  SERVICE_CATEGORIES,
  SERVICES,
  formatCop,
  getPackageById,
  getPackageTotals,
  getServiceById
} from '../../data/services.js';
import { initI18n, t } from '../../i18n/index.js';
import { initAiAssistant } from '../core/ai-assistant.js';
import { initFooterYear } from '../core/footer.js';
import { initHeader } from '../core/header.js';
import { initHero3D } from '../core/hero3d.js';
import { initMotion } from '../core/motion.js';
import { initPageTransition } from '../core/page-transition.js';

function populateServiceOptions(select) {
  if (!select) return;

  const previousValue = select.value;
  select.querySelectorAll('optgroup, option:not([value=""])').forEach((node) => node.remove());

  const groups = SERVICE_CATEGORIES.filter((category) => category.id !== 'all').map(
    (category) => {
      const optgroup = document.createElement('optgroup');
      optgroup.label = t(category.name);
      SERVICES.filter((service) => service.category === category.id).forEach((service) => {
        const option = document.createElement('option');
        option.value = `servicio-${service.id}`;
        option.textContent = t(service.name);
        optgroup.append(option);
      });
      return optgroup;
    }
  );

  const packagesGroup = document.createElement('optgroup');
  packagesGroup.label = t('Paquetes');
  PACKAGES.forEach((pack) => {
    const option = document.createElement('option');
    option.value = `paquete-${pack.id}`;
    option.textContent = t(pack.name);
    packagesGroup.append(option);
  });

  const other = document.createElement('option');
  other.value = 'otro';
  other.textContent = t('Otro');

  select.append(...groups, packagesGroup, other);
  if (previousValue && Array.from(select.options).some((option) => option.value === previousValue)) {
    select.value = previousValue;
  }
}

function buildPrefillData(query) {
  let value = '';
  let name = '';
  let price = '';
  let note = '';
  let prefillMessage = '';

  if (query.serviceId) {
    const service = getServiceById(query.serviceId);
    if (service) {
      value = `servicio-${service.id}`;
      name = t(service.name);
      price =
        service.priceType === 'desde'
          ? t('Precio de referencia: {price} COP (desde) · {modality}', {
              price: formatCop(service.price),
              modality: t(service.paymentModality)
            })
          : t('Precio de referencia: {price} COP · {modality}', {
              price: formatCop(service.price),
              modality: t(service.paymentModality)
            });
      note = t(
        'Precio correspondiente al alcance base. Si necesitas páginas, secciones o piezas adicionales, descríbelo en tu mensaje.'
      );
      prefillMessage = t('Hola, quiero cotizar {service}.', { service: t(service.name) });
    }
  } else if (query.packageId) {
    const pack = getPackageById(query.packageId);
    if (pack) {
      const { individualTotal, savings, discount } = getPackageTotals(pack);
      value = `paquete-${pack.id}`;
      name = t('Paquete {name}', { name: t(pack.name) });
      price = t(
        'Precio del paquete: {price} COP · Precio individual de referencia: {individual} COP · Ahorras {savings} ({discount}%)',
        {
          price: formatCop(pack.price),
          individual: formatCop(individualTotal),
          savings: formatCop(savings),
          discount
        }
      );
      note = query.wantsCustom
        ? t(
            'Personalización solicitada: agrega en tu mensaje los servicios o piezas adicionales que quieres sumar al paquete.'
          )
        : t(
            'Precio correspondiente al alcance base del paquete. También puedes solicitar servicios adicionales en tu mensaje.'
          );
      prefillMessage = t('Hola, quiero cotizar el paquete {name}.{custom}', {
        name: t(pack.name),
        custom: query.wantsCustom
          ? ` ${t('Me interesa personalizarlo con servicios o piezas adicionales.')}`
          : ''
      });
    }
  }

  if (!value && query.wantsCustom) {
    name = t('Paquete personalizado');
    price = t('Cotización a medida');
    note = t('Cuéntanos qué servicios del catálogo quieres combinar y te preparamos una propuesta.');
    prefillMessage = t('Hola, quiero personalizar un paquete con servicios del catálogo.');
  }

  return { value, name, price, note, prefillMessage };
}

function initContactPrefill(form, select) {
  const panel = document.getElementById('contact-selection');
  const nameEl = document.getElementById('contact-selection-name');
  const priceEl = document.getElementById('contact-selection-price');
  const noteEl = document.getElementById('contact-selection-note');
  const message = document.getElementById('contact-message');
  if (!panel || !select || !nameEl || !priceEl || !noteEl) return () => {};

  const params = new URLSearchParams(window.location.search);
  const query = {
    serviceId: params.get('servicio'),
    packageId: params.get('paquete'),
    wantsCustom: params.get('personalizar') === '1'
  };

  let prefillValue = '';
  let lastPrefillMessage = '';
  let panelDismissed = false;
  let initialized = false;

  const applyPrefill = () => {
    const data = buildPrefillData(query);
    if (!data.name) {
      panel.hidden = true;
      return;
    }

    if (!initialized) {
      prefillValue = data.value;
      initialized = true;
    }

    const hasOption = Array.from(select.options).some((option) => option.value === data.value);
    if (data.value && hasOption && !panelDismissed) {
      select.value = data.value;
    }

    if (!panelDismissed) {
      nameEl.textContent = data.name;
      priceEl.textContent = data.price;
      noteEl.textContent = data.note;
      panel.hidden = false;
    }

    if (message && (message.value === '' || message.value === lastPrefillMessage)) {
      message.value = data.prefillMessage;
      lastPrefillMessage = data.prefillMessage;
    }
  };

  applyPrefill();

  select.addEventListener('change', () => {
    if (select.value !== prefillValue) {
      panelDismissed = true;
      panel.hidden = true;
    }
  });

  return applyPrefill;
}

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
    return input.checked
      ? ''
      : t('Debes aceptar la política de tratamiento de datos para continuar.');
  }
  if (input.hasAttribute('required') && !v) {
    const labels = {
      name: t('Ingresa tu nombre completo.'),
      email: t('Ingresa tu correo electrónico.'),
      service: t('Selecciona el servicio o paquete de interés.'),
      message: t('Describe brevemente tu proyecto.')
    };
    return labels[name] || t('Este campo es obligatorio.');
  }
  if (name === 'name' && v && v.length < 2) return t('Ingresa un nombre válido.');
  if (name === 'email' && v) {
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if (!ok) {
      return t('Ingresa un correo electrónico válido (ejemplo: nombre@dominio.com).');
    }
  }
  if (name === 'message' && v && v.length < 20) {
    return t('Cuéntanos un poco más (mínimo 20 caracteres).');
  }
  if ((name === 'name' || name === 'company') && v.length > 120) {
    return t('Este campo es demasiado largo.');
  }
  if (name === 'message' && v.length > 2000) {
    return t('El mensaje es demasiado largo.');
  }
  return '';
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form) return;

  const submitButton = form.querySelector('.contact-submit');
  const submitLabel = submitButton?.querySelector('.contact-submit-label');

  const serviceSelect = form.querySelector('#contact-service');
  populateServiceOptions(serviceSelect);
  const refreshPrefill = initContactPrefill(form, serviceSelect);

  const fields = Array.from(form.querySelectorAll('input, select, textarea'));

  const setStatus = (message, className, key) => {
    if (!status) return;
    if (!message) {
      status.hidden = true;
      status.textContent = '';
      status.className = 'form-status';
      status.dataset.i18nKey = '';
      return;
    }
    status.hidden = false;
    status.className = className;
    status.textContent = message;
    status.dataset.i18nKey = key || '';
  };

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
    setStatus('', 'form-status');

    let firstInvalid = null;
    fields.forEach((input) => {
      const ok = validateField(input);
      if (!ok && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      firstInvalid.focus({ preventScroll: false });
      const key = 'Revisa los campos marcados para continuar. El envío en línea aún no está disponible.';
      setStatus(t(key), 'form-status is-info', key);
      return;
    }

    // No simular envío exitoso ni enviar datos a ningún endpoint.
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.classList.add('is-loading');
      submitButton.setAttribute('aria-busy', 'true');
      if (submitLabel) submitLabel.textContent = t('Preparando consulta…');
    }

    window.setTimeout(() => {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.classList.remove('is-loading');
        submitButton.removeAttribute('aria-busy');
        if (submitLabel) submitLabel.textContent = t('Enviar consulta');
      }

      const key =
        'Tu mensaje está listo, pero el envío en línea todavía no está disponible. Cuando se integre el canal de contacto, podrás enviarlo desde aquí. No se ha transmitido ni almacenado tu información.';
      setStatus(t(key), 'form-status is-info', key);
    }, 450);
  });

  window.addEventListener('ontek:localechange', () => {
    populateServiceOptions(serviceSelect);
    refreshPrefill();

    fields.forEach((input) => {
      if (input.getAttribute('aria-invalid') === 'true') {
        setError(input, getMessage(input));
      }
    });

    if (status && !status.hidden && status.dataset.i18nKey) {
      status.textContent = t(status.dataset.i18nKey);
    }

    if (submitLabel) {
      submitLabel.textContent = submitButton?.disabled
        ? t('Preparando consulta…')
        : t('Enviar consulta');
    }
  });
}

const init = () => {
  initI18n();
  initPageTransition();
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
