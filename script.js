const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const visual = document.querySelector('.hero-visual');
window.addEventListener('mousemove', (event) => {
  if (!visual || window.innerWidth < 900) return;
  const x = (event.clientX / window.innerWidth - 0.5) * 12;
  const y = (event.clientY / window.innerHeight - 0.5) * 12;
  visual.style.transform = `translate(${x}px, ${y}px)`;
});
