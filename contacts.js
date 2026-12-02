// Add verified public HTTPS links here. Unset sidebar destinations stay inactive.
const CONTACT_LINKS = Object.freeze({
  cv: '',
  cvDownload: '',
  email: '',
  professional: '',
  github: 'https://github.com/ekoeka',
  linkedin: '',
  contact: ''
});

function emailLink(value) {
  const address = String(value || '').trim();
  return /^[A-Z0-9.!#$&'*+/=_~-]+@[A-Z0-9-]+(?:\.[A-Z0-9-]+)+$/i.test(address)
    ? 'mailto:' + encodeURIComponent(address.split('@')[0]) + '@' + address.split('@')[1] : '';
}
function cvLink(value) {
  if (/^(?:[a-z0-9_-]+\/)*[a-z0-9_.-]+\.pdf$/i.test(value || '')) return value;
  return safeURL(value);
}
document.querySelectorAll('[data-contact]').forEach(link => {
  const key = link.dataset.contact;
  const url = key === 'contact' ? emailLink(CONTACT_LINKS.email) || safeURL(CONTACT_LINKS.contact)
    : key === 'cv' ? cvLink(CONTACT_LINKS.cv)
    : key === 'cvDownload' ? cvLink(CONTACT_LINKS.cvDownload) || (cvLink(CONTACT_LINKS.cv) && !safeURL(CONTACT_LINKS.cv) ? CONTACT_LINKS.cv : '')
    : safeURL(CONTACT_LINKS[key]);
  if (!url) return;
  link.href = url;
  if (key === 'cvDownload' && !safeURL(url)) link.setAttribute('download', '');
  link.hidden = false;
  if (link.hasAttribute('aria-disabled')) {
    link.removeAttribute('aria-disabled');
    link.removeAttribute('role');
    link.removeAttribute('data-i18n-aria-label');
    link.setAttribute('aria-label', link.dataset.contact === 'contact' ? 'Email' : 'LinkedIn');
  }
});
