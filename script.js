const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        document.querySelectorAll('.skill-item').forEach(item => {
          const pct = item.getAttribute('data-pct');
          const bar = item.querySelector('.bar-fill');
          if (bar) setTimeout(() => { bar.style.width = pct + '%'; }, 200);
        });
        skillObserver.disconnect();
      }
    });
  }, { threshold: 0.2 });
  const sg = document.getElementById('skills-grid');
  if (sg) skillObserver.observe(sg);
