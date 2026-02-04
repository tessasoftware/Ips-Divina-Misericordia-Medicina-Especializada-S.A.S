// Manejo del despliegue de descripciones
document.addEventListener('DOMContentLoaded', function() {
    const especialidadesItems = document.querySelectorAll('.especialidad-item');
    
    especialidadesItems.forEach(item => {
        const header = item.querySelector('.especialidad-header');
        
        header.addEventListener('click', function() {
            // Cerrar otros items abiertos en la misma categoría (opcional)
            const categoria = item.closest('.categoria-especialidad');
            const otrosItems = categoria.querySelectorAll('.especialidad-item.active');
            
            otrosItems.forEach(otroItem => {
                if (otroItem !== item) {
                    otroItem.classList.remove('active');
                }
            });
            
            // Toggle del item actual
            item.classList.toggle('active');
        });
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
