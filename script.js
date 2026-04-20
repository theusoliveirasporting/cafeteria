// Gestão de Scroll e Interatividade
let lastScrollTop = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const winHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / winHeight) * 100;

    // 1. Barra de Progresso
    const progressBar = document.querySelector('.scroll-progress');
    if (progressBar) progressBar.style.width = scrollPercent + "%";

    // 2. Estilo do Header (Scrolled)
    if (scrollTop > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // 3. Smart-Hide Navbar (Apenas Mobile < 768px)
    if (window.innerWidth <= 768) {
        // Se descer mais de 100px, esconde. Se subir, mostra.
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            header.classList.add('header-hidden');
        } else {
            header.classList.remove('header-hidden');
        }
    } else {
        header.classList.remove('header-hidden');
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, { passive: true });

// Menu Mobile Toggle Deluxe
const navToggle = document.querySelector('.nav-toggle');
const navbar = document.querySelector('.navbar');

if (navToggle && navbar) {
    const toggleMenu = () => {
        const isActive = navbar.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        
        if (isActive) {
            icon.className = 'fas fa-times';
            document.body.style.overflow = 'hidden'; 
        } else {
            icon.className = 'fas fa-bars';
            document.body.style.overflow = '';
        }
    };

    navToggle.addEventListener('click', toggleMenu);

    // Fechar ao clicar em links (Mobile Repair)
    navbar.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (navbar.classList.contains('active')) {
                setTimeout(() => {
                    navbar.classList.remove('active');
                    navToggle.querySelector('i').className = 'fas fa-bars';
                    document.body.style.overflow = '';
                }, 150);
            }
        });
    });
}

// Intersection Observer para Revelação Suave
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

// Filtragem de Tabs do Menu
const tabBtns = document.querySelectorAll('.tab-btn');
const menuCards = document.querySelectorAll('.menu-card');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-category');
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        menuCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                if (card.getAttribute('data-category') === category) {
                    card.style.display = 'grid';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            }, 300);
        });
    });
});

// Lightbox Imersivo
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');
const zoomImages = document.querySelectorAll('.menu-card img, .galeria-item img, .narrativa-img img, .citacao-autor img');

zoomImages.forEach(img => {
    img.addEventListener('click', (e) => {
        e.stopPropagation();
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

const closeLightbox = () => {
    lightbox.classList.remove('active');
    if (!navbar.classList.contains('active')) document.body.style.overflow = '';
};

if (lightbox) {
    lightbox.addEventListener('click', (e) => { if (e.target !== lightboxImg) closeLightbox(); });
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
}

// Feedback Tátil Mobile
document.querySelectorAll('.botao-link, .nav-toggle, .tab-btn').forEach(el => {
    el.addEventListener('touchstart', () => { el.style.transform = 'scale(0.96)'; });
    el.addEventListener('touchend', () => { el.style.transform = ''; });
});