// Shared clipboard helper.
// navigator.clipboard only exists in secure contexts (HTTPS, localhost, 127.0.0.1).
// On plain-HTTP LAN URLs (e.g. http://<phone-ip>:3000) it is undefined, so we fall
// back to a hidden <textarea> + document.execCommand('copy') for maximum compatibility.
export async function copyText(text: string): Promise<boolean> {
  if (!text) return false;

  // Secure context: use the modern Clipboard API
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // permission denied / not available — try the fallback below
  }

  // Legacy fallback: hidden textarea + execCommand
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '0';
    ta.style.width = '1px';
    ta.style.height = '1px';
    ta.style.padding = '0';
    ta.style.opacity = '0';
    ta.style.pointerEvents = 'none';
    document.body.appendChild(ta);
    // iOS requires focus + explicit selection range
    ta.focus();
    ta.select();
    try {
      ta.setSelectionRange(0, text.length);
    } catch {
      /* ignore — selection may fail for huge texts */
    }
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}
