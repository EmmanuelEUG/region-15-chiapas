export const ROSAYABA_URL = "https://rosayaba.vercel.app";

export interface NavChapter {
  id: string;
  number: string;
  label: string;
}

export interface TerritoryFrame {
  id: "orografia" | "hidrografia" | "altitud";
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  image: string | null;
  imageAlt: string;
  metric: {
    value: string;
    label: string;
  };
}

export interface Municipality {
  id: string;
  name: string;
  isRegionalCapital: boolean;
  prehispanicName: string;
  etymologyOrigin: string;
  etymology: string;
  areaKm2: number;
  climate: string;
  climateGroup: "Templado" | "Semicálido" | "Cálido Húmedo";
  avgTempC: string;
  altitudeM: number;
  coords: [number, number];
  highlight: string;
}

export interface Biome {
  id: string;
  name: string;
  altitudeRange: string;
  description: string;
  species: string[];
  accent: string;
}

export interface FaunaItem {
  id: string;
  name: string;
  scientificName: string;
  category: "Ave" | "Mamífero" | "Reptil y Anfibio";
  habitat: "bosque" | "selva" | "agua";
  description: string;
}

export interface GarmentDetail {
  name: string;
  detail: string;
}

export interface CostumeSpec {
  title: string;
  subtitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  garments: GarmentDetail[];
}

export interface Recipe {
  id: string;
  name: string;
  tag: string;
  prepTime: string;
  servings: string;
  summary: string;
  ingredients: string[];
  steps: string[];
  culturalNote: string;
}

export interface HistoricalFigure {
  id: string;
  name: string;
  role: "Político" | "Poeta y Escritora" | "Músico y Compositor";
  years: string;
  origin: string;
  quote: string;
  biography: string;
  milestones: { year: string; event: string }[];
  portraitUrl: string | null;
  portraitAlt: string;
  monogram: string;
  attribution: string | null;
}

export interface FruitTree {
  id: string;
  name: string;
  scientificName: string;
  season: string;
  uses: string;
  featured?: boolean;
}

export const NAV_CHAPTERS: NavChapter[] = [
  { id: "territorio", number: "01", label: "Territorio" },
  { id: "mapa", number: "02", label: "Mapa y Climas" },
  { id: "naturaleza", number: "03", label: "Flora y Fauna" },
  { id: "cultura", number: "04", label: "Etnia y Trajes" },
  { id: "gastronomia", number: "05", label: "Gastronomía" },
  { id: "personajes", number: "06", label: "Personajes" },
  { id: "frutales", number: "07", label: "Frutales" },
];

export const REGION_OVERVIEW = {
  code: "Región XV",
  name: "Meseta Comiteca Tojolabal",
  state: "Chiapas, México",
  capital: "Comitán de Domínguez",
  officialAreaKm2: 7243.35,
  shareOfState: "~10.1% del territorio chiapaneco",
  rankInChiapas: "3.ª región más extensa de Chiapas",
  minAltitudeM: 160,
  maxAltitudeM: 2614,
  coordinates: "16°15′N · 92°08′O",
  summary:
    "Puente natural entre los Altos de Chiapas, las Montañas de Oriente y la Selva Lacandona. Tierra de lagunas turquesa, mesetas escalonadas, memoria maya tojolabal y cuna de grandes voces de México.",
  stats: [
    { value: "7,243.35", unit: "km²", label: "Superficie regional oficial" },
    { value: "7", unit: "municipios", label: "Cabecera en Comitán" },
    { value: "160–2,614", unit: "m s. n. m.", label: "Gradiente de altitud" },
    { value: "3.ª", unit: "más extensa", label: "De las 15 regiones de Chiapas" },
  ],
};

