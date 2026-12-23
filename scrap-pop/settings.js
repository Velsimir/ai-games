const KEY = 'rmf-settings';

export const settings = { music: 0.8, sfx: 1, shake: 1, flash: 0.7, mute: false };

try {
  const s = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (s && typeof s === 'object') {
    for (const k of ['music', 'sfx', 'shake', 'flash']) if (Number.isFinite(s[k])) settings[k] = Math.max(0, Math.min(1, s[k]));
    settings.mute = !!s.mute;
  }
} catch { settings.mute = false; }

export function setSetting(k, v) {
  settings[k] = v;
  try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch { return false; }
  return true;
}

export function applyFeel(kit) {
  const shake = kit.shake, flash = kit.flash;
  kit.shake = (amp = 0.15, dur = 0.2) => { if (settings.shake > 0) shake(amp * settings.shake, dur); };
  kit.flash = (color = '#ffffff', dur = 0.12, alpha = 0.5) => { if (settings.flash > 0) flash(color, dur, alpha * settings.flash); };
}

export function buzz(touch, ms) {
  if (!touch || settings.shake <= 0) return;
  try { navigator.vibrate?.(ms); } catch { return; }
}
