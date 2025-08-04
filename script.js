
///////CAROUSEL
const track = document.querySelector('.carousel-track');
const leftBtn = document.querySelector('.carousel-arrow.left');
const rightBtn = document.querySelector('.carousel-arrow.right');
const productCards = document.querySelectorAll('.product-card');

let currentIndex = 0;

function getCardWidth() {
  return productCards[0].offsetWidth + 16;
}

function getVisibleCards() {
  const wrapperWidth = document.querySelector('.carousel-wrapper').offsetWidth;
  return Math.round(wrapperWidth / getCardWidth());
}

function updateCarousel() {
  const cardWidth = getCardWidth();
  const totalCards = productCards.length;
  const visibleCards = getVisibleCards();

  const maxIndex = Math.max(0, Math.ceil(totalCards / visibleCards) - 1) * visibleCards;
  const finalIndex = Math.min(currentIndex, maxIndex);
  const translateX = -finalIndex * cardWidth;

  track.style.transform = `translateX(${translateX}px)`;

  leftBtn.disabled = finalIndex === 0;
  rightBtn.disabled = finalIndex + visibleCards >= totalCards;
}

leftBtn.addEventListener('click', () => {
  const visibleCards = getVisibleCards();
  currentIndex = Math.max(currentIndex - visibleCards, 0);
  updateCarousel();
});

rightBtn.addEventListener('click', () => {
  const visibleCards = getVisibleCards();
  const totalCards = productCards.length;
  const maxIndex = totalCards - visibleCards;
  currentIndex = Math.min(currentIndex + visibleCards, maxIndex);
  updateCarousel();
});

window.addEventListener('resize', () => {
  currentIndex = 0;
  updateCarousel();
});

updateCarousel();





///////COUNTDOWN
function startCountdown(targetDate) {
  const daySpan = document.getElementById('days');
  const hourSpan = document.getElementById('hours');
  const minuteSpan = document.getElementById('minutes');
  const secondSpan = document.getElementById('seconds');

  function updateCountdown() {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
      daySpan.textContent = "00";
      hourSpan.textContent = "00";
      minuteSpan.textContent = "00";
      secondSpan.textContent = "00";
      clearInterval(interval);
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daySpan.textContent = String(days).padStart(2, '0');
    hourSpan.textContent = String(hours).padStart(2, '0');
    minuteSpan.textContent = String(minutes).padStart(2, '0');
    secondSpan.textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  const interval = setInterval(updateCountdown, 1000);
}

const promoDeadline = new Date("2025-08-06T00:00:00");
startCountdown(promoDeadline);
