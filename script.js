const menuButtons = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const reservationForm = document.getElementById('reservation-form');
const contactForm = document.getElementById('contact-form');
const year = document.getElementById('year');

menuButtons.forEach((button) => {
  button.addEventListener('click', () => {
    menuButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.dataset.filter;

    menuCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.style.display = matches ? 'block' : 'none';
    });
  });
});

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

reservationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Reservation request submitted successfully! We will contact you shortly.');
  reservationForm.reset();
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Your message has been sent successfully!');
  contactForm.reset();
});

year.textContent = new Date().getFullYear();
