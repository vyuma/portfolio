const button = document.querySelector('.hamburger');
const links = document.querySelector('.nav-links');

button.addEventListener('click', () => {
  const open = links.classList.toggle('expanded');
  button.setAttribute('aria-expanded', String(open));
});
