let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

if (menuIcon) {
  menuIcon.onclick = () => {
    menuIcon.classList.toggle("fa-bars");
    menuIcon.classList.toggle("fa-xmark");
    navbar.classList.toggle("active");
  };
}

let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
  let top = window.scrollY;

  sections.forEach((sec) => {
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((link) => link.classList.remove("active"));
      const activeLink = document.querySelector(`header nav a[href="#${id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });

  let header = document.querySelector("header");
  if (header) header.classList.toggle("sticky", top > 100);

  // --- mobil menyuni scrollda xavfsizcha yopish ---
  if (navbar && menuIcon && navbar.classList.contains("active")) {
    navbar.classList.remove("active");
    // iconni fa-xmark dan fa-bars ga qaytarish
    menuIcon.classList.remove("fa-xmark");
    menuIcon.classList.add("fa-bars");
  }
};
ScrollReveal({
   reset: true,
   distance: '80px',
   duration: 2000,
});

ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .servise-continer, .portfolio-box,.contact form', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1 ,.about-img', { origin: 'left' });
ScrollReveal().reveal('.home-content p,.about-content', { origin: 'right' });


const typed = new Typed('.multiple-text', {
  strings: ['Frontend Developer!', 'Student Litech Academy'],
  typeSpeed: 100,   // harf yozilish tezligi (ms)
  backSpeed: 50,    // harf o‘chirilish tezligi (ms)
  backDelay: 1500,  // matn o‘chishdan oldin kutish vaqti (ms)
  loop: true         // matn doimiy aylansin
});
