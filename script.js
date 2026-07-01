// ============================
// YEAR
// ============================
document.getElementById('year').textContent = new Date().getFullYear();
 
// ============================
// MOBILE NAV TOGGLE
// ============================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
 
menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});
 
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
});
 
// ============================
// ACTIVE NAV LINK ON SCROLL
// ============================
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');
 
function setActiveLink(){
  let current = sections[0].id;
  const offset = 140;
  sections.forEach(sec => {
    const top = sec.offsetTop - offset;
    if (window.scrollY >= top) current = sec.id;
  });
  navItems.forEach(item => {
    item.classList.toggle('active', item.getAttribute('href') === `#${current}`);
  });
}
window.addEventListener('scroll', setActiveLink);
setActiveLink();
 
// ============================
// SCROLL REVEAL (IntersectionObserver)
// ============================
const revealEls = document.querySelectorAll('.fade-up');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
 
revealEls.forEach(el => revealObserver.observe(el));
 
// ============================
// SKILL BAR FILL ON VIEW
// ============================
const skillFills = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      const level = entry.target.getAttribute('data-level');
      entry.target.style.width = level + '%';
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
 
skillFills.forEach(el => skillObserver.observe(el));
 
// ============================
// STAT COUNTER ANIMATION
// ============================
const statNums = document.querySelectorAll('.stat-num');
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      animateCount(entry.target);
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
 
statNums.forEach(el => statObserver.observe(el));
 
function animateCount(el){
  const target = parseInt(el.getAttribute('data-count'), 10);
  const duration = 1100;
  const start = performance.now();
 
  function tick(now){
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
 
// ============================
// TERMINAL TYPED LINE
// ============================
const typedLine = document.getElementById('typedLine');
const phrases = ['"learning"', '"building"', '"open to opportunities"'];
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;
 
function typeLoop(){
  const current = phrases[phraseIndex];
 
  if (!deleting){
    charIndex++;
    typedLine.textContent = current.slice(0, charIndex);
    if (charIndex === current.length){
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    charIndex--;
    typedLine.textContent = current.slice(0, charIndex);
    if (charIndex === 0){
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, deleting ? 35 : 65);
}
typeLoop();
 
// ============================
// CURSOR GLOW (desktop only)
// ============================
const cursorGlow = document.getElementById('cursorGlow');
if (window.matchMedia('(pointer: fine)').matches){
  window.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  });
}
 
// ============================
// BACK TO TOP BUTTON
// ============================
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  toTop.classList.toggle('show', window.scrollY > 500);
});
toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
 
// ============================
// CONTACT FORM (front-end only demo)
// ============================
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
 
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
 
  formStatus.textContent = `Thanks${name ? ', ' + name : ''} — message ready to send. Connect a backend or mailto to deliver it.`;
  contactForm.reset();
 
  setTimeout(() => { formStatus.textContent = ''; }, 6000);
});