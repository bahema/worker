        const slides = document.querySelector('.slides');
        const slide = document.querySelectorAll('.slide');
        const prev = document.querySelector('.prev');
        const next = document.querySelector('.next');
        const dots = document.querySelectorAll('.dot');
        const toggleModeButton = document.querySelector('.toggle-mode');
        const body = document.body;

        let currentIndex = 0;

        function updateSlider(index) {
            slides.style.transform = `translateX(-${index * 100}%)`;
            dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
        }

        function showNextSlide() {
            currentIndex = (currentIndex + 1) % slide.length;
            updateSlider(currentIndex);
        }

        function showPrevSlide() {
            currentIndex = (currentIndex - 1 + slide.length) % slide.length;
            updateSlider(currentIndex);
        }

        next.addEventListener('click', showNextSlide);
        prev.addEventListener('click', showPrevSlide);

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentIndex = index;
                updateSlider(currentIndex);
            });
        });

        setInterval(showNextSlide, 5000);

        function showNone(){
            let firstEvent=document.querySelector('.header-left');
            firstEvent.style.display='none';
         }
          function showDiv(){
            let closeEvent=document.querySelector('.header-left')
            closeEvent.style.display='block';
        }