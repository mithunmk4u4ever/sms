const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode');

module.exports = async function generateCertificate({ name, course, startDate, durationMonths, certificateId, issuedBy }) {
  const outPath = path.join(__dirname, '..', 'public', 'certificates');
  if (!fs.existsSync(outPath)) fs.mkdirSync(outPath, { recursive: true });

  const filename = `${certificateId}.pdf`;
  const filePath = path.join(outPath, filename);
  const doc = new PDFDocument({ size: 'A4' });
  const stream = fs.createWriteStream(filePath);
  doc.pipe(stream);

  doc.fontSize(22).text('Certificate of Completion', { align: 'center' });
  doc.moveDown(1);
  doc.fontSize(14).text(`This is to certify that ${name} has successfully completed ${course}`, { align: 'center' });
  doc.moveDown(2);
  doc.text(`Certificate No: ${certificateId}`);
  doc.text(`Issued By: ${issuedBy}`);
  doc.text(`Issued On: ${new Date().toLocaleDateString()}`);

  // generate QR linking to a verification (you must implement verification endpoint)
  const qrData = `https://yourdomain.com/verify/${certificateId}`;
  const qrImage = await QRCode.toDataURL(qrData);
  const base64Data = qrImage.replace(/^data:image\/png;base64,/, "");
  const qrPath = path.join(outPath, `${certificateId}.png`);
  fs.writeFileSync(qrPath, base64Data, 'base64');

  doc.image(qrPath, { fit: [100, 100], align: 'right' });
  doc.end();

  return new Promise((resolve, reject) => {
    stream.on('finish', () => resolve(`/public/certificates/${filename}`));
    stream.on('error', reject);
  });
};
