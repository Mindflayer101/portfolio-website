// Mobile menu toggle
const btn = document.querySelector('.menu-btn');
const links = document.querySelector('.links');

btn.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});

// Close the menu after tapping a link
links.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    links.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  })
);

// Highlight the nav link for the section in view
const navLinks = [...links.querySelectorAll('a:not(.cta-link)')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l =>
        l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id)
      );
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

document.querySelectorAll('main section[id]').forEach(s => observer.observe(s));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
