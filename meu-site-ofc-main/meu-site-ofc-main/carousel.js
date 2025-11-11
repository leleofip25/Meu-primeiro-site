document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.querySelector('.carousel');
    const slides = carousel.querySelectorAll('.carousel-slide');
    const prevButton = carousel.querySelector('.carousel-prev');
    const nextButton = carousel.querySelector('.carousel-next');
    const dots = carousel.querySelector('.carousel-dots');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    
    // Criar os pontos indicadores
    slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.classList.add('carousel-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dots.appendChild(dot);
    });
    
    // Atualizar slides
    function updateSlides() {
        slides.forEach((slide, index) => {
            slide.style.transform = `translateX(${100 * (index - currentSlide)}%)`;
        });
        
        // Atualizar pontos indicadores
        const dotButtons = dots.querySelectorAll('.carousel-dot');
        dotButtons.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }
    
    // Ir para slide específico
    function goToSlide(n) {
        currentSlide = (n + slideCount) % slideCount;
        updateSlides();
    }
    
    // Próximo slide
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }
    
    // Slide anterior
    function prevSlide() {
        goToSlide(currentSlide - 1);
    }
    
    // Event listeners para os botões
    prevButton.addEventListener('click', prevSlide);
    nextButton.addEventListener('click', nextSlide);
    
    // Autoplay
    let autoplayInterval = setInterval(nextSlide, 5000);
    
    // Pausar autoplay quando o mouse estiver sobre o carrossel
    carousel.addEventListener('mouseenter', () => {
        clearInterval(autoplayInterval);
    });
    
    // Retomar autoplay quando o mouse sair do carrossel
    carousel.addEventListener('mouseleave', () => {
        autoplayInterval = setInterval(nextSlide, 5000);
    });
    
    // Inicializar o primeiro slide
    updateSlides();
});