import PptxGenJS from 'pptxgenjs';
import { ChapterModule, SlideData } from '../types/courseTypes';
import { loadImageAsBase64, renderSketchToPng } from './sketchCanvas';

function cleanMathToReadable(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/\$\$/g, '')
    .replace(/\$/g, '')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\sigma/g, 'σ')
    .replace(/\\pm/g, '±')
    .replace(/\\le/g, '≤')
    .replace(/\\ge/g, '≥')
    .replace(/\\quad/g, '   ')
    .replace(/\\qquad/g, '    ')
    .replace(/\\;/g, ' ')
    .replace(/\\,/g, ' ')
    .replace(/\^\\circ/g, '°')
    .replace(/\^2/g, '²')
    .replace(/_\{([^}]+)\}/g, '_$1')
    .replace(/[{}]/g, '')
    .replace(/\\([a-zA-Z]+)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .trim();
}

const COLORS = {
  navy: '0F172A',
  indigo: '4F46E5',
  indigoSoft: 'EEF2FF',
  emerald: '059669',
  emeraldSoft: 'ECFDF5',
  amber: 'D97706',
  amberSoft: 'FFFBEB',
  rose: 'E11D48',
  roseSoft: 'FFF1F2',
  slateText: '334155',
  slateMuted: '64748B',
  border: 'CBD5E1',
  canvas: 'F8FAFC',
  white: 'FFFFFF',
};

function addSlideHeader(slide: PptxGenJS.Slide, s: SlideData, idx: number, total: number) {
  // Subtle top accent bar
  slide.addShape('rect', {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.08,
    fill: { color: COLORS.indigo },
  });

  // Section kicker
  slide.addText(s.sectionTag.toUpperCase(), {
    x: 0.65,
    y: 0.28,
    w: 9.5,
    h: 0.28,
    fontSize: 10,
    bold: true,
    color: COLORS.indigo,
    fontFace: 'Calibri',
  });

  // Slide title
  slide.addText(s.title, {
    x: 0.65,
    y: 0.54,
    w: 12.0,
    h: 0.56,
    fontSize: 24,
    bold: true,
    color: COLORS.navy,
    fontFace: 'Calibri',
  });

  if (s.subtitle) {
    slide.addText(s.subtitle, {
      x: 0.65,
      y: 1.08,
      w: 12.0,
      h: 0.34,
      fontSize: 13,
      color: COLORS.slateMuted,
      fontFace: 'Calibri',
    });
  }

  // Hairline rule under header
  slide.addShape('line', {
    x: 0.65,
    y: 1.46,
    w: 12.03,
    h: 0,
    line: { color: COLORS.border, width: 1 },
  });

  // Footer
  slide.addShape('line', {
    x: 0.65,
    y: 7.04,
    w: 12.03,
    h: 0,
    line: { color: COLORS.border, width: 0.75 },
  });

  const footerText = s.takeaway
    ? `Key Takeaway: ${cleanMathToReadable(s.takeaway)}`
    : 'Civil Engineering Construction Survey · Elective II';

  slide.addText(footerText, {
    x: 0.65,
    y: 7.1,
    w: 10.6,
    h: 0.3,
    fontSize: 9.5,
    color: COLORS.slateMuted,
    fontFace: 'Calibri',
  });

  slide.addText(`${idx + 1} / ${total}`, {
    x: 11.4,
    y: 7.1,
    w: 1.28,
    h: 0.3,
    fontSize: 10,
    bold: true,
    align: 'right',
    color: COLORS.indigo,
    fontFace: 'Calibri',
  });
}

