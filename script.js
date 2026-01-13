// Scroll animations
const slides = document.querySelectorAll(".slide-up, .slide-left, .slide-right");
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("slide-show");
    }
  });
},{threshold:0.2});

slides.forEach(slide => observer.observe(slide));

// Hero background slider
const hero = document.querySelector(".hero");
const images = [
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
  "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a",
  "https://images.unsplash.com/photo-1556761175-4b46a572b786"
];

let index = 0;
setInterval(()=>{
  hero.style.backgroundImage =
  `linear-gradient(135deg, rgba(29,78,216,0.85), rgba(203,213,225,0.4)), url(${images[index]})`;
  index = (index + 1) % images.length;
}, 4000);
