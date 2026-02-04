// Pantalla de carga: fondo blanco + bolita azul que “respira” — se oculta al terminar de cargar
(function () {
    var overlay = document.getElementById('carga-inicio');
    if (!overlay) return;
    document.body.style.overflow = 'hidden';

    function ocultar() {
        overlay.classList.add('oculto');
        document.body.style.overflow = '';
    }
    if (document.readyState === 'complete') ocultar();
    else window.addEventListener('load', ocultar);
    setTimeout(ocultar, 15000);
})();

// Navbar scroll
const navbar = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
});

// Menú hamburguesa móvil
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Cerrar menú al hacer clic en un enlace
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// Carrusel logic
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let timer;

function showSlides() {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slideIndex++;
    if (slideIndex > slides.length) slideIndex = 1;
    slides[slideIndex-1].classList.add('active');
    dots[slideIndex-1].classList.add('active');
    timer = setTimeout(showSlides, 5000); 
}

function currentSlide(n) {
    clearTimeout(timer);
    slideIndex = n;
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[slideIndex].classList.add('active');
    dots[slideIndex].classList.add('active');
    timer = setTimeout(showSlides, 5000);
}
showSlides();

// Counter Impact
function animateCounterImpact(element, target, duration = 2000) {
    let startTimestamp = null;
    
    // Verificar si el elemento tiene un "+" después (para el caso de "40+")
    const parentElement = element.parentElement; // El h3
    const parentText = parentElement ? parentElement.textContent.trim() : '';
    const hasPlus = parentText.endsWith('+');
    
    // Determinar formato: si es >= 1000, convertir a "k"
    const isK = target >= 1000;
    const finalTarget = isK ? Math.floor(target / 1000) : target;
    const suffix = isK ? 'k' : '';
    
    function step(timestamp) {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        
        // Usar easing para una animación más suave (ease-out cubic)
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        let value = Math.floor(easedProgress * finalTarget);
        
        // Asegurar que siempre muestre al menos 1 si está animando (excepto al inicio)
        if (progress > 0.05 && value === 0) {
            value = 1;
        }
        
        // Actualizar solo el contenido del span
        element.textContent = value + suffix;
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            // Asegurar que el valor final sea exacto
            element.textContent = finalTarget + suffix;
        }
    }
    window.requestAnimationFrame(step);
}

// Contador de impacto - se activa cuando la sección aparece en el viewport
const impactBar = document.querySelector('.impact-bar');
if (impactBar) {
    let counterAnimationTriggered = false;
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counterAnimationTriggered) {
                counterAnimationTriggered = true;
                
                // Pequeño delay para que la animación sea más visible
                setTimeout(() => {
                    const counters = document.querySelectorAll('.contador-impacto');
                    counters.forEach((c, index) => {
                        const target = parseInt(c.getAttribute('data-target'));
                        // Stagger la animación de cada contador ligeramente
                        setTimeout(() => {
                            animateCounterImpact(c, target, 2500);
                        }, index * 150);
                    });
                }, 200);
            }
        });
    }, {
        threshold: 0.2, // Se activa cuando el 20% de la sección es visible
        rootMargin: '0px 0px -50px 0px' // Empieza un poco antes de que entre completamente
    });
    
    counterObserver.observe(impactBar);
}

// Init Animations on Load
window.addEventListener('load', () => {
    // Botón WhatsApp flotante - aparece al hacer scroll
    const whatsappFloat = document.querySelector('.whatsapp-float');
    if (whatsappFloat) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                whatsappFloat.classList.add('show');
            } else {
                whatsappFloat.classList.remove('show');
            }
        });
    }
});

// Animación GSAP Flow Path - Solo cuando la sección sea visible
const flujoSection = document.querySelector("#flujo-ips");
if (flujoSection) {
    const path = document.querySelector("#path-flujo");
    let animationTriggered = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animationTriggered) {
                animationTriggered = true;
                if (path) {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length, opacity: 1 });
        const tl = gsap.timeline();
        tl.to(path, { strokeDashoffset: 0, duration: 4, ease: "none" });
        document.querySelectorAll(".step").forEach((step, i) => {
            tl.to(step, { opacity: 1, duration: 0.3, onStart: () => step.classList.add('active') }, i * 0.7);
        });
                }
            }
        });
    }, {
        threshold: 0.3 // Se activa cuando el 30% de la sección es visible
    });

    observer.observe(flujoSection);
}