export const TERRITORY_FRAMES: TerritoryFrame[] = [
  {
    id: "orografia",
    eyebrow: "Orografía y Relieve",
    title: "Mesetas escalonadas entre montañas y llanos",
    description:
      "La región converge en tres grandes provincias fisiográficas: los Altos de Chiapas, las Montañas de Oriente y la Depresión Central. Cerca del 80% de su superficie se forma por mesetas escalonadas, llanos y lomeríos rodeados al norte por sierras imponentes.",
    highlights: [
      "Cerro Campo José — 2,401 m s. n. m.",
      "Cerro Canogata — 2,278 m s. n. m.",
      "Cerro Chihuitz — 2,260 m s. n. m.",
    ],
    image: "/images/montebello-orografia.webp",
    imageAlt:
      "Vista aérea dorada de las mesetas y montañas de la Meseta Comiteca en Chiapas",
    metric: { value: "80%", label: "Llanuras, lomeríos y mesetas escalonadas" },
  },
  {
    id: "hidrografia",
    eyebrow: "Hidrografía e Hidrología",
    title: "Aguas turquesa, cenotes kársticos y cascadas",
    description:
      "Su suelo calizo (kárstico) crea un espectáculo hidrológico único: más de cincuenta lagos y lagunas de tonos esmeralda y turquesa en el Parque Nacional Lagunas de Montebello (La Trinitaria), junto a manantiales y la imponente cadena de cascadas de El Chiflón alimentada por el río San Vicente (Tzimol).",
    highlights: [
      "Parque Nacional Lagunas de Montebello (La Trinitaria)",
      "Río San Vicente y Cascadas El Chiflón (Tzimol)",
      "Escurrimientos hacia las vertientes del Golfo y Pacífico",
    ],
    image: "/images/chiflon-hidrografia.webp",
    imageAlt:
      "Cascadas de agua turquesa de El Chiflón rodeadas de vegetación en Tzimol, Chiapas",
    metric: { value: "59+", label: "Lagos y lagunas en el sistema Montebello" },
  },
  {
    id: "altitud",
    eyebrow: "Perfil Altitudinal y Áreas",
    title: "De 160 metros en la selva a 2,614 metros en las cumbres",
    description:
      "Este desnivel de más de dos kilómetros explica por qué la Región XV alberga desde selvas cálidas húmedas al oriente de Maravilla Tenejapa hasta bosques templados de pino y niebla en las montañas al norte de Comitán.",
    highlights: [
      "Punto más bajo: 160 m s. n. m. (este de Maravilla Tenejapa)",
      "Meseta central: ~1,600 m s. n. m. (Comitán y La Trinitaria)",
      "Punto más alto: 2,614 m s. n. m. (cumbres al norte de Comitán)",
    ],
    image: null,
    imageAlt: "Perfil altitudinal interactivo de la Región XV de Chiapas",
    metric: { value: "2,454 m", label: "Desnivel total dentro de la región" },
  },
];

