

const portNav = document.getElementById('port-nav');
window.addEventListener('scroll', () => {
  portNav.classList.toggle('scrolled', window.scrollY > 60);
});


const hamburger = document.getElementById('port-hamburger');
const mobileMenu = document.getElementById('port-mobile-menu');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}


const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

reveals.forEach(el => revealObserver.observe(el));

document.querySelectorAll('.port-hero .reveal').forEach(el => {
  setTimeout(() => el.classList.add('visible'), 100);
});