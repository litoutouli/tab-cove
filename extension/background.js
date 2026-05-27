/**
 * background.js — Service Worker for Badge Updates
 *
 * Chrome's "always-on" background script for TabCove.
 * Its only job: keep the toolbar badge showing the current open tab count.
 *
 * Since we no longer have a server, we query chrome.tabs directly.
 * The badge counts real web tabs (skipping chrome:// and extension pages).
 *
 * Blue intensity gives a quick at-a-glance tab-count signal.
 */

// ─── Badge updater ────────────────────────────────────────────────────────────

/**
 * updateBadge()
 *
 * Counts open real-web tabs and updates the extension's toolbar badge.
 * "Real" tabs = not chrome://, not extension pages, not about:blank.
 */
async function updateBadge() {
  try {
    const tabs = await chrome.tabs.query({});

    // Only count actual web pages — skip browser internals and extension pages
    const count = tabs.filter(t => {
      const url = t.url || '';
      return (
        !url.startsWith('chrome://') &&
        !url.startsWith('chrome-extension://') &&
        !url.startsWith('about:') &&
        !url.startsWith('edge://') &&
        !url.startsWith('brave://')
      );
    }).length;

    // Don't show "0" — an empty badge is cleaner
    await chrome.action.setBadgeText({ text: count > 0 ? String(count) : '' });

    if (count === 0) return;

    // Pick badge color based on workload level, staying in the TabCove blue palette
    let color;
    if (count <= 10) {
      color = '#2563eb';
    } else if (count <= 20) {
      color = '#1d4ed8';
    } else {
      color = '#1e40af';
    }

    await chrome.action.setBadgeBackgroundColor({ color });

  } catch {
    // If something goes wrong, clear the badge rather than show stale data
    chrome.action.setBadgeText({ text: '' });
  }
}

// ─── Notify active TabCove page ──────────────────────────────────────────────

let _notifyTimer = null;

async function notifyActiveTab() {
  clearTimeout(_notifyTimer);
  _notifyTimer = setTimeout(async () => {
    try {
      const tabOutTabs = await chrome.tabs.query({ url: chrome.runtime.getURL('index.html') });
      for (const tab of tabOutTabs) {
        chrome.tabs.sendMessage(tab.id, { type: 'tabs-changed' }).catch(() => {});
      }
    } catch { /* ignore */ }
  }, 300);
}

// ─── Event listeners ──────────────────────────────────────────────────────────

// Update badge when the extension is first installed
chrome.runtime.onInstalled.addListener(() => {
  updateBadge();
});

// Update badge when Chrome starts up
chrome.runtime.onStartup.addListener(() => {
  updateBadge();
});

// Update badge whenever a tab is opened
chrome.tabs.onCreated.addListener(() => {
  updateBadge();
  notifyActiveTab();
});

// Update badge whenever a tab is closed
chrome.tabs.onRemoved.addListener(() => {
  updateBadge();
  notifyActiveTab();
});

// Update badge when a tab's URL changes (e.g. navigating to/from chrome://)
chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
  updateBadge();
  if (changeInfo.status === 'complete') notifyActiveTab();
});

// ─── Initial run ─────────────────────────────────────────────────────────────

// Run once immediately when the service worker first loads
updateBadge();
