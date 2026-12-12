// Coordinates match the 1672 × 941 artwork. The canvas and photo share the same crop.
const { sin, cos } = Math;
const sunX = 1256;

// Trace the two palms up from the treeline. Keep the masks in artwork
// coordinates so the feet of the trunks stay fixed at every viewport size.
const palms = [
  {
    baseX: 1445, baseY: 501, delay: 0, shade: '#211712',
    outline: 'M1439 501 L1433 478 L1404 478 L1388 455 L1396 418 L1410 401 L1451 401 L1467 425 L1463 462 L1451 477 L1449 501 Z',
    // Each frond runs from a point inside the crown to a free tip.
    fronds: [[1425, 436, 1394, 457], [1428, 445, 1406, 474], [1435, 439, 1461, 461], [1431, 430, 1448, 413]],
  },
  {
    baseX: 1411, baseY: 544, delay: .55, shade: '#38281e',
    outline: 'M1403 544 L1397 527 L1374 539 L1368 514 L1374 490 L1395 477 L1420 480 L1432 501 L1424 518 L1417 544 Z',
    fronds: [[1398, 503, 1374, 502], [1400, 504, 1372, 519], [1399, 509, 1379, 535], [1403, 501, 1428, 499]],
  },
];

function breeze(ctx: CanvasRenderingContext2D, image: HTMLImageElement, masks: Path2D[], time: number) {
  palms.forEach(({ baseX, baseY, delay, shade, fronds }, index) => {
    const t = time - delay;
    const wind = .036 * sin(t * 1.12) + .013 * sin(t * 1.85 + .6);
    ctx.save();
    ctx.clip(masks[index]);
    ctx.translate(baseX, baseY);
    ctx.rotate(wind);
    ctx.translate(-baseX, -baseY);
    ctx.drawImage(image, 0, 0);

    // Leaf tips flex faster than the trunk, with a little lag down each stem.
    ctx.fillStyle = shade;
    fronds.forEach(([x, y, tipX, tipY], i) => {
      const flutter = 1.6 * sin(2.7 * t + i) + .7 * sin(4.3 * t + i * 2);
      const endX = tipX + 26 * wind + flutter * .4;
      const endY = tipY + flutter;
      const bend = Math.min(y, tipY) - 5;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(tipX, bend, endX, endY);
      ctx.quadraticCurveTo(tipX, bend + 5, x, y + 3);
      ctx.fill();
    });
    ctx.restore();
  });
}

// Short, broken crests fan out towards the viewer. Keep the boat's silhouette clear.
function reflections(ctx: CanvasRenderingContext2D, time: number) {
  for (let row = 0; row < 80; row++) {
    const depth = row / 80;
    const y = 602 + 146 * depth + 156 * depth * depth;
    const spread = 45 + depth * 170;
    const swell = sin(row * .49 - time * 2.1);
    for (let i = -9; i <= 9; i++) {
      const phase = row * 17.3 + i * 41.7;
      const offset = (i + .6 * cos(phase)) / 10;
      const x = sunX + offset * spread + 6 * sin(time * 1.2 + phase);
      if (y < 678 && x < 1245) continue;

      const wave = sin(time * 3.2 + phase + swell) * .5 + .5;
      const intensity = (1 - offset * offset) ** 2;
      const length = (3 + 15 * depth) * (.5 + wave);
      const top = y + swell * (1 + depth * 3) + wave * 2;
      ctx.globalAlpha = intensity * (.2 + .32 * (1 - wave));
      ctx.fillStyle = '#351506';
      ctx.fillRect(x - length, top + 1, length * 2, 1 + depth * 2);
      ctx.globalAlpha = intensity * wave ** 4 * .92;
      ctx.fillStyle = '#ffe3a0';
      ctx.fillRect(x, top, length, 1 + depth);
    }
  }
}

// Offset wingbeats, interrupted by short glides as the flock crosses the sunset.
const birds = [
  { trail: 0, rise: 0, span: 12 },
  { trail: 36, rise: 15, span: 10 },
  { trail: 62, rise: -7, span: 9 },
  { trail: 90, rise: 23, span: 8 },
];

function flock(ctx: CanvasRenderingContext2D, time: number) {
  const progress = ((time + 6) % 32) / 24;
  if (progress >= 1) return;
  ctx.fillStyle = '#180f0b';
  ctx.globalAlpha = .86 * Math.min(1, progress * 6, (1 - progress) * 6);
  for (const { trail, rise, span } of birds) {
    const t = time + trail;
    const x = 976 + progress * 600 - trail;
    const y = 416 - progress * 96 - rise + 5 * sin(t * .85);
    const beat = sin(t * 12) * Math.max(0, cos(t * 1.35));
    const tip = y - span * (.22 + beat * .65);
    const bend = y - span * (.35 + beat * .35);
    ctx.beginPath();
    ctx.moveTo(x - span, tip);
    ctx.quadraticCurveTo(x - span * .45, bend - 2, x, y - 1);
    ctx.quadraticCurveTo(x + span * .45, bend - 2, x + span, tip);
    ctx.quadraticCurveTo(x + span * .45, bend + 1, x, y + 2);
    ctx.quadraticCurveTo(x - span * .45, bend + 1, x - span, tip);
    ctx.fill();
  }
}

export function createRiverPainter(ctx: CanvasRenderingContext2D, image: HTMLImageElement) {
  const masks = palms.map(({ outline }) => new Path2D(outline));
  return (time: number) => {
    ctx.clearRect(860, 260, 740, 660);
    if (image.complete && image.naturalWidth) breeze(ctx, image, masks, time);
    reflections(ctx, time);
    flock(ctx, time);
    ctx.globalAlpha = 1;
  };
}
