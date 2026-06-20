const navbar = document.getElementById("navbar");
const menu = document.getElementById("menu");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

function toggleMenu() {
  menu.classList.toggle("active");
}

document.querySelectorAll("ul li a").forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.remove("active");
  });
});