export const MUNICIPALITIES: Municipality[] = [
  {
    id: "comitan",
    name: "Comitán de Domínguez",
    isRegionalCapital: true,
    prehispanicName: "Balún Canán (Maya) / Komitl-tlan (Náhuatl)",
    etymologyOrigin: "Maya y Náhuatl",
    etymology:
      "En náhuatl significa «Lugar de alfareros» o «Lugar de ollas»; su nombre maya original, Balún Canán, significa «Lugar de las nueve estrellas». Lleva el apellido Domínguez en honor al senador Belisario Domínguez.",
    areaKm2: 977.25,
    climate: "Templado subhúmedo con lluvias en verano (semicálido en zonas bajas)",
    climateGroup: "Templado",
    avgTempC: "18 °C – 20 °C",
    altitudeM: 1635,
    coords: [16.2511, -92.1342],
    highlight: "Cabecera regional y Pueblo Mágico lleno de arquitectura neoclásica y huertas.",
  },
  {
    id: "las-margaritas",
    name: "Las Margaritas",
    isRegionalCapital: false,
    prehispanicName: "Antigua ranchería del departamento de Comitán",
    etymologyOrigin: "Español (tradición oral)",
    etymology:
      "Bautizado según la tradición en honor a tres mujeres de la región llamadas Margarita, aludiendo también a la abundancia de flores silvestres homónimas en sus valles.",
    areaKm2: 3014.38,
    climate:
      "Semicálido húmedo con lluvias abundantes en verano; templado húmedo en montañas y cálido húmedo hacia la Selva Lacandona",
    climateGroup: "Semicálido",
    avgTempC: "18 °C – 24 °C",
    altitudeM: 1520,
    coords: [16.3144, -91.9814],
    highlight: "El municipio más extenso de la región y corazón vivo de la cultura maya tojolabal.",
  },
  {
    id: "la-trinitaria",
    name: "La Trinitaria",
    isRegionalCapital: false,
    prehispanicName: "Zapaluta (Náhuatl)",
    etymologyOrigin: "Náhuatl / Español",
    etymology:
      "Su nombre prehispánico Zapaluta significa «Caminos de enanos». En 1911 adoptó el nombre La Trinitaria en honor a la feria patronal dedicada a la Santísima Trinidad.",
    areaKm2: 1602.19,
    climate:
      "Semicálido subhúmedo con lluvias en verano, con microclimas templados en torno a los lagos y más cálidos al sur",
    climateGroup: "Semicálido",
    avgTempC: "19 °C – 22 °C",
    altitudeM: 1545,
    coords: [16.1186, -92.0494],
    highlight: "Resguarda el Parque Nacional Lagunas de Montebello y la zona arqueológica de Chinkultic.",
  },
  {
    id: "maravilla-tenejapa",
    name: "Maravilla Tenejapa",
    isRegionalCapital: false,
    prehispanicName: "Tenejapan (Náhuatl)",
    etymologyOrigin: "Español y Náhuatl",
    etymology:
      "Combina «Maravilla», por la riqueza natural selvática de la zona, con «Tenejapa», del náhuatl que significa «Río calcáreo» o «Río de cal».",
    areaKm2: 542.89,
    climate: "Cálido húmedo y semicálido húmedo con lluvias abundantes en verano",
    climateGroup: "Cálido Húmedo",
    avgTempC: "24 °C – 26 °C",
    altitudeM: 390,
    coords: [16.1397, -91.2958],
    highlight: "Puerta selvática al oriente de la región con ríos cristalinos y selva alta y baja.",
  },
  {
    id: "la-independencia",
    name: "La Independencia",
    isRegionalCapital: false,
    prehispanicName: "Ranchería de Huacanajate",
    etymologyOrigin: "Español (histórico)",
    etymology:
      "Elevado a municipio en 1868 con el nombre de La Independencia en reconocimiento al espíritu libre y aguerrido de sus pobladores originarios.",
    areaKm2: 514.03,
    climate: "Semicálido subhúmedo con lluvias en verano y franjas húmedas de transición",
    climateGroup: "Semicálido",
    avgTempC: "20 °C – 21 °C",
    altitudeM: 1540,
    coords: [16.2456, -92.0222],
    highlight: "Comunidades tojolabales, producción agrícola tradicional y lagunas fronterizas.",
  },
  {
    id: "tzimol",
    name: "Tzimol",
    isRegionalCapital: false,
    prehispanicName: "Tzi-mol (Tojolabal)",
    etymologyOrigin: "Idioma Tojolabal",
    etymology:
      "Proviene de los vocablos tojolabales «tzi» (perro) y «mol» (viejo), traduciéndose literalmente como «Perro viejo».",
    areaKm2: 357.96,
    climate: "Semicálido húmedo y cálido subhúmedo con lluvias en verano",
    climateGroup: "Semicálido",
    avgTempC: "21 °C – 24 °C",
    altitudeM: 1360,
    coords: [16.1856, -92.1944],
    highlight: "Hogar de las cascadas de El Chiflón, el río San Vicente y tradición cañera y artesanal.",
  },
  {
    id: "las-rosas",
    name: "Las Rosas",
    isRegionalCapital: false,
    prehispanicName: "Pinola (Náhuatl)",
    etymologyOrigin: "Náhuatl / Español",
    etymology:
      "Conocido históricamente como Pinola, término náhuatl interpretado como «Maíz tostado» (pinole) o «Tierra de extranjeros». En 1912 recibió el nombre actual de Las Rosas.",
    areaKm2: 234.65,
    climate: "Templado subhúmedo y semicálido subhúmedo con lluvias en verano",
    climateGroup: "Templado",
    avgTempC: "19 °C – 21 °C",
    altitudeM: 1310,
    coords: [16.3631, -92.3694],
    highlight: "El municipio más compacto de la región, transición natural hacia los Altos de Chiapas.",
  },
];

export const VEGETATION_BIOMES: Biome[] = [
  {
    id: "pino-encino",
    name: "Bosque de Pino y Encino",
    altitudeRange: "1,500 – 2,600 m s. n. m.",
    description:
      "Cubre las crestas y laderas frescas que rodean Comitán, Las Rosas y la cuenca alta de Montebello, actuando como esponja natural que recarga los manantiales.",
    species: ["Pino ocote", "Encino roble", "Liquidámbar", "Ciprés"],
    accent: "#14B8A6",
  },
  {
    id: "bosque-niebla",
    name: "Bosque Mesófilo de Montaña (Niebla)",
    altitudeRange: "1,400 – 2,200 m s. n. m.",
    description:
      "Refugio húmedo cubierto de neblina constante donde conviven helechos arborescentes, musgos, bromelias y orquídeas epífitas de enorme valor ecológico.",
    species: ["Orquídeas silvestres", "Bromelias", "Helechos gigantes", "Musgo arbóreo"],
    accent: "#D9A441",
  },
  {
    id: "selva-baja",
    name: "Selva Baja Caducifolia y Selva Húmeda",
    altitudeRange: "160 – 1,200 m s. n. m.",
    description:
      "En las cañadas cálidas del sur y hacia Maravilla Tenejapa y el oriente de Las Margaritas florecen árboles que renuevan su follaje con la estación de lluvias.",
    species: ["Cedro rojo", "Caoba", "Ceiba", "Copal y amate"],
    accent: "#E86F68",
  },
];

