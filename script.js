document.addEventListener("DOMContentLoaded", function () {
let slideIndex = 0;
const slides = document.querySelector(".slides");
const totalSlides = document.querySelectorAll(".slides img").length;
console.log(slides);
//console.log(totalSlides);

function updateSlide() {
    //console.log("upDate");
    slides.style.transform = `translateX(-${slideIndex * 100}%)`;
    
}

function nextSlide() {
    slideIndex = (slideIndex + 1) % totalSlides; 
    //console.log("next");
    updateSlide();
    
}

function prevSlide() {
    slideIndex = (slideIndex - 1 + totalSlides) % totalSlides;
    console.log("prev"); 
    updateSlide();
   
}

setInterval(nextSlide, 3000); 
});
