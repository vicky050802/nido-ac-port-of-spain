// 1. Mobile Menu Toggle
const mobileBtn = document.getElementById('mobile-menu-btn');
const mainNav = document.getElementById('main-nav');

mobileBtn.addEventListener('click', () => {
  mainNav.classList.toggle('active');
});

// 2. Interactive Schedule Tabs (Terms, Camps, Tours)
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

function activateTab(tabName) {
  tabButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.target === tabName);
  });
  tabPanels.forEach(panel => {
    panel.classList.toggle('active', panel.id === `panel-${tabName}`);
  });
}

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => activateTab(btn.dataset.target));
});

// Allow dropdown links under "Schedules" to also switch the active tab
document.querySelectorAll('[data-tab]').forEach(link => {
  link.addEventListener('click', () => activateTab(link.dataset.tab));
});

// 3. Multi-Language Translator (EN / ES / FR)
const langSelect = document.getElementById('lang-select');
let currentLang = 'en';

const formMessages = {
  en: 'Thank you! Your player registration inquiry has been recorded.',
  es: '¡Gracias! Tu solicitud de registro de jugador ha sido registrada.',
  fr: 'Merci ! Votre demande d\'inscription de joueur a bien été enregistrée.'
};

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  const translatableEls = document.querySelectorAll('[data-en][data-es][data-fr]');
  translatableEls.forEach((el) => {
    el.textContent = el.dataset[lang];
  });

  const placeholderEls = document.querySelectorAll('[data-en-placeholder]');
  placeholderEls.forEach((input) => {
    const key = `${lang}Placeholder`;
    if (input.dataset[key]) {
      input.placeholder = input.dataset[key];
    }
  });
}

if (langSelect) {
  langSelect.addEventListener('change', (e) => {
    setLanguage(e.target.value);
  });
}

// 4. Join the Club Form Practice Handler
const joinForm = document.getElementById('join-form');
const feedback = document.getElementById('form-feedback');

joinForm.addEventListener('submit', async(e) => {
  e.preventDefault(); // Prevents page reload
  
  const formData = new FormData(joinForm);
  const body = new URLSearchParams(formData).toString();

try {
  const response = await fetch('/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body
  });

  if (response.ok) {
    feedback.textContent = formMessages[currentLang] || formMessages['en'];
    joinForm.reset();
  } else {
    feedback.textContent = 'There was a problem submitting the form. Please try again.';
  }
} catch (error) {
  feedback.textContent = 'Network error. Please check your connection and try again.';
}
});