// Mobile Menu Toggle
document.querySelector('.navbar-toggler').addEventListener('click', function(){
  this.classList.toggle('active');
  document.querySelector('.menu-content').classList.toggle('hidden');
});

// Close menu when clicking on nav links (mobile)
document.querySelectorAll('.menu-content a').forEach(function(item){
  item.addEventListener('click', function(){
    const toggler = document.querySelector('.navbar-toggler');
    const menu = document.querySelector('.menu-content');
    if (toggler) toggler.classList.remove('active');
    if (menu) menu.classList.add('hidden');
  });
});

// Initialize AOS (Animate On Scroll)
AOS.init({
  offset: 120,
  delay: 0,
  duration: 1000,
  easing: 'ease',
  once: false,
  mirror: false,
  anchorPlacement: 'top-bottom'
});

// Smooth scroll navigation
const navButtons = document.querySelectorAll('.nav-link');

navButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    const targetSectionId = button.dataset.target;
    const targetSection = document.getElementById(targetSectionId);

    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
