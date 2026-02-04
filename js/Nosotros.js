// JavaScript específico para la página Nosotros

// Función para animar contadores
function animateCounterImpact(element, target, duration = 2000) {
    let startTimestamp = null;
    
    function step(timestamp) {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * target);
        
        // Formatear número con separadores de miles para números >= 1000
        if (target >= 1000) {
            element.textContent = value.toLocaleString('es-CO');
        } else {
            element.textContent = value;
        }
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            // Al finalizar, asegurar el valor final
            if (target >= 1000) {
                element.textContent = target.toLocaleString('es-CO');
            } else {
                element.textContent = target;
            }
        }
    }
    window.requestAnimationFrame(step);
}

// Inicializar animaciones cuando la página carga
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página Nosotros cargada');
    
    // Animar contadores cuando la sección de impacto sea visible
    const impactBar = document.querySelector('.impact-bar');
    if (impactBar) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counters = document.querySelectorAll('.contador-impacto');
                    counters.forEach(counter => {
                        const target = parseInt(counter.getAttribute('data-target'));
                        if (target && counter.textContent === '0') {
                            animateCounterImpact(counter, target);
                        }
                    });
                    observer.unobserve(entry.target); // Solo ejecutar una vez
                }
            });
        }, {
            threshold: 0.3
        });
        
        observer.observe(impactBar);
    }
    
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
