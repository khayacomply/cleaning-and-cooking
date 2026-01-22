// main.js

// Smooth scroll for internal links (optional)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Optional: Add animation on scroll (if needed later)
// You can expand this with Intersection Observer or AOS.js if desired.

console.log("✅ Fresh & Flavours website loaded with local assets!");