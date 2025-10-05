
// hamburger Menu
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");
const navbar = document.getElementById("navbar");
const navBox = document.querySelector(".navmainBox");
const navSection = document.querySelector(".navbarSection");

hamburger.addEventListener("click", () => {
  menu.classList.add("active");
});

closeBtn.addEventListener("click", () => {
  menu.classList.remove("active");
});

// Scroll Effect
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
    navBox.style.border = "1px solid transparent";
    navBox.style.padding = "0 20px";
    navSection.style.padding = "11px 0";
  } else {
    navbar.classList.remove("scrolled");
    navBox.style.border = "1px solid #303846";
    navBox.style.padding = "15px 20px";
    navSection.style.padding = "20px 0";
  }
});




// Projects Slider
const swiper = new Swiper(".profileSwiper", {
  autoplay: {
    delay: 2000,  
    disableOnInteraction: true,
  },
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,
  speed: 600,

  // Responsive breakpoints
  breakpoints: {
    350: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    992: {
      slidesPerView: 3,
    },
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

AOS.init({
    duration: 1000,  
    once: true,     
  });