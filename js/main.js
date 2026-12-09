const swiper = new Swiper(".hero-swiper", {
  loop: true,
  speed: 700,
  grabCursor: true,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

AOS.init({
  duration: 700,
  easing: "ease-out-cubic",
  once: true,
  offset: 40,
});

const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const chrome = document.querySelector(".site-chrome");

const syncChrome = () => {
  if (!chrome) return;
  document.documentElement.style.setProperty("--chrome-h", `${chrome.offsetHeight}px`);
};

syncChrome();
window.addEventListener("resize", syncChrome);

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

void swiper;
