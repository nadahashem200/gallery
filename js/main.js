
  document.addEventListener('DOMContentLoaded', function() {

    // Selecting elements
    const carousel = document.getElementById('carousel');
    const nextBtn = document.querySelector('.button-next');
    const prevBtn = document.querySelector('.button-prev');
    let slides = document.querySelectorAll('.slide');
    let fallout = document.getElementById('fallout-gallery');
    const caption = document.getElementById('slide-caption');
  
    // Show carousel and buttons, hide fallback gallery
    carousel.style.display = 'block';
    prevBtn.style.display = 'block';
    nextBtn.style.display = 'block';
    fallout.style.display = 'none';
  
    let currentIndex = 0;
    let autoSlide;
    let autoSlideDelay = 5000;
    let resumeTimeout;
  
    // Show the first slide
    showSlide(currentIndex);
  
    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.style.opacity = i === index ? "1" : "0";
      });
  
      const currentSlideElement = slides[index];
      const currentImage = currentSlideElement.querySelector('img');
      const altText = currentImage.getAttribute('alt');
      caption.textContent = altText;
    }
  
    // Styling captions
    caption.style.textAlign = 'center';
    caption.style.marginTop = '10px';
    caption.style.color = '#4A5568';
    caption.style.fontSize = '16px';
    caption.style.padding = '5px';
  


    function startAutoSlide() {
      autoSlide = setInterval(function() {
        currentIndex++;
        if (currentIndex >= slides.length) currentIndex = 0;
        showSlide(currentIndex);
      }, autoSlideDelay);
    }
  
    
    function stopAutoSlide() {
      clearInterval(autoSlide);
      clearTimeout(resumeTimeout);
      resumeTimeout = setTimeout(startAutoSlide, 7000);
    }
  
    startAutoSlide();
  
    // Next slide button
    nextBtn.addEventListener('click', nextSlide);
    function nextSlide() {
      stopAutoSlide();
      currentIndex++;
      if (currentIndex >= slides.length) currentIndex = 0;
      showSlide(currentIndex);
    }
  
    // Previous slide button
    prevBtn.addEventListener('click', prevSlide);
    function prevSlide() {
      stopAutoSlide();
      currentIndex--;
      if (currentIndex < 0) currentIndex = slides.length - 1;
      showSlide(currentIndex);
    }
  
    // "See More" replacement text
    const seeMore = document.querySelector('.see-more');
    seeMore.addEventListener('click', replaceText);
    function replaceText(e) {
      seeMore.innerHTML = `and connect with nature in ways you never imagined. Whether you're seeking thrilling outdoor adventures, cultural experiences, or peaceful moments in nature, 
      Canada offers something for everyone. Every visit promises new discoveries and unforgettable experiences that will stay with you long after you leave.`;
      seeMore.style.color = ' #1C3B2E';
      seeMore.style.fontWeight = 'normal';
      seeMore.style.fontSize = '18px';
    }
  
  });