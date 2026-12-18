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


// Hero background: play both uploaded motorsport clips in sequence, then repeat.
const heroVideo = document.querySelector('.hero-video');
if (heroVideo) {
  const heroClips = ['videos/hero-01.mp4', 'videos/hero-02.mp4'];
  let currentHeroClip = 0;
  heroVideo.muted = true;
  heroVideo.loop = false;
  heroVideo.playsInline = true;
  heroVideo.addEventListener('ended', () => {
    currentHeroClip = (currentHeroClip + 1) % heroClips.length;
    heroVideo.src = heroClips[currentHeroClip];
    heroVideo.load();
    const playPromise = heroVideo.play();
    if (playPromise) playPromise.catch(() => {});
  });
  const playPromise = heroVideo.play();
  if (playPromise) playPromise.catch(() => {});
}