export const FAUNA_SPECIES: FaunaItem[] = [
  {
    id: "quetzal",
    name: "Quetzal Mesoamericano",
    scientificName: "Pharomachrus mocinno",
    category: "Ave",
    habitat: "bosque",
    description:
      "Ave emblemática de plumaje verde iridiscente y pecho carmesí que habita los fragmentos más conservados de bosque de niebla.",
  },
  {
    id: "colibri",
    name: "Colibríes y Clarines",
    scientificName: "Trochilidae / Myadestes",
    category: "Ave",
    habitat: "bosque",
    description:
      "Polinizadores infatigables de los bosques de Montebello y los patios floridos de la meseta, acompañados por chachalacas y zanates.",
  },
  {
    id: "ocelote",
    name: "Ocelote y Tigrillo",
    scientificName: "Leopardus pardalis",
    category: "Mamífero",
    habitat: "selva",
    description:
      "Felinos sigilosos presentes en las reservas boscosas y zonas de transición hacia la Selva Lacandona en Las Margaritas y Maravilla Tenejapa.",
  },
  {
    id: "zorra-armadillo",
    name: "Zorra Gris, Armadillo y Tlacuache",
    scientificName: "Urocyon cinereoargenteus · Dasypus novemcinctus",
    category: "Mamífero",
    habitat: "bosque",
    description:
      "Mamíferos característicos de los lomeríos, encinares y zonas agrícolas de la meseta, junto con conejos silvestres.",
  },
  {
    id: "serpientes-iguana",
    name: "Iguana Verde y Mazacuata",
    scientificName: "Iguana iguana · Boa imperator",
    category: "Reptil y Anfibio",
    habitat: "selva",
    description:
      "Reptiles propios de las cañadas cálidas y riberas soleadas, donde también habitan víboras de cascabel en áreas pedregosas.",
  },
  {
    id: "anfibios-lagunas",
    name: "Ranas Arborícolas y Anfibios de Cenote",
    scientificName: "Hylidae / Anura",
    category: "Reptil y Anfibio",
    habitat: "agua",
    description:
      "Indicadores vivos de la pureza del agua en las Lagunas de Montebello, humedales y riberas del río San Vicente.",
  },
];

export const TOJOLABAL_INFO = {
  name: "Pueblo Maya Tojolabal",
  nativeTerm: "Tojol-abʼal",
  meaning: "«Palabra legítima» · «Hombres de nuestra lengua»",
  heartland: "Las Margaritas y La Independencia, con vínculo histórico y comercial en Comitán",
  description:
    "El pueblo maya tojolabal da identidad y nombre a toda la Región XV. Su cosmovisión gira en torno al «nosotros» (tik), una forma comunitaria de tomar decisiones, trabajar la milpa, celebrar romerías y custodiar la tierra y el agua.",
  pillars: [
    {
      title: "Cosmovisión del Nosotros",
      text: "La lengua tojolabal privilegia la comunidad sobre el individuo: las decisiones y festividades se construyen en consenso colectivo.",
    },
    {
      title: "Romerías y Fiestas",
      text: "Peregrinaciones tradicionales enlazan las comunidades de Las Margaritas y La Independencia con los barrios históricos de Comitán.",
    },
    {
      title: "Memoria Textil y Agrícola",
      text: "El cultivo del maíz nativo, el frijol y el tejido artesanal preservan saberes transmitidos de generación en generación.",
    },
  ],
};

