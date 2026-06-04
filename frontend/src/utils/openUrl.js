/**
 * Safe wrapper for opening external URLs.
 * Uses @capacitor/browser on native platforms, falls back to window.open on web.
 */
import { isNative } from './platform';

let BrowserPlugin = null;

async function getBrowser() {
  if (!BrowserPlugin) {
    const mod = await import('@capacitor/browser');
    BrowserPlugin = mod.Browser;
  }
  return BrowserPlugin;
}

/**
 * Open a URL safely across platforms.
 * On native (Capacitor), uses the in-app browser.
 * On web, uses window.open().
 *
 * @param {string} url - The URL to open
 * @param {string} [target='_blank'] - Window target (web only)
 */
export async function openUrl(url, target = '_blank') {
  if (!url) return;

  if (isNative()) {
    try {
      const browser = await getBrowser();
      await browser.open({ url });
    } catch (err) {
      console.warn('[openUrl] Capacitor Browser failed, falling back:', err);
      window.open(url, target);
    }
  } else {
    window.open(url, target);
  }
}

/**
 * Navigate to an external URL (replaces current page on web, opens in-app browser on native).
 * Use this for payment redirects (Stripe, etc.) that need to leave the app.
 *
 * @param {string} url - The URL to navigate to
 */
export async function navigateToUrl(url) {
  if (!url) return;

  if (isNative()) {
    try {
      const browser = await getBrowser();
      await browser.open({ url });
    } catch (err) {
      console.warn('[navigateToUrl] Capacitor Browser failed, falling back:', err);
      window.location.href = url;
    }
  } else {
    window.location.href = url;
  }
}
