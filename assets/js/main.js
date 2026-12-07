// Mobile menu toggle
const menuButton = document.querySelector('[data-menu-button]');
const mobileNav = document.getElementById('mobile-nav');
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  mobileNav.hidden = open;
});

// Contact form: the site has no server, so open the visitor's email app
// with the message filled in. Swap for Formspree or similar to send directly.
const form = document.querySelector('[data-mailto-form]');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('name');
  const subject = `Message from ${name}`;
  const body = `${data.get('message')}\n\n${name}\n${data.get('email')}`;
  window.location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
