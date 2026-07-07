// Reading progress rule
const progressRule = document.getElementById('progressRule');
function updateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressRule.style.width = pct + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Reveal spreads on scroll
const spreads = document.querySelectorAll('.spread');
if ('IntersectionObserver' in window && spreads.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  spreads.forEach(spread => observer.observe(spread));
} else {
  // Fallback: show everything immediately
  spreads.forEach(spread => spread.classList.add('in-view'));
}
