const WHATSAPP_NUMBER = "51926412894";

// Mapa de colores para los puntitos en las tarjetas y badges del modal
const COLOR_HEX_MAP = {
  "negro": "#111827",
  "verde militar": "#4d5d3b",
  "verde olivo": "#4d5d3b",
  "verde oliva": "#4d5d3b",
  "verde oscuro": "#1f3a2e",
  "verde": "#3f6212",
  "verde sapo": "#4d7c0f",
  "azul": "#1e3a8a",
  "azul denim": "#2563eb",
  "azul marino": "#1e3a8a",
  "marrón": "#7c4a2d",
  "marrón oscuro": "#451a03",
  "caramelo": "#b45309",
  "bronceado": "#d97706",
  "kakhi": "#c2a878",
  "khaki": "#c2a878",
  "beige": "#d6c5a3",
  "crema": "#f5f5dc",
  "hueso": "#f5f5dc",
  "blanco": "#f8fafc",
  "gris lila": "#9ca3af",
  "amarillo": "#eab308",
  "rojo vino": "#7f1d1d",
  "vino": "#7f1d1d",
  "rosado": "#f472b6",
  "naranja": "#f97316"
};

function getColorHex(name = "") {
  const lower = name.toLowerCase();
  for (const key in COLOR_HEX_MAP) {
    if (lower.includes(key)) return COLOR_HEX_MAP[key];
  }
  return "#64748b";
}

