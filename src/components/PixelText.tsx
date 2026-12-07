// 5x7 crisp bitmap pixel glyphs for editorial display typography
const GLYPHS: Record<string, string[]> = {
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  a: ["00000", "00000", "01110", "00001", "01111", "10001", "01111"],
  d: ["00001", "00001", "01101", "10011", "10001", "10001", "01111"],
  f: ["00111", "01000", "11110", "01000", "01000", "01000", "01000"],
  i: ["00100", "00000", "01100", "00100", "00100", "00100", "01110"],
  m: ["00000", "00000", "11010", "10101", "10101", "10001", "10001"],
  n: ["00000", "00000", "10110", "11001", "10001", "10001", "10001"],
  o: ["00000", "00000", "01110", "10001", "10001", "10001", "01110"],
  r: ["00000", "00000", "10110", "11001", "10000", "10000", "10000"],
  s: ["00000", "00000", "01111", "10000", "01110", "00001", "11110"],
  t: ["01000", "01000", "11110", "01000", "01000", "01001", "00110"],
  u: ["00000", "00000", "10001", "10001", "10001", "10011", "01101"],
  "'": ["00100", "00100", "01000", "00000", "00000", "00000", "00000"],
  ",": ["00000", "00000", "00000", "00000", "00000", "00100", "01000"],
  ".": ["00000", "00000", "00000", "00000", "00000", "00000", "00100"],
  " ": ["000", "000", "000", "000", "000", "000", "000"],
};

interface PixelTextProps {
  lines: string[];
  className?: string;
  gap?: number;
  lineGap?: number;
}

export function PixelText({
  lines,
  className = "",
  gap = 1,
  lineGap = 3,
}: PixelTextProps) {
  const rects: { x: number; y: number }[] = [];
  let maxWidth = 0;
  let currentY = 0;

  lines.forEach((line, lineIdx) => {
    let cursorX = 0;
    for (const char of line) {
      const glyph = GLYPHS[char] ?? GLYPHS[" "];
      const glyphWidth = glyph[0].length;
      for (let row = 0; row < glyph.length; row++) {
        for (let col = 0; col < glyphWidth; col++) {
          if (glyph[row][col] === "1") {
            rects.push({ x: cursorX + col, y: currentY + row });
          }
        }
      }
      cursorX += glyphWidth + gap;
    }
    const lineWidth = Math.max(0, cursorX - gap);
    if (lineWidth > maxWidth) {
      maxWidth = lineWidth;
    }
    currentY += 7 + (lineIdx < lines.length - 1 ? lineGap : 0);
  });

  // Center each line horizontally relative to maxWidth
  const centeredRects: { x: number; y: number }[] = [];
  let lineY = 0;
  lines.forEach((line, lineIdx) => {
    let lineWidth = 0;
    for (const char of line) {
      const glyph = GLYPHS[char] ?? GLYPHS[" "];
      lineWidth += glyph[0].length + gap;
    }
    lineWidth = Math.max(0, lineWidth - gap);
    const offsetX = Math.floor((maxWidth - lineWidth) / 2);

    let cursorX = offsetX;
    for (const char of line) {
      const glyph = GLYPHS[char] ?? GLYPHS[" "];
      const glyphWidth = glyph[0].length;
      for (let row = 0; row < glyph.length; row++) {
        for (let col = 0; col < glyphWidth; col++) {
          if (glyph[row][col] === "1") {
            centeredRects.push({ x: cursorX + col, y: lineY + row });
          }
        }
      }
      cursorX += glyphWidth + gap;
    }
    lineY += 7 + (lineIdx < lines.length - 1 ? lineGap : 0);
  });

  const totalHeight = currentY;

  return (
    <svg
      viewBox={`0 0 ${maxWidth} ${totalHeight}`}
      className={className}
      shapeRendering="crispEdges"
      role="img"
      aria-label={lines.join(" ")}
    >
      {centeredRects.map((rect, i) => (
        <rect
          key={i}
          x={rect.x}
          y={rect.y}
          width={0.92}
          height={0.92}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}