export const REGIONAL_COSTUMES: Record<"femenino" | "masculino", CostumeSpec> = {
  femenino: {
    title: "Traje Regional Femenino Comiteco",
    subtitle: "Elegancia mestiza y tradición artesanal de la meseta",
    summary:
      "Confeccionado para fiestas patronales y bailes tradicionales, combina la delicadeza de los encajes y telas satinadas con el colorido vivo de los bordados chiapanecos.",
    image: "/images/traje-comiteco-mujer.webp",
    imageAlt: "Indumentaria regional femenina chiapaneca con bordados y holanes tradicionales",
    garments: [
      {
        name: "Blusa de satín o popelina",
        detail:
          "Adornada con finos encajes y alforzas alrededor del escote y las mangas cortas o abombadas.",
      },
      {
        name: "Falda larga plisada o de volantes",
        detail:
          "De vuelo amplio que resalta el movimiento al bailar al compás de la marimba y los valses comitecos.",
      },
      {
        name: "Rebozo de seda o chal bordado",
        detail:
          "Tejido o bordado a mano con flores de la región, llevado sobre los hombros como sello de distinción.",
      },
      {
        name: "Tocado y joyería tradicional",
        detail:
          "Trenzas con listones de colores y aretes artesanales de filigrana o cuentas doradas.",
      },
    ],
  },
  masculino: {
    title: "Vestimenta Tradicional Masculina",
    subtitle: "Herencia campesina de la meseta y raíces tojolabales",
    summary:
      "Indumentaria clásica de trabajo y festividad de la meseta y comunidades aledañas, pensada para la frescura de las mañanas serranas y el sol de los llanos.",
    image: "/images/traje-tradicional-hombre.webp",
    imageAlt: "Textiles tradicionales mayas en telar artesanal de Chiapas",
    garments: [
      {
        name: "Camisa y calzón de manta blanca",
        detail:
          "Algodón fresco y resistente, tradicionalmente tejido o cosido en la comunidad para uso diario y ceremonial.",
      },
      {
        name: "Pañuelo rojo (Mococha)",
        detail:
          "Anudado al cuello o a la cintura como acento festivo e insignia tradicional del hombre de campo chiapaneco.",
      },
      {
        name: "Sombrero de palma o ixtle",
        detail:
          "Tejido a mano por artesanos locales para resguardarse del sol en las jornadas de la meseta.",
      },
      {
        name: "Caites o botines y morral tejido",
        detail:
          "Complementados con morrales de fibras naturales y fajas tejidas en telar de cintura.",
      },
    ],
  },
};

export const GASTRONOMY_HERO_IMAGE = "/images/gastronomia-comiteca.webp";

