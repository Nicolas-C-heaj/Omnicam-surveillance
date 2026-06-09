"use strict";
const cards = document.querySelectorAll('.card');
const overlay = document.getElementById('overlay');
let activeCard = null;
cards.forEach(card => {
    card.addEventListener('click', () => {
        card.classList.add('expanded');
        overlay.classList.add('active');
        activeCard = card;

        const audio = card.querySelector('audio');
        if (audio) {
            audio.currentTime = 0;
            audio.play();
        }
      });
    });
    overlay.addEventListener('click', closeCard);
    function closeCard() {
      if (!activeCard) return;

      const audio = activeCard.querySelector('audio');
      if (audio) {
          audio.pause();
          audio.currentTime = 0;
      }
      activeCard.classList.remove('expanded');
      overlay.classList.remove('active');
      activeCard = null;
};