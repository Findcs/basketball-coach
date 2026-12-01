// Add the trainer's real messenger URL here when it is available.
const trainerContact = { url: '', label: 'Написать тренеру' };

document.documentElement.classList.add('js');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menuButton.hidden = false;

function closeMenu(returnFocus = false) {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  if (returnFocus) menuButton.focus();
}

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) closeMenu(true);
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.header')) closeMenu();
});
window.matchMedia('(min-width: 801px)').addEventListener('change', () => closeMenu());

document.querySelectorAll('[data-format]').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelector('#chosen-format').textContent = `Интересует: ${link.dataset.format.toLowerCase()}`;
  });
});

// Keep the honest placeholder unless a real, secure contact URL is supplied.
if (trainerContact.url) {
  try {
    const url = new URL(trainerContact.url);
    if (url.protocol === 'https:') {
      const link = document.querySelector('#messenger-link');
      link.href = url.href;
      link.textContent = trainerContact.label;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.hidden = false;
      document.querySelector('#contact-placeholder').hidden = true;
      document.querySelector('#contact-note').textContent = 'Напишите ваш возраст, опыт игры и цель тренировок.';
    }
  } catch {
    // An incomplete contact value must not create a broken link.
  }
}