export const TRADITIONAL_RECIPES: Recipe[] = [
  {
    id: "pan-compuesto",
    name: "Pan Compuesto",
    tag: "Ícono de Comitán",
    prepTime: "45 min",
    servings: "6 porciones",
    summary:
      "Bolillo artesanal tipo «cimarrón» untado con frijoles, relleno de guisado aromático de cerdo o pollo y coronado con verduras en escabeche y salsa casera.",
    ingredients: [
      "6 panes redondos artesanales (pan cimarrón o telera crujiente)",
      "500 g de pierna de cerdo o pechuga de pollo cocida y deshebrada",
      "1 taza de frijoles negros refritos con manteca o aceite",
      "2 tazas de verduras en escabeche (coliflor, zanahoria, ejotes y cebolla en vinagre)",
      "3 jitomates maduros, ¼ de cebolla y 2 dientes de ajo para el recado",
      "1 ramita de tomillo, 2 hojas de laurel, pimienta negra y sal al gusto",
      "Chiles jalapeños en escabeche y queso fresco desmoronado (opcional)",
    ],
    steps: [
      "Asa ligeramente los jitomates, la cebolla y el ajo; licúalos con un poco de caldo y cuela la salsa.",
      "Sofríe el recado con tomillo y laurel durante 10 minutos, incorpora la carne deshebrada y sazona hasta obtener un guiso jugoso pero firme.",
      "Parte cada pan a lo largo sin separarlo por completo, retira un poco de migajón y caliéntalo brevemente en comal.",
      "Unta una capa generosa de frijoles refritos, agrega el guisado caliente de carne y corona con abundantes verduras en escabeche y queso fresco.",
    ],
    culturalNote:
      "Infaltable en las tardes frescas de los portales de Comitán y en las ferias familiares de la región.",
  },
  {
    id: "butifarra-comiteca",
    name: "Butifarra Comiteca",
    tag: "Embutido artesanal",
    prepTime: "60 min",
    servings: "8 porciones",
    summary:
      "Pequeños embutidos de carne de cerdo finamente picada y especiada con pimienta, clavo y hierbas locales, cocidos suavemente y servidos con limón y cebolla.",
    ingredients: [
      "1 kg de carne de cerdo (mitad pulpa, mitad espaldilla) finamente picada",
      "1 cucharadita de pimienta negra molida y ½ cucharadita de pimienta gorda",
      "¼ de cucharadita de clavo molido y ½ cucharadita de canela",
      "3 dientes de ajo machacados y 2 cucharadas de vinagre de manzana",
      "Sal gruesa al gusto y tripa natural limpia para embutir (o formato medallón casero)",
      "Para acompañar: limones, cebolla morada en aros, rábanos y tortillas calientes",
    ],
    steps: [
      "Mezcla la carne de cerdo con el ajo, el vinagre, la sal y todas las especias molidas; deja reposar en refrigeración al menos 2 horas para que absorba los aromas.",
      "Embute la carne en la tripa natural formando piezas cortas (de 6 a 8 cm) y ata los extremos con hilo de cocina.",
      "Cuece las butifarras en agua caliente (sin hervor agresivo) durante 25 a 30 minutos hasta que queden firmes.",
      "Dóralas brevemente en comal o sartén antes de servir y acompáñalas con jugo de limón, rábanos crujientes y salsa de chile de árbol.",
    ],
    culturalNote:
      "Uno de los antojitos más reconocidos de la mesa comiteca, vendido tradicionalmente en canastos cubiertos con servilletas bordadas.",
  },
  {
    id: "salpicon-res",
    name: "Salpicón de Res",
    tag: "Plato fresco",
    prepTime: "50 min",
    servings: "6 porciones",
    summary:
      "Carne de res finamente picada o deshebrada servida fría con rábano, hierbabuena fresca, cebolla y un aderezo vibrante de naranja agria de la región.",
    ingredients: [
      "700 g de falda o cuete de res cocido con ajo, cebolla y sal",
      "1 manojo de rábanos frescos picados en cubos pequeños",
      "½ cebolla blanca o morada finamente picada",
      "½ taza de hojas frescas de hierbabuena picadas",
      "Jugo de 3 naranjas agrias (o mezcla de naranja dulce y limón)",
      "2 chiles serranos picados al gusto, sal y pimienta recién molida",
    ],
    steps: [
      "Deja enfriar la carne cocida y deshébrala o pícala muy finamente a cuchillo para lograr la textura tradicional.",
      "Combina en un tazón amplio la carne con el rábano, la cebolla, el chile serrano y la hierbabuena.",
      "Baña con el jugo de naranja agria, rectifica la sal y pimienta, y refrigera 20 minutos para que los sabores se integren.",
      "Sirve frío sobre hojas de lechuga o acompañado de tostadas comitecas crujientes.",
    ],
    culturalNote:
      "La naranja agria de los patios y huertas de Comitán le otorga su acidez aromática inconfundible.",
  },
  {
    id: "chanfaina",
    name: "Chanfaina Comiteca",
    tag: "Guiso tradicional",
    prepTime: "75 min",
    servings: "6 porciones",
    summary:
      "Guiso espeso y aromático preparado con vísceras de cerdo o res, recado de chile ancho, jitomate asado y especias de la cocina mestiza comiteca.",
    ingredients: [
      "800 g de vísceras limpias de cerdo o res (corazón, hígado y bofe) precocidas y en cubos",
      "4 chiles anchos desvenados y remojados en agua caliente",
      "4 jitomates maduros asados, ½ cebolla y 3 dientes de ajo",
      "1 bolillo duro o 2 cucharadas de masa de maíz para espesar",
      "2 clavos de olor, 4 pimientas gordas, 1 pizca de comino y 1 rajita pequeña de canela",
      "2 cucharadas de manteca o aceite, caldo de cocción y sal al gusto",
    ],
    steps: [
      "Licúa los chiles anchos hidratados con los jitomates asados, cebolla, ajo, especias y el pan remojado junto con una taza de caldo.",
      "Cuela el recado y sofríelo en una cazuela de barro con manteca caliente a fuego medio hasta que espese y cambie a un rojo profundo.",
      "Agrega las piezas de carne precocidas, mezcla suavemente y deja hervir a fuego bajo 25 minutos más.",
      "Sirve muy caliente acompañado de arroz blanco y tortillas recién hechas a mano.",
    ],
    culturalNote:
      "Platillo de domingo y festividades familiares que refleja el sincretismo entre la cocina maya y española.",
  },
];

