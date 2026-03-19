const DESKTOP_SMALL_MAX = 1439;
const desktopSmallMedia = window.matchMedia(`(max-width: ${DESKTOP_SMALL_MAX}px)`);

function initDesktopSmallMenu() {
  const header = document.querySelector('.main-header');
  const button = document.querySelector('.main-header__menu-button');
  const nav = document.querySelector('#site-nav');

  if (!header || !button || !nav) {
    return;
  }

  const closeMenu = () => {
    header.classList.remove('main-header--menu-open');
    button.setAttribute('aria-expanded', 'false');
    const label = button.querySelector('.visually-hidden');
    if (label) {
      label.textContent = 'Открыть меню';
    }
  };

  const openMenu = () => {
    header.classList.add('main-header--menu-open');
    button.setAttribute('aria-expanded', 'true');
    const label = button.querySelector('.visually-hidden');
    if (label) {
      label.textContent = 'Закрыть меню';
    }
  };

  const toggleMenu = () => {
    if (!desktopSmallMedia.matches) {
      return;
    }

    if (header.classList.contains('main-header--menu-open')) {
      closeMenu();
      return;
    }

    openMenu();
  };

  button.addEventListener('click', toggleMenu);

  desktopSmallMedia.addEventListener('change', () => {
    closeMenu();
  });
}

initDesktopSmallMenu();
