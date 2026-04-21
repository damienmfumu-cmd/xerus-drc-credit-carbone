const PDFDocument = require('pdfkit');
const fs = require('fs');

function generateImpactReport(userData) {
    const doc = new PDFDocument();
    const filename = `impact-report-${Date.now()}.pdf`;
    const stream = fs.createWriteStream(`./reports/${filename}`);
    
    doc.pipe(stream);
    
    doc.fontSize(24).fillColor('#ffd700').text('XERUS DRC', { align: 'center' });
    doc.fontSize(16).fillColor('#333').text('Rapport d\'Impact Carbone', { align: 'center' });
    doc.moveDown();
    
    doc.fontSize(12).fillColor('#000').text(`Date: ${new Date().toLocaleDateString('fr-FR')}`);
    doc.text(`Utilisateur: ${userData.full_name || 'N/A'}`);
    doc.text(`Crédits XCT détenus: ${userData.balance || 0} XCT`);
    doc.text(`CO₂ compensé: ${userData.co2_offset || 0} tonnes`);
    doc.text(`Projets soutenus: ${userData.projects || 0}`);
    doc.moveDown();
    
    doc.fontSize(14).text('Certificat de Compensation Carbone', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text('Ce document certifie que les crédits carbone XCT détenus représentent une compensation vérifiée des émissions de CO₂, conformément aux standards VCS et CCB, sous la régulation de l\'ARMCA (Décret n°23/22).');
    
    doc.end();
    return filename;
}

module.exports = { generateImpactReport };
