/* ==========================================================================
   GOOGLE ANALYTICS 4 (GA4) — GLOBAL TAG INJECTION (G-S92YVFM5R8)
   ========================================================================== */
const GA4_MEASUREMENT_ID = 'G-S92YVFM5R8';

(function initHarrisonAnalytics() {
  if (!GA4_MEASUREMENT_ID || window.__harrisonGa4Initialized) return;
  window.__harrisonGa4Initialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA4_MEASUREMENT_ID);

  const gaScript = document.createElement('script');
  gaScript.async = true;
  gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_MEASUREMENT_ID)}`;
  document.head.appendChild(gaScript);

  if (!document.querySelector('link[rel="canonical"]') && window.location.protocol.startsWith('http')) {
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = `${window.location.origin}${window.location.pathname}`;
    document.head.appendChild(canonical);
  }
})();

/* ==========================================================================
   HARRISON COLLECTIBLES (harrisoncollectibles.com) — THEME & UI ENGINE
   ========================================================================== */
const THEME_KEY = 'harrison-theme';

function syncThemeMediaAssets(theme) {
  const isLight = theme === 'light';
  document.querySelectorAll('[data-dark-src][data-light-src]').forEach((img) => {
    img.src = isLight ? img.dataset.lightSrc : img.dataset.darkSrc;
  });
  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.textContent = isLight ? 'Dark Mode' : 'Light Mode';
  }
}

function applyTheme(theme) {
  if (theme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  syncThemeMediaAssets(theme);
}

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem(THEME_KEY) || 'dark';
  applyTheme(saved);

  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'collectibles@harrisonarbitrage.com';
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => { copyBtn.textContent = 'Copy Email Address'; }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
});
