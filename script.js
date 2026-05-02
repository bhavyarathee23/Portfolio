// Initialize AOS (Animate on Scroll)
AOS.init({
    duration: 1000,
    offset: 100,
});

// Typing Effect
const typed = new Typed('.typing', {
    strings: ['CSE Student', 'Web Developer', 'Tech Enthusiast', 'Problem Solver'],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
});

// Project Filtering Logic
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Change active button
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');

        // Filter projects
        const filter = btn.getAttribute('data-filter');
        projectCards.forEach(card => {
            if (filter === 'all' || card.classList.contains(filter)) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Mobile Navbar Toggle (Optional functionality)
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
burger.addEventListener('click', () => {
    nav.classList.toggle('nav-active');
});