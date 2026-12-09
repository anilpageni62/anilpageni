import { VisualSketchKey } from '../types/courseTypes';
import { resolvePublicAssetUrl } from './assetUrl';

export interface LoadedImageInfo {
  dataUrl: string;
  width: number;
  height: number;
}

/**
 * Fetches an asset URL (with GitHub Pages BASE_URL support) and returns base64 + natural dimensions.
 */
export async function loadImageAsBase64(rawUrl: string): Promise<LoadedImageInfo | null> {
  if (!rawUrl || typeof window === 'undefined') return null;
  try {
    const resolved = resolvePublicAssetUrl(rawUrl);
    const res = await fetch(resolved);
    if (!res.ok) return null;
    const blob = await res.blob();
    const dataUrl = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve((reader.result as string) || '');
      reader.onerror = () => resolve('');
      reader.readAsDataURL(blob);
    });
    if (!dataUrl) return null;

    const dims = await new Promise<{ width: number; height: number }>((resolve) => {
      const img = new Image();
      img.onload = () => resolve({ width: img.naturalWidth || 800, height: img.naturalHeight || 600 });
      img.onerror = () => resolve({ width: 800, height: 600 });
      img.src = dataUrl;
    });

    return { dataUrl, width: dims.width, height: dims.height };
  } catch {
    return null;
  }
}

/**
 * Renders crisp engineering schematics to PNG data URLs for PPTX and PDF export.
 */
