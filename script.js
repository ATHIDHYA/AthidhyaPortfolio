// ===============================
// 🌙 THEME TOGGLE (Light / Dark)
// ===============================
const themeToggle = document.createElement('i');
themeToggle.className = 'bx bx-moon';
themeToggle.id = 'theme-toggle';
document.querySelector('nav').appendChild(themeToggle);

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  themeToggle.classList.toggle('bx-sun');
});

// ===============================
// 📱 MOBILE MENU TOGGLE
// ===============================
const menu = document.querySelector('#menu');
const links = document.querySelector('.links');

menu.addEventListener('click', () => {
  links.classList.toggle('active');
});

// ===============================
// ✨ SCROLL REVEAL ANIMATION
// ===============================
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    } else {
      entry.target.classList.remove('show');
    }
  });
});

const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));

// ===============================
// 🔗 SMOOTH SCROLL FOR NAV LINKS
// ===============================
document.querySelectorAll('nav ul a').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 50,
        behavior: 'smooth',
      });
    }
  });
});
