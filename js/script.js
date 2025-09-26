// * mobile menu
const burgerBtn = document.querySelector('.burger-menu__btn')
const burgerIcon = document.querySelector('.burger-menu__icon')
const menuLinks = document.querySelectorAll('.menu__link').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('menu--open')
    burgerIcon.classList.remove('burger-menu__icon-active')
  })
})
const navbar = document.querySelector('.navbar__content')
burgerBtn.addEventListener('click', function () {
  burgerIcon.classList.toggle('burger-menu__icon-active')
  navbar.classList.toggle('menu--open')
})

// *accordion
const accordionTitles = document.querySelectorAll('[data-name="accordion-title"]')
accordionTitles.forEach(item => {
  item.addEventListener('click', function () {
    this.nextElementSibling.classList.toggle('hidden')
  })
})
