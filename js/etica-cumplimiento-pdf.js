// Función para generar y descargar el PDF de Ética y Cumplimiento
function generarPDFEticaCumplimiento() {
    // Verificar si jsPDF está disponible
    if (typeof window.jspdf === 'undefined') {
        alert('Cargando generador de PDF... Por favor, intente nuevamente en un momento.');
        return;
    }
    
    crearPDF();
}

function crearPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'letter'
    });

    // Variables de configuración según APA 7
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 25.4; // 1 pulgada en mm (estándar APA)
    const lineHeight = 6;
    const spacing = 6;
    let yPosition = margin;
    
    // Configurar fuente Times New Roman (estándar APA)
    doc.setFont('times', 'normal');

    // Función para agregar nueva página si es necesario
    function checkPageBreak(requiredSpace) {
        if (yPosition + requiredSpace > pageHeight - margin) {
            doc.addPage();
            yPosition = margin;
            return true;
        }
        return false;
    }

    // Intentar agregar logo
    try {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = 'Img/ips.png';
        
        img.onload = function() {
            try {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                canvas.width = img.width;
                canvas.height = img.height;
                ctx.drawImage(img, 0, 0);
                const imgData = canvas.toDataURL('image/png');
                doc.addImage(imgData, 'PNG', margin, yPosition, 40, 0);
                yPosition += 15;
            } catch (e) {
                // Continuar sin logo si hay error
            }
            continuarPDF();
        };
        
        img.onerror = function() {
            continuarPDF();
        };
        
        // Timeout de seguridad
        setTimeout(function() {
            if (yPosition === margin) {
                continuarPDF();
            }
        }, 1000);
    } catch (e) {
        continuarPDF();
    }

    function continuarPDF() {
        // Título principal (APA: 12pt, bold, centrado)
        doc.setFontSize(12);
        doc.setFont('times', 'bold');
        const titulo = 'CÓDIGO DE ÉTICA Y CUMPLIMIENTO';
        doc.text(titulo, pageWidth / 2, yPosition, { align: 'center' });
        yPosition += spacing + 2;

        // Subtítulo (APA: 12pt, normal)
        doc.setFontSize(12);
        doc.setFont('times', 'normal');
        const subtitulo = 'IPS Divina Misericordia - Medicina Especializada S.A.S';
        doc.text(subtitulo, pageWidth / 2, yPosition, { align: 'center' });
        yPosition += spacing * 2;

        // Introducción (APA: 12pt, bold para título de sección)
        doc.setFontSize(12);
        doc.setFont('times', 'bold');
        doc.text('Introducción', margin, yPosition);
        yPosition += spacing;

        // Texto de introducción (APA: 12pt, normal, doble espacio)
        doc.setFontSize(12);
        doc.setFont('times', 'normal');
        const introText = 'El presente documento establece los principios éticos y de cumplimiento que rigen las actividades de la IPS Divina Misericordia - Medicina Especializada S.A.S. Este código refleja nuestro compromiso con la excelencia, la integridad y el cumplimiento de todas las normativas aplicables en el sector salud.';
        const introLines = doc.splitTextToSize(introText, pageWidth - 2 * margin);
        doc.text(introLines, margin, yPosition);
        yPosition += introLines.length * spacing + spacing;

        checkPageBreak(20);

        // Sección 1: Principios Éticos (APA: 12pt, bold)
        doc.setFontSize(12);
        doc.setFont('times', 'bold');
        doc.text('Principios Éticos Fundamentales', margin, yPosition);
        yPosition += spacing;
        
        const principios = [
            {
                titulo: '1.1 Integridad',
                texto: 'Todos los colaboradores deben actuar con honestidad, transparencia y rectitud en todas sus actividades profesionales.'
            },
            {
                titulo: '1.2 Respeto a la Dignidad Humana',
                texto: 'Reconocemos y respetamos la dignidad inherente de cada persona, garantizando un trato equitativo y sin discriminación.'
            },
            {
                titulo: '1.3 Confidencialidad',
                texto: 'Protegemos la información confidencial de los pacientes y mantenemos la privacidad de sus datos personales y médicos.'
            },
            {
                titulo: '1.4 Excelencia en el Servicio',
                texto: 'Nos comprometemos a brindar servicios de salud de la más alta calidad, basados en evidencia científica y mejores prácticas.'
            },
            {
                titulo: '1.5 Responsabilidad Social',
                texto: 'Contribuimos al bienestar de la comunidad y cumplimos con nuestra responsabilidad social en el sector salud.'
            }
        ];

        doc.setFontSize(12);
        doc.setFont('times', 'normal');
        
        principios.forEach(principio => {
            checkPageBreak(20);
            
            // Subtítulo del principio (APA: 12pt, bold)
            doc.setFont('times', 'bold');
            doc.setFontSize(12);
            doc.text(principio.titulo, margin, yPosition);
            yPosition += spacing;
            
            // Texto del principio (APA: 12pt, normal, indentado)
            doc.setFont('times', 'normal');
            const lines = doc.splitTextToSize(principio.texto, pageWidth - 2 * margin);
            doc.text(lines, margin, yPosition);
            yPosition += lines.length * spacing + spacing;
        });

        checkPageBreak(20);

        checkPageBreak(25);
        
        // Sección 2: Cumplimiento Normativo (APA: 12pt, bold)
        doc.setFontSize(12);
        doc.setFont('times', 'bold');
        doc.text('Cumplimiento Normativo', margin, yPosition);
        yPosition += spacing;

        doc.setFont('times', 'normal');
        doc.setFontSize(12);
        
        const cumplimientoText = 'La IPS Divina Misericordia se compromete a cumplir con todas las normativas vigentes en el sector salud, incluyendo pero no limitándose a:';
        const cumplimientoLines = doc.splitTextToSize(cumplimientoText, pageWidth - 2 * margin);
        doc.text(cumplimientoLines, margin, yPosition);
        yPosition += cumplimientoLines.length * spacing + spacing;

        const normativas = [
            'Ley 100 de 1993 - Sistema General de Seguridad Social en Salud',
            'Decreto 1011 de 2006 - Reglamentación de habilitación de servicios de salud',
            'Resolución 3100 de 2019 - Buenas prácticas clínicas',
            'Ley 1581 de 2012 - Protección de datos personales',
            'Resolución 1995 de 1999 - Normas técnicas para el manejo de historias clínicas',
            'Ley 1438 de 2011 - Reforma al Sistema General de Seguridad Social en Salud'
        ];

        normativas.forEach((normativa, index) => {
            checkPageBreak(12);
            // Lista con sangría (APA: primera línea con sangría de 0.5 pulgadas = 12.7mm)
            doc.text(`${String.fromCharCode(97 + index)}. ${normativa}`, margin + 12.7, yPosition);
            yPosition += spacing;
        });

        checkPageBreak(20);

        checkPageBreak(25);
        
        // Sección 3: Prevención de Corrupción (APA: 12pt, bold)
        doc.setFontSize(12);
        doc.setFont('times', 'bold');
        doc.text('Prevención de Corrupción y Sobornos', margin, yPosition);
        yPosition += spacing;

        doc.setFont('times', 'normal');
        doc.setFontSize(12);
        const corrupcionText = 'La IPS Divina Misericordia prohíbe categóricamente cualquier forma de corrupción, soborno o práctica ilegal. Todos los colaboradores deben:';
        const corrupcionLines = doc.splitTextToSize(corrupcionText, pageWidth - 2 * margin);
        doc.text(corrupcionLines, margin, yPosition);
        yPosition += corrupcionLines.length * spacing + spacing;

        const prohibiciones = [
            'Rechazar cualquier oferta de soborno o beneficio indebido',
            'No ofrecer ni aceptar regalos que puedan influir en decisiones profesionales',
            'Reportar inmediatamente cualquier sospecha de actividad corrupta',
            'Mantener registros precisos y transparentes de todas las transacciones'
        ];

        prohibiciones.forEach((prohibicion, index) => {
            checkPageBreak(12);
            doc.text(`${index + 1}. ${prohibicion}`, margin + 12.7, yPosition);
            yPosition += spacing;
        });

        checkPageBreak(20);

        checkPageBreak(20);
        
        // Sección 4: Conflicto de Intereses (APA: 12pt, bold)
        doc.setFontSize(12);
        doc.setFont('times', 'bold');
        doc.text('Gestión de Conflictos de Intereses', margin, yPosition);
        yPosition += spacing;

        doc.setFont('times', 'normal');
        doc.setFontSize(12);
        const conflictoText = 'Los colaboradores deben evitar situaciones que puedan generar conflictos de intereses. En caso de detectar un conflicto potencial, deben reportarlo inmediatamente a su supervisor o al comité de ética.';
        const conflictoLines = doc.splitTextToSize(conflictoText, pageWidth - 2 * margin);
        doc.text(conflictoLines, margin, yPosition);
        yPosition += conflictoLines.length * spacing + spacing;

        checkPageBreak(20);

        checkPageBreak(20);
        
        // Sección 5: Protección de Datos (APA: 12pt, bold)
        doc.setFontSize(12);
        doc.setFont('times', 'bold');
        doc.text('Protección de Datos Personales', margin, yPosition);
        yPosition += spacing;

        doc.setFont('times', 'normal');
        doc.setFontSize(12);
        const datosText = 'En cumplimiento de la Ley 1581 de 2012, protegemos los datos personales de pacientes, colaboradores y terceros, garantizando su confidencialidad, integridad y disponibilidad. Implementamos medidas técnicas y organizativas para prevenir el acceso no autorizado, la pérdida o destrucción de información.';
        const datosLines = doc.splitTextToSize(datosText, pageWidth - 2 * margin);
        doc.text(datosLines, margin, yPosition);
        yPosition += datosLines.length * spacing + spacing;

        checkPageBreak(20);

        checkPageBreak(25);
        
        // Sección 6: Canales de Reporte (APA: 12pt, bold)
        doc.setFontSize(12);
        doc.setFont('times', 'bold');
        doc.text('Canales de Reporte y Denuncia', margin, yPosition);
        yPosition += spacing;

        doc.setFont('times', 'normal');
        doc.setFontSize(12);
        const reporteText = 'La IPS Divina Misericordia cuenta con canales de reporte para que colaboradores, pacientes y terceros puedan reportar violaciones a este código o actividades sospechosas:';
        const reporteLines = doc.splitTextToSize(reporteText, pageWidth - 2 * margin);
        doc.text(reporteLines, margin, yPosition);
        yPosition += reporteLines.length * spacing + spacing;

        const canales = [
            'Correo electrónico: ipsdivininamisericordia@gmail.com',
            'Teléfono: 323 286 0627',
            'WhatsApp: +57 323 286 0627',
            'Presencial: Calle 17 #19-54, Barrio La Lucha, Sincelejo'
        ];

        canales.forEach((canal, index) => {
            checkPageBreak(12);
            doc.text(`${index + 1}. ${canal}`, margin + 12.7, yPosition);
            yPosition += spacing;
        });

        checkPageBreak(20);

        checkPageBreak(20);
        
        // Sección 7: Sanciones (APA: 12pt, bold)
        doc.setFontSize(12);
        doc.setFont('times', 'bold');
        doc.text('Sanciones y Consecuencias', margin, yPosition);
        yPosition += spacing;

        doc.setFont('times', 'normal');
        doc.setFontSize(12);
        const sancionesText = 'El incumplimiento de este código de ética y cumplimiento puede resultar en medidas disciplinarias, que incluyen desde advertencias verbales o escritas hasta la terminación del contrato laboral, dependiendo de la gravedad de la violación. En casos de violaciones legales, se procederá conforme a la legislación vigente.';
        const sancionesLines = doc.splitTextToSize(sancionesText, pageWidth - 2 * margin);
        doc.text(sancionesLines, margin, yPosition);
        yPosition += sancionesLines.length * spacing + spacing;

        checkPageBreak(20);

        checkPageBreak(30);
        
        // Referencias (APA 7: 12pt, bold, centrado)
        doc.setFontSize(12);
        doc.setFont('times', 'bold');
        doc.text('Referencias', pageWidth / 2, yPosition, { align: 'center' });
        yPosition += spacing * 2;

        doc.setFont('times', 'normal');
        doc.setFontSize(12);
        
        const referencias = [
            'Congreso de la República de Colombia. (1993). Ley 100 de 1993. Por la cual se crea el sistema de seguridad social integral y se dictan otras disposiciones. Diario Oficial No. 41.148.',
            'Ministerio de Salud y Protección Social. (2006). Decreto 1011 de 2006. Por el cual se establece el Sistema Obligatorio de Garantía de Calidad de la Atención de Salud del Sistema General de Seguridad Social en Salud. Diario Oficial No. 46.237.',
            'Ministerio de Salud y Protección Social. (2019). Resolución 3100 de 2019. Por la cual se definen los requisitos de habilitación de los servicios de salud y se adoptan las buenas prácticas para la prestación de servicios de salud. Diario Oficial No. 50.999.',
            'Congreso de la República de Colombia. (2012). Ley 1581 de 2012. Por la cual se dictan disposiciones generales para la protección de datos personales. Diario Oficial No. 48.587.',
            'Ministerio de Salud. (1999). Resolución 1995 de 1999. Por la cual se establecen normas para el manejo de la historia clínica. Diario Oficial No. 43.680.',
            'Congreso de la República de Colombia. (2011). Ley 1438 de 2011. Por medio de la cual se reforma el Sistema General de Seguridad Social en Salud y se dictan otras disposiciones. Diario Oficial No. 47.957.'
        ];

        referencias.forEach((ref, index) => {
            checkPageBreak(15);
            // Referencias con sangría francesa (primera línea sin sangría, siguientes con sangría)
            const refLines = doc.splitTextToSize(ref, pageWidth - 2 * margin - 12.7);
            doc.text(refLines[0], margin, yPosition);
            if (refLines.length > 1) {
                doc.text(refLines.slice(1), margin + 12.7, yPosition + spacing);
                yPosition += (refLines.length - 1) * spacing;
            }
            yPosition += spacing;
        });

        // Pie de página (APA: número de página en la esquina superior derecha)
        const totalPages = doc.internal.getNumberOfPages();
        for (let i = 1; i <= totalPages; i++) {
            doc.setPage(i);
            doc.setFontSize(12);
            doc.setFont('times', 'normal');
            // Número de página en la parte superior derecha (APA 7)
            doc.text(`${i}`, pageWidth - margin, 15, { align: 'right' });
        }

        // Descargar el PDF
        doc.save('Codigo_Etica_y_Cumplimiento_IPS_Divina_Misericordia.pdf');
    }
}
