// extension/theme.js
'use strict';

// Depends on globals from settings.js (loaded before this script):
// getSettings(), saveSettings()

const THEME_ICONS = {
  light: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M12 2.5v2M12 19.5v2M4.58 4.58 6 6M18 18l1.42 1.42M2.5 12h2M19.5 12h2M4.58 19.42 6 18M18 6l1.42-1.42"></path>
  </svg>`,
  dark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20.5 14.4A8.4 8.4 0 0 1 9.6 3.5a8.5 8.5 0 1 0 10.9 10.9Z"></path>
  </svg>`,
};
const THEME_ORDER = ['light', 'dark'];

function hasChromeStorage() {
  return typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local;
}

function applyTheme(theme) {
  const effective = theme === 'system'
    ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : theme;
  document.documentElement.dataset.theme = effective;
  const icon = document.getElementById('themeToggleIcon');
  if (icon) icon.innerHTML = THEME_ICONS[effective] ?? THEME_ICONS.light;
}

async function cycleTheme() {
  const s = hasChromeStorage() ? await getSettings() : { theme: document.documentElement.dataset.theme || 'light' };
  const effective = s.theme === 'system'
    ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : s.theme;
  const idx  = THEME_ORDER.indexOf(effective);
  const next = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
  if (hasChromeStorage()) await saveSettings({ theme: next });
  applyTheme(next);
}

// Apply theme immediately on load
(async () => {
  const s = hasChromeStorage() ? await getSettings() : { theme: 'light' };
  applyTheme(s.theme);
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', async () => {
    if (!hasChromeStorage()) return;
    const current = await getSettings();
    if (current.theme === 'system') applyTheme('system');
  });
  if (!hasChromeStorage()) {
    document.getElementById('themeToggleBtn')?.addEventListener('click', async (e) => {
      e.preventDefault();
      await cycleTheme();
    });
  }
})();
