import { fusion } from "./fusion";
import { routes } from "./routes";
import { brand, svg } from "./identities";
import { campaign } from "./art";
import {
  createIcons,
  Download,
  Columns2,
  Check,
  Dumbbell,
  Timer,
  ChartNoAxesCombined,
  CalendarDays,
  Weight,
  ShieldCheck,
  Menu,
  X,
  LayoutGrid,
  MessagesSquare,
  Shapes,
  Palette,
  Type,
  Sparkles,
  Smartphone,
  PanelsTopLeft,
  Moon,
  Sun,
  History,
  ChevronDown,
  FolderDown,
} from "lucide";
const $ = (id) => document.getElementById(id);
const icons = {
  Download,
  Columns2,
  Check,
  Dumbbell,
  Timer,
  ChartNoAxesCombined,
  CalendarDays,
  Weight,
  ShieldCheck,
};
const labels = [
  "Ejercicio",
  "Descanso",
  "Progreso",
  "Rutina",
  "Carga",
  "Privacidad",
];
const black = "#040609",
  white = "#FAFBFF",
  blue = "#316AFF";
const { mark } = brand(0);
function contrast(c) {
  const lum = (c) =>
    c
      .slice(1)
      .match(/../g)
      .reduce((sum, n, i) => {
        let x = parseInt(n, 16) / 255;
        return (
          sum +
          [0.2126, 0.7152, 0.0722][i] *
            (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
        );
      }, 0);
  const v = lum(c) + 0.05;
  return v / 0.05 >= 1.05 / v ? ["#000000", v / 0.05] : ["#FFFFFF", 1.05 / v];
}
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const list = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const params = new URLSearchParams(location.search);
let dark = params.has("modo")
  ? params.get("modo") === "oscuro"
  : matchMedia("(prefers-color-scheme: dark)").matches;
function poster(i, w, h, lines = routes[i].slice(1, 3), night = dark) {
  if (i >= 8) return fusion(i, w, h, lines, night);
  if (i >= 4) return campaign(i, w, h, lines);
  const dayOrigin = i === 0 && !night;
  const tall = h > w * 0.88,
    H = (h / w) * 1200,
    light = i === 2,
    fg = dayOrigin || light || i === 1 ? black : white,
    accent = dayOrigin
      ? "#184CDD"
      : i === 0 || i === 3
        ? "#477EFF"
        : i === 1
          ? white
          : "#2254de";
  let art = "";
  if (!i)
    art = `<image href="/kurova${tall ? "-mobile" : ""}.webp" width="1200" height="${H}" preserveAspectRatio="xMidYMin slice"/><rect width="${tall ? 0 : 550}" height="${H}" fill="#040609" opacity=".2"/>`;
  if (dayOrigin && !tall)
    art +=
      '<path fill="#f5f5f2" d="M0 0H600L' +
      (600 - H * 0.26) +
      " " +
      H +
      'H0Z"/><path fill="#316AFF" d="M610 0h18l-' +
      H * 0.26 +
      " " +
      H +
      'h-18Z"/>';
  if (i === 1)
    art = list(
      7,
      (j) =>
        `<path d="M${590 + j * 98} 0h${14 + j * 8}l${-H * 0.275} ${H}h-${14 + j * 8}z" fill="${j === 5 ? white : black}"/>`,
    );
  if (i === 2)
    art =
      list(
        26,
        (j) =>
          `<path d="M${50 * j} 0V1200M0 ${j * 50}H1200" stroke="#c5ccdb"/>`,
      ) +
      `<path d="M50 485L330 390 500 485 720 310 870 380 1100 115" stroke="${blue}" stroke-width="17" fill="none"/><circle cx="1100" cy="115" r="38" fill="${blue}"/><text x="1044" y="100" text-anchor="end" font-size="32" font-weight="800">+2,5 KG</text>`;
  if (i === 3)
    art = `<g transform="translate(915 266) rotate(-22)">${list(14, (j) => `<circle r="${335 - j * 21}" fill="#0b1428" stroke="${j === 2 || j === 11 ? white : blue}" stroke-width="${j === 1 ? 24 : 4}"/>`)}<circle r="54" fill="${black}"/><text y="-156" fill="white" text-anchor="middle" style="font:italic 800 92px Barlow">20 KG</text><text y="218" fill="white" text-anchor="middle" style="font:italic 800 76px Barlow">KUROVA</text></g>`;
  if (tall && i === 2) art = art.replaceAll("1100", "1070");
  const y = tall ? H * 0.69 : H * 0.48,
    sz = Math.min(
      tall ? Math.min(182, H * 0.114) : 112,
      ...lines.map(
        (s) => (tall ? 1020 : 540) / Math.max(1, s.toUpperCase().length * 0.67),
      ),
    );
  return svg(
    1200,
    H,
    `<g font-family="Manrope"><rect width="1200" height="${H}" fill="${[dayOrigin ? "#f5f5f2" : black, blue, white, black][i]}"/><g transform="${tall && i ? "translate(-330 0) scale(1.24)" : ""}">${art}</g>
${tall ? `<rect y="${H * 0.46}" width="1200" height="${H * 0.54}" fill="${[dayOrigin ? "#f5f5f2" : black, blue, white, black][i]}"/>` : i === 1 || i === 2 ? `<path d="M0 0H690L550 ${H}H0Z" fill="${light ? white : blue}"/>` : ""}
<g transform="translate(65 ${tall ? H * 0.49 : 44}) scale(${tall ? 1.4 : 0.86})">${mark(fg, i === 1 ? black : blue).replace("<svg ", '<svg width="215" height="48" ')}</g>
${lines.map((s, j) => `<text x="62" y="${y + j * sz * 0.96}" fill="${j ? accent : fg}" style="font:italic 800 ${sz}px Barlow">${escape(s.toUpperCase())}</text>`).join("")}
</g>`,
  );
}
let index = 0,
  timer;
function notify(s) {
  const el = document.querySelector("output");
  el.textContent = s;
  clearTimeout(timer);
  timer = setTimeout(() => (el.textContent = ""), 3600);
}
function save(data, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([data]));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 15000);
}
$("icons").innerHTML = Object.keys(icons)
  .slice(3)
  .map(
    (name, i) =>
      `<button title="Descargar SVG"><i data-lucide="${name}"></i>${labels[i]}</button>`,
  )
  .join("");
const pictos = () =>
  [...$("icons").querySelectorAll("svg")].map((el) =>
    el.outerHTML.replace("currentColor", brand(index).ink),
  );
$("icons")
  .querySelectorAll("button")
  .forEach((b, i) => (b.onclick = () => save(pictos()[i], labels[i] + ".svg")));
function identity(i) {
  const b = brand(i),
    { colors: palette, variants } = b;
  $("rule").textContent = b.note;
  $("logoTitle").textContent = b.title;
  $("fontname").textContent = b.label;
  $("spec").style.font = b.style + " clamp(38px,4vw,68px)/1.12 " + b.font;
  $("stamp").innerHTML = b.app;
  $("signature").innerHTML = dark ? b.mark() : b.mark(b.ink, b.key);
  $("signature").style.background = dark ? b.ink : b.paper;
  $("strip").innerHTML = Object.values(palette)
    .map((c) => `<span style="background:${c}"></span>`)
    .join("");
  $("marks").innerHTML = variants
    .map(
      ([name, bg, s], j) =>
        `<button style="background:${bg};color:${contrast(bg)[0]}" data-v="${j}">${s}<span>↓ ${name} · SVG</span></button>`,
    )
    .join("");
  $("marks").onclick = (e) => {
    let b = e.target.closest("button");
    if (b) {
      let [name, , s] = variants[b.dataset.v];
      save(s, name + ".svg");
    }
  };
  $("scale").innerHTML = [16, 24, 32, 48, 72]
    .map(
      (w) =>
        `<span role="img" style="width:${w}px" aria-label="Símbolo de ${w} píxeles">${b.symbol(b.ink)}</span>`,
    )
    .join("");
  $("swatches").innerHTML = Object.entries(palette)
    .map(
      ([name, c]) =>
        `<button style="background:${c};color:${contrast(c)[0]}"><strong>${name}</strong>${c}<span>${contrast(c)[1].toFixed(2)} ∶ 1</span></button>`,
    )
    .join("");
  $("swatches")
    .querySelectorAll("button")
    .forEach(
      (b, i) =>
        (b.onclick = async () => {
          const c = Object.values(palette)[i];
          try {
            await navigator.clipboard.writeText(c);
            notify(c + " copiado");
          } catch {
            notify("Copia " + c);
          }
        }),
    );
}
function pass(i, night = dark) {
  if (i >= 8)
    return fusion(i, 840, 470, ["Press de banca", "60 kg × 8"], night);
  if (i >= 4) return campaign(i, 840, 470, ["Fuerza 01", "Tren superior"]);
  if (i === 0)
    return poster(i, 840, 470, ["Fuerza 01", "Tren superior"], night);

  const tone = i === 1 || i === 2 ? black : white;
  return svg(
    840,
    470,
    `<rect width="840" height="470" fill="${[black, blue, white, black][i]}"/>
${['<image href="/kurova.webp" width="840" height="470" preserveAspectRatio="xMidYMid slice"/>', list(5, (j) => `<path fill="${j === 3 ? white : black}" d="M${540 + j * 88} 0h44L${420 + j * 88} 470h-44Z"/>`), list(10, (j) => `<rect x="${400 + j * 47}" y="${340 - j * 28}" width="34" height="${130 + j * 28}" fill="${blue}"/>`), list(18, (j) => `<circle cx="740" cy="215" r="${60 + j * 16}" stroke="${blue}" stroke-width="5" fill="none"/>`)][i]}
<g transform="translate(38 42)">${mark(tone, i === 1 ? black : blue).replace("<svg ", '<svg width="215" height="48" ')}</g>
<g fill="${tone}"><text x="38" y="225" style="font:italic 800 73px Barlow">FUERZA / 01</text><text x="40" y="269" style="font:800 22px Manrope">Tren superior · 45 min</text>
${list(46, (j) => `<rect x="${40 + j * 6}" y="370" width="${1 + ((j * j) % 5)}" height="51"/>`)}</g>`,
  );
}
const media = matchMedia("(max-width:700px)");
function hero() {
  const fresh = index >= 8;
  document.querySelector(".board").classList.toggle("wide", fresh);
  $("intro").hidden = !fresh;
  $("hero").setAttribute(
    "aria-label",
    routes[index].slice(0, 3).join(" ") + ". " + routes[index][4],
  );
  $("hero").innerHTML = poster(
    index,
    1200,
    media.matches ? 1430 : fresh ? 550 : 532,
  );
  if (fresh)
    $("pitch").textContent = [
      "Kurova recuerda la carga de tu última serie, incluso sin conexión.",
      "Prepara tu rutina en Kurova y registra el peso de cada serie.",
      "Compara tus repeticiones con la sesión anterior en Kurova.",
      "Registra tu última serie en Kurova antes de salir del gimnasio.",
    ][index - 8];
}
media.onchange = hero;
function preview() {
  $("preview").innerHTML = poster(
    index,
    ...$("format").value.split(",").map(Number),
    [$("one").value, $("two").value],
  );
}
function reset() {
  [$("one").value, $("two").value] = routes[index].slice(1, 3);
  preview();
}
for (const id of ["one", "two", "format"]) $(id).oninput = preview;
$("reset").onclick = reset;
let reps = 2;
function mock() {
  const b = brand(index);
  const surface = dark ? b.ink : b.paper,
    text = dark ? b.paper : b.ink;
  $("mock").innerHTML =
    `<div class="phone" style="background:${surface};color:${text}">${b.mark(text, dark ? b.key : b.ink)}${index >= 8 ? '<div class="session">' + poster(index, 1200, 532, ["Press de banca", "3 series"]) + "</div>" : '<h3 style="font:' + b.style + " 26px " + b.font + '">Press de banca</h3>'}<p class="previous">Última sesión · 60 kg × 8</p>${list(3, (j) => `<div><span>0${j + 1}</span><strong>60 kg × 8</strong>${j < reps ? "✓ Lista" : "Pendiente"}</div>`)}<button id="simulate" style="border:none;background:${b.key};color:${contrast(b.key)[0]}">${reps === 3 ? "Guardada · Reiniciar" : "Registrar serie"}</button></div>`;
  $("simulate").onclick = () => {
    $("record").click();
    $("simulate").focus({ preventScroll: true });
  };
  $("record").textContent =
    reps === 3 ? "Reiniciar ejemplo" : "Simular una serie";
}
$("record").onclick = () => {
  reps = reps === 3 ? 2 : 3;
  mock();
};
createIcons({
  icons: {
    ...icons,
    Menu,
    X,
    LayoutGrid,
    MessagesSquare,
    Shapes,
    Palette,
    Type,
    Sparkles,
    Smartphone,
    PanelsTopLeft,
    Moon,
    Sun,

    History,
    ChevronDown,
    FolderDown,
  },
});
const winner = routes.findIndex(([name]) => name === "Agarre");
const archive = $("archive");
const toggle = $("archiveToggle");
function openArchive(open) {
  archive.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
}
toggle.onclick = () => {
  if (archive.hidden) openArchive(true);
  else {
    if (index !== winner) select(winner);
    openArchive(false);
  }
};
const groups = [...$("sets").children];
const offsets = [8, 0, 4],
  last = [winner, 0, 4];
const collection = (i) => Math.floor(i / 4) * 4;
groups.forEach((el, k) => (el.onclick = () => select(last[k])));
const drafts = new Map();
function thumbnail(j) {
  const disk = (x, y, c) =>
    '<g transform="translate(' +
    x +
    " " +
    y +
    ') rotate(25) scale(.77 1)"><circle r="18" fill="' +
    c +
    '" stroke="#101115"/><circle r="14" fill="none" stroke="#fff"/><circle r="4.5" fill="#101115" stroke="#fff"/></g>';
  return svg(
    48,
    48,
    [
      disk(26, 25, "#101115") + disk(22, 23, blue),
      '<path d="M-2 44L12 0H48V48H0Z" fill="#316aff"/>' +
        disk(35, 20, "#797e8d") +
        disk(24, 24, blue) +
        disk(13, 28, black),
      list(
        6,
        (k) =>
          '<ellipse cx="' +
          k * 5 +
          '" cy="24" rx="14" ry="16" fill="none" stroke="currentColor"/>',
      ) + disk(32, 24, blue),
      '<circle cx="24" cy="24" r="21" fill="#316aff"/><circle cx="24" cy="24" r="18" stroke="#fff" fill="#101115"/><path fill="#fff" d="M17 13h4l-6 22h-4zM24 13h4l-6 22h-4zM31 13h4l-6 22h-4z"/>' +
        '<g transform="translate(21 22) scale(.55)">' +
        disk(23, 22, blue) +
        "</g>",
    ][j],
  );
}
function switcher(i) {
  const active = offsets.indexOf(collection(i));
  last[active] = i;
  groups.forEach((el, k) => el.setAttribute("aria-pressed", active === k));
  const offset = offsets[active];
  $("sets").firstElementChild.title = "Campañas de Impulso y Discos";
  if (
    !$("tabs").childElementCount ||
    $("tabs").dataset.set !== String(active)
  ) {
    $("tabs").dataset.set = active;
    $("tabs").innerHTML = routes
      .slice(offset, offset + 4)
      .map(([name, , , tag], j) => {
        const b = brand(offset + j);
        return `<button><span class="tile" aria-hidden="true">${offset === 8 ? thumbnail(j) : b.app}</span><span>${name}<em>${tag}</em></span></button>`;
      })
      .join("");
  }
  $("tabs")
    .querySelectorAll("button")
    .forEach((el, j) => {
      el.setAttribute("aria-pressed", i === offset + j);
      el.onclick = () => select(offset + j);
    });
}
function applyTheme() {
  document.documentElement.dataset.mode = dark ? "oscuro" : "claro";
  $("theme").setAttribute("aria-pressed", dark);
  $("theme").querySelector("span").textContent = dark ? "Oscuro" : "Claro";
}
function select(i, keep = false) {
  if ($("tabs").children.length)
    drafts.set(index, [$("one").value, $("two").value]);
  index = i;
  if (i !== winner) openArchive(true);
  $("coverName").textContent = routes[i][0];
  toggle.querySelector("span").textContent =
    i === winner ? "Propuestas anteriores" : "Volver a Agarre";
  if (!keep) reps = 2;
  applyTheme();
  switcher(i);
  identity(i);
  const url = new URL(location.href);
  url.searchParams.set("ruta", routes[i][0].toLowerCase());
  url.searchParams.set("modo", dark ? "oscuro" : "claro");
  history.replaceState(null, "", url);

  const [name, a, b, , story, voice, use] = routes[i];
  for (const [key, val] of Object.entries({
    name,
    story,
    voice,
    usage: use,
    spec: a + " " + b,
    contents:
      name +
      (i >= 8 ? " · Incluye las piezas en modo claro y oscuro" : "") +
      " · Firmas vectoriales, símbolo, icono de app, seis pictogramas, paleta CSS y JSON, fuentes con licencias, guía de uso y cuatro diseños sociales. Incluye tu texto actual.",
  }))
    $(key).textContent = val;
  $("pass").innerHTML = pass(i);
  hero();
  reset();
  mock();
  if (drafts.has(i)) {
    [$("one").value, $("two").value] = drafts.get(i);
    preview();
  }
  Promise.all([
    document.fonts.load("800 20px Manrope"),
    document.fonts.load(brand(i).style + " 100px " + brand(i).font),
  ]).then(() => {
    if (index === i) {
      hero();
      preview();
      $("pass").innerHTML = pass(i);
    }
  });
}
const current = routes.findIndex(
  (r) =>
    r[0].toLowerCase() === new URLSearchParams(location.search).get("ruta"),
);
select(current < 0 ? winner : current);
$("theme").onclick = () => {
  dark = !dark;
  $("tabs").removeAttribute("data-set");
  select(index, true);
};

$("print").onclick = () => window.print();
const dialog = $("compareDialog");
$("both").onclick = () => {
  $("modeTitle").textContent = routes[index][0];
  $("pairModes").innerHTML = [false, true]
    .map(
      (night) =>
        '<div class="sample">' +
        poster(index, 1200, 630, undefined, night) +
        '<button aria-pressed="' +
        (dark === night) +
        '">' +
        (night ? "Oscuro" : "Claro") +
        "</button></div>",
    )
    .join("");
  $("pairModes")
    .querySelectorAll("button")
    .forEach(
      (btn, j) =>
        (btn.onclick = () => {
          $("modes").close();
          if (dark !== Boolean(j)) $("theme").click();
        }),
    );
  $("modes").showModal();
};
$("compare").onclick = () => {
  $("pairs").innerHTML = list(
    2,
    (j) =>
      `<div><select aria-label="Propuesta ${j + 1}">${routes.map(([name], i) => `<option value="${i}" ${i === ((index + j) % 4) + collection(index) ? "selected" : ""}>${name}</option>`).join("")}</select><div class="sample"></div><small></small><p></p><button>Ver propuesta</button></div>`,
  );
  $("pairs")
    .querySelectorAll("select")
    .forEach((s) => {
      s.onchange = () => {
        let i = Number(s.value);
        const b = brand(i);
        const update = () => {
          if (+s.value === i)
            s.nextElementSibling.innerHTML =
              poster(i, 1200, 630) +
              '<div class="chips">' +
              Object.values(b.colors)
                .map((c) => '<span style="background:' + c + '"></span>')
                .join("") +
              "</div>";
        };
        update();
        document.fonts.load(b.style + " 100px " + b.font).then(update);
        s.parentNode.querySelector("small").textContent = b.label;
        s.parentNode.querySelector("p").textContent =
          routes[i][6] + " Riesgo: " + routes[i][7];
        s.parentNode.querySelector("button").onclick = () => {
          dialog.close();
          select(i);
          location.hash = "inicio";
          $("inicio").focus();
          window.scrollTo(0, 0);
        };
      };
      s.onchange();
    });
  dialog.showModal();
};
const links = [...document.querySelectorAll("nav a")];
const narrow = matchMedia("(max-width:950px)");
function drawer(open) {
  $("rail").classList.toggle("open", open);
  $("menu").setAttribute("aria-expanded", open);
  $("shade").hidden = !open;
  $("rail").inert = narrow.matches && !open;
  document.querySelector("main").inert = open;
  document.querySelector("header").inert = open;
  document.body.classList.toggle("locked", open);
  if (open) $("hide").focus();
}
$("menu").onclick = () => drawer(true);
$("shade").onclick = $("hide").onclick = () => {
  drawer(false);
  $("menu").focus();
};
document.addEventListener("keydown", (e) => {
  if ($("shade").hidden) return;
  if (e.key === "Escape") $("hide").click();
  if (e.key === "Tab") {
    const end = e.shiftKey ? $("hide") : links.at(-1);
    if (document.activeElement === end) {
      e.preventDefault();
      (e.shiftKey ? links.at(-1) : $("hide")).focus();
    }
  }
});
links.forEach(
  (link) =>
    (link.onclick = () => {
      if (narrow.matches) {
        drawer(false);
        const part = document.querySelector(link.hash);
        part.tabIndex = -1;
        part.focus({ preventScroll: true });
      }
    }),
);
function locationLabel() {
  const active =
    window.innerHeight + scrollY >= document.documentElement.scrollHeight - 2
      ? links.at(-1)
      : links
          .filter(
            (a) =>
              document.querySelector(a.hash).getBoundingClientRect().top < 108,
          )
          .at(-1) || links[0];
  if (active.hasAttribute("aria-current")) return;
  links.forEach((a) => a.removeAttribute("aria-current"));
  active.setAttribute("aria-current", "location");
  $("place").textContent = active.textContent;
}
narrow.onchange = () => drawer(false);
drawer(false);
addEventListener("scroll", locationLabel, { passive: true });
addEventListener("resize", locationLabel);
locationLabel();
const bytes = async (name) => {
  const res = await fetch("/" + name);
  if (!res.ok) throw Error(name);
  return new Uint8Array(await res.arrayBuffer());
};
const cache = {};
async function uri(name, type) {
  if (!cache[name])
    cache[name] = await new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = reject;
      bytes(name)
        .then((b) => r.readAsDataURL(new Blob([b], { type })))
        .catch(reject);
    });
  return cache[name];
}
async function embed(s, { font, style }) {
  for (const name of ["kurova.webp", "kurova-mobile.webp"])
    if (s.includes("/" + name))
      s = s.replace("/" + name, await uri(name, "image/webp"));
  return s.replace(
    /^(<svg[^>]+>)/,
    `$1<style>@font-face{font-family:${font};font-weight:${style.split(" ").at(-1)};font-style:${font === "barlow" ? "italic" : "normal"};src:url(${await uri(font + ".woff2", "font/woff2")})}@font-face{font-family:Manrope;font-weight:200 800;src:url(${await uri("manrope.woff2", "font/woff2")})}</style>`,
  );
}
async function raster(s, w, h) {
  const img = new Image();
  img.src = URL.createObjectURL(
    new Blob([s.replace("<svg ", `<svg width="${w}" height="${h}" `)], {
      type: "image/svg+xml",
    }),
  );
  try {
    await img.decode();
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    c.getContext("2d").drawImage(img, 0, 0, w, h);
    return new Uint8Array(
      await (await new Promise((r) => c.toBlob(r))).arrayBuffer(),
    );
  } finally {
    URL.revokeObjectURL(img.src);
  }
}
async function download(all) {
  const i = index,
    night = dark,
    format = $("format").value,
    b = brand(i),
    { colors: palette, variants } = b,
    font = b.font;
  const iconFiles = pictos();
  const guide = [
    $("logos").querySelector("p").textContent,
    $("tipo").innerText,
  ];
  const lines = [$("one").value, $("two").value],
    name = "Kurova-" + routes[i][0],
    buttons = ["png", "pack", "down"].map($);
  buttons.forEach((b) => (b.disabled = true));
  try {
    notify("Preparando archivos…");
    await document.fonts.load(b.style + " 100px " + font);
    if (!all) {
      const [w, h] = format.split(",").map(Number);
      save(
        await raster(await embed(poster(i, w, h, lines, night), b), w, h),
        name +
          (i >= 8 ? (night ? "-oscuro" : "-claro") : "") +
          "-" +
          w +
          "x" +
          h +
          ".png",
      );
      notify("PNG preparado");
      return;
    }
    const { zipSync, strToU8 } = await import("fflate");
    const files = { "marca.svg": strToU8(b.symbol()) };
    for (const f of [
      font + ".woff2",
      "manrope.woff2",
      (font === "barlow" ? "Barlow" : font) + "-LICENSE.txt",
      "Manrope-LICENSE.txt",
      "Lucide-LICENSE.txt",
    ])
      files[f] = await bytes(f);
    for (const [n, , s] of variants) files["logos/" + n + ".svg"] = strToU8(s);
    iconFiles.forEach(
      (s, j) => (files["iconos/" + labels[j] + ".svg"] = strToU8(s)),
    );
    files["app.png"] = await raster(b.app, 1024, 1024);
    if (i < 8) {
      files["tarjeta.svg"] = strToU8(await embed(pass(i, night), b));
      files["tarjeta.png"] = await raster(
        await embed(pass(i, night), b),
        1680,
        940,
      );
    }
    files["guia.txt"] = strToU8(
      [
        ...routes[i],
        ...guide,
        "Ilustración y símbolo de Kurova. Pictogramas de Lucide. Ver licencias adjuntas.",
      ].join("\n\n"),
    );
    if (i >= 8)
      files["modos.json"] = strToU8(
        JSON.stringify(
          {
            claro: { fondo: "#F5F5F2", texto: "#101115", enfasis: "#184CDD" },
            oscuro: { fondo: "#101115", texto: "#F5F5F2", enfasis: "#7198FF" },
          },
          null,
          2,
        ),
      );
    files["tokens.json"] = strToU8(JSON.stringify(palette, null, 2));
    files["tokens.css"] = strToU8(
      ":root{" +
        Object.entries(palette)
          .map(([k, v]) => "--" + k.toLowerCase() + ":" + v + ";")
          .join("") +
        "}",
    );
    let completed = 0;
    for (const mode of i >= 8 ? [false, true] : [night]) {
      const dir = i >= 8 ? (mode ? "oscuro/" : "claro/") : "";
      if (i >= 8) {
        const card = await embed(pass(i, mode), b);
        files[dir + "tarjeta.svg"] = strToU8(card);
        files[dir + "tarjeta.png"] = await raster(card, 1680, 940);
      }
      for (const o of $("format").options) {
        const [w, h] = o.value.split(",").map(Number),
          s = await embed(poster(i, w, h, lines, mode), b),
          file = dir + "redes/" + w + "x" + h;
        files[file + ".svg"] = strToU8(s);
        files[file + ".png"] = await raster(s, w, h);
        notify(
          "Preparando diseños · " + ++completed + " de " + (i >= 8 ? 8 : 4),
        );
      }
    }
    save(zipSync(files, { level: 0 }), name + ".zip");
  } catch (e) {
    console.error(e);
    notify("Fallo de descarga. Revisa tu conexión y vuelve a intentar.");
    return;
  } finally {
    buttons.forEach((b) => (b.disabled = false));
  }
  notify("Kit preparado");
}
$("pack").onclick = $("down").onclick = () => download(true);
$("png").onclick = () => download(false);
