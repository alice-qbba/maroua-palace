// Menu : fond au défilement + bouton mobile
const nav = document.getElementById('nav');
const menu = document.getElementById('menu');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60));
document.getElementById('burger').addEventListener('click', () => menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

// Préparation du titre : lettre par lettre
const hero = document.getElementById('heroText');
const title = document.getElementById('title');
const text = title.textContent;
title.setAttribute('aria-label', text);
title.innerHTML = '';
[...text].forEach((ch, i) => {
  const s = document.createElement('span');
  s.className = 'letter';
  s.setAttribute('aria-hidden', 'true');
  s.textContent = ch === ' ' ? '\u00A0' : ch;
  s.style.transitionDelay = (i * 0.09) + 's';
  title.appendChild(s);
});

// Accueil : les photos défilent vite, puis "Maroua Palace" apparaît et reste
const slides = document.querySelectorAll('.slide');
const PAUSE_PHOTO = 900;   // temps par photo en millisecondes (plus petit = plus rapide)
let n = 0;
slides[0].classList.add('active');

const defilement = setInterval(() => {
  if (n < slides.length - 1) {
    slides[n].classList.remove('active');
    n++;
    slides[n].classList.add('active');
  } else {
    clearInterval(defilement);
    setTimeout(() => hero.classList.add('show'), 600);
  }
}, PAUSE_PHOTO);