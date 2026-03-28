// ==============================
// Career Tutorial - app.js
// ==============================

// --- Page Load Fade In ---
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    requestAnimationFrame(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    });
});

// --- Mobile Menu ---
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// --- Smooth Scroll ---
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href.startsWith('#')) return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const offset = document.getElementById('header').offsetHeight + 10;
            window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
        }
    });
});

// --- Header Scroll Effect ---
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.pageYOffset > 50);
});

// --- Active Nav on Scroll ---
window.addEventListener('scroll', () => {
    let current = '';
    document.querySelectorAll('section[id]').forEach(section => {
        if (window.pageYOffset >= section.offsetTop - 120) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// --- Back to Top Button ---
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.pageYOffset > 400);
});
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// --- Scroll Animations ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('show');
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.note-card, .notice-card, .info-card, .founder-card, .result-card')
    .forEach(el => { el.classList.add('scroll-animate'); observer.observe(el); });

// --- Notes Class Filter Tabs ---
const classTabs = document.querySelectorAll('.class-tab');
const noteCards = document.querySelectorAll('.note-card');

classTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        classTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const selectedClass = tab.getAttribute('data-class');
        noteCards.forEach(card => {
            if (selectedClass === 'all') {
                card.classList.remove('hidden');
            } else {
                const cardClasses = card.getAttribute('data-class') || '';
                card.classList.toggle('hidden', !cardClasses.includes(selectedClass));
            }
        });
    });
});

// --- Notify Me Modal ---
function notifyMe(subject) {
    document.getElementById('modalTitle').textContent = `${subject} Notes — Coming Soon!`;
    document.getElementById('modalMsg').textContent = 
        `${subject} notes will be uploaded shortly. Follow us on Instagram or join our WhatsApp to get notified the moment they go live!`;
    document.getElementById('notifyModal').classList.add('open');
}

function closeModal() {
    document.getElementById('notifyModal').classList.remove('open');
}

// Close modal on overlay click
document.getElementById('notifyModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('notifyModal')) closeModal();
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// --- Contact Form ---
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Build WhatsApp message
    const waText = `Hello Career Tutorial!\n\nName: ${name}\nPhone: ${phone}\nEnquiry: ${subject}\nMessage: ${message}`;
    const waURL = `https://wa.me/919027022193?text=${encodeURIComponent(waText)}`;

    // Open WhatsApp with prefilled message
    window.open(waURL, '_blank');

    // Show success
    const btn = contactForm.querySelector('.btn-submit');
    const original = btn.innerHTML;
    btn.innerHTML = '✅ Message Sent via WhatsApp!';
    btn.style.background = '#25d366';
    setTimeout(() => { btn.innerHTML = original; btn.style.background = ''; }, 3000);
    contactForm.reset();
});

// --- Ticker pause on hover ---
const ticker = document.querySelector('.ticker');
if (ticker) {
    ticker.addEventListener('mouseenter', () => ticker.style.animationPlayState = 'paused');
    ticker.addEventListener('mouseleave', () => ticker.style.animationPlayState = 'running');
}
