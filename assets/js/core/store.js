/* Prototype persistence. Everything a real backend would own sits in `db`, kept in localStorage.
   To connect a backend, replace the functions in /assets/js/core/api.js and drop this seed. */
import { seed, SEED_VERSION } from '../../../data/data.js';
const KEY = 'op:db';
function load() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d?.v === SEED_VERSION) return d; } catch { /* fall through to seed */ }
  return fresh();
}
const fresh = () => ({ v: SEED_VERSION, ...seed(Date.now()) });
export const db = load();
export function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* storage full or off: keep working in memory */ } }
export function reset() { try { localStorage.removeItem(KEY); } catch { /* nothing stored */ } }
export const find = (list, id) => db[list].find(x => x.id === id);
export const uid = p => p + '-' + Math.random().toString(36).slice(2, 8);
export const me = () => db.session.role ? find('users', db.session.userId) : null;
export function signIn(role) { const u = db.users.find(x => x.id === { buyer: 'u-buyer', supplier: 'u-sup1', admin: 'u-admin' }[role]); db.session = { role, userId: u.id }; save(); return u; }
export function signOut() { db.session = { role: null, userId: null }; save(); }
export function notify(to, icon, en, ar, href) { db.notifications.unshift({ id: uid('n'), to, icon, text: { en, ar }, href, at: Date.now(), read: false }); }
export function log(action, detail) { db.activity.unshift({ id: uid('a'), at: Date.now(), who: me()?.name || { en: 'Guest', ar: 'زائر' }, action, detail }); }
