const links = [...document.querySelectorAll('.side-nav a')];
const sections = links.map(link => document.querySelector(link.hash));
function markSection() {
  let active = -1;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= 120) active = i;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    active = sections.length - 1;
  }
  links.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('resize', markSection);
window.addEventListener('load', markSection);
markSection();