export const TRADITIONAL_DRINKS_SWEETS = [
  {
    name: "Comiteco",
    type: "Bebida emblemática",
    description:
      "Destilado tradicional elaborado a partir del aguamiel fermentado del agave comiteco (Agave americana), orgullo artesanal de la meseta.",
  },
  {
    name: "Jocoatol",
    type: "Bebida ancestral",
    description:
      "Atole ligeramente agrio de maíz fermentado, servido tradicionalmente con piloncillo o sal en desayunos y celebraciones comunitarias.",
  },
  {
    name: "Jamoncillos, Muéganos y Manjar",
    type: "Dulcería artesanal",
    description:
      "Dulces de leche, pepita, harina caramelizada y guayaba que perfuman los portales del centro histórico de Comitán.",
  },
  {
    name: "Chalupas, Pellizcadas y Chiles en Vinagre",
    type: "Antojitos de portal",
    description:
      "Botanas y entremeses clásicos que acompañan toda reunión familiar comiteca.",
  },
];

export const HISTORICAL_FIGURES: HistoricalFigure[] = [
  {
    id: "belisario-dominguez",
    name: "Dr. Belisario Domínguez Palencia",
    role: "Político",
    years: "1863 – 1913",
    origin: "Comitán de Domínguez, Chiapas",
    quote:
      "«Si cada uno de los mexicanos hiciera lo que le corresponde, la patria estaría salvada.»",
    biography:
      "Médico cirujano formado en París, filántropo, presidente municipal de Comitán y senador de la República. Es venerado como el máximo símbolo de la libertad de expresión en México tras denunciar con valentía desde el Senado el régimen usurpador de Victoriano Huerta en 1913, acto por el cual fue asesinado. En 1934 su ciudad natal adoptó oficialmente su apellido y hoy el Senado mexicano entrega la Medalla Belisario Domínguez como la más alta condecoración civil del país.",
    milestones: [
      { year: "1863", event: "Nace el 25 de abril en Comitán, Chiapas." },
      { year: "1889", event: "Se titula como médico en la Sorbona de París y regresa a atender gratuitamente a los más necesitados." },
      { year: "1911", event: "Asume la presidencia municipal de Comitán e impulsa obras públicas y educación." },
      { year: "1913", event: "Pronuncia sus históricos discursos en el Senado en defensa de la democracia y la libertad de prensa." },
    ],
    portraitUrl: "/images/portraits/belisario-dominguez.webp",
    portraitAlt: "Retrato histórico de archivo del Dr. Belisario Domínguez Palencia",
    monogram: "BD",
    attribution: "Dominio público · Archivo histórico vía Wikimedia Commons",
  },
  {
    id: "rosario-castellanos",
    name: "Rosario Castellanos Figueroa",
    role: "Poeta y Escritora",
    years: "1925 – 1974",
    origin: "Infancia y juventud en Comitán, Chiapas",
    quote:
      "«Debe haber otro modo que no se llame Safo ni Mesalina ni María Egipciaca... Otro modo de ser humano y libre.»",
    biography:
      "Una de las poetas, narradoras, ensayistas y diplomáticas más influyentes de la literatura mexicana del siglo XX. Aunque nació en la Ciudad de México, creció en las haciendas y casonas de Comitán, experiencia que inspiró su obra maestra «Balún Canán» (el antiguo nombre maya de Comitán) y «Oficio de tinieblas». Su poesía y prosa abrieron camino en la defensa de la dignidad de las mujeres y los pueblos indígenas de Chiapas.",
    milestones: [
      { year: "1925", event: "Nace el 25 de mayo y crece en Comitán, Chiapas." },
      { year: "1957", event: "Publica «Balún Canán», novela cumbre inspirada en la memoria comiteca." },
      { year: "1962", event: "Publica «Oficio de tinieblas» y trabaja en el Instituto Nacional Indigenista en Chiapas." },
      { year: "1971", event: "Es nombrada embajadora de México en Israel; su legado literario trasciende fronteras." },
    ],
    portraitUrl: "/images/portraits/rosario-castellanos.webp",
    portraitAlt: "Grabado retrato de la poeta y escritora Rosario Castellanos",
    monogram: "RC",
    attribution: "Grabado por Jesús Ortiz Tajonar · CC BY-SA 4.0 vía Wikimedia Commons",
  },
  {
    id: "esteban-alfonzo",
    name: "Esteban Alfonzo García",
    role: "Músico y Compositor",
    years: "1888 – 1950",
    origin: "Comitán de Domínguez, Chiapas",
    quote:
      "Maestro de piano, director de orquesta y autor de valses y danzones que definen el alma sonora comiteca.",
    biography:
      "Compositor, pianista y pedagogo nacido en Comitán el 15 de mayo de 1888. Perfeccionó sus estudios en el Conservatorio Nacional de Música en la Ciudad de México y dedicó su vida a la enseñanza musical en Chiapas —incluyendo la cátedra en Tuxtla Gutiérrez y la formación pianística en San Cristóbal—. De regreso en su tierra dirigió la Orquesta Guadalupana y dejó un valioso repertorio de danzones, valses y mosaicos musicales sobre temas comitecos.",
    milestones: [
      { year: "1888", event: "Nace el 15 de mayo en Comitán, Chiapas." },
      { year: "1910s", event: "Estudia en el Conservatorio Nacional de Música en la Ciudad de México." },
      { year: "1930s", event: "Dirige la Orquesta Guadalupana y funge como maestro de capilla en Santo Domingo, Comitán." },
      { year: "Obra", event: "Destacan «La Pajarera» (arreglo), «No Debió Morir», «Paludismo Agudo» y su «Mosaico musical sobre temas comitecos»." },
    ],
    portraitUrl: null,
    portraitAlt: "Emblema conmemorativo del compositor comiteco Esteban Alfonzo García",
    monogram: "EA",
    attribution: null,
  },
];

