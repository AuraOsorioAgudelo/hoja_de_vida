function downloadPDF() {
    const element = document.getElementById('pdf-content');

    const opt = {
        margin:       [10, 0, 10, 0], // Márgenes arriba, izquierda, abajo, derecha
        filename:     'Aura_Osorio_CV.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { 
            scale: 2, 
            useCORS: true, 
            allowTaint: false,
            scrollY: 0 
        },
        jsPDF:        { 
            unit: 'mm', 
            format: 'a4', 
            orientation: 'portrait' 
        }
    };

    // Generar el PDF
    html2pdf().set(opt).from(element).save();
}