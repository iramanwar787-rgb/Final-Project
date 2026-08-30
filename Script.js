document.addEventListener('DOMContentLoaded', () => {

    // 1. Responsive Mobile Navigation Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // 2. Extra Feature: Dark/Light Mode Theme Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            themeToggleBtn.textContent = '🌙';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeToggleBtn.textContent = '☀️';
        }
    });

    // 3. Extra Feature: Project Category Filter Buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 4. Contact Form Validation and Submission
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const formStatus = document.getElementById('form-status');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
        formStatus.textContent = '';

        if (nameInput.value.trim() === '') {
            nameInput.nextElementSibling.textContent = 'Name is required.';
            isValid = false;
        }

        if (!emailInput.value.match(emailPattern)) {
            emailInput.nextElementSibling.textContent = 'Enter a valid email address.';
            isValid = false;
        }

        if (messageInput.value.trim() === '') {
            messageInput.nextElementSibling.textContent = 'Message field cannot be empty.';
            isValid = false;
        }

        if (isValid) {
            formStatus.style.color = '#10b981';
            formStatus.textContent = 'Success! Your message has been sent.';
            contactForm.reset();
        }
    });
});