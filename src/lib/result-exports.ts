const canvasJpeg = (canvas:HTMLCanvasElement) => new Promise<Uint8Array>((resolve, reject) => canvas.toBlob(async (blob) => blob ? resolve(new Uint8Array(await blob.arrayBuffer())) : reject(new Error('PDF image failed')), 'image/jpeg', .92));
const pdfFromJpegs = (images:{ bytes:Uint8Array; width:number; height:number }[]) => { const encoder = new TextEncoder(), objects = new Map<number,Uint8Array>(); const bytes = (value:string) => encoder.encode(value); const join = (parts:Uint8Array[]) => { const result = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0)); let offset = 0; parts.forEach((part) => { result.set(part, offset); offset += part.length; }); return result; }; objects.set(1, bytes('<< /Type /Catalog /Pages 2 0 R >>')); objects.set(2, bytes(`<< /Type /Pages /Count ${images.length} /Kids [${images.map((_, index) => `${3 + index * 3} 0 R`).join(' ')}] >>`)); images.forEach((image, index) => { const page = 3 + index * 3, content = page + 1, picture = page + 2; objects.set(page, bytes(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 ${picture} 0 R >> >> /Contents ${content} 0 R >>`)); const drawing = bytes('q\n595 0 0 842 0 0 cm\n/Im0 Do\nQ'); objects.set(content, join([bytes(`<< /Length ${drawing.length} >>\nstream\n`), drawing, bytes('\nendstream')])); objects.set(picture, join([bytes(`<< /Type /XObject /Subtype /Image /Width ${image.width} /Height ${image.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.bytes.length} >>\nstream\n`), image.bytes, bytes('\nendstream')])); }); const chunks:Uint8Array[] = [new Uint8Array([37,80,68,70,45,49,46,52,10,37,226,227,207,211,10])], offsets = [0]; let position = chunks[0].length; for (let number = 1; number <= objects.size; number += 1) { offsets[number] = position; const chunk = join([bytes(`${number} 0 obj\n`), objects.get(number)!, bytes('\nendobj\n')]); chunks.push(chunk); position += chunk.length; } const xref = position, entries = ['0000000000 65535 f ', ...offsets.slice(1).map((offset) => `${String(offset).padStart(10, '0')} 00000 n `)]; chunks.push(bytes(`xref\n0 ${objects.size + 1}\n${entries.join('\n')}\ntrailer\n<< /Size ${objects.size + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`)); return new Blob(chunks as BlobPart[], { type: 'application/pdf' }); };

export function bindResultExports(root: HTMLElement, filename: string, lines: () => string[]) {
  root.querySelectorAll<HTMLButtonElement>('[data-export-format]').forEach((button) => {
    button.addEventListener('click', async () => {
      const content = lines();
      if (!content.length) return;
      const format = button.dataset.exportFormat === 'TXT' ? 'txt' : 'pdf';
      button.disabled = true;
      try {
        const blob = format === 'txt'
          ? new Blob(['\uFEFF', content.join('\n'), '\n'], { type: 'text/plain;charset=utf-8' })
          : await renderReport(root, content);
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${filename}.${format}`;
        document.body.append(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      } finally {
        button.disabled = false;
      }
    });
  });
}

async function renderReport(root: HTMLElement, lines: string[]) {
  await document.fonts.ready;
  const font = getComputedStyle(root).getPropertyValue('--font-sans').trim() || 'Inter, sans-serif';
  const accent = getComputedStyle(root).getPropertyValue('--export-accent').trim();
  const pages: HTMLCanvasElement[] = [];
  let context: CanvasRenderingContext2D;
  let y = 0;
  function startPage() {
    const canvas = document.createElement('canvas');
    canvas.width = 1240;
    canvas.height = 1754;
    pages.push(canvas);
    context = canvas.getContext('2d')!;
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = accent;
    context.fillRect(74, 72, 1092, 8);
    y = 145;
  }
  startPage();
  lines.forEach((line, index) => {
    const fontStyle = index === 0 ? `700 42px ${font}` : `400 27px ${font}`;
    let row = '';
    const drawRow = (value: string) => {
      if (y > 1660) startPage();
      context.font = fontStyle;
      context.fillStyle = '#142034';
      context.fillText(value, 74, y, 1092);
      y += index === 0 ? 59 : 39;
    };
    context.font = fontStyle;
    for (const word of line.split(/\s+/)) {
      const next = row ? `${row} ${word}` : word;
      if (row && context.measureText(next).width > 1092) {
        drawRow(row);
        row = word;
      } else row = next;
    }
    drawRow(row);
  });
  return pdfFromJpegs(await Promise.all(pages.map(async (page) => ({
    bytes: await canvasJpeg(page), width: page.width, height: page.height,
  }))));
}
