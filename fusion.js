import { brand, svg } from "./identities";
const repeat = (n, f) => Array.from({ length: n }, (_, j) => f(j)).join("");
const paint = (name, stops, angle = 0) =>
  `<linearGradient id="${name}" gradientTransform="rotate(${angle} .5 .5)">${stops
    .split(" ")
    .map(
      (c, i, a) => `<stop offset="${i / (a.length - 1)}" stop-color="#${c}"/>`,
    )
    .join("")}</linearGradient>`;
let serial = 0;
const ring = (r, fill, stroke = "none", sw = 1) =>
  `<circle r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const stripes = (c, width = 34) =>
  repeat(
    3,
    (j) =>
      `<path fill="${c}" d="M${(width + 13) * j} 0h${width}l-140 505h-${width}z"/>`,
  );
const escapeText = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
function hardware(id) {
  return `<defs>
  ${paint(id + "steel", "252735 767f91 f9fbff 8e969d 272731 f0f1ef 727782 252733 92989e ffffff", 35)}
  ${paint(id + "tire", "0d1016 313541 07080b 13161f 050506 1e212c 0a0b0d", 68)}
  ${paint(id + "blue", "759eff 316aff 1949ea 163bd2 082698 081f72", 52)}
  ${paint(id + "rim", "152583 3c72ff 0f39d7 070c45 041356 234ded 000d55", 86)}
  ${paint(id + "face", "424650 26282f 141519 0a0b0d 15171c", 48)}
  ${paint(id + "ice", "ffffff e5e6e8 aeb3be edeff7 a6aabb", 50)}
  <pattern id="${id}dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.45" fill="#131415"/></pattern>
  </defs>`;
}
// The rim is drawn behind the face in projected layers. All gradients and
// clipping paths are local to one artwork so comparisons work inline too.
function disc(id, type = "blue", kg = "20", angle = -16, depth = 42) {
  const silver = type === "ice",
    isBlue = type === "blue",
    typeColor = silver ? "#12151c" : "#fcfcfa";
  const rim = `url(#${id}${isBlue ? "rim" : silver ? "steel" : "tire"})`;
  const face = `url(#${id}${type})`;
  const bevel = `url(#${id}steel)`;
  const edge = isBlue ? "#081d86" : silver ? "#848694" : "#030405";
  const hub = `${ring(67, edge, "#ffffff46", 3)}${ring(62, bevel, "#0b0c17", 2)}${ring(56, "none", "#11151f80", 2)}${ring(46, "none", "#ffffffa0", 1.4)}${ring(36, bevel, "#edf0fc", 1)}${ring(30, "#080911", "#20222a", 2)}<path d="M-10 -27A29 29 0 0 1 -10 27Q19 0 -10 -27" fill="${bevel}"/>`;
  return `<path d="M0 -250H${depth}a250 250 0 0 1 0 500H0Z" fill="${rim}"/>
  ${repeat(4, (k) => `<path transform="translate(${depth * 0.2 + k * depth * 0.2} 0)" d="M0 -249a249 249 0 0 1 0 498" fill="none" stroke="#ffffff28" stroke-width="1.4"/>`)}
  ${ring(250, face, "#ffffff45", 2)}${ring(239, "none", edge, 3)}${ring(235, "none", "#ffffff40", 2)}
  ${ring(216, rim, edge, 2)}${ring(209, face, "#ffffff47", 2)}
  <g transform="rotate(${angle})">
  ${repeat(
    2,
    (j) => `<g transform="rotate(${j * 180})">
    ${["K", "U", "R", "O", "V", "A"].map((ch, k) => `<text transform="rotate(${(k - 2.5) * 14})" y="-141" text-anchor="middle" fill="${typeColor}" style="font:italic 800 68px Barlow">${ch}</text>`).join("")}
    <g transform="translate(-160 0)" text-anchor="middle" fill="${typeColor}"><text y="9" style="font:italic 800 68px Barlow">${kg}</text><text y="35" style="font:800 20px Manrope">KG</text></g>
    ${repeat(3, (k) => `<path transform="rotate(${51 + k * 6})" d="M-5 -200h11l-5 68h-11Z" fill="${typeColor}"/>`)}
  </g>`,
  )}
  ${ring(117, "none", edge, 4)}${ring(113, "none", "#ffffff55", 2)}
  ${ring(104, face, edge, 1)}${repeat(8, (k) => ring(77 + 3 * k, "none", "#0d113752", 1))}
  ${hub}</g>`;
}
function scene(i, id, dark, bg, fg) {
  const blue = "#316aff";
  if (i === 8)
    return `
    <g transform="rotate(12) translate(-30 -500) scale(2 2)">${stripes(dark ? "#22242a" : "#dbdde2", 42)}</g>
    <g transform="rotate(24) scale(.79 1.02)">${disc(id, "blue", "20", -46, 64)}</g>
    <g transform="translate(270 141) rotate(10) scale(.41)">${stripes(blue, 18)}</g>`;
  if (i === 9)
    return `
    <g transform="rotate(-17)">
      <path d="M-168 -20H560v40H-168z" fill="url(#${id}steel)"/>
      ${["ice", "blue", "face"].map((type, k) => `<g transform="translate(${(1 - k) * 171} 0) scale(.47 .84)">${disc(id, type, ["5", "10", "20"][k], 9, 55)}</g>`).join("")}
      <path d="M-312 -26H-169v52H-312z" fill="url(#${id}steel)"/>
      <ellipse cx="-312" rx="14" ry="26" fill="#242529" stroke="#80848e" stroke-width="2"/><path d="M-315 -6l-3 12h5l3 -12zM-308 0l5 -6h5l-6 7 3 5h-5z" fill="white"/>
      ${repeat(3, (j) => `<rect x="${-294 + 8 * j}" y="-26" width="4" height="52" fill="#11141e"/>`)}
    </g>`;
  if (i === 10)
    return `
    <g transform="rotate(-9)">
    ${repeat(11, (k) => `<ellipse cx="${-425 + k * 43}" rx="183" ry="225" fill="${bg}" stroke="${k < 7 ? fg : blue}" stroke-width="${2 + k * 0.75}"/>`)}
    <g transform="translate(39 0) scale(.84 .94)">
      ${ring(249, blue)}${ring(230, "none", "white", 2)}${ring(114, "none", "white", 4)}
      ${ring(97, "url(#" + id + "dots)")}${ring(50, bg, "white", 4)}
      <text text-anchor="middle" fill="white" style="font:italic 800 104px Barlow" y="-125">10 KG</text>
      ${brand(0).mark("white", "white").replace("<svg ", '<svg x="-128" y="125" width="256" height="63" ')}
      ${repeat(2, (j) => `<g transform="rotate(${180 * j}) translate(163 -60) scale(.24)">${stripes("#fff", 46)}</g>`)}
    </g></g>`;
  return `<g transform="rotate(9)">
    ${ring(262, blue)}
    ${repeat(3, (j) => ring(247 - j * 12, "none", bg, 4))}
    <clipPath id="${id}cut"><circle r="208"/></clipPath>
    <g clip-path="url(#${id}cut)"><image x="-696" y="-216" width="1130" height="550" href="/kurova.webp" preserveAspectRatio="xMaxYMin slice"/><circle r="215" fill="url(#${id}dots)" opacity=".28"/></g>
    <g transform="translate(193 -318) scale(.83 1.27)">${stripes(blue, 22)}</g>
    <g transform="translate(-214 78) scale(.25)">${stripes(fg, 33)}</g>
    <g transform="translate(156 112) rotate(-30) scale(.48)">${disc(id, "face", "20", 6, 24)}</g></g>`;
}

