(() => {
  'use strict';
  const measurementId = 'G-H2268HL7RN';
  const storageKey = 'motnix-analytics-consent';
  const banner = document.querySelector('.consent');
  const maxAge = 180 * 24 * 60 * 60 * 1000;
  let loaded = false;

  function readChoice() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      return saved && Date.now() - saved.at < maxAge &&
        ['granted', 'denied'].includes(saved.choice) ? saved.choice : null;
    } catch {
      return null;
    }
  }

  function startAnalytics() {
    if (loaded) return;
    loaded = true;
    window['ga-disable-' + measurementId] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: 60 * 60 * 24 * 180
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.appendChild(script);
  }

  function clearAnalyticsCookies() {
    for (const item of document.cookie.split(';')) {
      const name = item.split('=')[0].trim();
      if (name !== '_ga' && !name.startsWith('_ga_') && name !== '_gid' && !name.startsWith('_gat')) continue;
      for (const domain of ['', location.hostname, '.' + location.hostname, '.motnix.com']) {
        document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax' +
          (domain ? '; Domain=' + domain : '');
      }
    }
  }

  function applyChoice(choice) {
    if (choice === 'granted') startAnalytics();
    else {
      window['ga-disable-' + measurementId] = true;
      if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' });
      clearAnalyticsCookies();
    }
  }

  const initialChoice = readChoice();
  if (initialChoice) applyChoice(initialChoice);
  else {
    applyChoice('denied');
    banner.hidden = false;
  }

  document.querySelectorAll('[data-consent]').forEach(button => {
    button.addEventListener('click', () => {
      const choice = button.dataset.consent;
      try { localStorage.setItem(storageKey, JSON.stringify({ choice, at: Date.now() })); } catch { /* Choice lasts for this visit if storage is unavailable. */ }
      // Reload after withdrawing consent to unload the already downloaded Google script.
      const mustReload = loaded && choice === 'denied';
      applyChoice(choice);
      banner.hidden = true;
      document.querySelector('[data-cookie-settings]')?.focus();
      if (mustReload) location.reload();
    });
  });

  document.querySelectorAll('[data-cookie-settings]').forEach(button => {
    button.addEventListener('click', () => {
      banner.hidden = false;
      banner.querySelector('button').focus();
    });
  });

  window.addEventListener('storage', event => {
    if (event.key === storageKey) location.reload();
  });
})();
