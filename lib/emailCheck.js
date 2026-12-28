// Quick sanity check for email addresses typed into public forms.
// It rejects typos and made-up endings such as "name@selection.zif" without blocking
// personal addresses. Any two-letter country ending is accepted, plus the list below.

const COMMON_ENDINGS = new Set([
  'com', 'net', 'org', 'edu', 'gov', 'mil', 'int', 'info', 'biz', 'name', 'pro', 'mobi', 'asia',
  'tel', 'jobs', 'travel', 'museum', 'aero', 'coop', 'cat', 'post',
  'io', 'ai', 'app', 'dev', 'tech', 'online', 'site', 'xyz', 'cloud', 'email', 'store', 'shop',
  'agency', 'academy', 'auto', 'bank', 'capital', 'center', 'company', 'consulting', 'design',
  'digital', 'directory', 'electric', 'electronics', 'energy', 'engineer', 'engineering',
  'enterprises', 'equipment', 'expert', 'finance', 'global', 'group', 'guru', 'health',
  'holdings', 'industries', 'institute', 'international', 'investments', 'limited', 'link',
  'live', 'ltd', 'inc', 'llc', 'management', 'media', 'network', 'news', 'one', 'partners',
  'parts', 'plus', 'press', 'productions', 'services', 'software', 'solutions', 'support',
  'supply', 'systems', 'team', 'technology', 'tools', 'trade', 'training', 'vision', 'works',
  'world', 'zone', 'today', 'space', 'website', 'page', 'cars', 'car', 'lighting',
]);

export const EMAIL_CHECK_MESSAGE = 'Please check your email address and try again.';

export function isPlausibleEmail(value) {
  const email = String(value || '').trim().toLowerCase();
  const m = email.match(/^[^\s@]+@([^\s@]+)$/);
  if (!m) return false;
  const labels = m[1].split('.');
  if (labels.length < 2 || labels.some((l) => !l)) return false;
  const ending = labels[labels.length - 1];
  if (/^[a-z]{2}$/.test(ending)) return true;     // country endings (.us, .de, .tw ...)
  if (ending.startsWith('xn--')) return true;     // international endings
  return COMMON_ENDINGS.has(ending);
}
