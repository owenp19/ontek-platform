const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const MOTION_GROUPS = [
  { selector: '.presentation-head, .presentation-body, .presentation-pillars', stagger: 0 },
  { selector: '.stats-strip', stagger: 0 },
  { selector: '.section-head', stagger: 0 },
  { selector: '.service-card', stagger: 80 },
  { selector: '.service-jump-link', stagger: 60 },
  { selector: '.service-feature-copy, .service-feature-art', stagger: 0 },
  { selector: '.feature-list li', stagger: 55 },
  { selector: '.audience-card', stagger: 80 },
  { selector: '.benefit-card', stagger: 70 },
  { selector: '.value-card', stagger: 80 },
  { selector: '.trust-card', stagger: 80 },
  { selector: '.process-step', stagger: 70 },
  { selector: '.portfolio-teaser', stagger: 0 },
  { selector: '.intro-pillar', stagger: 70 },
  { selector: '.project-card', stagger: 70 },
  { selector: '.contact-intro-head', stagger: 0 },
  { selector: '.contact-info-card', stagger: 70 },
  { selector: '.contact-form-panel', stagger: 0 },
  { selector: '.process-card', stagger: 80 },
  { selector: '.contact-faq-intro', stagger: 0 },
  { selector: '.faq-item', stagger: 60 },
  { selector: '.story-copy, .story-card', stagger: 0 },
  { selector: '.essence-card', stagger: 80 },
  { selector: '.mv-card', stagger: 70 },
  { selector: '.value-tile', stagger: 60 },
  { selector: '.work-step', stagger: 80 },
  { selector: '.tool-card', stagger: 70 },
  { selector: '.difference-copy, .difference-list', stagger: 0 },
  { selector: '.cta', stagger: 0 }
];

export function initMotion() {
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  MOTION_GROUPS.forEach(({ selector, stagger }) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      const rect = element.getBoundingClientRect();

      if (rect.top < window.innerHeight * 0.95) {
        return;
      }

      if (stagger > 0) {
        element.style.setProperty('--reveal-delay', `${index * stagger}ms`);
      }

      element.classList.add('will-reveal');
      observer.observe(element);
    });
  });
}

export function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) {
    return;
  }

  const setFinalValue = (counter) => {
    counter.textContent = counter.dataset.target;
    counter.dataset.animated = 'true';
  };

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    counters.forEach(setFinalValue);
    return;
  }

  const animate = (counter) => {
    if (counter.dataset.animated === 'true') {
      return;
    }

    const target = Number(counter.dataset.target);
    if (!Number.isFinite(target)) {
      return;
    }

    counter.dataset.animated = 'true';
    counter.textContent = '0';

    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      counter.textContent = String(Math.round(target * eased));

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        counter.textContent = String(target);
      }
    };

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        animate(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

export function initArtMotion() {
  const stages = document.querySelectorAll('.service-feature-art');
  if (!stages.length) {
    return;
  }

  if (prefersReducedMotion()) {
    return;
  }

  if ('IntersectionObserver' in window) {
    const viewObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-in-view', entry.isIntersecting);
        });
      },
      { threshold: 0.12 }
    );

    stages.forEach((stage) => viewObserver.observe(stage));
  } else {
    stages.forEach((stage) => stage.classList.add('is-in-view'));
  }

  stages.forEach((stage) => {
    const layers = stage.querySelectorAll('[data-depth]');
    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const applyParallax = () => {
      rafId = 0;
      stage.style.setProperty('--tilt-x', `${(-targetY * 3).toFixed(2)}deg`);
      stage.style.setProperty('--tilt-y', `${(targetX * 3.5).toFixed(2)}deg`);

      layers.forEach((layer) => {
        const depth = Number(layer.dataset.depth) || 1;
        const dx = (targetX * depth * 7).toFixed(2);
        const dy = (targetY * depth * 6).toFixed(2);
        layer.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });
    };

    const onPointerMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') {
        return;
      }

      const rect = stage.getBoundingClientRect();
      targetX = Math.min(Math.max(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1), 1);
      targetY = Math.min(Math.max(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1), 1);

      if (!rafId) {
        rafId = requestAnimationFrame(applyParallax);
      }
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) {
        rafId = requestAnimationFrame(applyParallax);
      }
    };

    stage.addEventListener('pointermove', onPointerMove, { passive: true });
    stage.addEventListener('pointerleave', onPointerLeave);
  });
}
