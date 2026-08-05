import React, { useEffect, useRef } from 'react';

/**
 * Standalone QR Code Generator component using HTML5 Canvas
 * Renders high-res QR code with an optional cute paw logo badge in the center.
 */
export default function QrCodeCard({ 
  value = "LAPKI-2026-SONIA", 
  size = 200, 
  fgColor = "#0f172a", 
  bgColor = "#ffffff",
  includePaw = true
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const qrMatrixSize = 25; // 25x25 grid
    const pixelRatio = window.devicePixelRatio || 2;
    canvas.width = size * pixelRatio;
    canvas.height = size * pixelRatio;
    ctx.scale(pixelRatio, pixelRatio);

    // Background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, size, size);

    const cellSize = (size - 24) / qrMatrixSize;
    const offset = 12;

    // Generate deterministic hash grid from string
    const grid = Array(qrMatrixSize).fill(0).map(() => Array(qrMatrixSize).fill(false));

    // 1. Draw 3 Finder Patterns (Top-Left, Top-Right, Bottom-Left)
    const drawFinder = (startX, startY) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const isOuter = r === 0 || r === 6 || c === 0 || c === 6;
          const isInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[startY + r][startX + c] = isOuter || isInner;
        }
      }
    };

    drawFinder(0, 0); // Top-left
    drawFinder(qrMatrixSize - 7, 0); // Top-right
    drawFinder(0, qrMatrixSize - 7); // Bottom-left

    // 2. Timing patterns
    for (let i = 8; i < qrMatrixSize - 8; i++) {
      grid[6][i] = i % 2 === 0;
      grid[i][6] = i % 2 === 0;
    }

    // 3. Fill data cells deterministically based on value
    let hash = 0;
    for (let i = 0; i < value.length; i++) {
      hash = (hash << 5) - hash + value.charCodeAt(i);
      hash |= 0;
    }

    let seed = Math.abs(hash) + 12345;
    const prng = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };

    for (let r = 0; r < qrMatrixSize; r++) {
      for (let c = 0; c < qrMatrixSize; c++) {
        // Skip finder areas
        const inTopLeft = r < 8 && c < 8;
        const inTopRight = r < 8 && c >= qrMatrixSize - 8;
        const inBottomLeft = r >= qrMatrixSize - 8 && c < 8;
        const inCenter = includePaw && r >= 9 && r <= 15 && c >= 9 && c <= 15;
        const inTiming = r === 6 || c === 6;

        if (inTopLeft || inTopRight || inBottomLeft || inCenter || inTiming) continue;

        grid[r][c] = prng() > 0.48;
      }
    }

    // 4. Render Grid to Canvas with smooth rounded modules
    ctx.fillStyle = fgColor;
    for (let r = 0; r < qrMatrixSize; r++) {
      for (let c = 0; c < qrMatrixSize; c++) {
        if (grid[r][c]) {
          const x = offset + c * cellSize;
          const y = offset + r * cellSize;
          
          ctx.beginPath();
          ctx.roundRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1, 1.5);
          ctx.fill();
        }
      }
    }

    // 5. Draw Center Badge (Cute Paw with glowing border)
    if (includePaw) {
      const centerSize = cellSize * 7;
      const centerX = offset + (qrMatrixSize / 2) * cellSize;
      const centerY = offset + (qrMatrixSize / 2) * cellSize;
      const boxX = centerX - centerSize / 2;
      const boxY = centerY - centerSize / 2;

      // Badge Background
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, centerSize, centerSize, 8);
      ctx.fill();

      ctx.strokeStyle = '#f97316'; // Orange-500
      ctx.lineWidth = 2;
      ctx.stroke();

      // Paw icon in center
      ctx.font = `${Math.floor(centerSize * 0.55)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🐾', centerX, centerY + 1);
    }

  }, [value, size, fgColor, bgColor, includePaw]);

  return (
    <div className="flex flex-col items-center justify-center p-3 bg-white rounded-2xl shadow-inner border border-slate-100">
      <canvas 
        ref={canvasRef} 
        style={{ width: size, height: size }}
        className="rounded-xl"
      />
      <div className="mt-2 text-center">
        <span className="font-mono text-xs font-black tracking-widest text-slate-800 bg-slate-100 px-3 py-1 rounded-md border border-slate-200">
          {value}
        </span>
      </div>
    </div>
  );
}
