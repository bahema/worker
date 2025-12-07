   const prevButton = document.querySelector('.slider-button.prev'); 
    const nextButton = document.querySelector('.slider-button.next'); 
    const cardContainer = document.querySelector('.card-container'); 
    const cards = document.querySelectorAll('.card'); 
    const pagination = document.querySelector('.pagination'); 
 
    let currentIndex = 0; 
    let autoplayInterval; 
    const totalCards = cards.length; 
    const visibleCards = Math.floor(document.querySelector('.slider').offsetWidth / 
(cards[0].offsetWidth + 16)); 
 
    // Add pagination dots 
    for (let i = 0; i < totalCards - visibleCards + 1; i++) { 
      const dot = document.createElement('div'); 
      dot.classList.add('dot'); 
      if (i === 0) dot.classList.add('active'); 
      pagination.appendChild(dot); 
    } 
 
    const dots = document.querySelectorAll('.dot'); 
 
    const updateSliderPosition = () => { 
      const cardWidth = cards[0].offsetWidth; 
      const gap = parseInt(getComputedStyle(cardContainer).gap) || 0; 
      const offset = -(cardWidth + gap) * currentIndex; 
      cardContainer.style.transform = `translateX(${offset}px)`; 
      updateDots(); 
    }; 
 
    const updateDots = () => { 
      dots.forEach(dot => dot.classList.remove('active')); 
      if (dots[currentIndex]) dots[currentIndex].classList.add('active'); 
    }; 
 
    const nextSlide = () => { 
      if (currentIndex < totalCards - visibleCards) { 
        currentIndex++; 
      } else { 
        currentIndex = 0; 
      } 
      updateSliderPosition(); 
    }; 
 
    const prevSlide = () => { 
      if (currentIndex > 0) { 
        currentIndex--; 
      } else { 
        currentIndex = totalCards - visibleCards; 
      } 
      updateSliderPosition(); 
    }; 
 
    const startAutoplay = () => { 
      autoplayInterval = setInterval(nextSlide, 3000); 
    }; 
 
    const stopAutoplay = () => { 
      clearInterval(autoplayInterval); 
    }; 
 
    nextButton.addEventListener('click', nextSlide); 
prevButton.addEventListener('click', prevSlide); 
dots.forEach((dot, index) => dot.addEventListener('click', () => { 
currentIndex = index; 
updateSliderPosition(); 
})); 
cardContainer.addEventListener('mouseenter', stopAutoplay); 
cardContainer.addEventListener('mouseleave', startAutoplay); 
// Initialize autoplay 
startAutoplay(); 
function showNone(){
  let firstEvent=document.querySelector('.header-left');
  firstEvent.style.display='none';
}
function showDiv(){
  let closeEvent=document.querySelector('.header-left')
  closeEvent.style.display='block';
}