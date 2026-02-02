// const toggleBtn = document.getElementById('theme-toggle');
// const body = document.documentElement;

// // Check for saved user preference
// const currentTheme = localStorage.getItem('theme');
// if (currentTheme) {
//     body.setAttribute('data-theme', currentTheme);
// }

// toggleBtn.addEventListener('click', () => {
//     let theme = body.getAttribute('data-theme');
    
//     if (theme === 'dark') {
//         body.setAttribute('data-theme', 'light');
//         localStorage.setItem('theme', 'light');
//     } else {
//         body.setAttribute('data-theme', 'dark');
//         localStorage.setItem('theme', 'dark');
//     }
// });

document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle Logic
    const toggleBtn = document.getElementById('theme-toggle');
    const body = document.documentElement;

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const isDark = body.getAttribute('data-theme') === 'dark';
            body.setAttribute('data-theme', isDark ? 'light' : 'dark');
            localStorage.setItem('theme', isDark ? 'light' : 'dark');
        });
    }

    // 2. Gmail Redirect Logic
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const emailTo = "adityadiya91@gmail.com"; // Change to your email
            const nameInput = contactForm.querySelector('input[type="text"]');
            const messageInput = contactForm.querySelector('textarea');

            if (nameInput && messageInput) {
                const name = nameInput.value;
                const message = messageInput.value;
                const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
                const bodyText = encodeURIComponent(`Hi, my name is ${name}.\n\n${message}`);

                const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailTo}&su=${subject}&body=${bodyText}`;

                window.open(gmailUrl, '_blank');
            }
        });
    }
});