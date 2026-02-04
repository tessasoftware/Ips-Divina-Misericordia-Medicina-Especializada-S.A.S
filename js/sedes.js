document.addEventListener('DOMContentLoaded', function() {
    // Animación al hacer scroll
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observar todos los items de sedes
    document.querySelectorAll('.sede-item').forEach(item => {
        observer.observe(item);
    });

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
