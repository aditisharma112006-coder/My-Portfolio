
 // Project panels: open from the selected-work rows, close from panel button or Escape.
const projectRows = document.querySelectorAll('.project-row');
const projectPanels = document.querySelectorAll('.project-panel');

function openPanel(id) {
  const panel = document.getElementById(id);
  if (!panel) return;

  projectPanels.forEach(p => {
    p.classList.remove('open');
    p.setAttribute('aria-hidden', 'true');
  });

  panel.classList.add('open');
  panel.setAttribute('aria-hidden', 'false');
  document.body.classList.add('panel-open');
  panel.querySelector('.panel-close')?.focus();
}

function closePanels() {
  projectPanels.forEach(p => {
    p.classList.remove('open');
    p.setAttribute('aria-hidden', 'true');
  });
  document.body.classList.remove('panel-open');
}

projectRows.forEach(row =>
  row.addEventListener('click', () => openPanel(row.dataset.panel))
);

document.querySelectorAll('.panel-close').forEach(btn =>
  btn.addEventListener('click', closePanels)
);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closePanels();
});

// Fade/slide reveal as content enters the viewport.
const revealTargets = document.querySelectorAll(
  '.section-label, .project-row, .sketchbook h2, .sketch-card, .skills-card, .about-left h2, .about-text, .now-playing, .about-photo, .contact h2, .contact-link'
);

revealTargets.forEach(el => el.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  revealTargets.forEach(el => observer.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('in-view'));
}