export const FRUIT_TREES: FruitTree[] = [
  {
    id: "guayaba",
    name: "Guayaba",
    scientificName: "Psidium guajava",
    season: "Agosto – Diciembre",
    uses: "Dulces artesanales, ates, ponches, mermeladas y consumo fresco de solar.",
    featured: true,
  },
  {
    id: "aguacate",
    name: "Aguacate Criollo",
    scientificName: "Persea americana",
    season: "Mayo – Septiembre",
    uses: "Acompañamiento esencial de la cocina comiteca, tostadas y ensaladas.",
  },
  {
    id: "citricos",
    name: "Naranja Agria y Limón",
    scientificName: "Citrus × aurantium",
    season: "Todo el año (pico invierno)",
    uses: "Aderezo indispensable del salpicón, escabeches y bebidas frescas.",
  },
  {
    id: "nispero",
    name: "Níspero",
    scientificName: "Eriobotrya japonica",
    season: "Febrero – Mayo",
    uses: "Fruto dulce y aromático típico de los patios y huertas coloniales de Comitán.",
  },
  {
    id: "nogal",
    name: "Nogal",
    scientificName: "Juglans regia",
    season: "Agosto – Octubre",
    uses: "Sombra tradicional de las casonas y nueces empleadas en repostería regional.",
  },
  {
    id: "manzano",
    name: "Manzano y Durazno Serrano",
    scientificName: "Malus domestica",
    season: "Julio – Octubre",
    uses: "Cultivados en las zonas templadas altas de la meseta para conservas y fruta de mesa.",
  },
];

export const FEATURED_FRUIT = {
  name: "La Guayaba",
  scientificName: "Psidium guajava",
  badge: "Fruta elegida de nuestra exposición",
  image: "/images/frutales-guayaba.webp",
  imageAlt: "Guayabas frescas de pulpa rosada recién cosechadas",
  summary:
    "Presencia entrañable en los patios, solares y huertas de la Meseta Comiteca. Su perfume dulce anuncia el cierre de las lluvias y alimenta tanto la dulcería tradicional como el aprovechamiento agrícola familiar.",
  properties: [
    { label: "Vitamina C", value: "Alta concentración natural (hasta 4× más que un cítrico)" },
    { label: "Cultivo regional", value: "Prospera en el clima templado-semicálido de la meseta" },
    { label: "Tradición", value: "Base de ates, jaleas, dulces de guayaba y ponches decembrinos" },
  ],
  nextStepNote:
    "Esta es la fruta con la que nuestro equipo desarrollará su próximo proyecto emprendedor.",
};

export const MEDIA_ATTRIBUTIONS = [
  "Orografía: Ilustración editorial generada para la exhibición Región XV.",
  "Hidrografía (El Chiflón, Tzimol): Wikimedia Commons · CC BY-SA 3.0.",
  "Biodiversidad (Quetzal): Giles Laurent · Wikimedia Commons · CC BY-SA 4.0.",
  "Traje femenino (Traje de chiapaneca): Wikimedia Commons · CC BY-SA 4.0.",
  "Textiles mayas (Telar tradicional): Wikimedia Commons · CC BY-SA 4.0.",
  "Gastronomía (Butifarras de Chiapas): Dominio público · Wikimedia Commons.",
  "Frutales (Guayaba rosada): Wikimedia Commons · CC BY-SA 4.0.",
  "Retratos: Dr. Belisario Domínguez (Dominio público) y Rosario Castellanos (Grabado de Jesús Ortiz Tajonar · CC BY-SA 4.0), vía Wikimedia Commons.",
];
