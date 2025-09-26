// Progress bar counter
let progress = document.querySelector(".progress");
let percentText = document.querySelector(".progress-percent");
let count = 0;
/**
 * Starts an interval that increments a progress bar and percentage text until it reaches 100%.
 * Once complete, clears the interval and fades out the preloader element after a short delay.
 *
 * @type {number} interval - The interval ID for clearing the interval later.
 */
let interval = setInterval(() => {
  if (count >= 100) {
    clearInterval(interval);
    // fade out after completion
    setTimeout(() => {
      document.getElementById("preloader").classList.add("hidden");
    }, 500);
  } else {
    count++;
    progress.style.width = count + "%";
    percentText.textContent = count + "%";
  }
}, 30);
document.addEventListener("DOMContentLoaded", function () {
  const hero_swiper = new Swiper('.hero-swiper', {
    // Optional parameters
    loop: true,
    
    // If we need pagination
    pagination: {
      el: ".swiper-pagination",
      dynamicBullets: true,
    },

    // Navigation arrows
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev'
    },

    // And if we need scrollbar
    scrollbar: {
      el: '.swiper-scrollbar'
    }
  })


  const testimonial_swiper = new Swiper('.testimonial-swiper', {
    loop: true,
    slidesPerView: 1,
    effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
    spaceBetween: 10,
    coverflowEffect: {
        rotate: 10,
        stretch: 0,
        depth: 30,
        modifier: 1,
        slideShadows: true,
      },
    // If we need pagination
    pagination: {
      el: ".swiper-pagination",
      dynamicBullets: true,
    },
    breakpoints: {
        640: {
          slidesPerView: 1,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 40,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 50,
        },
      },
  });
});
