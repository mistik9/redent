const CONSENT_KEY = 'cookie_consent';
const METRIKA_ID = 94915539;

export function getConsent() {
  return localStorage.getItem(CONSENT_KEY); // 'accepted' | 'declined' | null
}

export function setConsent(value) {
  localStorage.setItem(CONSENT_KEY, value);
}

export function clearConsent() {
  localStorage.removeItem(CONSENT_KEY);
}

export function loadYandexMetrika() {
  if (window.ym) return;

  (function (m, e, t, r, i, k, a) {
    m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
    k = e.createElement(t);
    a = e.getElementsByTagName(t)[0];
    k.async = 1;
    k.src = r;
    a.parentNode.insertBefore(k, a);
  })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');

  window.ym(METRIKA_ID, 'init', {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true,
  });
}

export function stopYandexMetrika() {
  if (window.ym) {
    window.ym(METRIKA_ID, 'destruct');
    window.ym = undefined;
  }

  // Удаляем внедренный скрипт счетчика, чтобы при повторном согласии можно было загрузить заново
  const script = document.querySelector('script[src*="mc.yandex.ru/metrika/tag.js"]');
  if (script) script.remove();

  // Чистим установленные Метрикой cookie
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim();
    if (name.startsWith('_ym_')) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    }
  });
}

export function loadYandexMap() {
  if (document.querySelector('script[data-widget="yandex-map"]')) return;

  const script = document.createElement('script');
  script.src =
    'https://api-maps.yandex.ru/services/constructor/1.0/js/?um=constructor%3A65d2aa70850a1f5d28bfd0cb42d388f9c01f6ee16572112a76b46137a8ef4e79&width=100%&height=400&lang=ru_RU&scroll=true';
  script.async = true;
  script.setAttribute('data-widget', 'yandex-map');
  document.body.appendChild(script);
}

export function loadSmartWidgets() {
  if (document.querySelector('script[data-widget="smartwidgets"]')) return;

  const script = document.createElement('script');
  script.src = 'https://res.smartwidgets.ru/app.js';
  script.defer = true;
  script.setAttribute('data-widget', 'smartwidgets');
  document.body.appendChild(script);
}

export function applyConsent(value) {
  setConsent(value);
  if (value === 'accepted') {
    loadYandexMetrika();
    loadYandexMap();
    loadSmartWidgets();
  } else {
    stopYandexMetrika();
  }
}