export function renderSketchToPng(sketchKey: VisualSketchKey): LoadedImageInfo | null {
  if (typeof document === 'undefined') return null;
  const w = 1200;
  const h = 520;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Clean off-white background + subtle engineering grid
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const drawBox = (
    x: number,
    y: number,
    bw: number,
    bh: number,
    fill: string,
    stroke: string,
    radius = 14
  ) => {
    ctx.beginPath();
    ctx.roundRect(x, y, bw, bh, radius);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  };

  if (sketchKey === 'surveying-vs-settingout') {
    // Top row: Normal Surveying
    drawBox(40, 36, 1120, 200, '#ffffff', '#4f46e5');
    ctx.fillStyle = '#312e81';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('1. Normal Topographic Surveying (Existing Ground -> Design Plan)', 70, 80);

    drawBox(80, 108, 280, 100, '#ecfdf5', '#059669');
    ctx.fillStyle = '#065f46';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('Physical Ground Terrain', 112, 150);
    ctx.font = '16px sans-serif';
    ctx.fillText('Features, elevations, boundaries', 105, 180);

    drawBox(460, 108, 280, 100, '#eef2ff', '#4f46e5');
    ctx.fillStyle = '#312e81';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('Field Measurement', 515, 150);
    ctx.font = '16px sans-serif';
    ctx.fillText('Angles, distances, levels -> (E,N,Z)', 478, 180);

    drawBox(840, 108, 280, 100, '#f8fafc', '#475569');
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('Scaled Map / Contour Plan', 862, 150);
    ctx.font = '16px sans-serif';
    ctx.fillText('Baseline input for design', 885, 180);

    // Arrows
    ctx.strokeStyle = '#4f46e5';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(365, 158);
    ctx.lineTo(452, 158);
    ctx.moveTo(745, 158);
    ctx.lineTo(832, 158);
    ctx.stroke();

    // Bottom row: Setting Out (Reverse Process)
    drawBox(40, 274, 1120, 210, '#ffffff', '#059669');
    ctx.fillStyle = '#065f46';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('2. Construction Survey / Setting Out (Reverse Process: Design Plan -> Ground)', 70, 318);

    drawBox(80, 348, 280, 105, '#ecfdf5', '#059669');
    ctx.fillStyle = '#065f46';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('Staked Construction Site', 105, 392);
    ctx.font = '16px sans-serif';
    ctx.fillText('Pegs, batter boards, cut/fill marks', 95, 422);

    drawBox(460, 348, 280, 105, '#ecfeff', '#0284c7');
    ctx.fillStyle = '#0c4a6e';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('Control & Stakeout Rays', 488, 392);
    ctx.font = '16px sans-serif';
    ctx.fillText('Azimuth alpha, DH, RL_design', 495, 422);

    drawBox(840, 348, 280, 105, '#eef2ff', '#4f46e5');
    ctx.fillStyle = '#312e81';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('Engineering Design Plan', 868, 392);
    ctx.font = '16px sans-serif';
    ctx.fillText('Floor grids, L-sections, coordinates', 858, 422);

    // Reverse Arrows (Right to Left)
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(835, 400);
    ctx.lineTo(748, 400);
    ctx.moveTo(455, 400);
    ctx.lineTo(368, 400);
    ctx.stroke();
  } else if (sketchKey === 'whole-to-part') {
    // Left box: Whole to Part
    drawBox(40, 36, 540, 448, '#ffffff', '#059669');
    ctx.fillStyle = '#065f46';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('Principle 1: Working Whole to Part', 70, 80);

    // Primary Triangle
    ctx.strokeStyle = '#4f46e5';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(110, 400);
    ctx.lineTo(310, 120);
    ctx.lineTo(510, 400);
    ctx.closePath();
    ctx.fillStyle = 'rgba(79,70,229,0.08)';
    ctx.fill();
    ctx.stroke();

    // Secondary Traverse
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(215, 240, 190, 120);
    ctx.setLineDash([]);

    // Building footprint
    ctx.fillStyle = 'rgba(5,150,105,0.25)';
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 3;
    ctx.fillRect(265, 275, 90, 55);
    ctx.strokeRect(265, 275, 90, 55);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText('Primary Adjusted Frame (A-B-C)', 160, 445);

    // Right box: Part to Whole failure
    drawBox(620, 36, 540, 448, '#ffffff', '#e11d48');
    ctx.fillStyle = '#9f1239';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('Part to Whole (Cumulative Drift)', 650, 80);

    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(680, 320);
    ctx.lineTo(1100, 320);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = '#e11d48';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(680, 320);
    ctx.lineTo(790, 298);
    ctx.lineTo(900, 255);
    ctx.lineTo(1010, 195);
    ctx.lineTo(1100, 125);
    ctx.stroke();

    ctx.fillStyle = '#9f1239';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('Error grows linearly: sum(e_i)', 760, 445);
  } else if (sketchKey === 'building-diagonal-check') {
    drawBox(40, 36, 1120, 448, '#ffffff', '#4f46e5');
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('Foundation Squaring: Batter Boards & Independent Diagonal Check', 70, 80);

    // Rectangle
    ctx.strokeStyle = '#059669';
    ctx.fillStyle = 'rgba(16,185,129,0.12)';
    ctx.lineWidth = 4;
    ctx.fillRect(260, 140, 680, 250);
    ctx.strokeRect(260, 140, 680, 250);

    // Diagonals
    ctx.setLineDash([10, 6]);
    ctx.strokeStyle = '#4f46e5';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(260, 140);
    ctx.lineTo(940, 390);
    ctx.moveTo(260, 390);
    ctx.lineTo(940, 140);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#312e81';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('d1 = sqrt(L^2 + W^2)', 380, 225);
    ctx.fillText('d2 = d1 within +/- 10 mm', 580, 320);
    ctx.fillStyle = '#0f172a';
    ctx.fillText('Length L = 24.000 m', 500, 430);
    ctx.fillText('W = 10.000 m', 70, 275);
  } else if (sketchKey === 'cut-fill-profile') {
    drawBox(40, 36, 1120, 448, '#ffffff', '#4f46e5');
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('Longitudinal Profile (L-Section): Formation Grade vs Existing Ground', 70, 80);

    // Ground curve
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(100, 290);
    ctx.bezierCurveTo(320, 140, 560, 180, 740, 340);
    ctx.bezierCurveTo(880, 410, 990, 320, 1100, 240);
    ctx.stroke();

    // Design grade line
    ctx.strokeStyle = '#4f46e5';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(100, 310);
    ctx.lineTo(1100, 250);
    ctx.stroke();

    ctx.fillStyle = '#b45309';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('CUT Zone (Delta H < 0)', 330, 175);
    ctx.fillStyle = '#047857';
    ctx.fillText('FILL Zone (Delta H > 0)', 770, 395);
    ctx.fillStyle = '#312e81';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('CH 0+000                              CH 0+050                              CH 0+100', 110, 452);
  } else if (sketchKey === 'infrastructure-smartart') {
    drawBox(320, 30, 560, 72, '#4f46e5', '#312e81');
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('Public Works Infrastructure', 440, 75);

    drawBox(60, 150, 510, 330, '#ecfdf5', '#059669');
    ctx.fillStyle = '#065f46';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('Hard Infrastructure (Physical)', 155, 195);
    ctx.font = '18px sans-serif';
    ['• Buildings & Urban Complexes', '• Highways, Railways, Airways, Ports', '• Water Pipelines & Sewerage', '• Hydropower Dams & Power Grids'].forEach((t, i) => {
      ctx.fillText(t, 95, 250 + i * 50);
    });

    drawBox(630, 150, 510, 330, '#fffbeb', '#d97706');
    ctx.fillStyle = '#92400e';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText('Soft Infrastructure (Institutions)', 720, 195);
    ctx.font = '18px sans-serif';
    ['• Financial & Capital Systems', '• Health Care & Education Systems', '• Governance & Law Enforcement', '• IT, Policies & Emergency Services'].forEach((t, i) => {
      ctx.fillText(t, 665, 250 + i * 50);
    });
  } else {
    // Power Grid or Combined Sewer schematic
    drawBox(40, 36, 1120, 448, '#ffffff', '#0284c7');
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 24px sans-serif';
    const title =
      sketchKey === 'power-grid-flow'
        ? 'Electrical Power Grid: Civil Survey Touchpoints'
        : 'Combined Sewer Overflow (CSO) Control Schematic';
    ctx.fillText(title, 70, 82);

    const nodes =
      sketchKey === 'power-grid-flow'
        ? ['1. Hydro Dam', '2. Step-Up Yard', '3. HV Towers', '4. Distribution']
        : ['1. Homes & Drains', '2. Control Weir A', '3. Treatment B', '4. Storm Overflow D'];

    nodes.forEach((lbl, i) => {
      const bx = 70 + i * 275;
      drawBox(bx, 180, 235, 170, i % 2 === 0 ? '#eef2ff' : '#ecfdf5', '#4f46e5');
      ctx.fillStyle = '#1e293b';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText(lbl, bx + 22, 270);
      if (i < 3) {
        ctx.strokeStyle = '#4f46e5';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(bx + 238, 265);
        ctx.lineTo(bx + 272, 265);
        ctx.stroke();
      }
    });
  }

  return {
    dataUrl: canvas.toDataURL('image/png'),
    width: w,
    height: h,
  };
}
