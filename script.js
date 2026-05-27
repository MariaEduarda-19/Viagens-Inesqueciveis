
const menuMobile = document.querySelector('.menu-mobile');
const navLinks = document.querySelector('.nav-links');

menuMobile.addEventListener('click', () => {
  navLinks.classList.toggle('ativo');
});

window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.15)';
  } else {
    navbar.style.backgroundColor = '#ffffff';
    navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
  }
});
const corpoPagina = document.body;

corpoPagina.style.backgroundImage = "url('viagem1.png')";

corpoPagina.style.backgroundSize = "cover";
corpoPagina.style.backgroundPosition = "center";
