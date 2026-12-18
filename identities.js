import words from "./word";
export const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const classic = {
  font: "barlow",
  label: "Barlow Condensed · 800 italic",
  style: "italic 800",
  title: "Una K en movimiento",
  note: "La diagonal y el brazo abierto forman la K original. Conserva la inclinación de ambos trazos.",
  colors: {
    Tinta: "#040609",
    Kurova: "#316AFF",
    Énfasis: "#477EFF",
    Acero: "#C5CCDB",
    Hielo: "#FAFBFF",
  },
  d: "M11 2h13L13 42H0zm17 15L40 2h14L33 24l10 18H28L18 25z",
  view: "0 0 54 44",
};
const identities = [
  classic,
  {
    font: "anton",
    label: "Anton · 400",
    style: "400",
    title: "La pesa encendida",
    note: "El asa abierta forma una llama en negativo. La base plana sirve de apoyo para estampar el símbolo en un sello de una sola tinta.",
    colors: {
      Carbón: "#241412",
      Ascua: "#FF5228",
      Ámbar: "#FFB448",
      Cobre: "#9C321F",
      Hueso: "#FFF1D8",
    },
    d: "M22 45L14 27L29 5H71L86 27L78 45Q97 62 85 84L77 95H23L15 84Q3 62 22 45ZM36 39Q50 34 64 39L69 28L63 20H37L31 28ZM44 86C18 73 43 62 45 45Q57 53 54 66L64 58Q75 81 54 86Q60 78 51 72Z",
  },
  {
    font: "fraunces",
    label: "Fraunces · 700",
    style: "700",
    title: "Dos cimas, un camino",
    note: "La pendiente menor se encaja en la mayor. El espacio abierto entre ambas funciona como sendero y debe quedar libre en bordado.",
    colors: {
      Abeto: "#073E38",
      Brote: "#C7EE89",
      Sol: "#FFAD62",
      Pino: "#398572",
      Niebla: "#F5F4DF",
    },
    d: "M1 80L43 11L57 34L30 80ZM40 80L70 30L99 80H78L70 65L61 80Z",
  },
  {
    font: "chakra-petch",
    label: "Chakra Petch · 700",
    style: "700",
    title: "Señal de esfuerzo",
    note: "Una señal angular une los extremos de una barra. Conserva el corte central incluso a tamaño de icono para distinguir las dos fases del pulso.",
    colors: {
      Asfalto: "#131717",
      Voltio: "#DCFF26",
      Señal: "#41EBCC",
      Monitor: "#39443D",
      Flash: "#EFF5EF",
    },
    d: "M0 43H18L32 12H49L60 59L67 43H100V58H77L64 89H48L37 42L29 58H0Z",
  },
  {
    font: "nunito",
    label: "Nunito · 900",
    style: "900",
    title: "Una ola de cuatro pétalos",
    note: "Cuatro gotas giran alrededor de un centro libre. El ritmo circular sirve para representar esfuerzo, descanso y regreso sin usar un contador.",
    colors: {
      Ciruela: "#37164E",
      Lila: "#CAABFF",
      Guayaba: "#FF876B",
      Uva: "#7747A1",
      Crema: "#FFF1E6",
    },
    d: "M46 46C-6 45 1 4 26 4Q46 4 46 46ZM54 46C55 -6 96 1 96 26Q96 46 54 46ZM54 54C106 55 99 96 74 96Q54 96 54 54ZM46 54C45 106 4 99 4 74Q4 54 46 54Z",
  },
];
export function brand(i) {
  const id = i >= 8 ? 0 : i >= 8 ? 0 : Math.max(0, i - 3),
    data = identities[id];
  const [ink, key, second, mid, paper] = Object.values(data.colors);
  const shape = (color = key) =>
    `<path fill-rule="evenodd" d="${data.d}" fill="${color}"/>`;
  const symbol = (color = key) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${data.view || "0 0 100 100"}">${shape(color)}</svg>`;
  const { path, box } = words[id];
  function mark(color = paper, accent = key, stack = false) {
    const height = Math.min(42, (145 * box[3]) / box[2]);
    return svg(
      stack ? 155 : 215,
      stack ? 127 : 54,
      `<svg x="${stack ? 41 : 1}" width="${stack ? 73 : 52}" height="${stack ? 73 : 54}" viewBox="${data.view || "0 0 100 100"}">${shape(accent)}</svg><svg x="${stack ? 5 : 65}" y="${(stack ? 101 : 27) - height / 2}" width="145" height="${height}" viewBox="${box.join(" ")}"><path fill="${color}" d="${path}"/></svg>`,
    );
  }
  const variants = [
    ["Horizontal", ink, mark()],
    ["Positivo", paper, mark(ink, id === 1 ? key : id ? mid : key)],
    ["Vertical", key, mark(ink, ink, true)],
    ["Negativo", ink, mark(paper, paper)],
    ["Tinta", paper, mark(ink, ink)],
    ["Símbolo", ink, symbol()],
  ];
  const app = svg(
    100,
    100,
    `<rect width="100" height="100" fill="${ink}"/>${symbol().replace("<svg ", '<svg x="15" y="15" width="70" height="70" ')}`,
  );
  return { ...data, ink, key, second, mid, paper, mark, symbol, variants, app };
}
