import React from 'react';
import html2pdf from 'html2pdf.js';
import html2canvas from 'html2canvas';

export default function ExportButtons({ state, previewRef }) {

  const exportPDF = async () => {
    const element = previewRef.current;
    if (!element) return;
    const opt = {
      margin: 10,
      filename: `custom-${state.product}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, backgroundColor: '#ffffff' },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    await html2pdf().from(element).set(opt).save();
  };

  const exportPNG = async () => {
    const element = previewRef.current;
    if (!element) return;
    const canvas = await html2canvas(element, { backgroundColor: '#ffffff', scale: 2 });
    const link = document.createElement('a');
    link.download = `custom-${state.product}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="vstack gap-2">
      <button className="btn btn-primary" onClick={exportPDF}>Export as PDF</button>
      <button className="btn btn-outline-primary" onClick={exportPNG}>Export as PNG</button>
      <div className="form-text">High-res exports use 2x scaling for clarity.</div>
    </div>
  );
}