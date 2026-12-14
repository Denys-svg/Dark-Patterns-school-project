// Sdílené interakce navigace a vzdělávací simulace.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.querySelector('.sr-only').textContent = isOpen ? 'Otevřít navigaci' : 'Zavřít navigaci';
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.querySelector('.sr-only').textContent = 'Otevřít navigaci';
      navigation.classList.remove('is-open');
    }
  });
}

const manageButton = document.querySelector('.cookie-manage');
const settingsPanel = document.querySelector('#cookie-settings');

if (manageButton && settingsPanel) {
  manageButton.addEventListener('click', () => {
    const isOpen = manageButton.getAttribute('aria-expanded') === 'true';
    manageButton.setAttribute('aria-expanded', String(!isOpen));
    manageButton.querySelector('span').textContent = isOpen ? '＋' : '−';
    settingsPanel.hidden = isOpen;
  });
}

const resultPanel = document.querySelector('[data-result]');
const resultTitle = document.querySelector('[data-result-title]');
const resultText = document.querySelector('[data-result-text]');

function showChoice(choice) {
  if (!resultPanel || !resultTitle || !resultText) return;
  const copy = {
    accept: ['Přijato. A ještě něco navíc.', 'Velké tlačítko získalo kliknutí. V téhle maketě se ale nic neukládá — jen jsme si ukázali, jak snadno může barva a velikost ovlivnit volbu.'],
    reject: ['Odmítnuto. Internet to přežil.', 'Našli jste možnost odmítnutí, i když byla schovaná a tvářila se jako horší volba. Tady za odmítnutí žádný trest nepřijde.'],
    save: ['Předvolby uložené (jen jako).', 'Otevřeli jste nastavení a mohli změnit předem zapnuté volby. V tomto školním příkladu se vaše nastavení nikam neukládá.']
  }[choice];
  resultTitle.textContent = copy[0];
  resultText.textContent = copy[1];
  resultPanel.hidden = false;
  resultPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

document.querySelectorAll('[data-choice]').forEach((button) => {
  button.addEventListener('click', () => showChoice(button.dataset.choice));
});

document.querySelector('[data-reset]')?.addEventListener('click', () => {
  if (resultPanel) resultPanel.hidden = true;
  document.querySelectorAll('[data-setting]').forEach((input) => { input.checked = true; });
  if (settingsPanel) settingsPanel.hidden = true;
  if (manageButton) {
    manageButton.setAttribute('aria-expanded', 'false');
    manageButton.querySelector('span').textContent = '＋';
  }
  document.querySelector('#ukazka')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

document.querySelectorAll('[data-fake-terms]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const note = document.querySelector('#fake-terms-note');
    if (note) note.hidden = !note.hidden;
  });
});

// Odpočet je pouze divadelní: jeho konec nabídku ani možnost volby neodstraní.
const countdown = document.querySelector('[data-countdown]');
const urgencyResult = document.querySelector('[data-urgency-result]');
const urgencyTitle = document.querySelector('[data-urgency-title]');
const urgencyText = document.querySelector('[data-urgency-text]');
let urgencyInterval;
let secondsLeft = 120;

function renderCountdown() {
  if (!countdown) return;
  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');
  countdown.textContent = `${minutes}:${seconds}`;
}

function startCountdown() {
  if (!countdown || urgencyInterval) return;
  urgencyInterval = window.setInterval(() => {
    secondsLeft = Math.max(0, secondsLeft - 1);
    renderCountdown();
    if (secondsLeft === 0) {
      window.clearInterval(urgencyInterval);
      urgencyInterval = undefined;
      const expiredNotice = document.querySelector('[data-expired]');
      if (expiredNotice) expiredNotice.hidden = false;
    }
  }, 1000);
}

function showUrgencyChoice(choice) {
  if (!urgencyResult || !urgencyTitle || !urgencyText) return;
  urgencyTitle.textContent = choice === 'act' ? 'Kliknutí zaznamenáno — nákup neproběhl.' : 'Rozhodnutí může počkat.';
  urgencyText.textContent = choice === 'act'
    ? 'Výrazné tlačítko a odpočet měly vyvolat rychlou reakci. Tohle je pouze simulace: nic nekupujete a žádné údaje nezadáváte.'
    : 'Dobrá volba. Nabídka zůstala na stránce a nic vám neuteklo. V této simulaci jsou odpočet i údaj o posledních kusech vymyšlené.';
  urgencyResult.hidden = false;
  urgencyResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

if (countdown) {
  renderCountdown();
  startCountdown();
  document.querySelectorAll('[data-urgency-choice]').forEach((button) => {
    button.addEventListener('click', () => showUrgencyChoice(button.dataset.urgencyChoice));
  });
  document.querySelector('[data-urgency-reset]')?.addEventListener('click', () => {
    secondsLeft = 120;
    renderCountdown();
    const expiredNotice = document.querySelector('[data-expired]');
    if (expiredNotice) expiredNotice.hidden = true;
    startCountdown();
    if (urgencyResult) urgencyResult.hidden = true;
    document.querySelector('#ukazka')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}
