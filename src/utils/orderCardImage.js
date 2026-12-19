import { formatPhone } from './index.js';

function wrapTextLines(ctx, text, maxWidth) {
  const raw = String(text ?? '').trim();
  if (!raw) return [''];

  const paragraphs = raw.split(/\r?\n/);
  const lines = [];

  for (const paragraph of paragraphs) {
    const words = paragraph.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      continue;
    }

    let current = words[0];
    for (let i = 1; i < words.length; i += 1) {
      const next = `${current} ${words[i]}`;
      if (ctx.measureText(next).width <= maxWidth) {
        current = next;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  }

  return lines.length > 0 ? lines : [''];
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Generates and downloads a crisp HiDPI editorial PNG card for a menu order or quote inquiry.
 * Reads brand & contact values exclusively from the provided `site` and `contact` objects.
 */
export async function downloadOrderCardImage({
  site = {},
  contact = {},
  eyebrow = 'ORDER SUMMARY',
  title = 'Menu Order Inquiry',
  details = [],
  items = [],
  totalLabel = 'Estimated Total',
  totalText = '',
  footerNote = '',
  filename = 'catering-order.png',
}) {
  if (typeof document === 'undefined') {
    throw new Error('Image download is only supported in the browser.');
  }

  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback fonts if font loading check rejects
    }
  }

  const palette = {
    cream: '#FAF6F0',
    linen: '#F3ECE1',
    sand: '#E6DDD0',
    espresso: '#2C221E',
    mocha: '#5A4A42',
    muted: '#7A6B63',
    terracotta: '#B85C38',
    champagne: '#C89D54',
    white: '#FFFFFF',
  };

  const scale = 2;
  const width = 780;
  const outerPad = 36;
  const cardWidth = width - outerPad * 2;
  const innerPad = 32;
  const contentWidth = cardWidth - innerPad * 2;

  const serifFont = '"Cormorant Garamond", Georgia, serif';
  const sansFont = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

  const measureCanvas = document.createElement('canvas');
  const mctx = measureCanvas.getContext('2d');
  if (!mctx) {
    throw new Error('Canvas 2D context is unavailable.');
  }

  const cleanDetails = details
    .filter((entry) => entry && String(entry.value ?? '').trim() !== '')
    .map((entry) => ({
      label: String(entry.label || '').trim(),
      value: String(entry.value).trim(),
    }));

  const cleanItems = items
    .filter((item) => item && String(item.name ?? '').trim() !== '')
    .map((item) => ({
      qty: String(item.qty ?? '').trim(),
      name: String(item.name).trim(),
      meta: String(item.meta ?? '').trim(),
      subtotal: String(item.subtotal ?? '').trim(),
    }));

  // Pre-measure details block
  const detailLineHeight = 24;
  const detailRowGap = 12;
  const detailLabelWidth = 175;
  const detailValueMaxWidth = contentWidth - 40 - detailLabelWidth;

  mctx.font = `500 15px ${sansFont}`;
  const measuredDetails = cleanDetails.map((d) => {
    const lines = wrapTextLines(mctx, d.value, detailValueMaxWidth);
    return {
      ...d,
      lines,
      height: Math.max(1, lines.length) * detailLineHeight,
    };
  });

  // Pre-measure ordered items block
  const itemTitleMaxWidth = contentWidth - 170;
  const measuredItems = cleanItems.map((item) => {
    mctx.font = `700 16px ${sansFont}`;
    const nameText = item.qty ? `${item.qty} ${item.name}` : item.name;
    const nameLines = wrapTextLines(mctx, nameText, itemTitleMaxWidth);
    mctx.font = `400 13px ${sansFont}`;
    const metaLines = item.meta ? wrapTextLines(mctx, item.meta, itemTitleMaxWidth) : [];
    const textHeight = nameLines.length * 22 + (metaLines.length > 0 ? metaLines.length * 18 + 4 : 0);
    return {
      ...item,
      nameLines,
      metaLines,
      height: Math.max(28, textHeight),
    };
  });

  mctx.font = `400 13px ${sansFont}`;
  const footerNoteLines = footerNote ? wrapTextLines(mctx, footerNote, contentWidth - 40) : [];

  const brandName = String(site.name || '').trim();
  const brandTagline = String(site.tagline || '').trim();
  const primaryPhone = contact.phones?.[0] ? formatPhone(contact.phones[0]) : '';
  const primaryEmail = contact.emails?.[0]?.address || '';
  const contactLine = [primaryPhone, primaryEmail].filter(Boolean).join('  •  ');

  // Measure title wrapping
  mctx.font = `700 32px ${serifFont}`;
  const titleLines = wrapTextLines(mctx, title, contentWidth);

  // Calculate vertical metrics
  const headerHeight = 148;
  const titleSectionHeight = 24 + 20 + titleLines.length * 38 + 18;

  const detailsBoxInnerPad = 20;
  const detailsHeaderHeight = 24;
  const detailsRowsHeight =
    measuredDetails.length > 0
      ? measuredDetails.reduce((sum, row) => sum + row.height, 0) +
        (measuredDetails.length - 1) * detailRowGap
      : 0;
  const detailsBoxHeight =
    measuredDetails.length > 0
      ? detailsBoxInnerPad * 2 + detailsHeaderHeight + 12 + detailsRowsHeight + 20
      : 0;

  const itemsHeaderHeight = 28;
  const itemsRowsHeight =
    measuredItems.length > 0
      ? measuredItems.reduce((sum, row) => sum + row.height + 24, 0)
      : 0;
  const itemsSectionHeight = measuredItems.length > 0 ? itemsHeaderHeight + 12 + itemsRowsHeight + 12 : 0;

  const totalBoxHeight = totalText ? 74 + 20 : 0;
  const noteBoxHeight =
    footerNoteLines.length > 0 ? 28 + footerNoteLines.length * 20 + 20 : 0;
  const footerHeight = 64;

  const height =
    headerHeight +
    titleSectionHeight +
    detailsBoxHeight +
    itemsSectionHeight +
    totalBoxHeight +
    noteBoxHeight +
    footerHeight;

  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to create canvas rendering context.');
  }

  ctx.scale(scale, scale);
  ctx.textBaseline = 'top';

  // Background
  ctx.fillStyle = palette.cream;
  ctx.fillRect(0, 0, width, height);

  // Espresso Header Banner
  ctx.fillStyle = palette.espresso;
  ctx.fillRect(0, 0, width, headerHeight);

  // Champagne top accent line
  ctx.fillStyle = palette.terracotta;
  ctx.fillRect(0, 0, width, 6);

  // Brand name & tagline inside header
  ctx.fillStyle = palette.champagne;
  ctx.font = `700 11px ${sansFont}`;
  ctx.fillText(String(eyebrow).toUpperCase(), outerPad, 28);

  if (brandName) {
    ctx.fillStyle = palette.cream;
    ctx.font = `700 34px ${serifFont}`;
    ctx.fillText(brandName, outerPad, 48);
  }

  if (brandTagline) {
    ctx.fillStyle = '#D9CBBF';
    ctx.font = `400 13px ${sansFont}`;
    ctx.fillText(brandTagline, outerPad, 92);
  }

  if (contactLine) {
    ctx.fillStyle = '#E8D9C8';
    ctx.font = `600 13px ${sansFont}`;
    ctx.fillText(contactLine, outerPad, 114);
  }

  let cursorY = headerHeight + 24;

  // Title section
  ctx.fillStyle = palette.terracotta;
  ctx.font = `700 11px ${sansFont}`;
  const generatedLabel = `GENERATED ${new Date().toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).toUpperCase()}`;
  ctx.fillText(generatedLabel, outerPad, cursorY);
  cursorY += 20;

  ctx.fillStyle = palette.espresso;
  ctx.font = `700 32px ${serifFont}`;
  for (const line of titleLines) {
    ctx.fillText(line, outerPad, cursorY);
    cursorY += 38;
  }
  cursorY += 18;

  // Event & Venue Details Card
  if (measuredDetails.length > 0) {
    const boxHeight = detailsBoxHeight - 20;
    drawRoundedRect(ctx, outerPad, cursorY, cardWidth, boxHeight, 18);
    ctx.fillStyle = palette.linen;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = palette.sand;
    ctx.stroke();

    let boxY = cursorY + detailsBoxInnerPad;
    ctx.fillStyle = palette.terracotta;
    ctx.font = `700 11px ${sansFont}`;
    ctx.fillText('EVENT & VENUE DETAILS', outerPad + 20, boxY);
    boxY += detailsHeaderHeight + 12;

    for (let i = 0; i < measuredDetails.length; i += 1) {
      const row = measuredDetails[i];
      ctx.fillStyle = palette.muted;
      ctx.font = `600 13px ${sansFont}`;
      ctx.fillText(row.label, outerPad + 20, boxY + 2);

      ctx.fillStyle = palette.espresso;
      ctx.font = `600 15px ${sansFont}`;
      row.lines.forEach((line, lineIdx) => {
        ctx.fillText(line, outerPad + 20 + detailLabelWidth, boxY + lineIdx * detailLineHeight);
      });

      boxY += row.height + detailRowGap;
    }

    cursorY += detailsBoxHeight;
  }

  // Ordered Dishes List
  if (measuredItems.length > 0) {
    ctx.fillStyle = palette.terracotta;
    ctx.font = `700 11px ${sansFont}`;
    ctx.fillText('ORDERED DISHES', outerPad, cursorY);
    cursorY += itemsHeaderHeight;

    // Divider line
    ctx.strokeStyle = palette.sand;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(outerPad, cursorY);
    ctx.lineTo(outerPad + cardWidth, cursorY);
    ctx.stroke();
    cursorY += 12;

    for (let i = 0; i < measuredItems.length; i += 1) {
      const item = measuredItems[i];
      const rowStartY = cursorY + 8;

      // Bullet dot
      ctx.fillStyle = palette.terracotta;
      ctx.beginPath();
      ctx.arc(outerPad + 6, rowStartY + 10, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Name lines
      ctx.fillStyle = palette.espresso;
      ctx.font = `700 16px ${sansFont}`;
      item.nameLines.forEach((line, idx) => {
        ctx.fillText(line, outerPad + 20, rowStartY + idx * 22);
      });

      // Meta lines
      if (item.metaLines.length > 0) {
        const metaStartY = rowStartY + item.nameLines.length * 22 + 4;
        ctx.fillStyle = palette.muted;
        ctx.font = `400 13px ${sansFont}`;
        item.metaLines.forEach((line, idx) => {
          ctx.fillText(line, outerPad + 20, metaStartY + idx * 18);
        });
      }

      // Subtotal right-aligned
      if (item.subtotal) {
        ctx.fillStyle = palette.espresso;
        ctx.font = `700 16px ${sansFont}`;
        const prevAlign = ctx.textAlign;
        ctx.textAlign = 'right';
        ctx.fillText(item.subtotal, outerPad + cardWidth, rowStartY);
        ctx.textAlign = prevAlign;
      }

      cursorY += item.height + 16;

      // Row divider
      ctx.strokeStyle = palette.sand;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(outerPad, cursorY);
      ctx.lineTo(outerPad + cardWidth, cursorY);
      ctx.stroke();

      cursorY += 8;
    }

    cursorY += 12;
  }

  // Estimated Total Box
  if (totalText) {
    drawRoundedRect(ctx, outerPad, cursorY, cardWidth, 74, 18);
    ctx.fillStyle = palette.espresso;
    ctx.fill();

    ctx.fillStyle = '#E8D9C8';
    ctx.font = `600 13px ${sansFont}`;
    ctx.fillText(totalLabel.toUpperCase(), outerPad + 24, cursorY + 28);

    ctx.fillStyle = palette.cream;
    ctx.font = `700 28px ${serifFont}`;
    const prevAlign = ctx.textAlign;
    ctx.textAlign = 'right';
    ctx.fillText(totalText, outerPad + cardWidth - 24, cursorY + 18);
    ctx.textAlign = prevAlign;

    cursorY += totalBoxHeight;
  }

  // Disclaimer note
  if (footerNoteLines.length > 0) {
    const noteBoxH = 28 + footerNoteLines.length * 20;
    drawRoundedRect(ctx, outerPad, cursorY, cardWidth, noteBoxH, 14);
    ctx.fillStyle = palette.linen;
    ctx.fill();
    ctx.strokeStyle = palette.sand;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = palette.mocha;
    ctx.font = `400 13px ${sansFont}`;
    footerNoteLines.forEach((line, idx) => {
      ctx.fillText(line, outerPad + 18, cursorY + 14 + idx * 20);
    });

    cursorY += noteBoxHeight;
  }

  // Bottom footer bar
  ctx.fillStyle = palette.muted;
  ctx.font = `500 12px ${sansFont}`;
  const footerText = [brandName, contactLine].filter(Boolean).join('  —  ');
  if (footerText) {
    ctx.fillText(footerText, outerPad, cursorY + 10);
  }

  const safeFilename = String(filename || 'order-summary.png').replace(/[^a-z0-9._-]+/gi, '-');

  await new Promise((resolve, reject) => {
    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error('Failed to generate PNG image.'));
          return;
        }
        triggerBlobDownload(blob, safeFilename);
        resolve();
      }, 'image/png');
    } else {
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = safeFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      resolve();
    }
  });
}
