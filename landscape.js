const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
function point(x, y) {
  const height = 1.8 * Math.exp(-((x - 0.6) ** 2 / 1.2 + (y + 0.2) ** 2 / 1.9))
    + 1.15 * Math.exp(-((x + 1.1) ** 2 / 0.6 + (y - 0.8) ** 2 / 0.8));
  return [400 + (x - y) * 68, 332 + (x + y) * 34 - height * 122];
}
if (ctx) {
  for (let line = 0; line <= 48; line++) {
    const y = -2.4 + line / 10;
    ctx.beginPath();
    for (let sample = 0; sample <= 160; sample++) {
      const xy = point(-2.4 + sample * 0.03, y);
      if (sample === 0) ctx.moveTo(...xy);
      else ctx.lineTo(...xy);
    }
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#c9e781";
    ctx.stroke();
  }
  for (let line = 0; line <= 24; line++) {
    ctx.beginPath();
    for (let sample = 0; sample <= 120; sample++) {
      const xy = point(-2.4 + line / 5, -2.4 + sample * 0.04);
      if (sample === 0) ctx.moveTo(...xy);
      else ctx.lineTo(...xy);
    }
    ctx.strokeStyle = "rgba(191,222,154,.22)";
    ctx.stroke();
  }
}
