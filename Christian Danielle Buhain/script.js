document.addEventListener('DOMContentLoaded', function() {
  const galleryCards = document.querySelectorAll('.gallery-card');
  galleryCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    card.classList.add('visible');
  });
});
