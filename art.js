import { brand, svg } from "./identities";
const repeat = (n, f) => Array.from({ length: n }, (_, k) => f(k)).join("");
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
function scene(i, b) {
  const { ink, key, second, mid, paper } = b;
  if (i === 4)
    return `<g transform="translate(310 300)">
${repeat(42, (j) => `<path transform="rotate(${(j * 360) / 42})" d="M-4 -220L0 -${j % 2 ? 269 : 335}L5 -220Z" fill="${j % 3 ? ink : second}"/>`)}
<circle r="224" fill="${second}"/><circle r="210" fill="${key}" stroke="${ink}" stroke-width="8"/>
<g transform="rotate(13)">
<path d="M-92 -48L-125 -142Q-143 -221 -55 -227H55Q143 -221 125 -142L92 -48" fill="none" stroke="${ink}" stroke-width="58"/>
<path d="M-129 -135Q-149 -228 -56 -240H46" fill="none" stroke="${paper}" stroke-width="8"/>
<path d="M-97 183Q-180 124 -161 14Q-140 -107 0 -102Q140 -107 161 14Q180 124 97 183Z" fill="${ink}" stroke="${key}" stroke-width="8"/>
<path d="M-132 73Q-156 -43 -38 -77Q-125 -26 -132 73" fill="${paper}"/>
<path d="M-14 128C-130 83 -14 21 -24 -61Q40 -20 17 51L63 4Q108 98 21 128Q46 80 9 67Z" fill="${key}"/>
<path d="M93 145Q141 96 134 24L120 64L113 54Z" fill="${mid}"/></g>
${repeat(8, (j) => `<path transform="rotate(${j * 45 + 22})" fill="${paper}" d="M0 -288L6 -265L22 -260L5 -255L0 -232L-5 -255L-22 -260L-6 -265Z"/>`)}</g>`;
  if (i === 5)
    return `<circle cx="338" cy="208" r="156" fill="${second}"/>
${repeat(9, (j) => `<path d="M123 ${210 + j * 14}h420" stroke="${paper}" stroke-width="${2 + j}"/>`)}
<path fill="${key}" d="M-80 453L154 166L211 216L312 103L452 282L539 159L770 360V740H-80Z"/>
<path fill="${mid}" d="M-80 490L154 166L108 313L201 273L312 103L286 242L325 209L278 341L407 283L539 159L512 276L700 398V760H-80Z"/>
<path fill="${ink}" d="M-150 620L-25 453L126 383L215 415L414 296L481 325L624 234L790 345V760H-150Z"/>
<path d="M198 700C349 555 150 524 284 475S455 407 409 375C492 397 456 440 335 485S508 535 388 700Z" fill="${key}"/>
${repeat(22, (j) => `<path transform="translate(${j < 11 ? j * 22 - 35 : 455 + (j - 11) * 21} ${j < 11 ? 460 + Math.sin(j) * 20 : 345 + Math.cos(j) * 35}) scale(${0.45 + ((j * 7) % 9) / 10})" fill="${ink}" d="M0 -126L-22 -54H-12L-34 -12H-22L-45 27H45L22 -12H34L12 -54H22Z"/>`)}
${repeat(3, (j) => `<path transform="translate(${50 + j * 38} ${92 - j * 21}) scale(${0.8 - j * 0.1})" d="M-24 -7Q-8 -7 0 3Q10 -7 26 -9" fill="none" stroke="${ink}" stroke-width="5"/>`)}`;
  if (i === 6)
    return `<g transform="translate(300 300)">
${repeat(76, (j) => `<rect transform="rotate(${(j * 360) / 76})" x="-5" y="-262" width="10" height="${j % 4 ? 26 : 50}" fill="${j < 25 ? key : j < 52 ? mid : second}"/>`)}
<circle r="190" fill="none" stroke="${mid}" stroke-width="2"/>
<g stroke="${key}" stroke-width="6">${repeat(41, (j) => {
      const h =
        9 +
        Math.abs(Math.sin(j * 0.63)) *
          130 *
          Math.pow(Math.sin((j * Math.PI) / 40), 3);
      return `<path d="M${j * 10 - 200} ${-h}V${h}" />`;
    })}</g>
<circle r="282" fill="none" stroke="${second}" stroke-dasharray="2 10" stroke-width="3"/>
<path d="M-26 -287H26L0 -251Z" fill="${key}"/></g>`;
  return `<g transform="translate(313 306) rotate(-16)">
${repeat(
  4,
  (
    j,
  ) => `<g transform="rotate(${j * 90})"><path d="M-9 -9C-392 -9 -321 -313 -160 -313Q-9 -313 -9 -9" fill="${[ink, second, mid, paper][j]}"/>
${repeat(5, (k) => `<path transform="translate(-10 -10) scale(${0.85 - k * 0.14})" d="M0 0C-365 0 -316 -301 -151 -301Q0 -301 0 0" stroke="${key}" stroke-width="4" fill="none"/>`)}</g>`,
)}
<circle r="73" fill="${ink}"/><path d="M0 -59Q3 -7 55 0Q3 7 0 59Q-3 7 -55 0Q-3 -7 0 -59" fill="${paper}"/></g>`;
}
export function campaign(i, w, h, lines) {
  const b = brand(i),
    { ink, key, paper, mid, style, font } = b;
  const H = (1200 * h) / w,
    tall = H > 960,
    cx = tall ? 600 : i === 5 ? 940 : 895,
    cy = tall ? H * 0.29 : H / 2;
  const bg = [key, paper, ink, key][i - 4],
    fg = i === 6 ? key : ink;
  const scale = tall ? Math.min(H * 0.00076, 1.58) : 0.96;
  const illustration = scene(i, b);
  const drawing =
    tall && i === 5
      ? illustration
          .replace("M-150 620", "M-470 355L-150 420")
          .replace("L790 345V760H-150Z", "L790 345L1050 300V800H-470Z")
      : illustration;
  const top = tall ? H * 0.65 : 72;
  const gap = tall ? Math.min(H * 0.11, 170) : Math.min(H * 0.2, 110);
  const text = lines.map((s) => ([4, 6].includes(i) ? s.toUpperCase() : s));
  const max = tall ? 1040 : i === 5 ? 455 : 505;
  const pen = document.createElement("canvas").getContext("2d");
  pen.font = style + " 100px " + font;
  const size = Math.min(
    gap * 0.96,
    ...text.map((t) => (max * 100) / Math.max(1, pen.measureText(t).width)),
  );
  const origin = tall ? 600 : 60;
  const sign = b
    .mark(fg, fg)
    .replace(
      "<svg ",
      `<svg x="${tall ? 450 : 60}" y="${top - 34}" width="${tall ? 300 : 222}" height="72" `,
    );
  return svg(
    1200,
    H,
    `<rect width="1200" height="${H}" fill="${bg}"/><g transform="translate(${cx} ${cy}) scale(${scale}) translate(-300 -300)">${drawing}</g>${tall && i === 5 ? `<path d="M0 ${H * 0.53} Q600 ${H * 0.64} 1200 ${H * 0.53}V${H}H0Z" fill="${bg}"/>` : ""}${sign}
 ${text.map((t, j) => `<text x="${origin}" y="${(tall ? H * 0.817 : H * 0.57) + (j - 0.08) * size * 1.07}" text-anchor="${tall ? "middle" : "start"}" style="font:${style} ${size}px ${font}" fill="${j && i === 7 ? mid : fg}">${esc(t)}</text>`).join("")}`,
  );
}
