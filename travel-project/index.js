const humburgerBtn = document.querySelector(".humburger-menu");
console.log(humburgerBtn);
humburgerBtn.addEventListener("click", () => {
  let nav = document.querySelector("nav");
  console.log(nav);
  let sociallinks = document.querySelector(".header-social-media-links");
  console.log(sociallinks);

  nav.classList.toggle("active");
  sociallinks.classList.toggle("active");
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

const cards = document.querySelectorAll(".card");
cards.forEach((card) => observer.observe(card));

// // form
// const form = document.querySelector("form");
// form.addEventListener("submit", (e) => {
//   e.preventDefault(); // stop page reload
//   // your submit code here
//   const submitBtn = document.querySelector('input[type="submit"]');
//   let name = document.querySelector('input[type="text"]');
//   let email = document.querySelector('input[type="email"]');
//   let popup = document.querySelector(".popup");
//   console.log(submitBtn);
//   console.log(name);
//   console.log(email);
//   if (name.value.trim() === "") {
//     alert("enter the name");
//   } else if (email.value.trim() === "") {
//     alert("enter the email");
//   } else {
//     setTimeout(() => {
//       popup.classList.toggle("active");
//     }, 2000);
//   }
// });

  // Get all nav links
window.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll("nav ul li a");

  navLinks.forEach(link => {
    const href = link.getAttribute("href").split("/").pop(); // handles ../ paths
    if (href === currentPage) {
      link.classList.add("active");
    }
  });
});