// Catálogo completo
const PRODUCTS = [
  {
    id: 1,
    name: "Bag ArmyBOMB",
    category: "morrales",
    categories: ["morrales", "bolsos", "preventa"],
    price: 90.00,
    oldPrice: 110.00,
    rating: "4.8 (9 valoraciones)",
    img: "img/ArmyBomb/6.jpeg",
    desc: "Morral cruzado XS, New Style estilo ArmyBomb. Incluye un Llaverito Arirang.",
    shortDesc: "Morral cruzado XS estilo ArmyBomb. Incluye llaverito Arirang.",
    bullets: [
      "Material: Lona / Tazlan",
      "Estilo: Morral",
      "4 compartimientos",
      "Medidas: 30cm x 13.5cm (Diámetro circular)"
    ],
    badge: "Preventa",
    tags: ["Lona / Tazlan", "4 comp."],
    sizes: [],
    variants: [
      { name: "Verde Militar", img: "img/ArmyBomb/1.jpeg", price: 90.00, status: "bajo pedido" },
      { name: "Negro", img: "img/ArmyBomb/7.jpg", price: 90.00, status: "bajo pedido" }
    ],
    lookbookImages: [
      "img/ArmyBomb/1.jpeg",
      "img/ArmyBomb/2.jpeg",
      "img/ArmyBomb/4.jpeg",
      "img/ArmyBomb/7.jpg",
      "img/ArmyBomb/8.jpg"
    ],
    isBag: true,
    highlight: true
  },
  {
    id: 2,
    name: "Morral de Lona RYH",
    category: "morrales",
    categories: ["morrales"],
    price: 75.00,
    oldPrice: 95.00,
    rating: "4.9 (10 valoraciones)",
    img: "img/Morral de lona RYH/1.jpg",
    desc: "Clásico morral de lona RYH / bolso de negocios de lona canvas grueso con 4 compartimientos y correa ajustable.",
    shortDesc: "Lona canvas grueso con 4 compartimientos y correa de 130cm.",
    bullets: [
      "Material: Lona Canvas Grueso",
      "Estilo: Bolso / Morral - Bolsa de Negocios",
      "4 compartimientos organizadores",
      "Ideal para cuadernos A4 y laptop de hasta 12 pulg",
      "Correa ajustable: Longitud máxima 130cm / Ancho 4cm"
    ],
    badge: "Más Vendido",
    tags: ["Formato A4", "Canvas"],
    sizes: [],
    variants: [
      { name: "Negro", img: "img/Morral de lona RYH/1.jpg", price: 75.00, status: "disponible" },
      { name: "Marrón", img: "img/Morral de lona RYH/2.jpg", price: 75.00, status: "disponible" },
      { name: "Verde", img: "img/Morral de lona RYH/3.jpg", price: 77.00, status: "disponible" },
      { name: "Kakhi", img: "img/Morral de lona RYH/4.jpg", price: 77.00, status: "disponible" }
    ],
    lookbookImages: [
      "img/Morral de lona RYH/5.jpg",
      "img/Morral de lona RYH/6.jpg",
      "img/Morral de lona RYH/7.jpg"
    ],
    isBag: true,
    highlight: true
  },
  {
    id: 3,
    name: "Morral Totoro Clasico",
    category: "morrales",
    categories: ["morrales"],
    price: 60.00,
    oldPrice: 75.00,
    rating: "4.8 (8 valoraciones)",
    img: "img/Morral Totoro Clasico/1.jpg",
    desc: "Morral Totoro de lona canvas en estilo messenger bag con 6 compartimientos organizadores.",
    shortDesc: "Messenger bag en lona canvas con 6 compartimientos.",
    bullets: [
      "Material: Lona Canvas",
      "Estilo: Messenger Bag - Cartera",
      "6 compartimientos organizadores",
      "Medidas: 36x28x10 cm",
      "Ideal para cuadernos A4 y laptop de 12 pulg (Nota: No entra Folders)"
    ],
    badge: "Popular",
    tags: ["36x28x10 cm", "6 comp."],
    sizes: [],
    variants: [
      { name: "Verde Olivo", img: "img/Morral Totoro Clasico/1.jpg", price: 60.00, status: "disponible" },
      { name: "Negro", img: "img/Morral Totoro Clasico/2.jpg", price: 66.00, status: "disponible" },
      { name: "Azul", img: "img/Morral Totoro Clasico/3.jpg", price: 66.00, status: "disponible" },
      { name: "Gris Lila", img: "img/Morral Totoro Clasico/3.jpg", price: 60.00, status: "disponible" },
      { name: "Amarillo", img: "img/Morral Totoro Clasico/3.jpg", price: 60.00, status: "disponible" },
      { name: "Verde oscuro", img: "img/Morral Totoro Clasico/3.jpg", price: 60.00, status: "disponible" }
    ],
    lookbookImages: [
      "img/Morral Totoro Clasico/4.jpg",
      "img/Morral Totoro Clasico/5.jpg",
      "img/Morral Totoro Clasico/6.jpg",
      "img/Morral Totoro Clasico/7.jpg",
      "img/Morral Totoro Clasico/8.jpg"
    ],
    isBag: true,
    highlight: true
  },
  {
    id: 4,
    name: "Bolso Cruzado Vintage",
    category: "morrales",
    categories: ["morrales"],
    price: 75.00,
    oldPrice: 99.00,
    rating: "5.0 (15 valoraciones)",
    img: "img/Morral cruzado Vintage/1.jpg",
    desc: "Bolso cruzado vintage 100% lona canvas con múltiples bolsillos organizadores y opción de tallas.",
    shortDesc: "100% lona canvas con múltiples bolsillos y 3 tallas.",
    bullets: [
      "Material: 100% Lona Canvas",
      "Múltiples bolsillos organizadores según talla",
      "Ideal para cuadernos y laptops"
    ],
    badge: "Destacado",
    tags: ["S/M/L", "Canvas"],
    sizes: [
      { label: "S - Compacto", sub: "32x28x10 cm (5 bols.)", price: 75.00 },
      { label: "M - Estándar", sub: "39x30x12 cm (7 bols.)", price: 90.00 },
      { label: "L - Grande", sub: "44x32x14 cm (9 bols.)", price: 110.00 }
    ],
    variants: [
      { name: "Negro", img: "img/Morral cruzado Vintage/3.jpg", price: 75.00, status: "bajo pedido" },
      { name: "Verde Militar", img: "img/Morral cruzado Vintage/2.jpg", price: 75.00, status: "bajo pedido" },
      { name: "Beige khaki", img: "img/Morral cruzado Vintage/1.jpg", price: 75.00, status: "bajo pedido" }
    ],
    lookbookImages: [
      "img/Morral cruzado Vintage/4.jpg",
      "img/Morral cruzado Vintage/5.jpg",
      "img/Morral cruzado Vintage/6.jpg",
      "img/Morral cruzado Vintage/7.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 5,
    name: "Bolso Bandolera Y2K",
    category: "bolsos",
    categories: ["bolsos"],
    price: 45.00,
    oldPrice: 60.00,
    rating: "4.7 (6 valoraciones)",
    img: "img/Bolso Bandolera y2k/1.jpg",
    desc: "Morral Y2K / Bolso Bandolera clásico de poliéster ligero y duradero con compartimento para tableta de 11 pulgadas y bolsillo portabotella.",
    shortDesc: 'Poliéster ligero con espacio para tablet 11" y portabotella.',
    bullets: [
      "Material: Poliéster importado, resistente y duradero",
      'Compartimento para tableta 11"',
      "Bolsillo interior portabotella",
      "Medidas: 32cm x 23cm x 9cm",
      "Uso dual: cartera o morral"
    ],
    badge: "Y2K",
    tags: ["32x23x9 cm", "Uso dual"],
    sizes: [],
    variants: [
      { name: "Blanco", img: "img/Bolso Bandolera y2k/3.jpg", price: 45.00, status: "disponible" },
      { name: "Negro", img: "img/Bolso Bandolera y2k/4.jpg", price: 45.00, status: "disponible" },
      { name: "Verde", img: "img/Bolso Bandolera y2k/5.jpg", price: 45.00, status: "disponible" },
      { name: "Khaki", img: "img/Bolso Bandolera y2k/6.jpg", price: 45.00, status: "disponible" }
    ],
    lookbookImages: [
      "img/Bolso Bandolera y2k/1.jpg",
      "img/Bolso Bandolera y2k/2.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 6,
    name: "Bolso Japonés Itabag I",
    category: "morrales",
    categories: ["morrales"],
    price: 85.00,
    oldPrice: 115.00,
    rating: "4.8 (9 valoraciones)",
    img: "img/Bolso japones itabag I/1.jpg",
    desc: "Bolso japonés itabag estilo shoulder bag con diseños de ventana transparente frontal (huella, estrella o corazón), compartimento para laptop de 14 pulgadas.",
    shortDesc: 'Ventana transparente frontal y espacio para laptop 14".',
    bullets: [
      "Cumple con los estándares TSA",
      'Compartimento para laptop 14"',
      "Bolsillo interior portabotella y portallaves",
      "Medidas: 37cm x 27cm x 14cm",
      "Incluye llavero decorativo desmontable"
    ],
    badge: "Especial",
    tags: ["Itabag", 'Laptop 14"'],
    sizes: [],
    variants: [
      { name: "Huella", img: "img/Bolso japones itabag I/2.jpg", price: 85.00, status: "bajo pedido" },
      { name: "Estrella", img: "img/Bolso japones itabag I/3.jpg", price: 85.00, status: "bajo pedido" },
      { name: "Corazón", img: "img/Bolso japones itabag I/4.jpg", price: 85.00, status: "bajo pedido" }
    ],
    lookbookImages: [
      "img/Bolso japones itabag I/1.jpg",
      "img/Bolso japones itabag I/2.jpg",
      "img/Bolso japones itabag I/3.jpg",
      "img/Bolso japones itabag I/4.jpg",
      "img/Bolso japones itabag I/5.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 7,
    name: "Bolso Japonés Itabag II",
    category: "morrales",
    categories: ["morrales"],
    price: 85.00,
    oldPrice: 115.00,
    rating: "4.7 (7 valoraciones)",
    img: "img/Bolso Japones Itabag II/1.jpg",
    desc: "Bolso japonés itabag estilo shoulder bag con opciones de ventana transparente frontal rectangular o circular.",
    shortDesc: "Shoulder bag con ventana transparente rectangular o circular.",
    bullets: [
      'Compartimento para laptop 14"',
      "Bolsillo interior portabotella y portallaves",
      "Medidas: 37cm x 27cm x 14cm",
      "Incluye llavero decorativo desmontable"
    ],
    badge: "Itabag",
    tags: ["37x27x14 cm", 'Laptop 14"'],
    sizes: [],
    variants: [
      { name: "Rectángulo", img: "img/Bolso Japones Itabag II/2.jpg", price: 85.00, status: "bajo pedido" },
      { name: "Círculo", img: "img/Bolso Japones Itabag II/3.jpg", price: 85.00, status: "bajo pedido" }
    ],
    lookbookImages: ["img/Bolso Japones Itabag II/1.jpg"],
    isBag: true,
    highlight: false
  },
  {
    id: 8,
    name: "Bolso Morral Triple",
    category: "bolsos",
    categories: ["bolsos"],
    price: 65.00,
    oldPrice: 110.00,
    rating: "4.9 (11 valoraciones)",
    img: "img/Bolso Morral Triple/1.jpg",
    desc: "Bolso morral triple estilo JK de cuero PU de alta calidad con múltiples opciones de uso (bolso, morral, cartera o mochila).",
    shortDesc: "Estilo JK en cuero PU. Uso bolso, morral, cartera o mochila.",
    bullets: [
      "Material: Cuero PU de Alta Calidad",
      "Tamaño: 34x25x10 cm (Se adapta a cuadernos A4)",
      "Correa ajustable: Longitud máxima 140cm / Ancho 4cm",
      "Modelo de Uso: Bolso / Morral / Cartera / Mochila",
      "2 compartimientos principales"
    ],
    badge: "JK Style",
    tags: ["Cuero PU", "Formato A4"],
    sizes: [],
    variants: [
      { name: "Negro", img: "img/Bolso Morral Triple/2.jpg", price: 65.00, status: "disponible" },
      { name: "Rojo Vino", img: "img/Bolso Morral Triple/3.jpg", price: 65.00, status: "disponible" }
    ],
    lookbookImages: [
      "img/Bolso Morral Triple/5.jpg",
      "img/Bolso Morral Triple/4.jpg",
      "img/Bolso Morral Triple/5.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 9,
    name: "Bolso Nubily Lazos",
    category: "bolsos",
    categories: ["bolsos"],
    price: 80.00,
    oldPrice: 95.00,
    rating: "4.8 (10 valoraciones)",
    img: "img/Bolso Nubily Lazos/1.jpg",
    desc: "Bolso japonés shoulder bag con diseño de lazos en cuero PU importado, ligero y duradero, con compartimento para laptop de 14 pulgadas.",
    shortDesc: 'Diseño de lazos en cuero PU importado para laptop 14".',
    bullets: [
      "Material: Cuero PU importado",
      "Cumple con estándares TSA",
      'Compartimento para laptop 14"',
      "Bolsillo interior portabotella y portallaves",
      "Medidas: 37cm x 27cm x 14cm"
    ],
    badge: "Japonés",
    tags: ["Cuero PU", 'Laptop 14"'],
    sizes: [],
    variants: [
      { name: "Marrón", img: "img/Bolso Nubily Lazos/2.jpg", price: 80.00, status: "bajo pedido" },
      { name: "Negro", img: "img/Bolso Nubily Lazos/3.jpg", price: 80.00, status: "disponible" }
    ],
    lookbookImages: [
      "img/Bolso Nubily Lazos/4.jpg",
      "img/Bolso Nubily Lazos/5.jpg",
      "img/Bolso Nubily Lazos/6.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 10,
    name: "Bolso Nubily Flor",
    category: "bolsos",
    categories: ["bolsos"],
    price: 80.00,
    oldPrice: 95.00,
    rating: "4.7 (5 valoraciones)",
    img: "img/Bolso Nubily Flor/1.jpg",
    desc: "Bolso japonés shoulder bag modelo flor con ventana transparente frontal con diseño floral.",
    shortDesc: 'Ventana frontal floral y espacio para laptop 14".',
    bullets: [
      'Compartimento para laptop 14"',
      "Bolsillo interior portabotella y portallaves",
      "Medidas: 37cm x 27cm x 14cm",
      "Incluye llavero decorativo desmontable"
    ],
    badge: "Japonés",
    tags: ["37x27x14 cm", 'Laptop 14"'],
    sizes: [],
    variants: [
      { name: "Marrón", img: "img/Bolso Nubily Flor/3.jpg", price: 80.00, status: "disponible" },
      { name: "Negro", img: "img/Bolso Nubily Flor/2.jpg", price: 80.00, status: "disponible" }
    ],
    lookbookImages: [
      "img/Bolso Nubily Flor/5.jpg",
      "img/Bolso Nubily Flor/4.jpg",
      "img/Bolso Nubily Flor/5.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 11,
    name: "Goth Hobo Bag",
    category: "bolsos",
    categories: ["bolsos"],
    price: 88.00,
    oldPrice: 105.00,
    rating: "4.9 (14 valoraciones)",
    img: "img/Goth Hobo Bag/1.jpg",
    desc: "Bolso Y2K estilo Goth Hobo Bag en cuero PU premium con diseño Gray Leopardo y 5 compartimientos organizadores.",
    shortDesc: "Estilo Y2K en cuero PU premium con 5 compartimientos.",
    bullets: [
      "Material: Cuero PU Premium",
      'Tamaño: 37x26x13 cm (Se adapta a laptop de hasta 12")',
      "Correa ajustable: Longitud máxima 130cm / Ancho 4cm",
      "5 compartimientos organizadores"
    ],
    badge: "Tendencia",
    tags: ["Y2K", "5 comp."],
    sizes: [],
    variants: [
      { name: "Gray Leopardo", img: "img/Goth Hobo Bag/1.jpg", price: 88.00, status: "disponible" }
    ],
    lookbookImages: ["img/Goth Hobo Bag/2.jpg"],
    isBag: true,
    highlight: false
  },
  {
    id: 12,
    name: "Mochila Cat",
    category: "mochilas",
    categories: ["mochilas"],
    price: 45.00,
    oldPrice: 60.00,
    rating: "4.8 (13 valoraciones)",
    img: "img/Mochila Cat/1.jpg",
    desc: "Mochila Cat estilo backpack XXS / morral vintage en cuero PU con diseño de orejas de gato y triple uso.",
    shortDesc: "Cuero PU con orejas de gato. Uso mochila, morral o cartera.",
    bullets: [
      "Material: Cuero PU",
      "Medidas: 25x18x10 cm (Ideal para cuadernos B5 y celulares)",
      "Triple uso: mochila, morral o cartera",
      "4 compartimientos"
    ],
    badge: "Triple Uso",
    tags: ["25x18x10 cm", "B5"],
    sizes: [],
    variants: [
      { name: "Negro", img: "img/Mochila Cat/1.jpg", price: 45.00, status: "disponible" }
    ],
    lookbookImages: [
      "img/Mochila Cat/2.jpg",
      "img/Mochila Cat/3.jpg",
      "img/Mochila Cat/4.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 13,
    name: "Mochila de One Piece",
    category: "mochilas",
    categories: ["mochilas"],
    price: 40.00,
    oldPrice: 60.00,
    rating: "5.0 (20 valoraciones)",
    img: "img/Mochila de One Piece/1.jpg",
    desc: "Mochila escolar y urbana con diseño de One Piece en poliéster, con portalaptop para 15 pulgadas y 3 compartimientos.",
    shortDesc: "Diseño carteles Wanted con portalaptop de 15 pulgadas.",
    bullets: [
      "Diseño temático: One Piece (Carteles de recompensa / Wanted)",
      "Dimensiones: 45x30x15 cm",
      "Portalaptop para 15 pulgadas",
      "Material: Poliéster resistente"
    ],
    badge: "Anime",
    tags: ['Laptop 15"', "45x30x15 cm"],
    sizes: [],
    variants: [
      { name: "Blanco y Negro (One Piece)", img: "img/Mochila de One Piece/1.jpg", price: 40.00, status: "disponible" }
    ],
    lookbookImages: [
      "img/Mochila de One Piece/2.jpg",
      "img/Mochila de One Piece/3.jpg",
      "img/Mochila de One Piece/4.jpg",
      "img/Mochila de One Piece/5.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 14,
    name: "Mochila Gaming",
    category: "mochilas",
    categories: ["mochilas"],
    price: 35.00,
    oldPrice: 60.00,
    rating: "4.9 (16 valoraciones)",
    img: "img/Mochila Gaming/1.jpg",
    desc: "Mochila clásica backpack gaming con diseño 'Let's Play' en nylon, espacio ideal para laptop de 15 pulgadas.",
    shortDesc: "Diseño 'Let's Play' en nylon para laptop de 15 pulgadas.",
    bullets: [
      "Material: Nylon de alta resistencia",
      "Medidas: 42x32x13 cm",
      "Ideal para cuadernos A4, Folders y laptop de 15 pulgadas"
    ],
    badge: "Gaming",
    tags: ['Laptop 15"', "Nylon"],
    sizes: [],
    variants: [
      { name: "Negro / Let's Play", img: "img/Mochila Gaming/1.jpg", price: 35.00, status: "disponible" }
    ],
    lookbookImages: ["img/Mochila Gaming/2.jpg"],
    isBag: true,
    highlight: false
  },
  {
    id: 15,
    name: "Mochila Luck",
    category: "mochilas",
    categories: ["mochilas"],
    price: 35.00,
    oldPrice: 50.00,
    rating: "4.8 (8 valoraciones)",
    img: "img/Mochila Luck/1.jpg",
    desc: "Mochila clásica backpack estilo Mochila Luck en nylon poliéster con 4 compartimientos organizadores.",
    shortDesc: "Nylon poliéster con 4 compartimientos y espacio A4.",
    bullets: [
      "Material: Nylon Poliéster",
      "4 compartimientos organizadores",
      "Medidas: 42x30x15 cm",
      "Ideal para laptop de 14 pulgadas y folders"
    ],
    badge: "Básico",
    tags: ['Laptop 14"', "4 comp."],
    sizes: [],
    variants: [
      { name: "Beige / Azul Marino", img: "img/Mochila Luck/1.jpg", price: 35.00, status: "disponible" }
    ],
    lookbookImages: ["img/Mochila Luck/2.jpg"],
    isBag: true,
    highlight: false
  },
  {
    id: 16,
    name: "Mochila Satoru Gojo",
    category: "mochilas",
    categories: ["mochilas"],
    price: 60.00,
    oldPrice: 80.00,
    rating: "5.0 (22 valoraciones)",
    img: "img/Mochila Satoru Gojo/1.jpg",
    desc: "Mochila escolar y urbana temática de Jujutsu Kaisen con diseño de Satoru Gojo en nylon, con compartimento para laptop.",
    shortDesc: "Diseño Jujutsu Kaisen / Satoru Gojo en nylon.",
    bullets: [
      "Diseño exclusivo anime: Jujutsu Kaisen / Satoru Gojo",
      "Material: Nylon",
      "Medidas: 31x44x15 cm Aprox.",
      "Compartimento interno para Laptop"
    ],
    badge: "Anime",
    tags: ["31x44x15 cm", "Nylon"],
    sizes: [],
    variants: [
      { name: "Negro y Blanco", img: "img/Mochila Satoru Gojo/1.jpg", price: 60.00, status: "disponible" }
    ],
    lookbookImages: ["img/Mochila Satoru Gojo/2.jpg"],
    isBag: true,
    highlight: false
  },
  {
    id: 17,
    name: "Morral Belstaff",
    category: "morrales",
    categories: ["morrales"],
    price: 90.00,
    oldPrice: 120.00,
    rating: "4.9 (18 valoraciones)",
    img: "img/Morral Belstaff/1.png",
    desc: "Morral Belstaff de lona canvas grueso con correas de cuero PU premium, estilo vintage atemporal y 6 compartimientos.",
    shortDesc: "Lona canvas grueso con correas PU y 6 compartimientos.",
    bullets: [
      "Material: Lona Canvas Grueso + cuero PU premium",
      'Tamaño: 39x33x16 cm (Laptop hasta 14")',
      "Correa ajustable: Longitud máxima 130cm / Ancho 4cm",
      "6 compartimientos organizadores"
    ],
    badge: "Clásico",
    tags: ['Laptop 14"', "6 comp."],
    sizes: [],
    variants: [
      { name: "Negro", img: "img/Morral Belstaff/7.png", price: 90.00, status: "disponible" },
      { name: "Azul", img: "img/Morral Belstaff/8.png", price: 90.00, status: "bajo pedido" },
      { name: "Verde Oliva", img: "img/Morral Belstaff/9.png", price: 90.00, status: "bajo pedido" },
      { name: "Khaki", img: "img/Morral Belstaff/6.jpeg", price: 90.00, status: "bajo pedido" }
    ],
    lookbookImages: [
      "img/Morral Belstaff/4.png",
      "img/Morral Belstaff/5.png",
      "img/Morral Belstaff/6.png",
      "img/Morral Belstaff/7.png"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 18,
    name: "Morral Belstaff Básico",
    category: "morrales",
    categories: ["morrales"],
    price: 85.00,
    oldPrice: 105.00,
    rating: "4.7 (7 valoraciones)",
    img: "img/Morral Belstaff Basico/1.jpg",
    desc: "Morral Belstaff estilo messenger bag retro vintage en tela de cuero PU premium con forro de poliéster, ideal para estudios.",
    shortDesc: 'Cuero PU premium con forro de poliéster para laptop 14".',
    bullets: [
      "Forro de Poliéster",
      "Tela Cuero PU Premium",
      'Tamaño: 39cm x 13cm x 30cm (Laptop de 14")'
    ],
    badge: "Vintage",
    tags: ["Cuero PU", 'Laptop 14"'],
    sizes: [],
    variants: [
      { name: "Negro", img: "img/Morral Belstaff Basico/1.jpg", price: 85.00, status: "bajo pedido" }
    ],
    lookbookImages: [
      "img/Morral Belstaff Basico/2.jpg",
      "img/Morral Belstaff Basico/3.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 19,
    name: "Morral Cat",
    category: "morrales",
    categories: ["morrales"],
    price: 79.00,
    oldPrice: 95.00,
    rating: "4.8 (9 valoraciones)",
    img: "img/Morral Cat/1.jpg",
    desc: "Morral Cat de lona canvas en estilo messenger bag con 6 compartimientos organizadores e ilustrado con temática de gatitos.",
    shortDesc: "Lona canvas ilustrado con temática de gatitos (6 comp.).",
    bullets: [
      "Material: Lona Canvas",
      "Estilo: Messenger Bag",
      "6 compartimientos",
      'Medidas: 36x28x10 cm (Ideal para cuadernos A4 y laptop de 12")'
    ],
    badge: "Ilustrado",
    tags: ["36x28x10 cm", "6 comp."],
    sizes: [],
    variants: [
      { name: "Gato Sonriente", img: "img/Morral Cat/2.jpg", price: 79.00, status: "disponible" },
      { name: "Gato en Libro", img: "img/Morral Cat/4.jpg", price: 79.00, status: "disponible" },
      { name: "Gato Paraguas", img: "img/Morral Cat/6.jpg", price: 79.00, status: "disponible" },
      { name: "Gato y Flor", img: "img/Morral Cat/8.jpg", price: 79.00, status: "disponible" }
    ],
    lookbookImages: [
      "img/Morral Cat/3.jpg",
      "img/Morral Cat/5.jpg",
      "img/Morral Cat/7.jpg",
      "img/Morral Cat/10.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 20,
    name: "Morral Cosmic",
    category: "morrales",
    categories: ["morrales"],
    price: 60.00,
    oldPrice: 75.00,
    rating: "4.8 (11 valoraciones)",
    img: "img/Morral Cosmic/1.jpg",
    desc: "Morral Y2K estilo Morral Cosmic clásico de lona canvas con diseño de estrellas y 6 compartimientos organizadores.",
    shortDesc: "Morral Y2K en lona canvas con diseño de estrellas.",
    bullets: [
      "Material: Lona Canvas",
      "6 compartimientos",
      'Medidas: 32x24x8 cm (Ideal para cuadernos A4 y laptop de 11")'
    ],
    badge: "Y2K",
    tags: ["32x24x8 cm", "6 comp."],
    sizes: [],
    variants: [
      { name: "Estrella 1", img: "img/Morral Cosmic/2.jpg", price: 79.00, status: "disponible" },
      { name: "Estrella 2", img: "img/Morral Cosmic/3.jpg", price: 79.00, status: "bajo pedido" },
      { name: "Estrella 3", img: "img/Morral Cosmic/4.jpg", price: 79.00, status: "bajo pedido" },
      { name: "Estrella 4", img: "img/Morral Cosmic/5.jpg", price: 79.00, status: "bajo pedido" }
    ],
    lookbookImages: [
      "img/Morral Cosmic/7.jpg",
      "img/Morral Cosmic/6.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 21,
    name: "Morral de Kageyama",
    category: "morrales",
    categories: ["morrales", "preventa"],
    price: 100.00,
    oldPrice: 150.00,
    rating: "5.0 (15 valoraciones)",
    img: "img/Morral de Kageyama/1.png",
    desc: "Bolso escolar Haikyuu inspirado en Kageyama de cuero PU charol en preventa, con 3 compartimientos y correa ajustable.",
    shortDesc: 'Haikyuu Kageyama en cuero PU charol para laptop 15".',
    bullets: [
      "Material: Cuero PU Charol",
      'Tamaño: 40x28x16 cm (Laptop hasta 15")',
      "Correa ajustable: Longitud máxima 130cm / Ancho 4cm",
      "3 compartimientos organizadores"
    ],
    badge: "Preventa",
    tags: ['Laptop 15"', "Charol"],
    sizes: [],
    variants: [
      { name: "Blanco", img: "img/Morral de Kageyama/1.png", price: 89.00, status: "bajo pedido" }
    ],
    lookbookImages: ["img/Morral de Kageyama/2.png"],
    isBag: true,
    highlight: false
  },
  {
    id: 22,
    name: "Morral de Oficio Clásico",
    category: "morrales",
    categories: ["morrales"],
    price: 85.00,
    oldPrice: 120.00,
    rating: "4.9 (17 valoraciones)",
    img: "img/Morral de oficio clasico/1.jpg",
    desc: "Bolso de negocios morral de oficio clásico en lona canvas grueso con 6 compartimientos organizadores y espacio para laptop de hasta 13 pulgadas.",
    shortDesc: 'Lona canvas grueso con 6 comp. y espacio para laptop 13".',
    bullets: [
      "Material: Lona Canvas Grueso",
      'Tamaño: 37x30x16 cm (Laptop hasta 13")',
      "Correa ajustable: Longitud máxima 130cm / Ancho 4cm",
      "6 compartimientos"
    ],
    badge: "Oficio",
    tags: ['Laptop 13"', "6 comp."],
    sizes: [],
    variants: [
      { name: "Negro", img: "img/Morral de oficio clasico/1.jpg", price: 85.00, status: "bajo pedido" },
      { name: "Azul", img: "img/Morral de oficio clasico/2.jpg", price: 85.00, status: "bajo pedido" },
      { name: "Verde", img: "img/Morral de oficio clasico/3.jpg", price: 85.00, status: "bajo pedido" },
      { name: "Caramelo", img: "img/Morral de oficio clasico/4.jpg", price: 85.00, status: "bajo pedido" }
    ],
    lookbookImages: [
      "img/Morral de oficio clasico/5.jpg",
      "img/Morral de oficio clasico/6.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 23,
    name: "Morral Hinata Shoyo",
    category: "morrales",
    categories: ["morrales"],
    price: 75.00,
    oldPrice: 95.00,
    rating: "4.9 (13 valoraciones)",
    img: "img/Morral Hinata Shoyo/1.jpg",
    desc: "Shoulder bag estilo morral Hinata Shoyo de Haikyuu en lona canvas color hueso/crema, con 4 compartimientos y accesorios decorativos.",
    shortDesc: "Haikyuu en lona canvas hueso/crema + accesorios.",
    bullets: [
      "Material: Lona Canvas Color Hueso / Crema",
      "4 compartimientos + porta botella interno",
      "Medidas: 36x29x12 cm",
      "Incluye accesorios: Cara feliz + Estrellita"
    ],
    badge: "Anime",
    tags: ["36x29x12 cm", "Canvas"],
    sizes: [],
    variants: [
      { name: "Hueso / Crema", img: "img/Morral Hinata Shoyo/1.jpg", price: 75.00, status: "disponible" }
    ],
    lookbookImages: [
      "img/Morral Hinata Shoyo/2.jpg",
      "img/Morral Hinata Shoyo/3.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 24,
    name: "Morral Mensajero Totoro 600D",
    category: "morrales",
    categories: ["morrales"],
    price: 77.00,
    oldPrice: 115.00,
    rating: "5.0 (25 valoraciones)",
    img: "img/Morral Mensajero de Totoro 600D/1.jpg",
    desc: "Bolso mensajero Studios Ghibli de Totoro 600D en TetronKodra impermeable, resistente y duradero, con 6 compartimientos.",
    shortDesc: "TetronKodra 600D impermeable con 6 compartimientos.",
    bullets: [
      "Material: TetronKodra 600D de Alta Calidad (Water Resistant)",
      'Tamaño: 40x30x12 cm (Laptop hasta 14")',
      "Correa ajustable: Longitud máxima 140cm / Ancho 4cm",
      "6 compartimientos organizadores"
    ],
    badge: "Más Vendido",
    tags: ['Laptop 14"', "600D"],
    sizes: [],
    variants: [
      { name: "Frontal", img: "img/Morral Mensajero de Totoro 600D/2.jpg", price: 77.00, status: "bajo pedido" },
      { name: "Saludo", img: "img/Morral Mensajero de Totoro 600D/3.jpg", price: 80.00, status: "bajo pedido" }
    ],
    lookbookImages: [
      "img/Morral Mensajero de Totoro 600D/4.jpg",
      "img/Morral Mensajero de Totoro 600D/5.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 25,
    name: "Morral Oficio Corto",
    category: "morrales",
    categories: ["morrales"],
    price: 72.00,
    oldPrice: 100.00,
    rating: "4.8 (10 valoraciones)",
    img: "img/Morral Oficio Corto/1.jpg",
    desc: "Bolso de negocios morral retro clásico en lona canvas grueso con 5 compartimientos organizadores y espacio para laptop de hasta 12 pulgadas.",
    shortDesc: 'Lona canvas grueso con 5 comp. para laptop de 12".',
    bullets: [
      "Material: Lona Canvas Grueso",
      'Tamaño: 34x30x10 cm (Laptop hasta 12")',
      "Correa ajustable: Longitud máxima 130cm / Ancho 4cm",
      "5 compartimientos"
    ],
    badge: "Retro",
    tags: ['Laptop 12"', "5 comp."],
    sizes: [],
    variants: [
      { name: "Azul", img: "img/Morral Oficio Corto/7.png", price: 72.00, status: "disponible" },
      { name: "Negro", img: "img/Morral Oficio Corto/6.png", price: 72.00, status: "disponible" },
      { name: "Verde", img: "img/Morral Oficio Corto/5.png", price: 72.00, status: "disponible" },
      { name: "Kakhi", img: "img/Morral Oficio Corto/8.png", price: 72.00, status: "disponible" }
    ],
    lookbookImages: [
      "img/Morral Oficio Corto/3.jpg",
      "img/Morral Oficio Corto/4.jpg",
      "img/Morral Oficio Corto/2.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 26,
    name: "Morral Ranger Bag",
    category: "morrales",
    categories: ["morrales"],
    price: 65.00,
    oldPrice: 75.00,
    rating: "4.9 (12 valoraciones)",
    img: "img/Morral Ranger Bag/1.jpg",
    desc: "Morral retro casual Ranger Bag canvas de lona canvas grueso con 4 compartimientos y espacio para laptop de hasta 12 pulgadas.",
    shortDesc: "Ranger Bag retro en lona canvas grueso con 4 comp.",
    bullets: [
      "Material: Lona Canvas Grueso",
      'Tamaño: 34x27x9 cm (Laptop hasta 12")',
      "Correa ajustable: Longitud máxima 130cm / Ancho 4cm",
      "4 compartimientos"
    ],
    badge: "Retro",
    tags: ['Laptop 12"', "4 comp."],
    sizes: [],
    variants: [
      { name: "Marrón", img: "img/Morral Ranger Bag/2.jpg", price: 99.00, status: "disponible" },
      { name: "Azul", img: "img/Morral Ranger Bag/3.jpg", price: 99.00, status: "disponible" },
      { name: "Negro", img: "img/Morral Ranger Bag/1.jpg", price: 99.00, status: "disponible" },
      { name: "Verde", img: "img/Morral Ranger Bag/4.jpg", price: 99.00, status: "disponible" }
    ],
    lookbookImages: [
      "img/Morral Ranger Bag/5.jpg",
      "img/Morral Ranger Bag/6.jpg",
      "img/Morral Ranger Bag/7.jpg",
      "img/Morral Ranger Bag/8.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 27,
    name: "Morral Urban Illust",
    category: "morrales",
    categories: ["morrales"],
    price: 60.00,
    oldPrice: 75.00,
    rating: "4.8 (8 valoraciones)",
    img: "img/Morral Urban Illust/1.jpg",
    desc: 'Shoulder bag y messenger bag Morral Urban Illust en lona canvas con 6 compartimientos organizadores, ideal para cuadernos A4 y laptop de 11".',
    shortDesc: "Lona canvas ilustrado con 6 compartimientos.",
    bullets: [
      "Material: Lona Canvas",
      "6 compartimientos",
      "Medidas: 32x24x8 cm"
    ],
    badge: "Ilustrado",
    tags: ["32x24x8 cm", "6 comp."],
    sizes: [],
    variants: [
      { name: "Ying Yang", img: "img/Morral Urban Illust/4.jpg", price: 60.00, status: "disponible" },
      { name: "Zorrito", img: "img/Morral Urban Illust/2.jpg", price: 60.00, status: "disponible" },
      { name: "3 Gatitos", img: "img/Morral Urban Illust/6.jpg", price: 60.00, status: "disponible" }
    ],
    lookbookImages: [
      "img/Morral Urban Illust/1.jpg",
      "img/Morral Urban Illust/3.jpg",
      "img/Morral Urban Illust/5.jpg",
      "img/Morral Urban Illust/7.jpg",
      "img/Morral Urban Illust/8.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 28,
    name: "Morral Maletín Buckle Leather",
    category: "bolsos",
    categories: ["bolsos", "morrales"],
    price: 120.00,
    oldPrice: 145.00,
    rating: "4.9 (16 valoraciones)",
    img: "img/Morral. Maletin buckle leather/1.jpg",
    desc: 'Morral vintage A3 modelo clásico Rainsmore en lona canvas grueso con hebillas frontales y gran capacidad para laptop de hasta 16".',
    shortDesc: 'Formato A3 en lona canvas grueso para laptop de hasta 16".',
    bullets: [
      "Material: Lona Canvas Grueso con hebillas",
      'Tamaño: 44x32x16 cm (Laptop hasta 16")',
      "Correa ajustable: Longitud máxima 130cm / Ancho 4cm",
      "4 compartimientos"
    ],
    badge: "Premium",
    tags: ["A3", 'Laptop 16"'],
    sizes: [],
    variants: [
      { name: "Marrón", img: "img/Morral. Maletin buckle leather/1.jpg", price: 120.00, status: "disponible" },
      { name: "Negro", img: "img/Morral. Maletin buckle leather/2.jpg", price: 120.00, status: "disponible" }
    ],
    lookbookImages: [
      "img/Morral. Maletin buckle leather/3.jpg",
      "img/Morral. Maletin buckle leather/4.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 29,
    name: "Mochila Pikachu Clásico",
    category: "mochilas",
    categories: ["mochilas"],
    price: 40.00,
    oldPrice: 55.00,
    rating: "4.9 (19 valoraciones)",
    img: "img/Mochila Pikachu Clasico/1.jpg",
    desc: "Backpack mochila clásica Pikachu New Style en nylon de 3 compartimientos, ideal para cuadernos A4, folders y laptop de hasta 15 pulgadas.",
    shortDesc: "Diseño Pikachu en nylon para laptop de 15 pulgadas.",
    bullets: [
      "Material: Nylon",
      "3 compartimientos",
      "Medidas: 44x30x15 cm",
      "Ideal para cuadernos A4, Folders y laptop de 15 pulg"
    ],
    badge: "Anime",
    tags: ['Laptop 15"', "44x30x15 cm"],
    sizes: [],
    variants: [
      { name: "Azul Denim", img: "img/Mochila Pikachu Clasico/1.jpg", price: 40.00, status: "disponible" }
    ],
    lookbookImages: ["img/Mochila Pikachu Clasico/2.jpg"],
    isBag: true,
    highlight: false
  },
  {
    id: 30,
    name: "Mochila Card",
    category: "mochilas",
    categories: ["mochilas"],
    price: 55.00,
    oldPrice: 75.00,
    rating: "4.8 (11 valoraciones)",
    img: "img/Mochila Card/1.jpg",
    desc: "Mochila Itabag M Card New Style en nylon y cuero PU de 3 compartimientos con ventana frontal para coleccionables.",
    shortDesc: "Mochila Itabag con ventana frontal para coleccionables.",
    bullets: [
      "Material: Nylon + Cuero PU",
      "3 compartimientos con ventana frontal Itabag",
      "Medidas: 42x32x13 cm",
      'Ideal para cuadernos A4, Folders y Tablet de 14"'
    ],
    badge: "Itabag",
    tags: ["42x32x13 cm", 'Tablet 14"'],
    sizes: [],
    variants: [
      { name: "Negro / Naranja", img: "img/Mochila Card/1.jpg", price: 55.00, status: "disponible" }
    ],
    lookbookImages: ["img/Mochila Card/2.jpg"],
    isBag: true,
    highlight: false
  },
  {
    id: 31,
    name: "Bolso Cruzado XS",
    category: "bolsos",
    categories: ["bolsos"],
    price: 60.00,
    oldPrice: 105.00,
    rating: "4.8 (9 valoraciones)",
    img: "img/Boiso cruzado XS/1.jpg",
    desc: "Bolso cruzado XS New Style estilo Mark Fairwhale en cuero PU con 4 compartimientos organizadores y detalles con hebillas.",
    shortDesc: "Estilo Mark Fairwhale en cuero PU con 4 compartimientos.",
    bullets: [
      "Material: Cuero PU",
      "Estilo: Mark Fairwhale",
      "4 compartimientos",
      "Medidas: 32x26x8 cm (Ideal para cuadernos B5, tablet y celulares)"
    ],
    badge: "Nuevo",
    tags: ["32x26x8 cm", "Cuero PU"],
    sizes: [],
    variants: [
      { name: "Negro / Vino", img: "img/Boiso cruzado XS/1.jpg", price: 60.00, status: "disponible" }
    ],
    lookbookImages: [
      "img/Boiso cruzado XS/2.jpg",
      "img/Boiso cruzado XS/3.jpg",
      "img/Boiso cruzado XS/4.jpg",
      "img/Boiso cruzado XS/5.jpg"
    ],
    isBag: true,
    highlight: false
  },
  {
    id: 33,
    name: "Bolso Japonés Clásico",
    category: "bolsos",
    categories: ["bolsos"],
    price: 80.00,
    oldPrice: 100.00,
    rating: "4.9 (12 valoraciones)",
    img: "img/Bolso Japones Clasico/1.jpg",
    desc: "Shoulder bag Bolso Japonés modelo clásico en cuero PU de alta calidad con múltiples compartimientos, correa ajustable y gran capacidad para laptop y folders.",
    shortDesc: 'Cuero PU de alta calidad para laptop 14" y folders.',
    bullets: [
      "Material: Cuero PU de Alta Calidad",
      "Medidas: 39x30x12 cm",
      "Correa ajustable: Longitud máx 140cm / Ancho 4cm",
      "2 compartimientos grandes y 1 pequeño",
      'Ideal para laptop de 14", A5/A4, Tablet y Folders'
    ],
    badge: "Popular",
    tags: ['Laptop 14"', "Cuero PU"],
    sizes: [],
    variants: [
      { name: "Blanco", img: "img/Bolso Japones Clasico/4.jpg", price: 80.00, status: "disponible" },
      { name: "Bronceado", img: "img/Bolso Japones Clasico/4.jpg", price: 80.00, status: "disponible" },
      { name: "Marrón Oscuro", img: "img/Bolso Japones Clasico/4.jpg", price: 80.00, status: "disponible" },
      { name: "Azul", img: "img/Bolso Japones Clasico/4.jpg", price: 80.00, status: "disponible" },
      { name: "Negro", img: "img/Bolso Japones Clasico/1.jpg", price: 80.00, status: "disponible" }
    ],
    lookbookImages: [
      "img/Bolso Japones Clasico/3.jpg",
      "img/Bolso Japones Clasico/4.jpg"
    ],
    isBag: true,
    highlight: false
  },

  // --- ACCESORIOS ---
  { id: 101, name: "Cartuchera Haikyuu Modelo 1", category: "accesorios", categories: ["accesorios"], price: 20.00, oldPrice: 28.00, rating: "4.9 (10 valoraciones)", img: "img/accesorios/2.jpg", desc: "3 compartimientos, Color: Crema / Hueso, Material: Poliéster, estilo Cartuchera Large.", shortDesc: "Cartuchera Large con 3 compartimientos.", bullets: ["3 compartimientos", "Material: Poliéster", "Medidas: 20cm x 10cm x 5cm"], badge: "Accesorios", tags: ["20x10x5 cm"], sizes: [], variants: [{ name: "Crema / Hueso", img: "img/accesorios/2.jpg", price: 20.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: true },
  { id: 102, name: "Monedero Panda", category: "accesorios", categories: ["accesorios"], price: 4.50, oldPrice: 7.00, rating: "4.7 (5 valoraciones)", img: "img/accesorios/46.jpg", desc: "1 compartimiento, material Tela Peluche.", shortDesc: "Monedero de tela peluche (6cm).", bullets: ["1 compartimiento", "Material: Tela Peluche", "Medidas: 6cm"], badge: "Accesorios", tags: ["6cm"], sizes: [], variants: [{ name: "Panda", img: "img/accesorios/46.jpg", price: 4.50, status: "disponible" }], lookbookImages: [], isBag: false, highlight: true },
  { id: 103, name: "Monedero Pinguino", category: "accesorios", categories: ["accesorios"], price: 4.50, oldPrice: 7.00, rating: "4.7 (5 valoraciones)", img: "img/accesorios/6.jpg", desc: "1 compartimiento, material Tela Peluche.", shortDesc: "Monedero de tela peluche (6cm).", bullets: ["1 compartimiento", "Material: Tela Peluche", "Medidas: 6cm"], badge: "Accesorios", tags: ["6cm"], sizes: [], variants: [{ name: "Pingüino", img: "img/accesorios/6.jpg", price: 4.50, status: "disponible" }], lookbookImages: [], isBag: false, highlight: true },
  { id: 104, name: "Monedero Simple Totoro", category: "accesorios", categories: ["accesorios"], price: 4.50, oldPrice: 7.00, rating: "4.8 (6 valoraciones)", img: "img/accesorios/7.jpg", desc: "1 compartimiento, material Tela Peluche.", shortDesc: "Monedero Totoro de tela peluche (6cm).", bullets: ["1 compartimiento", "Material: Tela Peluche", "Medidas: 6cm"], badge: "Accesorios", tags: ["6cm"], sizes: [], variants: [{ name: "Totoro Simple", img: "img/accesorios/7.jpg", price: 4.50, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 105, name: "Cartuchera Haikyuu Modelo 2", category: "accesorios", categories: ["accesorios"], price: 24.00, oldPrice: 32.00, rating: "4.9 (12 valoraciones)", img: "img/accesorios/1.jpg", desc: "4 compartimientos, color Crema / Hueso, material Poliéster, estilo Cartuchera Large.", shortDesc: "Cartuchera Large con 4 compartimientos.", bullets: ["4 compartimientos", "Color: Crema / Hueso", "Material: Poliéster", "Medidas: 23cm x 12cm x 6cm"], badge: "Accesorios", tags: ["23x12x6 cm"], sizes: [], variants: [{ name: "Haikyuu 2", img: "img/accesorios/1.jpg", price: 24.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 106, name: "Cartuchera Blue Lock Modelo 1", category: "accesorios", categories: ["accesorios"], price: 24.00, oldPrice: 32.00, rating: "4.9 (11 valoraciones)", img: "img/accesorios/3.jpg", desc: "4 compartimientos, color Crema / Hueso, material Poliéster, estilo Cartuchera Large.", shortDesc: "Cartuchera Large Blue Lock con 4 compartimientos.", bullets: ["4 compartimientos", "Color: Crema / Hueso", "Material: Poliéster", "Medidas: 23cm x 12cm x 6cm"], badge: "Accesorios", tags: ["23x12x6 cm"], sizes: [], variants: [{ name: "Blue Lock 1", img: "img/accesorios/3.jpg", price: 24.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 108, name: "Llavero Mono", category: "accesorios", categories: ["accesorios"], price: 11.00, oldPrice: 15.00, rating: "4.7 (7 valoraciones)", img: "img/accesorios/9.jpg", desc: "Material Poliéster Peluche, estilo Llavero de mochila.", shortDesc: "Llavero de poliéster peluche (12cm).", bullets: ["Material: Poliéster Peluche", "Medidas: 12cm"], badge: "Accesorios", tags: ["12cm"], sizes: [], variants: [{ name: "Mono", img: "img/accesorios/9.jpg", price: 11.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 109, name: "Cartuchera Bagre", category: "accesorios", categories: ["accesorios"], price: 13.00, oldPrice: 18.00, rating: "4.8 (8 valoraciones)", img: "img/accesorios/10.jpg", desc: "1 compartimiento, color azul acero, material Poliéster Peluche, estilo Cartuchera.", shortDesc: "Cartuchera peluche azul acero (19x4cm).", bullets: ["1 compartimiento", "Color: Azul acero", "Material: Poliéster Peluche", "Medidas: 19cm x 4cm"], badge: "Accesorios", tags: ["19x4 cm"], sizes: [], variants: [{ name: "Bagre", img: "img/accesorios/10.jpg", price: 13.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 110, name: "Cartuchera Pescado", category: "accesorios", categories: ["accesorios"], price: 13.00, oldPrice: 18.00, rating: "4.8 (9 valoraciones)", img: "img/accesorios/11.jpg", desc: "1 compartimiento, color negro verdoso, material Poliéster Peluche, estilo Cartuchera.", shortDesc: "Cartuchera peluche pescado (26x4cm).", bullets: ["1 compartimiento", "Color: Negro verdoso", "Material: Poliéster Peluche", "Medidas: 26cm x 4cm"], badge: "Accesorios", tags: ["26x4 cm"], sizes: [], variants: [{ name: "Pescado", img: "img/accesorios/11.jpg", price: 13.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 111, name: "Cartuchera Shaun, el cordero", category: "accesorios", categories: ["accesorios"], price: 22.00, oldPrice: 29.00, rating: "4.9 (10 valoraciones)", img: "img/accesorios/5.jpg", desc: "1 compartimiento, color Negro, material Poliéster Peluche, estilo Cartuchera.", shortDesc: "Cartuchera Shaun el cordero en peluche.", bullets: ["1 compartimiento", "Color: Negro", "Material: Poliéster Peluche", "Medidas: 19cm x 4cm"], badge: "Accesorios", tags: ["19x4 cm"], sizes: [], variants: [{ name: "Shaun el cordero", img: "img/accesorios/5.jpg", price: 22.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 112, name: "Cartuchera Rilakkuma", category: "accesorios", categories: ["accesorios"], price: 13.00, oldPrice: 18.00, rating: "4.8 (8 valoraciones)", img: "img/accesorios/12.jpg", desc: "1 compartimiento, color khaki, material Poliéster Peluche, estilo Cartuchera.", shortDesc: "Cartuchera Rilakkuma en peluche khaki.", bullets: ["1 compartimiento", "Color: Khaki", "Material: Poliéster Peluche", "Medidas: 15cm x 4cm"], badge: "Accesorios", tags: ["15x4 cm"], sizes: [], variants: [{ name: "Rilakkuma", img: "img/accesorios/12.jpg", price: 13.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 113, name: "Monedero SIMPLE", category: "accesorios", categories: ["accesorios"], price: 4.00, oldPrice: 6.00, rating: "4.7 (4 valoraciones)", img: "img/accesorios/13.jpg", desc: "1 compartimiento, color variedad, material Poliéster Peluche, estilo Monedero.", shortDesc: "Monedero peluche simple (5cm).", bullets: ["1 compartimiento", "Colores variados", "Material: Poliéster Peluche", "Medidas: 5cm"], badge: "Accesorios", tags: ["5cm"], sizes: [], variants: [{ name: "Variado", img: "img/accesorios/13.jpg", price: 4.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 114, name: "Monedero BAGRE", category: "accesorios", categories: ["accesorios"], price: 7.00, oldPrice: 10.00, rating: "4.8 (6 valoraciones)", img: "img/accesorios/15.jpg", desc: "1 compartimiento, color variedad, material Poliéster Peluche, estilo Monedero.", shortDesc: "Monedero peluche Bagre (7cm).", bullets: ["1 compartimiento", "Colores variados", "Material: Poliéster Peluche", "Medidas: 7cm"], badge: "Accesorios", tags: ["7cm"], sizes: [], variants: [{ name: "Variado", img: "img/accesorios/15.jpg", price: 7.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 115, name: "Monedero GATO SIMPLE", category: "accesorios", categories: ["accesorios"], price: 6.00, oldPrice: 9.00, rating: "4.8 (7 valoraciones)", img: "img/accesorios/14.jpg", desc: "1 compartimiento, color variedad, material Poliéster Peluche, estilo Monedero.", shortDesc: "Monedero peluche gato simple (6cm).", bullets: ["1 compartimiento", "Colores variados", "Material: Poliéster Peluche", "Medidas: 6cm"], badge: "Accesorios", tags: ["6cm"], sizes: [], variants: [{ name: "Variado", img: "img/accesorios/14.jpg", price: 6.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 116, name: "Cartuchera Sapo Naruto", category: "accesorios", categories: ["accesorios"], price: 12.00, oldPrice: 16.00, rating: "4.9 (14 valoraciones)", img: "img/accesorios/16.jpg", desc: "1 compartimiento, color verde, material Poliéster Peluche, estilo Cartuchera.", shortDesc: "Cartuchera Sapo Naruto en peluche verde.", bullets: ["1 compartimiento", "Color: Verde", "Material: Poliéster Peluche", "Medidas: 12cm x 6cm"], badge: "Accesorios", tags: ["12x6 cm"], sizes: [], variants: [{ name: "Verde Sapo", img: "img/accesorios/16.jpg", price: 12.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 117, name: "Llavero HELLO KITTY", category: "accesorios", categories: ["accesorios"], price: 14.00, oldPrice: 19.00, rating: "4.9 (15 valoraciones)", img: "img/accesorios/17.jpg", desc: "Color Blanco, material Poliéster Peluche, estilo Llavero.", shortDesc: "Llavero Hello Kitty blanco en peluche.", bullets: ["Color: Blanco", "Material: Poliéster Peluche", "Medidas: 12cm x 8cm"], badge: "Accesorios", tags: ["12x8 cm"], sizes: [], variants: [{ name: "Blanco", img: "img/accesorios/17.jpg", price: 14.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 118, name: "Llavero Gatito", category: "accesorios", categories: ["accesorios"], price: 5.00, oldPrice: 8.00, rating: "4.7 (6 valoraciones)", img: "img/accesorios/19.jpg", desc: "Color Blanco, material Poliéster Peluche, estilo Llavero.", shortDesc: "Llavero gatito blanco (9cm).", bullets: ["Color: Blanco", "Material: Poliéster Peluche", "Medidas: 9cm"], badge: "Accesorios", tags: ["9cm"], sizes: [], variants: [{ name: "Blanco", img: "img/accesorios/19.jpg", price: 5.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 119, name: "Llavero Domo kun", category: "accesorios", categories: ["accesorios"], price: 6.00, oldPrice: 9.00, rating: "4.8 (8 valoraciones)", img: "img/accesorios/20.jpg", desc: "Color Marrón, material Poliéster Peluche, estilo Llavero.", shortDesc: "Llavero Domo kun marrón (9cm).", bullets: ["Color: Marrón", "Material: Poliéster Peluche", "Medidas: 9cm"], badge: "Accesorios", tags: ["9cm"], sizes: [], variants: [{ name: "Marrón", img: "img/accesorios/20.jpg", price: 6.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 120, name: "Llaverito Rana", category: "accesorios", categories: ["accesorios"], price: 16.00, oldPrice: 22.00, rating: "4.9 (10 valoraciones)", img: "img/accesorios/21.jpg", desc: "Color verde, material Tela Peluche, estilo Ranita.", shortDesc: "Llaverito ranita verde en tela peluche (16cm).", bullets: ["Color: Verde", "Material: Tela Peluche", "Medidas: 16cm"], badge: "Accesorios", tags: ["16cm"], sizes: [], variants: [{ name: "Verde", img: "img/accesorios/21.jpg", price: 16.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 121, name: "Llaverito ChibiDemon", category: "accesorios", categories: ["accesorios"], price: 16.00, oldPrice: 22.00, rating: "4.9 (9 valoraciones)", img: "img/accesorios/22.jpg", desc: "Color Blanco, material Tela Peluche, estilo demonio.", shortDesc: "Llaverito ChibiDemon blanco (12cm).", bullets: ["Color: Blanco", "Material: Tela Peluche", "Medidas: 12cm"], badge: "Accesorios", tags: ["12cm"], sizes: [], variants: [{ name: "Blanco", img: "img/accesorios/22.jpg", price: 16.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 122, name: "Llaverito Pochacco", category: "accesorios", categories: ["accesorios"], price: 19.00, oldPrice: 25.00, rating: "5.0 (12 valoraciones)", img: "img/accesorios/23.jpg", desc: "Color Blanco, material Tela Peluche.", shortDesc: "Llaverito Pochacco en tela peluche (12cm).", bullets: ["Color: Blanco", "Material: Tela Peluche", "Medidas: 12cm"], badge: "Accesorios", tags: ["12cm"], sizes: [], variants: [{ name: "Blanco", img: "img/accesorios/23.jpg", price: 19.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 123, name: "Llaveros Peluche Totoro", category: "accesorios", categories: ["accesorios"], price: 13.00, oldPrice: 18.00, rating: "4.9 (18 valoraciones)", img: "img/accesorios/24.jpg", desc: "Color Marrón / Azul / Verde, material Tela Peluche, estilo Llaverito Peluche Totoro.", shortDesc: "Llaverito peluche Totoro en 3 colores (12cm).", bullets: ["Material: Tela Peluche", "Medidas: 12cm"], badge: "Accesorios", tags: ["12cm", "3 colores"], sizes: [], variants: [{ name: "Marrón", img: "img/accesorios/24.jpg", price: 13.00, status: "disponible" }, { name: "Azul", img: "img/accesorios/25.jpg", price: 13.00, status: "disponible" }, { name: "Verde", img: "img/accesorios/26.jpg", price: 13.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 124, name: "Llavero Perla Corazon lazo blanco", category: "accesorios", categories: ["accesorios"], price: 12.00, oldPrice: 16.00, rating: "4.8 (8 valoraciones)", img: "img/accesorios/27.jpg", desc: "Color Blanco, estilo Llaverito con Lazos.", shortDesc: "Llaverito perla corazón con lazo blanco.", bullets: ["Color: Blanco", "Estilo: Llaverito con Lazos", "Medidas: 12cm"], badge: "Accesorios", tags: ["12cm"], sizes: [], variants: [{ name: "Blanco", img: "img/accesorios/27.jpg", price: 12.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 125, name: "Llavero Nube con Lazo", category: "accesorios", categories: ["accesorios"], price: 8.00, oldPrice: 12.00, rating: "4.7 (7 valoraciones)", img: "img/accesorios/28.jpg", desc: "Color Rosado, estilo Llaverito con Lazos.", shortDesc: "Llaverito nube con lazo rosado (9cm).", bullets: ["Color: Rosado", "Estilo: Llaverito con Lazos", "Medidas: 9cm"], badge: "Accesorios", tags: ["9cm"], sizes: [], variants: [{ name: "Rosado", img: "img/accesorios/28.jpg", price: 8.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 126, name: "Llavero Nube Estrella", category: "accesorios", categories: ["accesorios"], price: 8.00, oldPrice: 12.00, rating: "4.7 (6 valoraciones)", img: "img/accesorios/29.jpg", desc: "Color Rosado, estilo Llaverito.", shortDesc: "Llaverito nube estrella rosado (12cm).", bullets: ["Color: Rosado", "Estilo: Llaverito", "Medidas: 12cm"], badge: "Accesorios", tags: ["12cm"], sizes: [], variants: [{ name: "Rosado", img: "img/accesorios/29.jpg", price: 8.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 127, name: "Llavero Pompom Corazon", category: "accesorios", categories: ["accesorios"], price: 6.00, oldPrice: 9.00, rating: "4.7 (5 valoraciones)", img: "img/accesorios/31.jpg", desc: "Color Rosado, estilo Llaverito.", shortDesc: "Llaverito pompom corazón rosado (6cm).", bullets: ["Color: Rosado", "Estilo: Llaverito", "Medidas: 6cm"], badge: "Accesorios", tags: ["6cm"], sizes: [], variants: [{ name: "Rosado", img: "img/accesorios/31.jpg", price: 6.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 128, name: "Monedero Abeja", category: "accesorios", categories: ["accesorios"], price: 8.00, oldPrice: 12.00, rating: "4.8 (8 valoraciones)", img: "img/accesorios/30.jpg", desc: "1 compartimiento, color: Negro, material Poliéster Peluche.", shortDesc: "Monedero abeja de peluche negro (8cm).", bullets: ["1 compartimiento", "Color: Negro", "Material: Poliéster Peluche", "Medidas: 8cm"], badge: "Accesorios", tags: ["8cm"], sizes: [], variants: [{ name: "Negro", img: "img/accesorios/30.jpg", price: 8.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 129, name: "Llavero Pompom negro", category: "accesorios", categories: ["accesorios"], price: 6.00, oldPrice: 9.00, rating: "4.7 (5 valoraciones)", img: "img/accesorios/32.jpg", desc: "Color Rosado / Negro, estilo Llaverito.", shortDesc: "Llavero pompom negro (8cm).", bullets: ["Color: Negro", "Estilo: Llaverito", "Medidas: 8cm"], badge: "Accesorios", tags: ["8cm"], sizes: [], variants: [{ name: "Negro", img: "img/accesorios/32.jpg", price: 6.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 130, name: "Llavero Susuwatari", category: "accesorios", categories: ["accesorios"], price: 4.00, oldPrice: 6.00, rating: "4.9 (12 valoraciones)", img: "img/accesorios/33.jpg", desc: "Material: Tela Peluche.", shortDesc: "Llavero Susuwatari en tela peluche (3cm).", bullets: ["Material: Tela Peluche", "Medidas: 3cm"], badge: "Accesorios", tags: ["3cm"], sizes: [], variants: [{ name: "Negro", img: "img/accesorios/33.jpg", price: 4.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 131, name: "Monedero Llavero Totoro", category: "accesorios", categories: ["accesorios"], price: 14.00, oldPrice: 19.00, rating: "4.9 (14 valoraciones)", img: "img/accesorios/34.jpg", desc: "1 compartimiento, material Tela Peluche.", shortDesc: "Monedero llavero Totoro (20cm).", bullets: ["1 compartimiento", "Material: Tela Peluche", "Medidas: 20cm"], badge: "Accesorios", tags: ["20cm"], sizes: [], variants: [{ name: "Totoro", img: "img/accesorios/34.jpg", price: 14.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 133, name: "Cartuchera Tiburon", category: "accesorios", categories: ["accesorios"], price: 9.00, oldPrice: 14.00, rating: "4.8 (9 valoraciones)", img: "img/accesorios/35.jpg", desc: "1 compartimiento, material Poliéster, estilo Cartuchera Large.", shortDesc: "Cartuchera Tiburón de poliéster (23x10x3cm).", bullets: ["1 compartimiento", "Material: Poliéster", "Medidas: 23cm x 10cm x 3cm"], badge: "Accesorios", tags: ["23x10x3 cm"], sizes: [], variants: [{ name: "Tiburón", img: "img/accesorios/35.jpg", price: 9.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 134, name: "Cartuchera Pescado Oscuro", category: "accesorios", categories: ["accesorios"], price: 12.00, oldPrice: 17.00, rating: "4.8 (8 valoraciones)", img: "img/accesorios/36.jpg", desc: "1 compartimiento, material Poliéster, estilo Cartuchera Large.", shortDesc: "Cartuchera pescado oscuro (23x10x3cm).", bullets: ["1 compartimiento", "Material: Poliéster", "Medidas: 23cm x 10cm x 3cm"], badge: "Accesorios", tags: ["23x10x3 cm"], sizes: [], variants: [{ name: "Pescado Oscuro", img: "img/accesorios/36.jpg", price: 12.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 135, name: "Llavero Peluche Oso", category: "accesorios", categories: ["accesorios"], price: 4.00, oldPrice: 6.00, rating: "4.7 (7 valoraciones)", img: "img/accesorios/37.jpg", desc: "Color Crema / Hueso, material Poliéster, estilo Llaverito, Modelo 1.", shortDesc: "Llavero peluche oso crema (11x6cm).", bullets: ["Color: Crema / Hueso", "Material: Poliéster", "Medidas: 11cm x 6cm"], badge: "Accesorios", tags: ["11x6 cm"], sizes: [], variants: [{ name: "Crema", img: "img/accesorios/37.jpg", price: 4.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 136, name: "Oso con Corbata", category: "accesorios", categories: ["accesorios"], price: 5.00, oldPrice: 8.00, rating: "4.8 (8 valoraciones)", img: "img/accesorios/38.jpg", desc: "Color Crema / Hueso, material Poliéster, estilo Llaverito.", shortDesc: "Llavero oso con corbata (11x6cm).", bullets: ["Color: Crema / Hueso", "Material: Poliéster", "Medidas: 11cm x 6cm"], badge: "Accesorios", tags: ["11x6 cm"], sizes: [], variants: [{ name: "Crema", img: "img/accesorios/38.jpg", price: 5.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 137, name: "Llaverito Perlita con Corazon", category: "accesorios", categories: ["accesorios"], price: 7.00, oldPrice: 10.00, rating: "4.8 (7 valoraciones)", img: "img/accesorios/40.jpg", desc: "Color Crema / Hueso, material Poliéster, estilo Llaverito.", shortDesc: "Llaverito perlita con corazón (12cm).", bullets: ["Color: Crema / Hueso", "Material: Poliéster", "Medidas: 12cm"], badge: "Accesorios", tags: ["12cm"], sizes: [], variants: [{ name: "Crema", img: "img/accesorios/40.jpg", price: 7.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 138, name: "Lazo de Perlitas", category: "accesorios", categories: ["accesorios"], price: 9.00, oldPrice: 13.00, rating: "4.9 (9 valoraciones)", img: "img/accesorios/39.jpg", desc: "Color Crema / Hueso, material Poliéster, estilo Llaverito.", shortDesc: "Llavero lazo de perlitas (11x6cm).", bullets: ["Color: Crema / Hueso", "Material: Poliéster", "Medidas: 11cm x 6cm"], badge: "Accesorios", tags: ["11x6 cm"], sizes: [], variants: [{ name: "Crema", img: "img/accesorios/39.jpg", price: 9.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 139, name: "Llaverito Estrella", category: "accesorios", categories: ["accesorios"], price: 5.00, oldPrice: 8.00, rating: "4.7 (6 valoraciones)", img: "img/accesorios/41.jpg", desc: "Color Crema / Hueso, material Poliéster, estilo Llaverito.", shortDesc: "Llaverito estrella crema (6cm).", bullets: ["Color: Crema / Hueso", "Material: Poliéster", "Medidas: 6cm"], badge: "Accesorios", tags: ["6cm"], sizes: [], variants: [{ name: "Crema", img: "img/accesorios/41.jpg", price: 5.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 140, name: "Llaverito Triple Totoro", category: "accesorios", categories: ["accesorios"], price: 5.00, oldPrice: 8.00, rating: "4.9 (11 valoraciones)", img: "img/accesorios/42.jpg", desc: "Color Crema / Hueso, material Poliéster, estilo Llaverito.", shortDesc: "Llaverito triple Totoro (23cm).", bullets: ["Color: Crema / Hueso", "Material: Poliéster", "Medidas: 23cm"], badge: "Accesorios", tags: ["23cm"], sizes: [], variants: [{ name: "Crema", img: "img/accesorios/42.jpg", price: 5.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 141, name: "Peluchito Gato", category: "accesorios", categories: ["accesorios"], price: 7.00, oldPrice: 10.00, rating: "4.8 (8 valoraciones)", img: "img/accesorios/43.jpg", desc: "Color Crema / Hueso, material Poliéster, estilo Llaverito.", shortDesc: "Peluchito gato crema (10x6cm).", bullets: ["Color: Crema / Hueso", "Material: Poliéster", "Medidas: 10cm x 6cm"], badge: "Accesorios", tags: ["10x6 cm"], sizes: [], variants: [{ name: "Crema", img: "img/accesorios/43.jpg", price: 7.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 142, name: "Peluchito Gato Negro", category: "accesorios", categories: ["accesorios"], price: 7.00, oldPrice: 10.00, rating: "4.8 (8 valoraciones)", img: "img/accesorios/44.jpg", desc: "Color Negro, material Poliéster, estilo Llaverito.", shortDesc: "Peluchito gato negro (10x6cm).", bullets: ["Color: Negro", "Material: Poliéster", "Medidas: 10cm x 6cm"], badge: "Accesorios", tags: ["10x6 cm"], sizes: [], variants: [{ name: "Negro", img: "img/accesorios/44.jpg", price: 7.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false },
  { id: 143, name: "Peluchito Gato Blanco", category: "accesorios", categories: ["accesorios"], price: 5.00, oldPrice: 8.00, rating: "4.7 (6 valoraciones)", img: "img/accesorios/45.jpg", desc: "Color Blanco, material Poliéster, estilo Llaverito.", shortDesc: "Peluchito gato blanco (8x6cm).", bullets: ["Color: Blanco", "Material: Poliéster", "Medidas: 8cm x 6cm"], badge: "Accesorios", tags: ["8x6 cm"], sizes: [], variants: [{ name: "Blanco", img: "img/accesorios/45.jpg", price: 5.00, status: "disponible" }], lookbookImages: [], isBag: false, highlight: false }
];

const CAPACITY_TESTS = [
  { text: 'Entra cómodo una laptop de 13" a 14" (con funda delgada) en el compartimento principal.' },
  { text: 'Entran 3 a 4 cuadernos A4 o un archivador de palanca sin doblar las esquinas.' },
  { text: 'Bolsillo lateral o interno profundo para tomatodo o termo de hasta 750ml bien sujeto.' }
];

// Galería de pines preestablecidos
const PRESET_PINS = [
  { id: "p1", title: "Pin Retro Vintage #01", img: "img/accesorios/24.jpg" },
  { id: "p2", title: "Pin Wave Sunset #02", img: "img/accesorios/25.jpg" },
  { id: "p3", title: "Pin Urban Tokyo #03", img: "img/accesorios/26.jpg" },
  { id: "p4", title: "Pin Cyber Star #04", img: "img/accesorios/33.jpg" },
  { id: "p5", title: "Pin Coffee Club #05", img: "img/accesorios/41.jpg" },
  { id: "p6", title: "Pin Canvas Vibe #06", img: "img/accesorios/42.jpg" },
  { id: "p7", title: "Pin Explorer #07", img: "img/accesorios/43.jpg" },
  { id: "p8", title: "Pin Midnight #08", img: "img/accesorios/44.jpg" }
];

// Estaciones oficiales para envío en Lima
const ESTACIONES_TRANSPORTE = {
  "Tren Eléctrico (Línea 1)": [
    "Bayóvar", "Santa Rosa", "San Martín", "San Carlos", "Los Postes",
    "Los Jardines", "Pirámide del Sol", "Caja de Agua", "Presbítero Maestro",
    "El Ángel", "Miguel Grau", "Gamarra", "Arriola", "La Cultura",
    "San Borja Sur", "Angamos", "Cabitos", "Ayacucho", "Jorge Chávez",
    "Atocongo", "San Juan", "María Auxiliadora", "Villa María",
    "Pumacahua", "Parque Industrial", "Villa El Salvador"
  ],
  "Metropolitano": [
    "Naranjal", "Izaguirre", "Pacífico", "Independencia", "Los Jazmines",
    "Tomás Valle", "El Milagro", "Honorio Delgado", "UNI", "Parque del Trabajo",
    "Caquetá", "Ramón Castilla", "Tacna", "Jirón de la Unión", "Colmena",
    "Dos de Mayo", "Quilca", "España", "Estación Central", "Estadio Nacional",
    "México", "Canadá", "Javier Prado", "Canaval y Moreyra", "Aramburú",
    "Domingo Orué", "Angamos", "Ricardo Palma", "Benavides", "28 de Julio",
    "Plaza de Flores", "Balta", "Bulevar", "Estadio Unión", "Escuela Militar",
    "Terán", "Rosario de Villa", "Matellini"
  ]
};

// Tarifas base de Agencias Courier
const COURIER_COSTS = {
  "Shalom": 12.00,
  "Olva Courier": 10.00,
  "Marvisur": 16.00,
  "Agencia Terrestre Terminal": 16.00
};

// Estado global
let cart = [];
let currentSlide = 0;
let shippingType = "domicilio";
let shippingCost = 10.00;
let activeProduct = null;
let modalQty = 1;
let modalSelectedColor = null;
let modalSelectedSize = null;
let pinQty = 1;
let selectedPin = PRESET_PINS[0];
let zoomPinCandidate = null;

// Utilitario Toast
function showToast(msg, type = "info") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  const colors = {
    success: "bg-emerald-600 text-white",
    info: "bg-slate-900 text-white",
    purple: "bg-purple-600 text-white"
  };
  toast.className = `${colors[type] || colors.info} px-4 py-2.5 rounded-2xl shadow-2xl text-xs font-bold flex items-center gap-2 transition-all duration-300 opacity-0 translate-y-2`;
  toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${msg}`;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.remove("opacity-0", "translate-y-2"));
  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-2");
    setTimeout(() => toast.remove(), 300);
  }, 2600);
}

// ONBOARDING
function updateOnboardingUI() {
  const slides = document.querySelectorAll(".onboarding-slide");
  const dots = document.querySelectorAll("#onboarding-dots button");
  slides.forEach((s, i) => {
    if (i === currentSlide) {
      s.classList.remove("hidden", "opacity-0", "translate-x-10");
      s.classList.add("opacity-100", "translate-x-0");
    } else {
      s.classList.add("hidden", "opacity-0", "translate-x-10");
      s.classList.remove("opacity-100", "translate-x-0");
    }
  });
  dots.forEach((d, i) => {
    d.className = i === currentSlide
      ? "w-8 h-2 rounded-full bg-cyan-500 transition-all cursor-pointer shadow-sm"
      : "w-2 h-2 rounded-full bg-slate-300 hover:bg-slate-400 transition-all cursor-pointer";
  });
  document.getElementById("prev-btn").classList.toggle("hidden", currentSlide === 0);
  document.getElementById("next-btn").innerHTML = currentSlide === 2
    ? 'Empezar <i class="fa-solid fa-check"></i>'
    : 'Siguiente <i class="fa-solid fa-arrow-right"></i>';
}

function nextSlide() {
  if (currentSlide < 2) { currentSlide++; updateOnboardingUI(); }
  else closeOnboarding();
}
function prevSlide() { if (currentSlide > 0) { currentSlide--; updateOnboardingUI(); } }
function goToSlide(idx) { currentSlide = idx; updateOnboardingUI(); }
function closeOnboarding() { document.getElementById("onboarding-modal").classList.add("hidden"); }

// NAVEGACIÓN DE VISTAS
function switchTab(target) {
  document.querySelectorAll(".view-section").forEach(sec => sec.classList.add("hidden"));
  const view = document.getElementById(`view-${target}`);
  if (view) view.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (target === "checkout") renderCheckoutSummary();
  if (target === "pines") updatePinPriceUI();
}

function toggleMobileMenu() {
  document.getElementById("mobile-menu").classList.toggle("hidden");
}

// TARJETA DE PRODUCTO REUTILIZABLE
function createProductCard(p, compact = false) {
  const dots = (p.variants || []).slice(0, 4).map(v =>
    `<span class="w-2.5 h-2.5 rounded-full border border-slate-300 inline-block" style="background-color:${getColorHex(v.name)};" title="${v.name}"></span>`
  ).join("");
  const tags = (p.tags || []).map(t =>
    `<span class="px-1.5 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-[9px] sm:text-[10px] font-semibold text-slate-600">${t}</span>`
  ).join("");
  const badgeHtml = p.badge
    ? `<span class="absolute top-1.5 left-1.5 z-10 bg-slate-900/80 text-white text-[8px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full">${p.badge}</span>`
    : "";
  return `
    <div onclick="openProductModal(${p.id})" class="glass-card rounded-2xl p-2 sm:p-3 border border-slate-200/80 bg-white/95 flex flex-col justify-between cursor-pointer card-3d group">
      <div>
        <div class="relative rounded-xl overflow-hidden bg-slate-100 mb-2">
          ${badgeHtml}
          <img src="${p.img}" alt="${p.name}" class="aspect-square-custom group-hover:scale-105 transition duration-500">
        </div>
        <h3 class="font-display font-bold text-slate-900 text-[10px] sm:text-sm leading-tight line-clamp-1">${p.name}</h3>
        <p class="text-[9px] sm:text-[11px] text-slate-500 mt-1 line-clamp-2 hidden sm:block">${p.shortDesc || p.desc}</p>
        ${compact ? "" : `<div class="hidden sm:flex flex-wrap gap-1 mt-2">${tags}</div>`}
      </div>
      <div class="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between gap-1">
        <span class="font-display font-extrabold text-cyan-600 text-[11px] sm:text-sm">S/ ${p.price.toFixed(2)}</span>
        <div class="hidden sm:flex items-center gap-1">${dots}</div>
      </div>
    </div>
  `;
}

function renderInitialGrids() {
  const highlights = PRODUCTS.filter(p => p.highlight).slice(0, 6);
  document.getElementById("highlights-grid").innerHTML = highlights.map(p => createProductCard(p, true)).join("");

  filterCatalog("todos");

  const boxes = PRODUCTS.filter(p => (p.categories || [p.category]).includes("box"));
  document.getElementById("box-container").innerHTML = boxes.length
    ? boxes.map(p => createProductCard(p)).join("")
    : `<p class="text-xs text-slate-500 col-span-full">Próximamente nuevos boxes especiales.</p>`;

  const preventas = PRODUCTS.filter(p => (p.categories || [p.category]).includes("preventa"));
  document.getElementById("preventa-container").innerHTML = preventas.map(p => createProductCard(p)).join("");

  document.getElementById("pins-preset-grid").innerHTML = PRESET_PINS.map(pin => `
    <div onclick="openPinZoomModal('${pin.id}')" class="rounded-2xl border border-slate-200 bg-slate-50 hover:border-purple-400 p-2.5 text-center space-y-2 cursor-pointer transition card-3d">
      <div class="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full overflow-hidden border-2 border-purple-300 bg-white">
        <img src="${pin.img}" alt="${pin.title}" class="aspect-square-custom rounded-full">
      </div>
      <span class="block text-[10px] sm:text-xs font-bold text-slate-700 truncate">${pin.title}</span>
    </div>
  `).join("");

  setShippingType("domicilio");
}

function filterCatalog(cat, btnEl) {
  if (btnEl) {
    document.querySelectorAll("#catalog-tabs .cat-tab").forEach(b => {
      b.classList.remove("ring-2", "ring-cyan-500", "ring-offset-1");
    });
    btnEl.classList.add("ring-2", "ring-cyan-500", "ring-offset-1");
  }
  const list = cat === "todos"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === cat || (p.categories && p.categories.includes(cat)));
  document.getElementById("products-container").innerHTML = list.map(p => createProductCard(p)).join("");
}

// MODAL DE PRODUCTO
function openProductModal(id) {
  const p = PRODUCTS.find(x => x.id === id) || PRODUCTS[0];
  activeProduct = p;
  modalQty = 1;

  const variants = (p.variants && p.variants.length)
    ? p.variants
    : [{ name: "Estándar", img: p.img, price: p.price, status: "disponible" }];
  modalSelectedColor = variants[0];
  modalSelectedSize = (p.sizes && p.sizes.length) ? p.sizes[0] : null;

  document.getElementById("modal-category").textContent = p.category.toUpperCase();
  document.getElementById("modal-rating").textContent = p.rating;
  document.getElementById("modal-name").textContent = p.name;
  document.getElementById("modal-desc").textContent = p.desc;
  document.getElementById("modal-main-img").src = modalSelectedColor.img || p.img;
  document.getElementById("modal-variant-badge-text").textContent = `${modalSelectedColor.name} (${modalSelectedColor.status || "disponible"})`;
  document.getElementById("modal-color-dot").style.backgroundColor = getColorHex(modalSelectedColor.name);
  document.getElementById("modal-old-price").textContent = `S/ ${p.oldPrice.toFixed(2)}`;
  document.getElementById("modal-qty-display").textContent = modalQty;

  document.getElementById("modal-bullets").innerHTML = (p.bullets || []).map(b =>
    `<div class="flex items-start gap-2"><i class="fa-solid fa-check text-cyan-600 mt-0.5"></i><span>${b}</span></div>`
  ).join("");

  document.getElementById("modal-variants-grid").innerHTML = variants.map((v, idx) => {
    const statusDot = v.status === "bajo pedido"
      ? `<span class="text-[9px] text-amber-600 font-bold">(Bajo pedido)</span>`
      : v.status === "agotada"
        ? `<span class="text-[9px] text-rose-600 font-bold">(Agotada)</span>`
        : "";
    return `
      <button type="button" onclick="selectColorVariant(${idx}, this)" class="color-pill px-3 py-1.5 rounded-full ${idx === 0 ? 'border-2 border-cyan-500 bg-cyan-50 text-cyan-800 font-bold shadow-sm' : 'border border-slate-200 bg-white text-slate-700 font-semibold hover:border-slate-300'} text-xs flex items-center gap-2 transition cursor-pointer">
        <span class="w-3 h-3 rounded-full border border-slate-300" style="background-color:${getColorHex(v.name)};"></span>
        <span>${v.name} ${statusDot}</span>
      </button>
    `;
  }).join("");

  const sizesSection = document.getElementById("modal-sizes-section");
  if (p.sizes && p.sizes.length) {
    sizesSection.classList.remove("hidden");
    document.getElementById("modal-sizes-grid").innerHTML = p.sizes.map((s, idx) => `
      <button type="button" onclick="selectSizeOption(${idx}, this)" class="size-card p-2.5 rounded-xl text-left transition cursor-pointer ${idx === 0 ? 'border-2 border-purple-500 bg-purple-50 shadow-sm' : 'border border-slate-200 bg-white hover:border-slate-300'}">
        <span class="block text-[11px] font-bold text-slate-900 leading-tight">${s.label}</span>
        <span class="block text-[10px] font-semibold ${idx === 0 ? 'text-purple-700' : 'text-slate-500'} mt-0.5">S/ ${s.price.toFixed(2)} - ${s.sub}</span>
      </button>
    `).join("");
  } else {
    sizesSection.classList.add("hidden");
  }

  const initialPrice = modalSelectedSize
    ? modalSelectedSize.price
    : (modalSelectedColor.price || p.price);
  updateModalPriceUI(initialPrice);

  selectCapacityTab(0);

  const lookImgs = (p.lookbookImages && p.lookbookImages.length) ? p.lookbookImages : [p.img];
  document.getElementById("modal-lookbook-grid").innerHTML = lookImgs.map((imgUrl, idx) => `
    <div class="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
      <img src="${imgUrl}" alt="${p.name} Lookbook ${idx + 1}" class="aspect-square-custom">
      <p class="p-2.5 text-center text-xs font-bold text-slate-700">Vista #${idx + 1}</p>
    </div>
  `).join("");

  const complements = PRODUCTS.filter(x => x.id !== p.id && x.category === "accesorios").slice(0, 4);
  document.getElementById("modal-accessories-grid").innerHTML = complements.map(c => createProductCard(c, true)).join("");

  setModalTab("galeria");
  document.getElementById("product-modal").classList.remove("hidden");
}

function closeProductModal() {
  document.getElementById("product-modal").classList.add("hidden");
}

function setModalTab(tab) {
  const isGal = tab === "galeria";
  document.getElementById("modal-content-galeria").classList.toggle("hidden", !isGal);
  document.getElementById("modal-content-lookbook").classList.toggle("hidden", isGal);
  document.getElementById("modal-tab-galeria").className = isGal
    ? "px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-gradient-to-r from-cyan-500 to-indigo-600 text-white transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
    : "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition-all flex items-center gap-1.5 cursor-pointer";
  document.getElementById("modal-tab-lookbook").className = !isGal
    ? "px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-gradient-to-r from-cyan-500 to-indigo-600 text-white transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
    : "px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition-all flex items-center gap-1.5 cursor-pointer";
}

function selectCapacityTab(index) {
  document.querySelectorAll("#modal-capacity-tabs .cap-tab").forEach((btn, i) => {
    btn.className = i === index
      ? "cap-tab px-2 py-2.5 rounded-xl border-2 border-cyan-500 bg-cyan-500 text-white text-[11px] font-bold flex flex-col items-center gap-1 transition cursor-pointer shadow-sm"
      : "cap-tab px-2 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 text-[11px] font-bold flex flex-col items-center gap-1 transition cursor-pointer";
  });
  document.getElementById("modal-capacity-result").innerHTML =
    `<i class="fa-solid fa-square-check text-emerald-500 mt-0.5 shrink-0"></i><span>${CAPACITY_TESTS[index].text}</span>`;
}

function selectColorVariant(idx, el) {
  if (!activeProduct) return;
  const v = activeProduct.variants[idx];
  modalSelectedColor = v;
  document.getElementById("modal-variant-badge-text").textContent = `${v.name} (${v.status || "disponible"})`;
  document.getElementById("modal-color-dot").style.backgroundColor = getColorHex(v.name);
  document.getElementById("modal-main-img").src = v.img || activeProduct.img;

  document.querySelectorAll("#modal-variants-grid .color-pill").forEach(btn => {
    btn.className = "color-pill px-3 py-1.5 rounded-full border border-slate-200 bg-white text-slate-700 font-semibold hover:border-slate-300 text-xs flex items-center gap-2 transition cursor-pointer";
  });
  el.className = "color-pill px-3 py-1.5 rounded-full border-2 border-cyan-500 bg-cyan-50 text-cyan-800 font-bold shadow-sm text-xs flex items-center gap-2 transition cursor-pointer";

  if (!modalSelectedSize && v.price) {
    updateModalPriceUI(v.price);
  }
}

function selectSizeOption(idx, el) {
  if (!activeProduct || !activeProduct.sizes) return;
  modalSelectedSize = activeProduct.sizes[idx];
  document.querySelectorAll("#modal-sizes-grid .size-card").forEach(btn => {
    btn.className = "size-card p-2.5 rounded-xl text-left transition cursor-pointer border border-slate-200 bg-white hover:border-slate-300";
    btn.querySelector("span:last-child").className = "block text-[10px] font-semibold text-slate-500 mt-0.5";
  });
  el.className = "size-card p-2.5 rounded-xl text-left transition cursor-pointer border-2 border-purple-500 bg-purple-50 shadow-sm";
  el.querySelector("span:last-child").className = "block text-[10px] font-semibold text-purple-700 mt-0.5";
  updateModalPriceUI(modalSelectedSize.price);
}

function updateModalPriceUI(unitPrice) {
  document.getElementById("modal-price").textContent = `S/ ${unitPrice.toFixed(2)}`;
  document.getElementById("modal-add-btn-text").textContent = `Agregar - S/ ${(unitPrice * modalQty).toFixed(2)}`;
  document.getElementById("modal-add-btn").dataset.unitPrice = unitPrice;
}

function updateModalQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  document.getElementById("modal-qty-display").textContent = modalQty;
  const unitPrice = parseFloat(document.getElementById("modal-add-btn").dataset.unitPrice || activeProduct.price);
  document.getElementById("modal-add-btn-text").textContent = `Agregar - S/ ${(unitPrice * modalQty).toFixed(2)}`;
}

function addModalItemToCart() {
  if (!activeProduct) return;
  const unitPrice = parseFloat(document.getElementById("modal-add-btn").dataset.unitPrice || activeProduct.price);
  const sizeText = modalSelectedSize ? ` / ${modalSelectedSize.label}` : "";
  addToCart({
    id: `${activeProduct.id}-${modalSelectedColor.name}${sizeText}`,
    name: `${activeProduct.name} (${modalSelectedColor.name}${sizeText})`,
    price: unitPrice,
    qty: modalQty,
    img: document.getElementById("modal-main-img").src,
    isBag: activeProduct.isBag,
    isPin: false
  });
  closeProductModal();
  toggleCart(true);
}

function addUpsellPinToCart() {
  addToCart({
    id: "upsell-pin-58mm",
    name: "Pin 58mm (Promo con Morral)",
    price: 2.00,
    qty: 1,
    img: "img/accesorios/33.jpg",
    isBag: false,
    isPin: true
  });
  showToast("Pin 58mm agregado por S/ 2.00", "purple");
}

// ZOOM PRODUCTO
function openProductZoom() {
  document.getElementById("zoom-product-img").src = document.getElementById("modal-main-img").src;
  document.getElementById("zoom-product-title").textContent = `${activeProduct?.name || "Producto"} - ${modalSelectedColor?.name || ""}`;
  document.getElementById("product-zoom-modal").classList.remove("hidden");
}
function closeProductZoom() { document.getElementById("product-zoom-modal").classList.add("hidden"); }

// BOTONES RÁPIDOS
function addHeroToCart() {
  const p = PRODUCTS[0];
  addToCart({ id: "hero-armybomb", name: p.name, price: p.price, qty: 1, img: p.img, isBag: true, isPin: false });
  toggleCart(true);
}
function addSpecialBox() {
  addToCart({ id: "box-dusk", name: 'Box Especial "Dusk Heritage"', price: 249.00, qty: 1, img: "img/Morral cruzado Vintage/1.jpg", isBag: true, isPin: false });
  toggleCart(true);
}
function addPreventaItem() {
  const p = PRODUCTS.find(x => x.id === 21) || PRODUCTS[0];
  addToCart({ id: `prev-${p.id}`, name: p.name, price: p.price, qty: 1, img: p.img, isBag: true, isPin: false });
  toggleCart(true);
}

// CARRITO & ESCALA DE PINES
function hasBagInCart() {
  return cart.some(item => item.isBag);
}

function getPinUnitPrice(totalPinCount) {
  if (hasBagInCart()) return 2.00;
  if (totalPinCount >= 10) return 2.50;
  if (totalPinCount >= 5) return 3.00;
  return 3.50;
}

function addToCart(newItem) {
  const existing = cart.find(i => i.id === newItem.id);
  if (existing) existing.qty += newItem.qty;
  else cart.push(newItem);
  updateCartUI();
  showToast("Agregado al carrito", "success");
}

function changeCartQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  updateCartUI();
}

function removeCartItem(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function calculateCartTotals() {
  const totalPins = cart.filter(i => i.isPin).reduce((s, i) => s + i.qty, 0);
  const pinUnit = getPinUnitPrice(totalPins);
  let subtotal = 0;
  cart.forEach(item => {
    const unit = item.isPin ? pinUnit : item.price;
    subtotal += unit * item.qty;
  });
  return { subtotal, pinUnit, totalPins };
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById("cart-counter").textContent = count;
  const { subtotal, pinUnit } = calculateCartTotals();

  document.getElementById("cart-discount-banner").classList.toggle("hidden", !(hasBagInCart() && cart.some(i => i.isPin)));

  const container = document.getElementById("cart-items-container");
  if (cart.length === 0) {
    container.innerHTML = `<div class="text-center py-12 text-slate-400 space-y-2"><i class="fa-solid fa-bag-shopping text-4xl"></i><p class="text-sm font-medium">Tu carrito está vacío</p></div>`;
  } else {
    container.innerHTML = cart.map((item, idx) => {
      const unit = item.isPin ? pinUnit : item.price;
      return `
        <div class="flex gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200 items-center">
          <img src="${item.img}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover shrink-0 border border-slate-200">
          <div class="flex-1 min-w-0">
            <h4 class="text-xs font-bold text-slate-900 truncate">${item.name}</h4>
            <span class="text-xs font-extrabold text-cyan-600">S/ ${unit.toFixed(2)} c/u</span>
            <div class="flex items-center gap-2 mt-1.5">
              <button onclick="changeCartQty(${idx}, -1)" class="w-6 h-6 rounded-lg bg-white border border-slate-300 text-xs font-bold cursor-pointer">-</button>
              <span class="text-xs font-bold">${item.qty}</span>
              <button onclick="changeCartQty(${idx}, 1)" class="w-6 h-6 rounded-lg bg-white border border-slate-300 text-xs font-bold cursor-pointer">+</button>
            </div>
          </div>
          <button onclick="removeCartItem(${idx})" class="text-slate-400 hover:text-rose-500 p-1.5 cursor-pointer"><i class="fa-solid fa-trash text-sm"></i></button>
        </div>
      `;
    }).join("");
  }

  document.getElementById("cart-subtotal").textContent = `S/ ${subtotal.toFixed(2)}`;
  document.getElementById("cart-total").textContent = `S/ ${subtotal.toFixed(2)}`;
  updatePinPriceUI();
}

function toggleCart(forceOpen) {
  const drawer = document.getElementById("cart-drawer");
  if (forceOpen === true) drawer.classList.remove("hidden");
  else drawer.classList.toggle("hidden");
}

function proceedToCheckout() {
  if (cart.length === 0) {
    showToast("Agrega al menos un producto al carrito", "info");
    return;
  }
  toggleCart();
  switchTab("checkout");
}

// PIN PERSONALIZADO
function updatePinPriceUI() {
  const unit = getPinUnitPrice(pinQty);
  document.getElementById("pin-qty-display").textContent = pinQty;
  document.getElementById("pin-unit-price-label").textContent = hasBagInCart()
    ? `Precio promo (por llevar bolso): S/ ${unit.toFixed(2)}`
    : `Precio unitario: S/ ${unit.toFixed(2)}`;
  document.getElementById("pin-total-price").textContent = `S/ ${(unit * pinQty).toFixed(2)}`;
}

function updatePinQty(delta) {
  pinQty = Math.max(1, pinQty + delta);
  updatePinPriceUI();
}

function handlePinUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  document.getElementById("upload-filename-display").textContent = file.name;
  const reader = new FileReader();
  reader.onload = ev => {
    selectedPin = { id: `custom-${Date.now()}`, title: `Pin Personalizado (${file.name})`, img: ev.target.result };
    document.getElementById("pin-preview-img").src = ev.target.result;
    document.getElementById("pin-title-display").textContent = selectedPin.title;
  };
  reader.readAsDataURL(file);
}

function openPinZoomModal(pinId) {
  zoomPinCandidate = PRESET_PINS.find(p => p.id === pinId);
  if (!zoomPinCandidate) return;
  document.getElementById("zoom-pin-title").textContent = zoomPinCandidate.title;
  document.getElementById("zoom-pin-img").src = zoomPinCandidate.img;
  document.getElementById("pin-zoom-modal").classList.remove("hidden");
}
function closePinZoomModal() { document.getElementById("pin-zoom-modal").classList.add("hidden"); }

function applyZoomPin() {
  if (!zoomPinCandidate) return;
  selectedPin = zoomPinCandidate;
  document.getElementById("pin-preview-img").src = selectedPin.img;
  document.getElementById("pin-title-display").textContent = selectedPin.title;
  closePinZoomModal();
}

function addPinToCart() {
  const unit = getPinUnitPrice(pinQty);
  addToCart({
    id: `pin-${selectedPin.id}`,
    name: selectedPin.title,
    price: unit,
    qty: pinQty,
    img: selectedPin.img,
    isBag: false,
    isPin: true
  });
  toggleCart(true);
}

// PERSONALIZA TU MORRAL
function handleMorralUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const img = document.getElementById("custom-uploaded-img");
    img.src = ev.target.result;
    img.classList.remove("hidden");
    document.getElementById("morral-preview-container").classList.add("hidden");
  };
  reader.readAsDataURL(file);
}

function submitMorralWhatsApp() {
  const nombre = document.getElementById("form-nombre").value;
  const wa = document.getElementById("form-whatsapp").value;
  const alto = document.getElementById("form-alto").value || "-";
  const ancho = document.getElementById("form-ancho").value || "-";
  const fuelle = document.getElementById("form-fuelle").value || "-";
  const modelo = document.getElementById("form-modelo").value;
  const desc = document.getElementById("form-desc").value;
  const text = `Hola *Milenio Vintage*! Quiero cotizar un *Morral Personalizado* (con llavero de regalo):%0A- *Nombre:* ${nombre}%0A- *WhatsApp:* ${wa}%0A- *Medidas:* ${alto} x ${ancho} x ${fuelle} cm%0A- *Modelo ref.:* ${modelo}%0A- *Descripción:* ${desc}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
}

// CHECKOUT - ESTACIONES, COURIERS Y PAGO
function updateStationOptions() {
  const sistema = document.getElementById("chk-sistema")?.value;
  const stationSelect = document.getElementById("chk-estacion");
  if (!sistema || !stationSelect) return;

  const list = ESTACIONES_TRANSPORTE[sistema] || [];
  stationSelect.innerHTML = list.map(est => `<option value="${est}">${est}</option>`).join("");
}

function updateCourierCost() {
  const agencia = document.getElementById("chk-agencia")?.value;
  if (!agencia || shippingType !== "provincia") return;
  shippingCost = COURIER_COSTS[agencia] ?? 12.00;
  renderCheckoutSummary();
}

function setPaymentMethod(method) {
  const yapeCard = document.getElementById("pay-card-yape");
  const transCard = document.getElementById("pay-card-transferencia");
  if (!yapeCard || !transCard) return;

  const activeClass = "pay-card flex items-center gap-3 p-4 rounded-2xl border-2 border-cyan-500 bg-cyan-50 cursor-pointer transition";
  const inactiveClass = "pay-card flex items-center gap-3 p-4 rounded-2xl border-2 border-slate-200 hover:border-slate-300 bg-white cursor-pointer transition";

  yapeCard.className = method === "yape" ? activeClass : inactiveClass;
  transCard.className = method === "transferencia" ? activeClass : inactiveClass;
}

function setShippingType(type) {
  shippingType = type;
  const costs = { domicilio: 10.00, estacion: 3.00, provincia: 12.00 };
  shippingCost = costs[type];

  ["domicilio", "estacion", "provincia"].forEach(t => {
    const card = document.getElementById(`ship-card-${t}`);
    if (!card) return;
    card.className = t === type
      ? "ship-card border-2 border-cyan-500 bg-cyan-50 rounded-2xl p-4 cursor-pointer text-center space-y-1.5 transition"
      : "ship-card border-2 border-slate-200 hover:border-slate-300 bg-white rounded-2xl p-4 cursor-pointer text-center space-y-1.5 transition";
  });

  const details = document.getElementById("shipping-details-container");
  const inputClass = "w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-cyan-500";
  const labelClass = "block text-xs font-bold text-slate-800 mb-1.5";

  if (type === "domicilio") {
    details.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="${labelClass}">Dirección <span class="text-rose-500">*</span></label>
          <input id="chk-direccion" type="text" required placeholder="Av. / Jr. / Calle Nro" class="${inputClass}">
        </div>
        <div>
          <label class="${labelClass}">Distrito <span class="text-rose-500">*</span></label>
          <input id="chk-distrito" type="text" required placeholder="Ej. Lima, Miraflores..." class="${inputClass}">
        </div>
      </div>
      <div>
        <label class="${labelClass}">Referencia <span class="text-rose-500">*</span></label>
        <input id="chk-referencia" type="text" required placeholder="Ej. A espalda de parque / Cerca a comisaría" class="${inputClass}">
      </div>
    `;
  } else if (type === "estacion") {
    details.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="${labelClass}">Sistema de Transporte <span class="text-rose-500">*</span></label>
          <select id="chk-sistema" onchange="updateStationOptions()" class="${inputClass} cursor-pointer">
            <option value="Tren Eléctrico (Línea 1)">Tren Eléctrico (Línea 1)</option>
            <option value="Metropolitano">Metropolitano</option>
          </select>
        </div>
        <div>
          <label class="${labelClass}">Estación Oficial <span class="text-rose-500">*</span></label>
          <select id="chk-estacion" class="${inputClass} cursor-pointer"></select>
        </div>
      </div>
    `;
    updateStationOptions();
  } else {
    details.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="${labelClass}">Agencia de Encomienda <span class="text-rose-500">*</span></label>
          <select id="chk-agencia" onchange="updateCourierCost()" class="${inputClass} cursor-pointer">
            <option value="Shalom">Shalom (S/ 12.00 a más dependiendo del tamaño)</option>
            <option value="Olva Courier">Olva Courier (S/ 10.00 a más)</option>
            <option value="Marvisur">Marvisur (S/ 16.00 a más dependiendo del tamaño)</option>
            <option value="Agencia Terrestre Terminal">Agencia Terrestre Terminal (S/ 16.00 a más dependiendo del tamaño)</option>
          </select>
        </div>
        <div>
          <label class="${labelClass}">Ciudad / Departamento <span class="text-rose-500">*</span></label>
          <input id="chk-ciudad" type="text" required placeholder="Ej. Arequipa, Trujillo..." class="${inputClass}">
        </div>
        <div>
          <label class="${labelClass}">Oficina / Agencia Destino <span class="text-rose-500">*</span></label>
          <input id="chk-oficina" type="text" required placeholder="Ej. Agencia Principal" class="${inputClass}">
        </div>
        <div>
          <label class="${labelClass}">DNI Receptor <span class="text-rose-500">*</span></label>
          <input id="chk-dni" type="text" required placeholder="Nro de DNI para recojo" class="${inputClass}">
        </div>
      </div>
      <p class="text-[11px] text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
        <i class="fa-solid fa-circle-info mr-1"></i> El monto mostrado es referencial; puede variar según el tamaño y peso final del paquete.
      </p>
    `;
    updateCourierCost();
    return;
  }

  renderCheckoutSummary();
}

function renderCheckoutSummary() {
  const { subtotal, pinUnit } = calculateCartTotals();
  document.getElementById("checkout-items-summary").innerHTML = cart.map(item => {
    const unit = item.isPin ? pinUnit : item.price;
    return `<div class="flex justify-between py-2"><span>${item.qty}x ${item.name}</span><span class="font-bold">S/ ${(unit * item.qty).toFixed(2)}</span></div>`;
  }).join("");
  document.getElementById("chk-subtotal").textContent = `S/ ${subtotal.toFixed(2)}`;
  document.getElementById("chk-envio").textContent = `S/ ${shippingCost.toFixed(2)}`;
  document.getElementById("chk-total").textContent = `S/ ${(subtotal + shippingCost).toFixed(2)}`;
}

function confirmOrderWhatsApp() {
  const nombre = document.getElementById("chk-nombre").value;
  const wa = document.getElementById("chk-whatsapp").value;
  const pago = document.querySelector('input[name="pago"]:checked')?.value || "Yape / Plin (+51 926 412 894)";

  let entregaDetalle = "-";
  if (shippingType === "domicilio") {
    const dir = document.getElementById("chk-direccion")?.value || "-";
    const dist = document.getElementById("chk-distrito")?.value || "-";
    const ref = document.getElementById("chk-referencia")?.value || "-";
    entregaDetalle = `${dir} (${dist}) | Ref: ${ref}`;
  } else if (shippingType === "estacion") {
    const sis = document.getElementById("chk-sistema")?.value || "-";
    const est = document.getElementById("chk-estacion")?.value || "-";
    entregaDetalle = `${sis} - Estación ${est}`;
  } else {
    const ag = document.getElementById("chk-agencia")?.value || "-";
    const ciu = document.getElementById("chk-ciudad")?.value || "-";
    const ofi = document.getElementById("chk-oficina")?.value || "-";
    const dni = document.getElementById("chk-dni")?.value || "-";
    entregaDetalle = `${ag} | ${ciu} - ${ofi} | DNI: ${dni}`;
  }

  const { subtotal, pinUnit } = calculateCartTotals();
  const itemsText = cart.map(i => `${i.qty}x ${i.name} (S/ ${((i.isPin ? pinUnit : i.price) * i.qty).toFixed(2)})`).join("%0A");
  const text = `Hola *Milenio Vintage*! Quiero confirmar mi pedido:%0A${itemsText}%0A%0A- *Subtotal:* S/ ${subtotal.toFixed(2)}%0A- *Envío (${shippingType}):* S/ ${shippingCost.toFixed(2)}%0A- *Total:* S/ ${(subtotal + shippingCost).toFixed(2)}%0A- *Cliente:* ${nombre} (${wa})%0A- *Entrega:* ${entregaDetalle}%0A- *Pago:* ${pago}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
}

// POLÍTICAS & LIBRO DE RECLAMACIONES
const POLICIES = {
  privacy: {
    title: "Políticas de Privacidad",
    body: "<p>En Milenio Vintage protegemos tus datos personales y los utilizamos únicamente para coordinar tus pedidos, envíos y cotizaciones por WhatsApp.</p><p>No compartimos información con terceros.</p>"
  },
  shipping: {
    title: "Políticas de Envío",
    body: "<p>Realizamos entregas en Lima Metropolitana (domicilio S/ 10.00 y estaciones Línea 1 / Metropolitano S/ 3.00) y envíos a provincias vía Shalom (desde S/ 12.00), Olva Courier (desde S/ 10.00), Marvisur y Agencia Terrestre Terminal (desde S/ 16.00), según tamaño y peso.</p>"
  },
  returns: {
    title: "Políticas de Cambios y Devoluciones",
    body: "<p>Tienes hasta 7 días calendario desde la recepción para solicitar un cambio por falla de fabricación o modelo, siempre que el producto se encuentre sin uso y con su empaque original.</p>"
  }
};

function openPolicy(key) {
  const p = POLICIES[key];
  document.getElementById("policy-modal-title").textContent = p.title;
  document.getElementById("policy-modal-body").innerHTML = p.body;
  document.getElementById("policy-modal").classList.remove("hidden");
}
function closePolicyModal() { document.getElementById("policy-modal").classList.add("hidden"); }

function openClaimsModal() { document.getElementById("claims-modal").classList.remove("hidden"); }
function closeClaimsModal() { document.getElementById("claims-modal").classList.add("hidden"); }

function submitClaimWhatsApp() {
  const nombre = document.getElementById("claim-nombre").value;
  const dni = document.getElementById("claim-dni").value;
  const tel = document.getElementById("claim-tel").value;
  const email = document.getElementById("claim-email").value;
  const tipo = document.getElementById("claim-tipo").value;
  const pedido = document.getElementById("claim-pedido").value || "N/A";
  const detalle = document.getElementById("claim-detalle").value;
  const text = `*LIBRO DE RECLAMACIONES VIRTUAL - MILENIO VINTAGE*%0A- *Tipo:* ${tipo}%0A- *Cliente:* ${nombre} (DNI: ${dni})%0A- *Teléfono:* ${tel}%0A- *Correo:* ${email}%0A- *Pedido:* ${pedido}%0A- *Detalle:* ${detalle}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  closeClaimsModal();
}

// INIT
window.addEventListener("DOMContentLoaded", () => {
  renderInitialGrids();
  updateCartUI();
  updateOnboardingUI();
});