export function fusion(i, w, h, lines, dark) {
  const H = (h * 1200) / w,
    tall = H > 950,
    id = "metal" + serial++ + "-";
  const ink = "#101115",
    paper = "#f5f5f2",
    blue = "#316AFF";
  const bg = dark ? ink : paper,
    fg = dark ? paper : ink;
  const accent = dark ? "#7198FF" : "#184CDD";
  const reverse = i === 10 && !tall;
  const cx = tall
    ? i === 10
      ? 754
      : 600
    : i === 9
      ? 921
      : i === 10
        ? 365
        : 886;
  const cy = tall ? H * 0.37 : H * 0.5;
  const scale = tall
    ? Math.min(1.52, H / 1100) * (i === 10 || i === 9 ? 0.91 : 1)
    : Math.min(i === 10 ? 0.86 : 1, H / 575);
  const b = brand(i);
  const text = lines.map((s) => s.toUpperCase());
  const pen = document.createElement("canvas").getContext("2d");
  pen.font = "italic 800 100px Barlow";
  const maxWidth = tall
    ? 1020
    : i === 10
      ? 502
      : i === 9
        ? 484
        : i === 11
          ? 535
          : 560;
  const size = Math.min(
    tall ? Math.min(190, H * 0.122) : H * 0.232,
    ...text.map((t) => (maxWidth * 98) / Math.max(1, pen.measureText(t).width)),
  );
  const x = tall ? 600 : reverse ? 640 : 60,
    y = tall ? H * 0.807 : H * 0.555;
  const letter = (t, k) =>
    `<text text-anchor="${tall ? "middle" : "start"}" x="${x}" y="${y + (k - 0.18) * size * (i === 8 ? 1.04 : 0.985)}" fill="${k === 1 ? accent : fg}" style="font:italic 800 ${size}px Barlow;letter-spacing:-.022em">${escapeText(t)}</text>`;
  const mark = b
    .mark(fg, blue)
    .replace(
      "<svg ",
      `<svg x="${tall ? 462 : reverse ? 643 : 62}" y="${tall ? H * 0.036 : H * 0.075}" width="${tall ? 276 : 190}" height="${tall ? 69 : 48}" `,
    );
  const art = `<g transform="translate(${cx} ${cy}) scale(${scale})">${scene(i, id, dark, bg, fg)}</g>`;
  const field =
    i === 9
      ? tall
        ? `<path fill="#316aff" d="M0 ${H * 0.12}H1200V${H * 0.61}H0Z"/>`
        : `<path fill="#316aff" d="M767 0H1200V${H}H${767 - H * 0.28}Z"/><g transform="translate(706 0) scale(.52 ${H / 505})">${stripes("#316aff", 21)}</g>`
      : "";
  const cut = reverse
    ? ""
    : tall
      ? `<rect y="${H * 0.625}" width="1200" height="${H * 0.375}" fill="${bg}"/><rect width="1200" height="${H * 0.11}" fill="${bg}"/>`
      : `<path d="M0 0H621l${-H * 0.27} ${H}H0Z" fill="${bg}"/>`;
  const footer = tall
    ? ""
    : `<path fill="${blue}" transform="translate(${reverse ? 646 : 62} ${H * 0.866})" d="M6 0h10l-6 22H0zM21 0h10l-6 22H15zM36 0h10l-6 22H30z"/>`;
  return svg(
    1200,
    H,
    `${hardware(id)}<rect width="1200" height="${H}" fill="${bg}"/>${field}${art}${cut}${mark}${text.map(letter).join("")}${footer}`,
  );
}
