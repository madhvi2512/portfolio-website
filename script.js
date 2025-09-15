// script.js - smooth scroll + active sidebar highlight
document.addEventListener('DOMContentLoaded', () => {
  // smooth scroll for sidebar links
  document.querySelectorAll('.sidebar a').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 28,
        behavior: 'smooth'
      });
    });
  });

  // active link on scroll using IntersectionObserver
  const sections = Array.from(document.querySelectorAll('section'));
  const links = Array.from(document.querySelectorAll('.sidebar a'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
      }
    });
  }, { root: null, rootMargin: '-30% 0px -50% 0px', threshold: 0 });

  sections.forEach(s => observer.observe(s));
});
