/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
       navToggle = document.getElementById('nav-toggle'),
       navClose = document.getElementById('nav-close') ;

if(navToggle){
   navToggle.addEventListener('click', () =>{
      navMenu.classList.add('show-menu')
   })
}

if(navClose){
   navClose.addEventListener('click', () =>{
      navMenu.classList.remove('show-menu')
   })
}
/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link');

const linkAction = () =>{
   const navMenu = document.getElementById('nav-menu');
   navMenu.classList.remove('show-menu');
}
navLink.forEach(n => n.addEventListener('click', linkAction))    

/*=============== SHADOW HEADER ===============*/
const shadowHeader = () =>{
   const header = document.getElementById('header');
   this.scrollY >= 50 ? header.classList.add('shadow-header')
                       : header.classList.remove('shadow-header');
}
window.addEventListener('scroll', shadowHeader)

/*=============== SWIPER FAVORITES ===============*/ 
const swiperFavorite = new Swiper('.favorites__swiper',{
   loop: true,
   slidesPerView: 'auto',
   centeredSlides: 'auto',
   grabCursor: true
})

/*=============== SHOW SCROLL UP ===============*/ 
const scrollUp = () =>{
   const scrollUp = document.getElementById('scroll-up');
   this.scrollY >= 400 ? scrollUp.classList.add('show-scroll')
      : scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]');

const scrollActive = () =>{
   const scrollDown = window.scrollY

   sections.forEach(current =>{
      const sectionHeight = current.offsetHeight,
            sectionTop = current.offsetTop - 58,
            sectionId = current.getAttribute('id'),
            sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')
            if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight){
               sectionsClass.classList.add('active-link')
            }else{
               sectionsClass.classList.remove('active-link')
            }
   })
}
window.addEventListener('scroll', scrollActive)

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr= ScrollReveal({
   origin: 'top',
   distance: '60px',
   duration: 2500,
   delay: 300,
   reset:true
})
sr.reveal(`.home__data, .favorites__container, .care__container, .products__container, .contact__container, .footer__container`)
sr.reveal(`.home__data`)
sr.reveal(`.home__circle, .home__img`, {delay: 600,scale:.5})
sr.reveal(`.home__chips-1, .home__chips-2, .home__chips-1`, {delay: 1000,interval:100})
sr.reveal(`.home__leaf`, {delay: 1200})
sr.reveal(`.home__tomato-1, .home__tomato-2`, {delay: 1400,interval:100})
sr.reveal(`.home__meat`, {delay: 1600})
sr.reveal(`.home__buttons`, {delay: 1800})
sr.reveal(`.favorites__data`, {origin: 'left'})
sr.reveal(`.favorites__swiper`, {origin: 'right'})
sr.reveal(`.care__img`, {origin: 'left'})
sr.reveal(`.care__list`, {origin: 'right'})
sr.reveal(`.products__card`, {interval: 100})
sr.reveal(`.products__crab, .products__hamburger, .products__cheese`, {delay: 1000,interval:100})
sr.reveal(`.contact__data`, {origin: 'left'})
sr.reveal(`.contact__img`, {origin: 'right'})
sr.reveal(`.contact__shrimp, .contact__carb, .contact__meat`, {delay: 1000,interval:100})
sr.reveal(`.footer__content`, {interval: 100})
sr.reveal(`.scrollup`, {delay: 1000,origin: 'right'})
sr.reveal(`.care__img`, {origin: 'left'})
sr.reveal(`.care__list`, {origin: 'right'})      
