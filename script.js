// ===== NAVBAR TOGGLE =====
const menu = document.querySelector('#menu');
const navLinks = document.querySelector('.links');

menu.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  menu.classList.toggle('bx-x'); // change icon to X
});


// ===== TYPEWRITER EFFECT =====
const texts = ["Web Developer", "Open Source Contributor", "System Programmer"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {
  if (count === texts.length) count = 0;
  currentText = texts[count];
  letter = currentText.slice(0, ++index);

  const typingSpan = document.querySelector(".typing");
  if (typingSpan) typingSpan.textContent = letter;

  if (letter.length === currentText.length) {
    count++;
    index = 0;
    setTimeout(type, 1000);
  } else {
    setTimeout(type, 150);
  }
})();


// ===== SCROLL REVEAL ANIMATION =====
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
});

sections.forEach(section => {
  section.classList.add('hidden');
  observer.observe(section);
});


// ===== CONTACT FORM ALERT =====
const form = document.querySelector('form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('✅ Thank you for contacting me! I will get back to you soon.');
    form.reset();
  });
}


// ===== LIGHT / DARK MODE TOGGLE =====
const toggle = document.createElement('i');
toggle.className = 'bx bx-moon';
toggle.id = 'theme-toggle';
document.querySelector('nav').appendChild(toggle);

toggle.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  toggle.classList.toggle('bx-sun');
});
