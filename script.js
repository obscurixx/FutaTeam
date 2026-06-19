(function () {
  const cards = document.querySelectorAll('.player-card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    card.style.transition = `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  cards.forEach((card) => observer.observe(card));

  const videoSection = document.querySelector('.video-wrap');
  if (videoSection) {
    videoSection.style.opacity = '0';
    videoSection.style.transform = 'scale(0.97)';
    videoSection.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'scale(1)';
            videoObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    videoObserver.observe(videoSection);
  }
})();
