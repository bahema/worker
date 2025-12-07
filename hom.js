const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');
const nextButton = document.querySelector('.next-button');
const backButton = document.querySelector('.back-button');
const indicatorsContainer = document.querySelector('.indicators');
const captions = document.querySelectorAll('.caption');

let currentIndex = 0;
let autoScroll;
const slideCount = slides.length;

// Generate indicators
slides.forEach((_, index) => {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  if (index === 0) dot.classList.add('active');
  dot.setAttribute('data-index', index);
  indicatorsContainer.appendChild(dot);
});

// Activate a slide and its caption
function activateSlide(index) {
  slider.style.transform = `translateX(-${index * 100}%)`;

  captions.forEach((caption, i) => {
    caption.classList.remove('active');
    if (i === index) caption.classList.add('active');
  });

  updateActiveDot();
}

// Update active dot
function updateActiveDot() {
  document.querySelectorAll('.dot').forEach(dot => {
    dot.classList.remove('active');
  });
  document.querySelector(`.dot[data-index="${currentIndex}"]`).classList.add('active');
}

// Move to the next slide
function moveToNextSlide() {
  currentIndex = (currentIndex + 1) % slideCount;
  activateSlide(currentIndex);
}

// Move to the previous slide
function moveToPreviousSlide() {
  currentIndex = (currentIndex - 1 + slideCount) % slideCount;
  activateSlide(currentIndex);
}

// Start auto-scrolling
function startAutoScroll() {
  autoScroll = setInterval(moveToNextSlide, 4000);
}

// Stop auto-scrolling
function stopAutoScroll() {
  clearInterval(autoScroll);
}

// Event listeners for buttons
nextButton.addEventListener('click', () => {
  stopAutoScroll();
  moveToNextSlide();
  startAutoScroll();
});

backButton.addEventListener('click', () => {
  stopAutoScroll();
  moveToPreviousSlide();
  startAutoScroll();
});

// Event listeners for hover
slider.addEventListener('mouseenter', stopAutoScroll);
slider.addEventListener('mouseleave', startAutoScroll);

// Event listeners for indicators
document.querySelectorAll('.dot').forEach(dot => {
  dot.addEventListener('click', (e) => {
    stopAutoScroll();
    currentIndex = parseInt(e.target.getAttribute('data-index'));
    activateSlide(currentIndex);
    startAutoScroll();
  });
});

// Keyboard navigation
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') {
    stopAutoScroll();
    moveToNextSlide();
    startAutoScroll();
  } else if (e.key === 'ArrowLeft') {
    stopAutoScroll();
    moveToPreviousSlide();
    startAutoScroll();
  }
});

// Start the slider
startAutoScroll();
activateSlide(currentIndex);
function showNone(){
  let firstEvent=document.querySelector('.header-left');
  firstEvent.style.display='none';
}
function showDiv(){
  let closeEvent=document.querySelector('.header-left')
  closeEvent.style.display='block';
}