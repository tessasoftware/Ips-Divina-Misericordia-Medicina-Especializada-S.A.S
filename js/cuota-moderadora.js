// Contador animado para valores monetarios
document.addEventListener('DOMContentLoaded', function() {
    // Función para formatear números con puntos como separadores de miles
    function formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }

    // Función para animar el contador
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const startTime = performance.now();
        const isSubsidiado = element.classList.contains('cuota-tope-value');

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Usar easing function para una animación más suave
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(start + (target - start) * easeOutQuart);

            // Formatear el número con puntos
            const formatted = formatNumber(current);
            
            // Actualizar el texto del elemento
            if (isSubsidiado) {
                element.textContent = '$' + formatted;
            } else {
                element.textContent = '$ ' + formatted;
            }

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                // Asegurar que el valor final sea exacto
                const finalFormatted = formatNumber(target);
                if (isSubsidiado) {
                    element.textContent = '$' + finalFormatted;
                } else {
                    element.textContent = '$ ' + finalFormatted;
                }
            }
        }

        requestAnimationFrame(updateCounter);
    }

    // Función para verificar si un elemento está en el viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        ) || (
            rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
            rect.bottom > 0 &&
            rect.left < (window.innerWidth || document.documentElement.clientWidth) &&
            rect.right > 0
        );
    }

    // Obtener todos los elementos con contador
    const counterElements = document.querySelectorAll('.counter-number');
    
    // Objeto para rastrear qué contadores ya se han animado
    const animatedCounters = new Set();

    // Función para iniciar animación cuando el elemento entra en viewport
    function checkAndAnimate() {
        counterElements.forEach(element => {
            // Verificar si el elemento no ha sido animado y está en el viewport
            if (!animatedCounters.has(element) && isInViewport(element)) {
                const targetValue = parseInt(element.getAttribute('data-value'));
                
                if (!isNaN(targetValue)) {
                    animatedCounters.add(element);
                    // Pequeño delay para mejor efecto visual cuando múltiples elementos aparecen
                    setTimeout(() => {
                        animateCounter(element, targetValue);
                    }, 100 * Array.from(counterElements).indexOf(element) % 3);
                }
            }
        });
    }

    // Observador de intersección para mejor rendimiento
    const observerOptions = {
        root: null,
        rootMargin: '50px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animatedCounters.has(entry.target)) {
                const targetValue = parseInt(entry.target.getAttribute('data-value'));
                
                if (!isNaN(targetValue)) {
                    animatedCounters.add(entry.target);
                    setTimeout(() => {
                        animateCounter(entry.target, targetValue);
                    }, 100);
                }
            }
        });
    }, observerOptions);

    // Observar cada elemento con contador
    counterElements.forEach(element => {
        observer.observe(element);
    });

    // Fallback: también verificar en scroll por si el IntersectionObserver no está disponible
    window.addEventListener('scroll', checkAndAnimate);
    
    // Verificar inicialmente
    checkAndAnimate();
});
