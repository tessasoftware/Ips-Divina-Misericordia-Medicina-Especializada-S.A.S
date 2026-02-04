// Función para enviar el formulario PQRS por correo
function enviarPQRS(event) {
    event.preventDefault();
    
    // Obtener los valores del formulario
    const form = document.getElementById('pqrsForm');
    const formData = new FormData(form);
    
    const tipoPQRS = formData.get('tipoPQRS');
    const nombre = formData.get('nombre');
    const documento = formData.get('documento');
    const email = formData.get('email');
    const telefono = formData.get('telefono');
    const asunto = formData.get('asunto');
    const mensaje = formData.get('mensaje');
    
    // Mapear el tipo de PQRS
    const tiposPQRS = {
        'Peticion': 'Petición',
        'Queja': 'Queja',
        'Reclamo': 'Reclamo',
        'Sugerencia': 'Sugerencia'
    };
    
    // Construir el cuerpo del correo
    const cuerpoCorreo = `
NUEVA PQRS RECIBIDA

Tipo de PQRS: ${tiposPQRS[tipoPQRS] || tipoPQRS}
Nombre Completo: ${nombre}
Número de Documento: ${documento}
Correo Electrónico: ${email}
Teléfono: ${telefono}
Asunto: ${asunto}

Mensaje:
${mensaje}

---
Este correo fue enviado desde el formulario de PQRS de la página web.
Fecha: ${new Date().toLocaleString('es-CO')}
    `.trim();
    
    // Crear el enlace mailto
    const correoDestino = 'ipsdivininamisericordia@gmail.com';
    const asuntoCorreo = `PQRS - ${tiposPQRS[tipoPQRS] || tipoPQRS}: ${asunto}`;
    const mailtoLink = `mailto:${correoDestino}?subject=${encodeURIComponent(asuntoCorreo)}&body=${encodeURIComponent(cuerpoCorreo)}`;
    
    // Abrir el cliente de correo
    window.location.href = mailtoLink;
    
    // Mostrar mensaje de confirmación
    mostrarMensajeExito();
    
    return false;
}

// Función para mostrar mensaje de éxito
function mostrarMensajeExito() {
    // Crear elemento de mensaje
    const mensajeDiv = document.createElement('div');
    mensajeDiv.className = 'lineas-form-success-message';
    mensajeDiv.innerHTML = `
        <div class="lineas-success-content">
            <i class="fas fa-check-circle"></i>
            <h3>¡Formulario enviado correctamente!</h3>
            <p>Se ha abierto tu cliente de correo electrónico. Por favor, revisa y envía el correo para completar el proceso.</p>
            <p class="lineas-success-note">Si no se abrió tu cliente de correo, copia la información y envíala manualmente a: <strong>ipsdivininamisericordia@gmail.com</strong></p>
        </div>
    `;
    
    // Insertar el mensaje antes del formulario
    const formWrapper = document.querySelector('.lineas-pqrs-form-wrapper');
    formWrapper.insertBefore(mensajeDiv, formWrapper.firstChild);
    
    // Hacer scroll al mensaje
    mensajeDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Remover el mensaje después de 10 segundos
    setTimeout(() => {
        mensajeDiv.style.opacity = '0';
        mensajeDiv.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            mensajeDiv.remove();
        }, 300);
    }, 10000);
}

// Validación en tiempo real
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('pqrsForm');
    if (form) {
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validarCampo(input);
            });
            
            input.addEventListener('input', function() {
                if (input.classList.contains('error')) {
                    validarCampo(input);
                }
            });
        });
    }
});

function validarCampo(campo) {
    const valor = campo.value.trim();
    const esRequerido = campo.hasAttribute('required');
    
    // Remover clases de error previas
    campo.classList.remove('error');
    const errorMsg = campo.parentElement.querySelector('.error-message');
    if (errorMsg) {
        errorMsg.remove();
    }
    
    // Validar campo requerido
    if (esRequerido && !valor) {
        mostrarError(campo, 'Este campo es obligatorio');
        return false;
    }
    
    // Validar email
    if (campo.type === 'email' && valor) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(valor)) {
            mostrarError(campo, 'Ingrese un correo electrónico válido');
            return false;
        }
    }
    
    return true;
}

function mostrarError(campo, mensaje) {
    campo.classList.add('error');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = mensaje;
    campo.parentElement.appendChild(errorDiv);
}
