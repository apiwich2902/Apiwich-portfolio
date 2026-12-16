const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.topbar nav');
menuButton?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    projects.forEach(project => {
      project.classList.toggle('hidden', category !== 'all' && project.dataset.category !== category);
    });
  });
});

// Subtle pointer glow on desktop
const glow = document.querySelector('.cursor-glow');
if (window.matchMedia('(pointer:fine)').matches && glow) {
  document.addEventListener('pointermove', event => {
    glow.style.transform = `translate(${event.clientX - 100}px, ${event.clientY - 100}px)`;
  });
}