export async function exportChapterDeckToPptx(
  chapter: ChapterModule,
  onProgress?: (msg: string) => void
): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE'; // 13.333" x 7.5"
  pptx.author = 'Civil Engineering Construction Survey';
  pptx.title = `${chapter.chapterNumber}: ${chapter.title}`;
  pptx.subject = 'Civil Engineering Construction Survey Lecture Deck';

  const slides = chapter.slides;
  const total = slides.length;

  for (let i = 0; i < total; i++) {
    const s = slides[i];
    onProgress?.(`Building slide ${i + 1} of ${total}...`);
    const slide = pptx.addSlide();
    slide.background = { color: COLORS.white };

    if (s.speakerNotes) {
      slide.addNotes(cleanMathToReadable(s.speakerNotes));
    }

    // 1. TITLE SLIDE
    if (s.type === 'title') {
      slide.background = { color: COLORS.navy };
      slide.addShape('rect', {
        x: 0,
        y: 0,
        w: 0.18,
        h: 7.5,
        fill: { color: COLORS.indigo },
      });
      slide.addText('ELECTIVE II (GE) · YEAR IV PART II', {
        x: 0.9,
        y: 1.15,
        w: 11.0,
        h: 0.4,
        fontSize: 13,
        bold: true,
        color: '38BDF8',
        fontFace: 'Calibri',
      });
      slide.addText(s.title, {
        x: 0.9,
        y: 1.7,
        w: 11.4,
        h: 1.2,
        fontSize: 40,
        bold: true,
        color: COLORS.white,
        fontFace: 'Calibri',
      });
      if (s.subtitle) {
        slide.addText(s.subtitle, {
          x: 0.9,
          y: 2.95,
          w: 11.0,
          h: 0.7,
          fontSize: 18,
          color: 'CBD5E1',
          fontFace: 'Calibri',
        });
      }
      if (s.bullets && s.bullets.length > 0) {
        s.bullets.forEach((b, bIdx) => {
          const col = bIdx % 2;
          const row = Math.floor(bIdx / 2);
          const bx = 0.9 + col * 5.85;
          const by = 4.05 + row * 1.15;
          slide.addShape('roundRect', {
            x: bx,
            y: by,
            w: 5.55,
            h: 0.95,
            rectRadius: 0.08,
            fill: { color: '1E293B' },
            line: { color: '334155', width: 1 },
          });
          slide.addText(b, {
            x: bx + 0.2,
            y: by + 0.15,
            w: 5.15,
            h: 0.65,
            fontSize: 12.5,
            color: 'E2E8F0',
            fontFace: 'Calibri',
          });
        });
      }
      continue;
    }

    addSlideHeader(slide, s, i, total);

    // 2. DEFINITION SLIDE
    if (s.type === 'definition' && s.definition) {
      const def = s.definition;
      slide.addShape('roundRect', {
        x: 0.65,
        y: 1.68,
        w: 12.03,
        h: def.sourceQuote ? 1.85 : 2.2,
        rectRadius: 0.08,
        fill: { color: COLORS.indigoSoft },
        line: { color: 'C7D2FE', width: 1 },
      });
      slide.addText(def.term, {
        x: 0.9,
        y: 1.82,
        w: 11.5,
        h: 0.4,
        fontSize: 18,
        bold: true,
        color: COLORS.indigo,
        fontFace: 'Calibri',
      });
      slide.addText(def.formalDefinition, {
        x: 0.9,
        y: 2.24,
        w: 11.5,
        h: 1.15,
        fontSize: 14,
        color: COLORS.navy,
        fontFace: 'Calibri',
      });

      let nextY = 3.75;
      if (def.sourceQuote) {
        slide.addShape('roundRect', {
          x: 0.65,
          y: nextY,
          w: 12.03,
          h: 1.7,
          rectRadius: 0.08,
          fill: { color: COLORS.canvas },
          line: { color: COLORS.border, width: 1 },
        });
        slide.addText(def.sourceQuote, {
          x: 0.9,
          y: nextY + 0.15,
          w: 11.5,
          h: 1.4,
          fontSize: 12.5,
          italic: true,
          color: COLORS.slateText,
          fontFace: 'Calibri',
        });
        nextY += 1.88;
      }

      if (s.bullets && s.bullets.length > 0) {
        s.bullets.forEach((b, idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          slide.addShape('roundRect', {
            x: 0.65 + col * 6.1,
            y: nextY + row * 0.72,
            w: 5.9,
            h: 0.62,
            rectRadius: 0.06,
            fill: { color: COLORS.white },
            line: { color: COLORS.border, width: 1 },
          });
          slide.addText(b, {
            x: 0.85 + col * 6.1,
            y: nextY + row * 0.72 + 0.1,
            w: 5.5,
            h: 0.45,
            fontSize: 11.5,
            color: COLORS.slateText,
            fontFace: 'Calibri',
          });
        });
      } else if (def.operationalMeaning) {
        slide.addText(`Operational Scope: ${def.operationalMeaning}`, {
          x: 0.65,
          y: nextY,
          w: 12.0,
          h: 0.9,
          fontSize: 13,
          color: COLORS.slateText,
          fontFace: 'Calibri',
        });
      }
      continue;
    }

    // 3. ROADMAP / SMARTART SLIDES
    if ((s.type === 'roadmap' || s.type === 'smartart') && s.smartArt) {
      const nodes = s.smartArt.nodes;
      const cols = nodes.length <= 4 ? nodes.length : 3;
      const rows = Math.ceil(nodes.length / cols);
      const gap = 0.24;
      const cardW = (12.03 - gap * (cols - 1)) / cols;
      const cardH = rows === 1 ? 4.4 : 2.35;

      nodes.forEach((n, idx) => {
        const c = idx % cols;
        const r = Math.floor(idx / cols);
        const cx = 0.65 + c * (cardW + gap);
        const cy = 1.72 + r * (cardH + 0.24);
        slide.addShape('roundRect', {
          x: cx,
          y: cy,
          w: cardW,
          h: cardH,
          rectRadius: 0.08,
          fill: { color: COLORS.canvas },
          line: { color: COLORS.border, width: 1 },
        });
        slide.addShape('rect', {
          x: cx,
          y: cy,
          w: cardW,
          h: 0.08,
          fill: { color: COLORS.indigo },
        });
        slide.addText(n.title, {
          x: cx + 0.2,
          y: cy + 0.22,
          w: cardW - 0.4,
          h: 0.45,
          fontSize: 15,
          bold: true,
          color: COLORS.navy,
          fontFace: 'Calibri',
        });
        slide.addText(n.detail, {
          x: cx + 0.2,
          y: cy + 0.72,
          w: cardW - 0.4,
          h: cardH - 1.15,
          fontSize: 12,
          color: COLORS.slateText,
          fontFace: 'Calibri',
        });
        if (n.examples && n.examples.length > 0) {
          slide.addText(n.examples.join(' · '), {
            x: cx + 0.2,
            y: cy + cardH - 0.42,
            w: cardW - 0.4,
            h: 0.3,
            fontSize: 10.5,
            bold: true,
            color: COLORS.indigo,
            fontFace: 'Calibri',
          });
        }
      });
      continue;
    }

    // 4. PHOTO SHOWCASE SLIDES (Embed Real Photos from /assets/chapter1/)
    if (s.type === 'photo-showcase' && s.photos && s.photos.length > 0) {
      const photosToShow = s.photos.slice(0, 6);
      const cols = photosToShow.length <= 4 ? 2 : 3;
      const rows = Math.ceil(photosToShow.length / cols);
      const gap = 0.25;
      const boxW = (12.03 - gap * (cols - 1)) / cols;
      const boxH = rows === 1 ? 4.9 : 2.5;
      const imgH = rows === 1 ? 3.7 : 1.75;

      for (let pIdx = 0; pIdx < photosToShow.length; pIdx++) {
        const p = photosToShow[pIdx];
        const c = pIdx % cols;
        const r = Math.floor(pIdx / cols);
        const px = 0.65 + c * (boxW + gap);
        const py = 1.65 + r * (boxH + 0.2);

        slide.addShape('roundRect', {
          x: px,
          y: py,
          w: boxW,
          h: boxH,
          rectRadius: 0.06,
          fill: { color: COLORS.canvas },
          line: { color: COLORS.border, width: 1 },
        });

        const loaded = await loadImageAsBase64(p.url);
        if (loaded) {
          slide.addImage({
            data: loaded.dataUrl,
            x: px + 0.08,
            y: py + 0.08,
            w: boxW - 0.16,
            h: imgH,
            sizing: { type: 'contain', w: boxW - 0.16, h: imgH },
          });
        }

        slide.addText(`${p.category}: ${p.caption}`, {
          x: px + 0.1,
          y: py + imgH + 0.12,
          w: boxW - 0.2,
          h: boxH - imgH - 0.18,
          fontSize: 10.5,
          bold: true,
          color: COLORS.slateText,
          fontFace: 'Calibri',
        });
      }
      continue;
    }

    // 5. SKETCH / ANIMATED DIAGRAM SLIDES
    if (s.type === 'sketch' && s.sketchKey) {
      const sketchPng = renderSketchToPng(s.sketchKey);
      const hasPhotos = s.photos && s.photos.length > 0;
      const diagW = hasPhotos ? 7.6 : 12.03;

      if (sketchPng) {
        slide.addImage({
          data: sketchPng.dataUrl,
          x: 0.65,
          y: 1.68,
          w: diagW,
          h: 4.5,
          sizing: { type: 'contain', w: diagW, h: 4.5 },
        });
      }

      if (hasPhotos) {
        const refImg = await loadImageAsBase64(s.photos![0].url);
        if (refImg) {
          slide.addShape('roundRect', {
            x: 8.45,
            y: 1.68,
            w: 4.23,
            h: 4.5,
            rectRadius: 0.06,
            fill: { color: COLORS.canvas },
            line: { color: COLORS.border, width: 1 },
          });
          slide.addImage({
            data: refImg.dataUrl,
            x: 8.55,
            y: 1.78,
            w: 4.03,
            h: 3.55,
            sizing: { type: 'contain', w: 4.03, h: 3.55 },
          });
          slide.addText(s.photos![0].caption, {
            x: 8.55,
            y: 5.4,
            w: 4.03,
            h: 0.7,
            fontSize: 10,
            color: COLORS.slateText,
            fontFace: 'Calibri',
          });
        }
      }

      if (s.sketchCaption) {
        slide.addText(s.sketchCaption, {
          x: 0.65,
          y: 6.32,
          w: 12.03,
          h: 0.5,
          fontSize: 11.5,
          italic: true,
          color: COLORS.slateMuted,
          fontFace: 'Calibri',
        });
      }
      continue;
    }

    // 6. COMPARISON TABLE SLIDE
    if (s.type === 'comparison-table' && s.comparisonTable) {
      const tbl = s.comparisonTable;
      const rows: PptxGenJS.TableRow[] = [
        tbl.headers.map((h) => ({
          text: h,
          options: { bold: true, fill: { color: COLORS.indigo }, color: COLORS.white, fontSize: 12.5 },
        })),
        ...tbl.rows.map((r, rIdx) =>
          r.map((cell, cIdx) => ({
            text: cell,
            options: {
              bold: cIdx === 0,
              fill: { color: rIdx % 2 === 0 ? COLORS.white : COLORS.canvas },
              color: cIdx === 0 ? COLORS.indigo : COLORS.slateText,
              fontSize: 11.5,
            },
          }))
        ),
      ];
      slide.addTable(rows, {
        x: 0.65,
        y: 1.7,
        w: 12.03,
        colW: [2.6, 4.7, 4.73],
        border: { pt: 1, color: COLORS.border },
        valign: 'middle',
        margin: 0.1,
      });
      continue;
    }

    // 7. TWO-COLUMN DUTIES / PROS-CONS SLIDE
    if (s.type === 'pros-cons' && s.prosCons) {
      const pc = s.prosCons;
      const drawCol = (x: number, title: string, items: string[], bg: string, border: string, titleColor: string) => {
        slide.addShape('roundRect', {
          x,
          y: 1.72,
          w: 5.85,
          h: 4.95,
          rectRadius: 0.08,
          fill: { color: bg },
          line: { color: border, width: 1 },
        });
        slide.addText(title, {
          x: x + 0.25,
          y: 1.9,
          w: 5.35,
          h: 0.45,
          fontSize: 16,
          bold: true,
          color: titleColor,
          fontFace: 'Calibri',
        });
        slide.addText(
          items.map((it) => `• ${it}`).join('\n\n'),
          {
            x: x + 0.25,
            y: 2.45,
            w: 5.35,
            h: 4.05,
            fontSize: 12.5,
            color: COLORS.slateText,
            fontFace: 'Calibri',
            valign: 'top',
          }
        );
      };
      drawCol(0.65, pc.leftTitle, pc.leftItems, COLORS.indigoSoft, 'C7D2FE', COLORS.indigo);
      drawCol(6.83, pc.rightTitle, pc.rightItems, COLORS.emeraldSoft, 'A7F3D0', COLORS.emerald);
      continue;
    }

    // 8. FORMULA SLIDE
    if (s.type === 'formula' && s.formulaBlock) {
      const fb = s.formulaBlock;
      slide.addShape('roundRect', {
        x: 0.65,
        y: 1.72,
        w: 12.03,
        h: 1.7,
        rectRadius: 0.08,
        fill: { color: COLORS.indigoSoft },
        line: { color: COLORS.indigo, width: 1.2 },
      });
      if (fb.label) {
        slide.addText(fb.label, {
          x: 0.9,
          y: 1.85,
          w: 11.5,
          h: 0.35,
          fontSize: 12,
          bold: true,
          align: 'center',
          color: COLORS.indigo,
          fontFace: 'Calibri',
        });
      }
      slide.addText(cleanMathToReadable(fb.equation), {
        x: 0.9,
        y: 2.25,
        w: 11.5,
        h: 0.95,
        fontSize: 21,
        bold: true,
        align: 'center',
        color: COLORS.navy,
        fontFace: 'Consolas',
      });

      if (fb.description) {
        slide.addText(fb.description, {
          x: 0.65,
          y: 3.55,
          w: 12.03,
          h: 0.65,
          fontSize: 12.5,
          italic: true,
          color: COLORS.slateText,
          fontFace: 'Calibri',
        });
      }

      if (fb.symbols && fb.symbols.length > 0) {
        const rows: PptxGenJS.TableRow[] = [
          [
            { text: 'Symbol', options: { bold: true, fill: { color: COLORS.navy }, color: COLORS.white } },
            { text: 'Parameter', options: { bold: true, fill: { color: COLORS.navy }, color: COLORS.white } },
            { text: 'Unit', options: { bold: true, fill: { color: COLORS.navy }, color: COLORS.white } },
            { text: 'Physical Meaning', options: { bold: true, fill: { color: COLORS.navy }, color: COLORS.white } },
          ],
          ...fb.symbols.map((sym) => [
            { text: cleanMathToReadable(sym.symbol), options: { bold: true, color: COLORS.indigo } },
            { text: sym.name },
            { text: sym.unit || '-' },
            { text: sym.description || '' },
          ]),
        ];
        slide.addTable(rows, {
          x: 0.65,
          y: 4.3,
          w: 12.03,
          colW: [1.8, 3.0, 1.2, 6.03],
          fontSize: 11,
          border: { pt: 0.8, color: COLORS.border },
          valign: 'middle',
        });
      }
      continue;
    }

    // 9. WORKED EXAMPLE SLIDE
    if (s.type === 'worked-example' && s.workedExample) {
      const ex = s.workedExample;
      slide.addShape('roundRect', {
        x: 0.65,
        y: 1.7,
        w: 5.2,
        h: 5.05,
        rectRadius: 0.08,
        fill: { color: COLORS.canvas },
        line: { color: COLORS.border, width: 1 },
      });
      slide.addText('Problem Statement & Given Data', {
        x: 0.85,
        y: 1.88,
        w: 4.8,
        h: 0.35,
        fontSize: 14,
        bold: true,
        color: COLORS.indigo,
        fontFace: 'Calibri',
      });
      slide.addText(cleanMathToReadable(ex.problem), {
        x: 0.85,
        y: 2.3,
        w: 4.8,
        h: 2.1,
        fontSize: 12,
        color: COLORS.navy,
        fontFace: 'Calibri',
      });
      if (ex.given) {
        const givenLines = Object.entries(ex.given)
          .map(([k, v]) => `• ${k}: ${cleanMathToReadable(v)}`)
          .join('\n');
        slide.addText(givenLines, {
          x: 0.85,
          y: 4.5,
          w: 4.8,
          h: 2.0,
          fontSize: 11.5,
          color: COLORS.slateText,
          fontFace: 'Calibri',
        });
      }

      // Steps on right
      ex.steps.forEach((st, stIdx) => {
        const sy = 1.7 + stIdx * 1.45;
        slide.addShape('roundRect', {
          x: 6.1,
          y: sy,
          w: 6.58,
          h: 1.32,
          rectRadius: 0.06,
          fill: { color: COLORS.white },
          line: { color: COLORS.border, width: 1 },
        });
        slide.addText(`Step ${st.stepNumber}: ${st.title}`, {
          x: 6.3,
          y: sy + 0.1,
          w: 6.2,
          h: 0.3,
          fontSize: 12,
          bold: true,
          color: COLORS.indigo,
          fontFace: 'Calibri',
        });
        const bodyText = st.math
          ? `${cleanMathToReadable(st.math)}\n${cleanMathToReadable(st.explanation)}`
          : cleanMathToReadable(st.explanation);
        slide.addText(bodyText, {
          x: 6.3,
          y: sy + 0.42,
          w: 6.2,
          h: 0.82,
          fontSize: 11,
          color: COLORS.slateText,
          fontFace: 'Calibri',
        });
      });

      slide.addShape('roundRect', {
        x: 6.1,
        y: 6.12,
        w: 6.58,
        h: 0.62,
        rectRadius: 0.06,
        fill: { color: COLORS.emeraldSoft },
        line: { color: COLORS.emerald, width: 1 },
      });
      slide.addText(`Final Answer: ${cleanMathToReadable(ex.finalAnswer)}`, {
        x: 6.3,
        y: 6.22,
        w: 6.2,
        h: 0.42,
        fontSize: 12.5,
        bold: true,
        color: COLORS.emerald,
        fontFace: 'Calibri',
      });
      continue;
    }

    // 10. MISCONCEPTIONS / SOURCES OF ERRORS SLIDE
    if (s.type === 'misconceptions' && s.misconceptions) {
      s.misconceptions.slice(0, 6).forEach((m, idx) => {
        const c = idx % 2;
        const r = Math.floor(idx / 2);
        const mx = 0.65 + c * 6.15;
        const my = 1.68 + r * 1.72;
        slide.addShape('roundRect', {
          x: mx,
          y: my,
          w: 5.88,
          h: 1.56,
          rectRadius: 0.06,
          fill: { color: COLORS.canvas },
          line: { color: COLORS.border, width: 1 },
        });
        slide.addText(`⚠ ${m.mistake}`, {
          x: mx + 0.16,
          y: my + 0.1,
          w: 5.56,
          h: 0.4,
          fontSize: 11.5,
          bold: true,
          color: COLORS.rose,
          fontFace: 'Calibri',
        });
        slide.addText(`Impact: ${m.consequence}\nControl: ${m.fieldPrevention}`, {
          x: mx + 0.16,
          y: my + 0.52,
          w: 5.56,
          h: 0.96,
          fontSize: 10.5,
          color: COLORS.slateText,
          fontFace: 'Calibri',
        });
      });
      continue;
    }

    // 11. QUIZ / CHECK UNDERSTANDING SLIDE
    if (s.type === 'check-understanding' && s.quiz) {
      const q = s.quiz;
      slide.addShape('roundRect', {
        x: 0.65,
        y: 1.72,
        w: 12.03,
        h: 1.15,
        rectRadius: 0.08,
        fill: { color: COLORS.indigoSoft },
        line: { color: 'C7D2FE', width: 1 },
      });
      slide.addText(cleanMathToReadable(q.question), {
        x: 0.9,
        y: 1.88,
        w: 11.5,
        h: 0.85,
        fontSize: 15,
        bold: true,
        color: COLORS.navy,
        fontFace: 'Calibri',
      });
      q.options.forEach((opt, idx) => {
        const oy = 3.05 + idx * 0.72;
        slide.addShape('roundRect', {
          x: 0.65,
          y: oy,
          w: 12.03,
          h: 0.6,
          rectRadius: 0.06,
          fill: { color: COLORS.white },
          line: { color: COLORS.border, width: 1 },
        });
        slide.addText(`${String.fromCharCode(65 + idx)}. ${opt}`, {
          x: 0.9,
          y: oy + 0.1,
          w: 11.5,
          h: 0.4,
          fontSize: 12.5,
          color: COLORS.slateText,
          fontFace: 'Calibri',
        });
      });
      slide.addText(
        `Answer: Option ${String.fromCharCode(65 + q.correctIndex)} — ${cleanMathToReadable(q.explanation)}`,
        {
          x: 0.65,
          y: 6.08,
          w: 12.03,
          h: 0.8,
          fontSize: 11,
          bold: true,
          color: COLORS.emerald,
          fontFace: 'Calibri',
        }
      );
      continue;
    }

    // Fallback bullets slide
    if (s.bullets) {
      slide.addText(s.bullets.map((b) => `• ${b}`).join('\n\n'), {
        x: 0.75,
        y: 1.85,
        w: 11.8,
        h: 4.8,
        fontSize: 15,
        color: COLORS.slateText,
        fontFace: 'Calibri',
      });
    }
  }

  onProgress?.('Saving PowerPoint (.pptx)...');
  const safeName = chapter.chapterNumber.replace(/\s+/g, '_');
  await pptx.writeFile({ fileName: `Construction_Survey_${safeName}_Deck.pptx` });
}
