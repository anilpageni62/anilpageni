import { jsPDF } from 'jspdf';
import { ChapterModule } from '../types/courseTypes';
import { loadImageAsBase64, renderSketchToPng } from './sketchCanvas';

function cleanForPdf(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/\$\$/g, '')
    .replace(/\$/g, '')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\mathrm\{([^}]+)\}/g, '$1')
    .replace(/\\sqrt\{([^}]+)\}/g, 'sqrt($1)')
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)')
    .replace(/\\Delta/g, 'Delta')
    .replace(/\\alpha/g, 'alpha')
    .replace(/\\sigma/g, 'sigma')
    .replace(/\\pm/g, '+/-')
    .replace(/\\le/g, '<=')
    .replace(/\\ge/g, '>=')
    .replace(/\\quad/g, '  ')
    .replace(/\\qquad/g, '   ')
    .replace(/\\;/g, ' ')
    .replace(/\\,/g, ' ')
    .replace(/\^\\circ/g, ' deg')
    .replace(/[—–]/g, '-')
    .replace(/[""]/g, '"')
    .replace(/['']/g, "'")
    .replace(/·/g, '|')
    .replace(/•/g, '-')
    .replace(/→/g, '->')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/±/g, '+/-')
    .replace(/≤/g, '<=')
    .replace(/≥/g, '>=')
    .replace(/√/g, 'sqrt')
    .replace(/[{}]/g, '')
    .replace(/\\([a-zA-Z]+)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/[^\x20-\x7E\n\r\t]/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .trim();
}

