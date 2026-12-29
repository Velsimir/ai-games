import EN from './en.js';

let now = window.LANG || 'ru';
export const miss = new Set(), lang = () => now;
export const tr = (s) => { if (now === 'ru' || !s) return s; if (s in EN) return EN[s]; if (/[А-Яа-яЁё]/.test(s)) miss.add(s); return s; };
export function setLang(v) { window.LANG = now = v; document.documentElement.lang = v; try { localStorage.setItem('satisfying-lang', v); } catch (_) {} }
