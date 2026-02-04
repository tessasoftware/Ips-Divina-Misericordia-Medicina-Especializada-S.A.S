// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Verificar que los elementos existan antes de agregar event listeners
    const hojaVidaInput = document.getElementById('hojaVida');
    const documentosInput = document.getElementById('documentos');
    const emailConfirmacionInput = document.getElementById('emailConfirmacion');
    const formularioTrabajo = document.getElementById('formularioTrabajo');
    
    if (!hojaVidaInput || !documentosInput || !emailConfirmacionInput || !formularioTrabajo) {
        console.error('Error: No se encontraron algunos elementos del formulario');
        return;
    }
    
    // Manejo de archivos
    hojaVidaInput.addEventListener('change', function(e) {
        const fileName = e.target.files[0]?.name || 'Seleccionar archivo PDF';
        const hojaVidaText = document.getElementById('hojaVidaText');
        const hojaVidaName = document.getElementById('hojaVidaName');
        if (hojaVidaText) hojaVidaText.textContent = fileName;
        if (hojaVidaName) hojaVidaName.textContent = fileName;
    });

    documentosInput.addEventListener('change', function(e) {
        const files = Array.from(e.target.files);
        const documentosText = document.getElementById('documentosText');
        const documentosName = document.getElementById('documentosName');
        if (files.length > 0) {
            const fileNames = files.map(f => f.name).join(', ');
            if (documentosText) documentosText.textContent = `${files.length} archivo(s) seleccionado(s)`;
            if (documentosName) documentosName.textContent = fileNames;
        } else {
            if (documentosText) documentosText.textContent = 'Seleccionar archivos (opcional)';
            if (documentosName) documentosName.textContent = '';
        }
    });

    // Validación de email
    emailConfirmacionInput.addEventListener('blur', function() {
        const emailInput = document.getElementById('email');
        if (emailInput) {
            const email = emailInput.value;
            const emailConfirmacion = this.value;
            if (email !== emailConfirmacion) {
                this.setCustomValidity('Los correos electrónicos no coinciden');
            } else {
                this.setCustomValidity('');
            }
        }
    });

    // Función para mostrar alerta personalizada (debe estar dentro del DOMContentLoaded o ser global)
    window.showCustomAlert = function(title, message, type = 'success') {
        const overlay = document.getElementById('customAlert');
        const alertContent = document.getElementById('alertContent');
        const alertTitle = document.getElementById('alertTitle');
        const alertMessage = document.getElementById('alertMessage');
        const alertButton = document.getElementById('alertButton');
        
        if (!overlay || !alertContent || !alertTitle || !alertMessage || !alertButton) {
            // Si no existe el modal, usar alert nativo como fallback
            alert(title + '\n\n' + message);
            return;
        }
        
        const alertIcon = alertContent.querySelector('.custom-alert-icon i');
        
        // Configurar contenido
        alertTitle.textContent = title;
        alertMessage.textContent = message;
        
        // Configurar tipo
        alertContent.classList.remove('success', 'error', 'loading');
        alertContent.classList.add(type);
        
        if (type === 'loading') {
            if (alertIcon) alertIcon.className = 'fas fa-spinner';
            alertButton.style.display = 'none';
        } else {
            if (alertIcon) alertIcon.className = type === 'error' ? 'fas fa-times' : 'fas fa-check';
            alertButton.style.display = 'inline-block';
        }
        
        // Mostrar overlay
        overlay.classList.add('active');
        
        // Cerrar al hacer clic en el botón o fuera del modal
        alertButton.onclick = () => {
            overlay.classList.remove('active');
        };
        
        overlay.onclick = (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        };
    };

    // Inicializar EmailJS (solo si está disponible)
    if (typeof emailjs !== 'undefined') {
        emailjs.init("YOUR_PUBLIC_KEY"); // Se debe reemplazar con la clave pública de EmailJS
    }

    // Manejo del formulario
    formularioTrabajo.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Recopilar todos los datos del formulario
    const formData = new FormData(this);
    const datos = {};
    
    // Convertir FormData a objeto
    for (let [key, value] of formData.entries()) {
        if (key === 'hojaVida' || key === 'documentos') {
            continue; // Los archivos se manejan por separado
        }
        datos[key] = value;
    }
    
    // Construir el cuerpo del email en formato HTML
    let cuerpoEmail = `
        <h2 style="color: #1a4a72; border-bottom: 2px solid #1a4a72; padding-bottom: 10px;">
            NUEVA SOLICITUD DE TRABAJO - IPS DIVINA MISERICORDIA
        </h2>
        
        <h3 style="color: #1a4a72; margin-top: 30px;">INFORMACIÓN PERSONAL</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Nombres:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${datos.nombres || 'No especificado'}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Apellidos:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${datos.apellidos || 'No especificado'}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Tipo de Documento:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${datos.tipoDocumento || 'No especificado'}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Número de Documento:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${datos.numeroDocumento || 'No especificado'}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Fecha de Nacimiento:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${datos.fechaNacimiento || 'No especificado'}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Lugar de Nacimiento:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${datos.lugarNacimiento || 'No especificado'}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Estado Civil:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${datos.estadoCivil || 'No especificado'}</td></tr>
            <tr><td style="padding: 8px;"><strong>Género:</strong></td><td style="padding: 8px;">${datos.genero || 'No especificado'}</td></tr>
        </table>
        
        <h3 style="color: #1a4a72; margin-top: 30px;">INFORMACIÓN DE CONTACTO</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Dirección:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${datos.direccion || 'No especificado'}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Teléfono Fijo:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${datos.telefono || 'No especificado'}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Teléfono Celular:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${datos.celular || 'No especificado'}</td></tr>
            <tr><td style="padding: 8px;"><strong>Correo Electrónico:</strong></td><td style="padding: 8px;">${datos.email || 'No especificado'}</td></tr>
        </table>
        
        <h3 style="color: #1a4a72; margin-top: 30px;">INFORMACIÓN ACADÉMICA Y PROFESIONAL</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Profesión:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${datos.profesion || 'No especificado'}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Especialidad:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${datos.especialidad || 'No aplica'}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Universidad:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${datos.universidad || 'No especificado'}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Año de Graduación:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${datos.anoGraduacion || 'No especificado'}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Registro Profesional:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${datos.registroProfesional || 'No especificado'}</td></tr>
            <tr><td style="padding: 8px;"><strong>Experiencia Laboral:</strong></td><td style="padding: 8px;">${datos.experiencia || 'No especificado'}</td></tr>
        </table>
        
        <h3 style="color: #1a4a72; margin-top: 30px;">INFORMACIÓN ADICIONAL</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Cargo de Interés:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${datos.cargoInteres || 'No especificado'}</td></tr>
            <tr><td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Disponibilidad:</strong></td><td style="padding: 8px; border-bottom: 1px solid #eee;">${datos.disponibilidad || 'No especificado'}</td></tr>
            <tr><td style="padding: 8px;"><strong>Referencias Laborales:</strong></td><td style="padding: 8px;">${datos.referencias || 'No especificado'}</td></tr>
        </table>
        
        <p style="margin-top: 30px; color: #666; font-style: italic;">
            <strong>NOTA:</strong> Los documentos adjuntos deben ser enviados por separado o contactar al candidato directamente.
        </p>
    `;
    
    const asunto = 'Nueva Solicitud de Trabajo - ' + datos.nombres + ' ' + datos.apellidos;
    const emailDestino = 'ipsdivininamisericordia@gmail.com';
    
    // Mostrar loading
    showCustomAlert('Enviando...', 'Por favor espera mientras procesamos tu solicitud.', 'loading');
    
    // Configurar parámetros para EmailJS
    const templateParams = {
        to_email: emailDestino,
        from_name: datos.nombres + ' ' + datos.apellidos,
        from_email: datos.email,
        subject: asunto,
        message: cuerpoEmail,
        reply_to: datos.email
    };
    
    try {
        // Preparar los datos para enviar
        const formDataToSend = new FormData();
        formDataToSend.append('name', datos.nombres + ' ' + datos.apellidos);
        formDataToSend.append('email', datos.email);
        formDataToSend.append('subject', asunto);
        formDataToSend.append('message', cuerpoEmail);
        formDataToSend.append('_to', emailDestino);
        formDataToSend.append('_captcha', 'false');
        
        // Usar FormSubmit - servicio gratuito que envía correos directamente
        const formSubmitUrl = 'https://formsubmit.co/ajax/' + encodeURIComponent(emailDestino);
        
        const response = await fetch(formSubmitUrl, {
            method: 'POST',
            body: formDataToSend
        });
        
        let result;
        try {
            result = await response.json();
        } catch (e) {
            // Si la respuesta no es JSON, considerar éxito si la respuesta es OK
            if (response.ok) {
                result = { success: true };
            } else {
                throw new Error('Error en la respuesta del servidor');
            }
        }
        
        // Verificar si hay un mensaje de error de activación en la respuesta
        if (result.message && (result.message.toLowerCase().includes('activation') || result.message.toLowerCase().includes('activar'))) {
            throw new Error(result.message);
        }
        
        if (response.ok && (result.success === true || result.success === undefined)) {
            // Mostrar éxito
            showCustomAlert(
                '¡Solicitud Enviada!',
                'Gracias por tu interés en trabajar con nosotros. Tu solicitud ha sido enviada correctamente a ' + emailDestino + ' y será revisada por nuestro equipo de recursos humanos. Nos pondremos en contacto contigo pronto.',
                'success'
            );
            
            // Resetear el formulario después de cerrar la alerta
            const alertButton = document.getElementById('alertButton');
            alertButton.onclick = () => {
                document.getElementById('customAlert').classList.remove('active');
                document.getElementById('formularioTrabajo').reset();
                document.getElementById('hojaVidaText').textContent = 'Seleccionar archivo PDF';
                document.getElementById('hojaVidaName').textContent = '';
                document.getElementById('documentosText').textContent = 'Seleccionar archivos (opcional)';
                document.getElementById('documentosName').textContent = '';
            };
        } else {
            throw new Error(result.message || 'Error al enviar');
        }
    } catch (error) {
        // Detectar si es un error de activación de FormSubmit
        let mensajeError = error.message || 'Error desconocido';
        let tituloError = 'Error al Enviar';
        
        if (mensajeError.toLowerCase().includes('activation') || mensajeError.toLowerCase().includes('activar')) {
            tituloError = 'Formulario Requiere Activación';
            mensajeError = `Este es el primer envío al correo ${emailDestino}.\n\n` +
                          `FormSubmit ha enviado un correo de activación a esa dirección.\n\n` +
                          `POR FAVOR:\n` +
                          `1. Revisa la bandeja de entrada (y spam) de: ${emailDestino}\n` +
                          `2. Busca un correo de "FormSubmit" con el asunto "Activate Form"\n` +
                          `3. Haz clic en el enlace "Activate Form" que viene en el correo\n` +
                          `4. Una vez activado, intenta enviar el formulario nuevamente\n\n` +
                          `Nota: Este paso solo es necesario la primera vez.`;
        } else {
            mensajeError = 'Hubo un problema al enviar tu solicitud. Por favor, intenta nuevamente o contáctanos directamente a: ' + emailDestino + '\n\nError: ' + mensajeError;
        }
        
        // Mostrar error
        showCustomAlert(
            tituloError,
            mensajeError,
            'error'
        );
        console.error('Error:', error);
    }
    });
}); // Cierre del DOMContentLoaded
