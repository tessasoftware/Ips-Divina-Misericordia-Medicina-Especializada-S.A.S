/**
 * Sistema de animaciones de entrada al hacer scroll
 * Aplica animaciones cuando los elementos entran en el viewport
 */

document.addEventListener('DOMContentLoaded', function() {
    // Configuración del observer
    const observerOptions = {
        threshold: 0.15, // Se activa cuando el 15% del elemento es visible
        rootMargin: '0px 0px -80px 0px' // Margen inferior para activar antes
    };

    // Crear el observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                // Agregar clase 'animated' para activar la animación
                entry.target.classList.add('animated');
                
                // Para stagger animations, activar el contenedor
                if (entry.target.classList.contains('animate-stagger')) {
                    entry.target.classList.add('animated');
                }
                
                // Mejor rendimiento: dejar de observar después de animar
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Función para inicializar animaciones
    function initScrollAnimations() {
        // Observar todos los elementos con clases de animación
        const animatedElements = document.querySelectorAll([
            '.animate-fade-up',
            '.animate-fade-left',
            '.animate-fade-right',
            '.animate-fade',
            '.animate-scale',
            '.animate-stagger'
        ].join(', '));

        animatedElements.forEach(element => {
            // Solo observar si aún no tiene la clase animated
            if (!element.classList.contains('animated')) {
                observer.observe(element);
            }
        });
    }

    // Inicializar inmediatamente
    initScrollAnimations();

    // Re-inicializar después de un pequeño delay por si hay contenido dinámico
    setTimeout(initScrollAnimations, 500);
});
