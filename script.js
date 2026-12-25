function copyEmail() {
    const email = document.getElementById('email-text').innerText;
    navigator.clipboard.writeText(email).then(() => {
        const btn = document.querySelector('.copy-btn');
        const originalText = btn.innerText;
        btn.innerText = 'Скопировано!';
        setTimeout(() => { btn.innerText = originalText; }, 2000);
    });
}

function openLightbox(element) {
    const img = element.querySelector('img');
    if (img && img.style.display !== 'none' && img.src) {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    setTimeout(() => {
        if (!lightbox.classList.contains('active')) {
            document.getElementById('lightbox-img').src = '';
        }
    }, 350);
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
});
function updateCountdown() {
    const target = new Date('2027-02-14T00:00:00').getTime();
    const diff = target - Date.now();
    if (diff <= 0) return;
    document.getElementById('cd-days').innerText = Math.floor(diff / 86400000);
    document.getElementById('cd-hours').innerText = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
    document.getElementById('cd-mins').innerText = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
    document.getElementById('cd-secs').innerText = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
}
setInterval(updateCountdown, 1000);
updateCountdown();

const burgerBtn = document.getElementById('burger-btn');
const navLinks = document.getElementById('nav-links');
function closeMobileMenu() {
    if (!burgerBtn || !navLinks) return;
    navLinks.classList.remove('open');
    burgerBtn.classList.remove('active');
    
}
if (burgerBtn && navLinks) {
    burgerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = navLinks.classList.toggle('open');
        burgerBtn.classList.toggle('active', isOpen);
        
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMobileMenu));
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && e.target !== burgerBtn) closeMobileMenu();
    });
}

const sections = document.querySelectorAll('section[id], footer[id]');
const navIndicator = document.getElementById('nav-indicator');
let isManualScroll = false;
let manualTimer = null;

function setActiveNav(id) {
    document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.toggle('active-link', a.getAttribute('href') === '#' + id);
    });
    const active = document.querySelector('.nav-links a.active-link');
    if (!navIndicator) return;
    if (active && window.innerWidth > 680) {
        navIndicator.style.opacity = '1';
        navIndicator.style.width = active.offsetWidth + 'px';
        navIndicator.style.transform = `translateX(${active.offsetLeft}px)`;
    } else {
        navIndicator.style.opacity = '0';
    }
}

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        const targetId = link.getAttribute('href').substring(1);
        isManualScroll = true;
        setActiveNav(targetId);
        clearTimeout(manualTimer);
        manualTimer = setTimeout(() => { isManualScroll = false; }, 800);
    });
});

function updateNavOnScroll() {
    if (isManualScroll) return;
    let current = '';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 160) current = sec.getAttribute('id');
    });
    if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 40) {
        current = 'contacts';
    }
    setActiveNav(current);
}

window.addEventListener('scroll', updateNavOnScroll);
window.addEventListener('resize', updateNavOnScroll);
setTimeout(updateNavOnScroll, 100);
// Золотой блик за курсором на карточках (обновляется и при движении, и при скролле)
let lastMouseX = -9999, lastMouseY = -9999;
const spotlightCards = document.querySelectorAll('.timeline-card, .empty-state, .upcoming-card');

function updateSpotlights() {
    spotlightCards.forEach(card => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${lastMouseX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${lastMouseY - rect.top}px`);
    });
}

window.addEventListener('mousemove', (e) => {
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    updateSpotlights();
});
window.addEventListener('scroll', updateSpotlights, { passive: true });

// Объёмный 3D-наклон скриншота при наведении
document.querySelectorAll('.screenshot-item').forEach(item => {
    item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        item.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02)`;
    });
    item.addEventListener('mouseleave', () => {
        item.style.transform = '';
    });
});