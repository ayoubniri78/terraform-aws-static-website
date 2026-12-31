
const themeButton = document.getElementById('themeButton');

// Load saved theme
const savedTheme = localStorage.getItem('portfolio-theme');

if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
    themeButton.textContent = '🌙';
}

// Toggle theme
themeButton.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');

    const isLight = document.body.classList.contains('light-theme');

    themeButton.textContent = isLight ? '🌙' : '☀️';

    localStorage.setItem(
        'portfolio-theme',
        isLight ? 'light' : 'dark'
    );
});

// Animate cards on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll('.feature-card, .arch-step').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all 0.6s ease';

    observer.observe(element);
});

// Animation state
const style = document.createElement('style');

style.textContent = `
    .visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;

document.head.appendChild(style);

console.log('🚀 Ayoub NIRI Portfolio loaded successfully!');
console.log('Built with AWS S3 + CloudFront + Terraform');
