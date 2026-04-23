// Header Scroll Effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Intersection Observer for Reveal Animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

// Smooth Scrolling for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Simulated Real-time Data for Risk Index
const riskValue = document.querySelector('#risk .value');
if (riskValue) {
    setInterval(() => {
        let current = parseFloat(riskValue.innerText);
        let change = (Math.random() - 0.5) * 0.2;
        riskValue.innerText = (current + change).toFixed(1);
    }, 3000);
}

// Console Welcome Message
console.log('%cK-VALUEUP INTELLIGENCE', 'color: #00f2ff; font-size: 20px; font-weight: bold;');
console.log('2026 KOSPI 6000 Era is Coming.');