export async function exportChapterBookToPdf(
  chapter: ChapterModule,
  onProgress?: (msg: string) => void
): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  let y = 24;

  const drawHeader = (sectionLabel: string) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text('CIVIL ENGINEERING CONSTRUCTION SURVEY (ELECTIVE II)', margin, 12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(79, 70, 229);
    doc.text(cleanForPdf(sectionLabel).slice(0, 48), pageWidth - margin, 12, { align: 'right' });
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(margin, 14.5, pageWidth - margin, 14.5);
  };

  const drawFooter = () => {
    const p = doc.getNumberOfPages();
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(margin, pageHeight - 14, pageWidth - margin, pageHeight - 14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(79, 70, 229);
    doc.text(`${chapter.chapterNumber}: ${chapter.shortTitle}`, margin, pageHeight - 9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text(`Page ${p}`, pageWidth - margin, pageHeight - 9, { align: 'right' });
  };

  const ensureSpace = (neededMm: number, sectionLabel: string) => {
    if (y + neededMm > pageHeight - 20) {
      drawFooter();
      doc.addPage('a4', 'portrait');
      drawHeader(sectionLabel);
      y = 22;
    }
  };

  // Cover / Chapter Opening Banner
  drawHeader(chapter.chapterNumber);
  doc.setFillColor(15, 23, 42);
  doc.roundedRect(margin, y, contentWidth, 42, 3, 3, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(56, 189, 248);
  doc.text(
    `${chapter.chapterNumber.toUpperCase()}  |  ${chapter.hours.toUpperCase()}  |  ${chapter.marksGroup.toUpperCase()}`,
    margin + 6,
    y + 10
  );
  doc.setFontSize(17);
  doc.setTextColor(255, 255, 255);
  const titleLines = doc.splitTextToSize(cleanForPdf(chapter.title), contentWidth - 12);
  doc.text(titleLines, margin + 6, y + 19);
  y += 48;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(51, 65, 85);
  const summaryLines = doc.splitTextToSize(cleanForPdf(chapter.summary), contentWidth);
  doc.text(summaryLines, margin, y);
  y += summaryLines.length * 5 + 8;

  const sections = chapter.textbookSections;
  for (let sIdx = 0; sIdx < sections.length; sIdx++) {
    const sec = sections[sIdx];
    const secLabel = `Section ${sec.number}: ${sec.title}`;
    onProgress?.(`Formatting ${secLabel}...`);

    ensureSpace(26, secLabel);
    doc.setDrawColor(79, 70, 229);
    doc.setLineWidth(0.7);
    doc.line(margin, y, margin + 22, y);
    y += 5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(79, 70, 229);
    doc.text(`SECTION ${sec.number}  (${sec.hours})`, margin, y);
    y += 6;

    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    const secTitleLines = doc.splitTextToSize(cleanForPdf(sec.title), contentWidth);
    doc.text(secTitleLines, margin, y);
    y += secTitleLines.length * 6 + 2;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9.5);
    doc.setTextColor(100, 116, 139);
    const absLines = doc.splitTextToSize(cleanForPdf(sec.abstract), contentWidth);
    doc.text(absLines, margin, y);
    y += absLines.length * 4.5 + 5;

    // Prose paragraphs
    for (const para of sec.paragraphs) {
      const lines = doc.splitTextToSize(cleanForPdf(para), contentWidth);
      ensureSpace(lines.length * 4.8 + 4, secLabel);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10.2);
      doc.setTextColor(30, 41, 59);
      doc.text(lines, margin, y);
      y += lines.length * 4.8 + 4;
    }

    // Key Equation
    if (sec.keyFormula) {
      const eqText = cleanForPdf(sec.keyFormula.equation);
      const eqLines = doc.splitTextToSize(eqText, contentWidth - 12);
      const boxH = 14 + eqLines.length * 5.2 + (sec.keyFormula.symbols?.length || 0) * 5;
      ensureSpace(boxH + 4, secLabel);

      doc.setFillColor(238, 242, 255);
      doc.setDrawColor(199, 210, 254);
      doc.roundedRect(margin, y, contentWidth, boxH, 2.5, 2.5, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(79, 70, 229);
      doc.text(cleanForPdf(sec.keyFormula.label || 'Key Equation'), margin + 5, y + 6);

      doc.setFont('courier', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(15, 23, 42);
      doc.text(eqLines, margin + 5, y + 12.5);

      let symY = y + 13 + eqLines.length * 5.2;
      if (sec.keyFormula.symbols) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(51, 65, 85);
        for (const sym of sec.keyFormula.symbols) {
          doc.text(
            `- ${cleanForPdf(sym.symbol)} : ${cleanForPdf(sym.name)} ${sym.unit ? `[${sym.unit}]` : ''}`,
            margin + 6,
            symY
          );
          symY += 4.5;
        }
      }
      y += boxH + 6;
    }

    // Engineering Sketch Figure
    if (sec.sketchKey) {
      const sketch = renderSketchToPng(sec.sketchKey);
      if (sketch) {
        const imgW = contentWidth;
        const imgH = (sketch.height / sketch.width) * imgW;
        ensureSpace(imgH + 12, secLabel);
        doc.setDrawColor(203, 213, 225);
        doc.rect(margin, y, imgW, imgH, 'S');
        doc.addImage(sketch.dataUrl, 'PNG', margin, y, imgW, imgH);
        y += imgH + 4;
        if (sec.sketchCaption) {
          doc.setFont('helvetica', 'italic');
          doc.setFontSize(8.5);
          doc.setTextColor(100, 116, 139);
          doc.text(cleanForPdf(sec.sketchCaption), margin, y);
          y += 6;
        }
      }
    }

    // Site Photography Grid (2 columns)
    if (sec.photos && sec.photos.length > 0) {
      const colW = (contentWidth - 6) / 2;
      for (let i = 0; i < sec.photos.length; i += 2) {
        const pair = sec.photos.slice(i, i + 2);
        const cardH = 54;
        ensureSpace(cardH + 4, secLabel);

        for (let j = 0; j < pair.length; j++) {
          const p = pair[j];
          const px = margin + j * (colW + 6);
          const loaded = await loadImageAsBase64(p.url);
          doc.setFillColor(248, 250, 252);
          doc.setDrawColor(226, 232, 240);
          doc.roundedRect(px, y, colW, cardH, 2, 2, 'FD');

          if (loaded) {
            const boxW = colW - 4;
            const boxH = 38;
            const ratio = Math.min(boxW / loaded.width, boxH / loaded.height);
            const dw = loaded.width * ratio;
            const dh = loaded.height * ratio;
            const dx = px + 2 + (boxW - dw) / 2;
            const dy = y + 2 + (boxH - dh) / 2;
            doc.addImage(loaded.dataUrl, 'JPEG', dx, dy, dw, dh);
          }

          doc.setFont('helvetica', 'bold');
          doc.setFontSize(7.5);
          doc.setTextColor(79, 70, 229);
          doc.text(cleanForPdf(p.category), px + 3, y + 43.5);

          doc.setFont('helvetica', 'normal');
          doc.setFontSize(7.5);
          doc.setTextColor(51, 65, 85);
          const cap = doc.splitTextToSize(cleanForPdf(p.caption), colW - 6).slice(0, 2);
          doc.text(cap, px + 3, y + 47.5);
        }
        y += cardH + 5;
      }
    }

    // Callout Box
    if (sec.calloutTitle && sec.calloutPoints) {
      const pts = sec.calloutPoints.map((pt) => doc.splitTextToSize(`- ${cleanForPdf(pt)}`, contentWidth - 10));
      const totalLines = pts.reduce((acc, l) => acc + l.length, 0);
      const boxH = 12 + totalLines * 4.4;
      ensureSpace(boxH + 4, secLabel);

      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(203, 213, 225);
      doc.roundedRect(margin, y, contentWidth, boxH, 2, 2, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text(cleanForPdf(sec.calloutTitle), margin + 4, y + 6.5);

      let cy = y + 12;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      for (const lines of pts) {
        doc.text(lines, margin + 5, cy);
        cy += lines.length * 4.4;
      }
      y += boxH + 6;
    }

    // Worked Example
    if (sec.workedExample) {
      const ex = sec.workedExample;
      const probLines = doc.splitTextToSize(cleanForPdf(ex.problem), contentWidth - 10);
      ensureSpace(32 + probLines.length * 4.5, secLabel);

      doc.setFillColor(236, 253, 245);
      doc.setDrawColor(167, 243, 208);
      doc.roundedRect(margin, y, contentWidth, 16 + probLines.length * 4.5, 2, 2, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(5, 150, 105);
      doc.text('WORKED NUMERICAL EXAMPLE', margin + 4, y + 6);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(15, 23, 42);
      doc.text(probLines, margin + 4, y + 12);
      y += 20 + probLines.length * 4.5;

      for (const st of ex.steps) {
        const expLines = doc.splitTextToSize(
          `${st.math ? cleanForPdf(st.math) + '  |  ' : ''}${cleanForPdf(st.explanation)}`,
          contentWidth - 8
        );
        ensureSpace(10 + expLines.length * 4.5, secLabel);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9);
        doc.setTextColor(79, 70, 229);
        doc.text(`Step ${st.stepNumber}: ${cleanForPdf(st.title)}`, margin + 2, y);
        y += 4.5;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(51, 65, 85);
        doc.text(expLines, margin + 4, y);
        y += expLines.length * 4.5 + 3;
      }

      ensureSpace(10, secLabel);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(5, 150, 105);
      doc.text(`Final Answer: ${cleanForPdf(ex.finalAnswer)}`, margin + 2, y);
      y += 10;
    }
  }

  drawFooter();
  onProgress?.('Saving PDF textbook...');
  const safeName = chapter.chapterNumber.replace(/\s+/g, '_');
  doc.save(`Construction_Survey_${safeName}_Textbook.pdf`);
}
