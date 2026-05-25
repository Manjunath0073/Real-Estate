const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

menuToggle.addEventListener('click', () => {

    mobileMenu.classList.toggle('active');

});


/* =========================================
   CLOSE MENU ON DESKTOP RESIZE
========================================= */

window.addEventListener('resize', () => {

    if(window.innerWidth > 992){

        mobileMenu.classList.remove('active');

    }

});