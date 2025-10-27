// FOR NAVBAR
let navbar = document.querySelector('.header .navbar');

document.querySelector('#menu-btn').onclick = () =>{
    navbar.classList.toggle('active');
    loginForm.classList.remove('active');
}


// FOR LOGIN FORM
let loginForm = document.querySelector('.login-form');

document.querySelector('#login-btn').onclick = () =>{
    loginForm.classList.toggle('active');
    navbar.classList.remove('active');
}

window.onscroll = () =>{
    navbar.classList.remove('active');
    loginForm.classList.remove('active');
}


// FOR PRELOADER
const preoader = document.querySelector("[data-peraload]");

window.addEventListener("load", function () {
    preoader.classList.add("loaded");
    document.body.classList.add("loader");
});


// FOR SWIPER
var swiper = new Swiper(".review-slider",{
    spaceBetween: 20,
    centeredSlides: true,
    grabCursor: true,
    autoplay:{
        delay: 7500,
        disableOnInteraction: false,
    },
    loop: true,
    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        991: {
            slidesPerView: 3,
        },
    }
})