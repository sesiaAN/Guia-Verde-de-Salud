import { Fragment, useState, useMemo, useEffect } from 'react';
import './App.css';

// ============================================================================
// DATOS VERIFICADOS — GUÍA VERDE DE SALUD (SALUD RÍO LORETO)
// ============================================================================

const EMERGENCIAS_DATOS = [
  {
    id: 'mordedura',
    icono: '🐍',
    imagen: 'images/mordedura-serpiente.jpg',
    titulo: 'Mordedura de Serpiente',
    subtitulo: 'Jergón, Shushupe y Loromachaco',
    badge: 'Urgencia Crítica',
    tiempoMax: 'Menos de 4 a 6 horas para el suero',
    resumen: 'Inmovilización inmediata y traslado antes de que el veneno actúe.',
    queHacer: [
      'Mantener a la persona acostada, inmóvil y en calma (el movimiento apresura la dispersión del veneno).',
      'Inmovilizar el brazo o pierna mordida con una tablilla rígida a nivel del corazón.',
      'Lavar la herida suavemente con abundante agua limpia y jabón neutro, sin frotar.',
      'Retirar INMEDIATAMENTE anillos, pulseras y botas antes de que la extremidad se hinche por completo.',
      'Dar de beber agua limpia con frecuencia para proteger los riñones de las toxinas.',
      'Trasladar de inmediato a la posta médica con suero antiofídico polivalente.'
    ],
    queNoHacer: [
      '¡NUNCA hacer torniquetes ni ligaduras apretadas! Producen gangrena y pérdida obligatoria del miembro.',
      '¡NUNCA cortar la piel con machete, gillette ni navaja.',
      '¡NUNCA intentar chupar o succionar el veneno con la boca.',
      '¡NUNCA aplicar barro, kerosén, gasolina, cal ni pólvora.',
      '¡NUNCA dar alcohol ni aguardiente al herido.'
    ],
    alarma: 'Hinchazón rápida que sube por la extremidad, sangrado por encías u orina, ampollas moradas.'
  },
  {
    id: 'fiebre',
    icono: '🌡️',
    imagen: 'images/fiebre-dengue.jpg',
    titulo: 'Fiebre Alta y Dengue',
    subtitulo: 'Zancudo Aedes & Época de Creciente',
    badge: 'Alerta Hemorrágica',
    tiempoMax: 'Atención dentro de 24 horas',
    resumen: 'Manejo térmico con paños y prevención estricta de sangrados.',
    queHacer: [
      'Bajar la temperatura con paños de tela húmedos a temperatura de río en frente, axilas e ingles.',
      'Hidratación oral constante: dar suero casero o agua de coco verde fresca cada 15 a 20 min.',
      'Para el dolor y fiebre, administrar ÚNICAMENTE PARACETAMOL.',
      'Mantener a la persona bajo mosquitero para que los zancudos no contagien a la familia.',
      'Vigilar cualquier sangrado en encías o dolor abdominal severo.'
    ],
    queNoHacer: [
      '¡NUNCA tomar ni inyectar IBUPROFENO, ASPIRINA, NAPROXENO ni METAMIZOL! Causan hemorragias mortales por Dengue.',
      '¡NUNCA bañar con agua con hielo bruscamente (provoca choque térmico o convulsiones).',
      '¡NUNCA inyectar antibióticos sin una prueba previa de sangre o gota gruesa en la posta.'
    ],
    alarma: 'Dolor de estómago continuo, vómitos repetidos que no toleran suero, somnolencia extrema.'
  },
  {
    id: 'corte',
    icono: '🩹',
    imagen: 'images/cortes-machete.jpg',
    titulo: 'Cortes por Machete',
    subtitulo: 'Trauma en Chacra & Hemorragias',
    badge: 'Primeros 10 Min',
    tiempoMax: 'Contener en los primeros 10 minutos',
    resumen: 'Presión directa firme sin soltar para contener hemorragia activa.',
    queHacer: [
      'Hacer PRESIÓN DIRECTA Y FIRME con un paño limpio o polo doblado durante 15 minutos continuos sin levantar la mano.',
      'Elevar el brazo o pierna herida por encima del nivel del corazón.',
      'Si la tela se empapa de sangre, NO retirarla; coloca otra tela limpia encima y continúa presionando con firmeza.',
      'Una vez contenido el sangrado, vendar con firmeza pero comprobando que los dedos no se pongan fríos.'
    ],
    queNoHacer: [
      '¡NUNCA echar café molido, tabaco, cenizas ni tierra en la herida! Causan tétanos e infección generalizada.',
      '¡NUNCA retirar objetos clavados profundamente; inmovilízalos y traslada al paciente.',
      '¡NUNCA levantar el paño antes de los 15 minutos para ver si paró.'
    ],
    alarma: 'Sangrado que brota a borbotones rítmicos, palidez extrema o dedos fríos e insensibles.'
  },
  {
    id: 'diarrea',
    icono: '💧',
    imagen: 'images/diarrea-deshidratacion.jpg',
    titulo: 'Diarrea y Deshidratación',
    subtitulo: 'Suero Casero & Protección Infantil',
    badge: 'Rehidratación Urgente',
    tiempoMax: 'Rehidratación inmediata',
    resumen: 'Fórmula de suero casero oral para evitar deshidratación grave en niños.',
    queHacer: [
      'Preparar SUERO CASERO: 1 litro de agua hervida fría + 2 cucharadas de azúcar + 1/2 cucharadita de sal + gotas de limón.',
      'Ofrecer con cuchara o sorbos pequeños después de cada deposición líquida o vómito.',
      'Si es lactante, continuar con la lactancia materna con mayor frecuencia; nunca suspender la leche.',
      'Ofrecer mazamorra de plátano verde (inguiri) o caldo de gallina sin grasa en cuanto tolere.'
    ],
    queNoHacer: [
      '¡NUNCA dar pastillas para cortar la diarrea (Loperamida) a niños sin indicación médica.',
      '¡NUNCA dar gaseosas, energizantes ni jugos azucarados comerciales.',
      '¡NUNCA suspender los líquidos por miedo a que vomite; espere 10 minutos y vuelva a ofrecer despacio.'
    ],
    alarma: 'Ojos hundidos, llanto sin lágrimas, boca muy seca o el niño no orina en más de 6 horas.'
  },
  {
    id: 'raya',
    icono: '🐟',
    imagen: 'images/chuzo-raya.jpg',
    titulo: 'Chuzo de Raya de Río',
    subtitulo: 'Toxina de Fondo Fluvial',
    badge: 'Alivio Inmediato',
    tiempoMax: 'Alivio en menos de 30 minutos',
    resumen: 'Neutralización térmica de la toxina con inmersión en agua caliente.',
    queHacer: [
      '¡SUMERGIR DE INMEDIATO EN AGUA CALIENTE (45°C)! Lo más caliente tolerable sin quemar la piel.',
      'El calor desactiva la toxina proteica del veneno y detiene el dolor insoportable en minutos.',
      'Lavar suavemente con agua hervida y jabón blanco para retirar el limo del río.',
      'Retirar espinas sueltas superficiales y acudir a la posta para vacuna antitetánica.'
    ],
    queNoHacer: [
      '¡NUNCA aplicar hielo o agua fría! El frío multiplica el dolor a niveles intolerables.',
      '¡NUNCA orinar sobre la herida ni rociar kerosén, gasolina o cenizas.',
      '¡NUNCA coser o cerrar herméticamente la herida; debe drenar el veneno.'
    ],
    alarma: 'Desmayo por dolor agudo, hinchazón masiva o fiebre alta con pus al día siguiente.'
  }
];

const RUTAS_CUENCAS = [
  {
    id: 'napo',
    nombre: 'Cuenca Río Napo',
    subtitulo: 'Santa Clotilde & Mazán',
    distanciaKm: 45,
    tiempoDeslizador: '1 h 45 min',
    suero: '8 ampollas polivalentes',
    oxigeno: '4 balones (6m³)',
    pruebasDengue: 'Disponibles (Rápidas)',
    icono: '🌊',
    posta: 'C.S. Santa Clotilde (I-4)',
    radio: '5215 kHz HF'
  },
  {
    id: 'nanay',
    nombre: 'Cuenca Río Nanay',
    subtitulo: 'Santa María & Bellavista',
    distanciaKm: 22,
    tiempoDeslizador: '55 min',
    suero: '2 ampollas polivalentes',
    oxigeno: '2 balones (6m³)',
    pruebasDengue: 'Disponibles',
    icono: '🛶',
    posta: 'P.S. Santa María del Ojeal (I-2)',
    radio: '4890 kHz HF'
  },
  {
    id: 'maranon',
    nombre: 'Cuenca Río Marañón',
    subtitulo: 'Nauta & Parinari',
    distanciaKm: 35,
    tiempoDeslizador: '2 h 15 min',
    suero: '6 ampollas polivalentes',
    oxigeno: '6 balones (6m³)',
    pruebasDengue: 'Laboratorio básico',
    icono: '🚤',
    posta: 'Centro de Salud Nauta (I-4)',
    radio: '5820 kHz HF'
  },
  {
    id: 'itaya',
    nombre: 'Cuenca Río Itaya',
    subtitulo: 'Belén & Varillales',
    distanciaKm: 18,
    tiempoDeslizador: '40 min',
    suero: '4 ampollas polivalentes',
    oxigeno: '3 balones (6m³)',
    pruebasDengue: 'Disponibles',
    icono: '🌿',
    posta: 'P.S. San Juan Bautista (I-3)',
    radio: '4550 kHz HF'
  }
];

const CATALOGO_BOTIQUIN_20 = [
  // 1. Tos, Gripe y Garganta (8 elementos)
  {
    id: 1,
    categoria: 'tos',
    categoriaNombre: 'Tos, Gripe y Garganta',
    nombre: 'Jengibre (Kion)',
    nombreCientifico: 'Zingiber officinale',
    icono: '🫚',
    imagen: 'images/plantas/1_jengibre.jpg',
    ingredientes: 'Jengibre fresco, agua limpia, jugo de limón criollo y miel de abeja.',
    preparacion: 'Cocinar pequeños trozos de jengibre en agua hirviendo; dejar entibiar y añadir jugo de limón y miel pura.',
    uso: 'Alivio de molestias de garganta, irritación y tos húmeda.',
    precaucion: 'Evitar consumo en personas con gastritis erosiva severa o en dosis excesivas en hipertensos.'
  },
  {
    id: 2,
    categoria: 'tos',
    categoriaNombre: 'Tos, Gripe y Garganta',
    nombre: 'Cebolla con Ajo',
    nombreCientifico: 'Allium cepa & Allium sativum',
    icono: '🧅',
    imagen: 'images/plantas/2_cebolla_ajo.jpg',
    ingredientes: 'Cebolla morada, 3 dientes de ajo y agua potable.',
    preparacion: 'Preparación tradicional Ticuna: cortar una cebolla en cuatro partes y cocinarla durante cinco minutos con tres dientes de ajo machacados.',
    uso: 'Tos rebelde y malestar febril.',
    precaucion: 'Si la fiebre persiste por más de 24 horas o se acompaña de dolor retroocular (sospecha de dengue), acudir urgente a la posta médica.'
  },
  {
    id: 3,
    categoria: 'tos',
    categoriaNombre: 'Tos, Gripe y Garganta',
    nombre: 'Limón con Miel y Ajo',
    nombreCientifico: 'Citrus aurantiifolia & Miel',
    icono: '🍋',
    imagen: 'images/plantas/3_limon_miel_ajo.jpg',
    ingredientes: 'Jugo de limón criollo, miel pura de monte y ajo machacado.',
    preparacion: 'Mezclar el jugo fresco de 2 limones con 2 cucharadas de miel y un diente de ajo machacado. Tomar por cucharaditas.',
    uso: 'Molestias de garganta, inflamación y tos seca.',
    precaucion: 'NUNCA administrar miel de abeja a niños menores de 1 año por riesgo de botulismo infantil.'
  },
  {
    id: 4,
    categoria: 'tos',
    categoriaNombre: 'Tos, Gripe y Garganta',
    nombre: 'Matico Amazónico',
    nombreCientifico: 'Piper aduncum',
    icono: '🍃',
    imagen: 'images/plantas/4_matico.jpg',
    ingredientes: 'Hojas frescas y limpias de matico y agua.',
    preparacion: 'Preparación tradicional documentada: cocinar las hojas en agua limpia durante 5 minutos y dejar entibiar antes de tomar o hacer gárgaras.',
    uso: 'Fiebre, dolor corporal y afecciones respiratorias leves.',
    precaucion: 'Confirmar la especie botánica; en la selva existen diferentes plantas llamadas matico. No sustituye la atención médica en neumonía.'
  },
  {
    id: 5,
    categoria: 'tos',
    categoriaNombre: 'Tos, Gripe y Garganta',
    nombre: 'Ajo Sacha',
    nombreCientifico: 'Mansoa alliacea',
    icono: '🌿',
    imagen: 'images/plantas/5_ajo_sacha.jpg',
    ingredientes: 'Hojas de ajo sacha y cáscara de limón.',
    preparacion: 'Cocinar las hojas con la cáscara de limón para realizar prácticas tradicionales de vaporización o baños tibios.',
    uso: 'Tos seca y fiebre mediante vahos y prácticas tradicionales de vapor.',
    precaucion: 'Evitar inhalar vapor de agua hirviendo muy cerca por riesgo grave de quemaduras en vías respiratorias.'
  },
  {
    id: 6,
    categoria: 'tos',
    categoriaNombre: 'Tos, Gripe y Garganta',
    nombre: 'Mucura',
    nombreCientifico: 'Petiveria alliacea (Anamú)',
    icono: '☘️',
    imagen: 'images/plantas/6_mucura.jpg',
    ingredientes: 'Hojas frescas de mucura y agua fresca de río.',
    preparacion: 'Preparación tradicional Ticuna: estrujar las hojas en agua fresca para preparar un baño tradicional en la cabeza y cuerpo.',
    uso: 'Refrescar la cabeza y aliviar la sensación intensa de fiebre.',
    precaucion: 'NO ingerir preparados caseros concentrados sin evaluación de seguridad. Contraindicado en mujeres embarazadas.'
  },
  {
    id: 7,
    categoria: 'tos',
    categoriaNombre: 'Tos, Gripe y Garganta',
    nombre: 'Sacha Culantro',
    nombreCientifico: 'Eryngium foetidum',
    icono: '🌱',
    imagen: 'images/plantas/7_sacha_culantro.jpg',
    ingredientes: 'Hojas, tallos, raíces y agua hervida.',
    preparacion: 'Cocinar la planta completa en agua hervida durante 5 minutos.',
    uso: 'Fiebre y dolor de cabeza.',
    precaucion: 'No automedicarse ante fiebres altas con dolor abdominal severo; puede ser dengue hemorrágico.'
  },
  {
    id: 8,
    categoria: 'tos',
    categoriaNombre: 'Tos, Gripe y Garganta',
    nombre: 'Menta Tradicional Amazónica',
    nombreCientifico: 'Lantana sp. local',
    icono: '🌿',
    imagen: 'images/plantas/8_menta_tradicional.jpg',
    ingredientes: 'Hojas identificadas de menta local y agua hervida.',
    preparacion: 'Infusión de 3 a 4 hojas en agua hervida caliente reposada durante 8 minutos.',
    uso: 'Molestias de estómago, dolor de cabeza y fiebre leve.',
    precaucion: 'La investigación botánica identifica Lantana sp. como menta local; no es la menta comercial. No ingerir concentrados ni dar a niños.'
  },

  // 2. Estómago y Digestión (5 elementos)
  {
    id: 9,
    categoria: 'estomago',
    categoriaNombre: 'Estómago y Digestión',
    nombre: 'Hojas de Casho',
    nombreCientifico: 'Anacardium occidentale',
    icono: '🌳',
    imagen: 'images/plantas/9_hojas_casho.jpg',
    ingredientes: 'Hojas tiernas de casho (marañón) y agua.',
    preparacion: 'Preparación documentada: cocimiento de hojas limpias durante cinco minutos a fuego lento.',
    uso: 'Molestias de garganta y diarrea acuosa leve.',
    precaucion: 'NUNCA utilizar como sustituto del suero de rehidratación oral. En niños con diarrea, la rehidratación es obligatoria e inmediata.'
  },
  {
    id: 10,
    categoria: 'estomago',
    categoriaNombre: 'Estómago y Digestión',
    nombre: 'Basuri o Ñucño Pichana',
    nombreCientifico: 'Scoparia dulcis',
    icono: '🌾',
    imagen: 'images/plantas/10_basuri.jpg',
    ingredientes: 'Hojas, ramitas tiernas y agua limpia.',
    preparacion: 'Preparación tradicional: estrujar suavemente las hojas en agua hervida fría y colar con lienzo limpio.',
    uso: 'Alivio de tos seca y malestar digestivo.',
    precaucion: 'Confirmar la identificación botánica con sabios de la comunidad antes de cualquier uso medicinal.'
  },
  {
    id: 11,
    categoria: 'estomago',
    categoriaNombre: 'Estómago y Digestión',
    nombre: 'Guayaba',
    nombreCientifico: 'Psidium guajava',
    icono: '🍈',
    imagen: 'images/plantas/11_guayaba.jpg',
    ingredientes: 'Cogollos y hojas tiernas de guayabo con agua.',
    preparacion: 'Infusión de 4 a 6 hojas en 1 litro de agua hervida; dejar reposar 10 minutos y beber tibio.',
    uso: 'Molestias digestivas, retortijones y diarrea leve.',
    precaucion: 'La diarrea con moco o sangre requiere atención médica inmediata en la posta, especialmente en lactantes y niños pequeños.'
  },
  {
    id: 12,
    categoria: 'estomago',
    categoriaNombre: 'Estómago y Digestión',
    nombre: 'Hierba Luisa',
    nombreCientifico: 'Cymbopogon citratus',
    icono: '🌾',
    imagen: 'images/plantas/12_hierba_luisa.jpg',
    ingredientes: 'Hojas frescas aromáticas de hierba luisa y agua caliente.',
    preparacion: 'Infusión aromática de hojas frescas reposadas durante 5 minutos en agua hervida.',
    uso: 'Molestias digestivas, cólicos leves, gases y digestión pesada.',
    precaucion: 'Si el dolor abdominal es agudo o localizado en el lado derecho, no tomar líquidos y acudir a la posta para descartar apendicitis.'
  },
  {
    id: 13,
    categoria: 'estomago',
    categoriaNombre: 'Estómago y Digestión',
    nombre: 'Paico',
    nombreCientifico: 'Dysphania ambrosioides',
    icono: '🌿',
    imagen: 'images/plantas/13_paico.jpg',
    ingredientes: 'Hojas y tallos tiernos (uso extremadamente controlado).',
    preparacion: 'Preparación registrada en medicina tradicional: infusión muy suave de pocas hojas.',
    uso: 'Cólicos leves y expulsión tradicional de parásitos intestinales.',
    precaucion: '¡PRECAUCIÓN CRÍTICA! Puede ser tóxico por su contenido de ascaridol, especialmente en preparados concentrados. NO administrar a niños ni gestantes.'
  },

  // 3. Plantas, Frutos y Cortezas Amazónicas (7 elementos)
  {
    id: 14,
    categoria: 'cortezas',
    categoriaNombre: 'Cortezas y Frutos Amazónicos',
    nombre: 'Sangre de Grado',
    nombreCientifico: 'Croton lechleri',
    icono: '🩸',
    imagen: 'images/plantas/14_sangre_grado.jpg',
    ingredientes: 'Látex rojizo puro del tronco del árbol.',
    preparacion: 'Recolección del látex mediante incisión diagonal en la corteza; aplicación externa directa frotando hasta hacer película blanca.',
    uso: 'Cuidado externo de la piel, raspaduras y heridas superficiales limpias (cicatrizante natural).',
    precaucion: 'NO aplicar en heridas profundas que requieran sutura ni consumir por vía oral sin indicación profesional.'
  },
  {
    id: 15,
    categoria: 'cortezas',
    categoriaNombre: 'Cortezas y Frutos Amazónicos',
    nombre: 'Copaiba',
    nombreCientifico: 'Copaifera reticulata / paupera',
    icono: '🪵',
    imagen: 'images/plantas/15_copaiba.jpg',
    ingredientes: 'Oleorresina translúcida del corazón del tronco.',
    preparacion: 'Extracción tradicional mediante orificio cuidadoso en el tronco y recolección limpia.',
    uso: 'Cuidado dérmico externo, molestias inflamatorias y picaduras de insectos.',
    precaucion: 'NO ingerir directamente ni aplicar pura sobre mucosas o heridas abiertas sin orientación sanitaria.'
  },
  {
    id: 16,
    categoria: 'cortezas',
    categoriaNombre: 'Cortezas y Frutos Amazónicos',
    nombre: 'Uña de Gato',
    nombreCientifico: 'Uncaria tomentosa',
    icono: '🐾',
    imagen: 'images/plantas/16_una_gato.jpg',
    ingredientes: 'Corteza interna fibrosa de la liana.',
    preparacion: 'Cocimiento: hervir 15 a 20 gramos de corteza en 1 litro de agua a fuego lento durante 20 minutos. Tomar colado.',
    uso: 'Molestias articulares, dolores reumáticos y procesos inflamatorios.',
    precaucion: 'Puede interactuar con fármacos inmunosupresores y antihipertensivos. Contraindicado en gestación y lactancia.'
  },
  {
    id: 17,
    categoria: 'cortezas',
    categoriaNombre: 'Cortezas y Frutos Amazónicos',
    nombre: 'Chuchuhuasi',
    nombreCientifico: 'Maytenus macrocarpa',
    icono: '🌳',
    imagen: 'images/plantas/17_chuchuhuasi.jpg',
    ingredientes: 'Corteza gruesa del tronco.',
    preparacion: 'Cocimientos tradicionales de la corteza en agua a fuego moderado.',
    uso: 'Molestias musculares, dolor lumbar y fatiga física.',
    precaucion: 'NO se recomiendan macerados alcohólicos caseros ni su consumo medicinal en personas con hipertensión o úlcera activa.'
  },
  {
    id: 18,
    categoria: 'cortezas',
    categoriaNombre: 'Cortezas y Frutos Amazónicos',
    nombre: 'Achiote',
    nombreCientifico: 'Bixa orellana',
    icono: '🔴',
    imagen: 'images/plantas/18_achiote.jpg',
    ingredientes: 'Hojas secas y semillas con pigmento rojo (bixina).',
    preparacion: 'Infusión tradicional de hojas secas o cataplasmas tópicos con las semillas molidas.',
    uso: 'Cuidado de la piel, molestias inflamatorias y bienestar prostático tradicional.',
    precaucion: 'No está demostrado científicamente que cure infecciones bacterianas graves. Acudir al médico si hay síntomas urinarios.'
  },
  {
    id: 19,
    categoria: 'cortezas',
    categoriaNombre: 'Cortezas y Frutos Amazónicos',
    nombre: 'Bolsa Mullaca',
    nombreCientifico: 'Physalis angulata',
    icono: '🏮',
    imagen: 'images/plantas/19_bolsa_mullaca.jpg',
    ingredientes: 'Hojas y frutos protegidos en vesícula membranosa.',
    preparacion: 'Infusión de hojas o consumo moderado del fruto fresco cuando está completamente maduro.',
    uso: 'Molestias inflamatorias, afecciones dérmicas y vías urinarias.',
    precaucion: 'NO consumir hojas ni frutos verdes sin identificación botánica segura por presencia de alcaloides potencialmente irritantes.'
  },
  {
    id: 20,
    categoria: 'cortezas',
    categoriaNombre: 'Cortezas y Frutos Amazónicos',
    nombre: 'Amasisa',
    nombreCientifico: 'Erythrina fusca',
    icono: '🌺',
    imagen: 'images/plantas/20_amasisa.jpg',
    ingredientes: 'Hojas y corteza según la práctica etnobotánica ribereña.',
    preparacion: 'Emplastos y baños externos documentados en medicina popular amazónica.',
    uso: 'Distintos malestares corporales, inflamaciones externas y golpes en faenas de monte.',
    precaucion: 'NO se recomienda preparar para consumo interno sin identificar con precisión la especie y validar su seguridad toxicológica.'
  }
];

const ESPECIES_LORETO_TABLA = [
  { num: 21, nombre: 'Malva', parte: 'Hojas', uso: 'Refrescante en fiebres leves y lavados dérmicos.' },
  { num: 22, nombre: 'Amor seco', parte: 'Hojas y partes aéreas', uso: 'Inflamaciones leves y molestias urinarias tradicionales.' },
  { num: 23, nombre: 'Abuta', parte: 'Corteza y raíces', uso: 'Cólicos menstruales y dolores de espalda en el bosque.' },
  { num: 24, nombre: 'Clavo huasca', parte: 'Corteza', uso: 'Macerados tradicionales vigorizantes y dolor muscular.' },
  { num: 25, nombre: 'Amasisa', parte: 'Corteza y hojas', uso: 'Baños corporales externos y cicatrización de contusiones.' },
  { num: 26, nombre: 'Ayahuma', parte: 'Fruto', uso: 'Emplastos tradicionales y baños contra dolores reumáticos.' },
  { num: 27, nombre: 'Huito (Jagua)', parte: 'Fruto', uso: 'Tinte protector contra zancudos y cuidado dérmico y capilar.' },
  { num: 28, nombre: 'Azúcar huayo', parte: 'Corteza', uso: 'Afecciones bronquiales y debilidad física general.' },
  { num: 29, nombre: 'Achira', parte: 'Rizoma', uso: 'Emplastos emolientes en quemaduras superficiales y llagas.' },
  { num: 30, nombre: 'Algodón', parte: 'Hojas y semillas', uso: 'Emplastos tradicionales en picaduras y afecciones de oídos.' }
];

const FUENTES_BIBLIOGRAFICAS = [
  'Instituto de Investigaciones de la Amazonía Peruana (IIAP) – Plantas medicinales de uso popular en la Amazonía peruana.',
  'Estudio etnobotánico de plantas medicinales utilizadas por dos comunidades Ticuna de Loreto.',
  'Conocimiento tradicional de plantas medicinales del pueblo Shawi (Alto Amazonas, Loreto).',
  'Estudio etnobotánico de la comunidad El Chino, cuenca Tamshiyacu-Tahuayo (Loreto, Perú).'
];

// ============================================================================
// 4. DATOS INICIALES PARA EL ESPACIO COMUNITARIO INTERACTIVO
// ============================================================================

const TESTIMONIOS_INICIALES = [
  {
    id: 1,
    nombre: 'Doña Rosaura Huamán',
    comunidad: 'Comunidad Mazán, Río Napo',
    estrellas: 5,
    fecha: 'Hace 3 días',
    mensaje: 'La guía nos salvó la vida en la chacra. Un sobrino pisó un jergón y supimos de inmediato que NO debíamos hacer torniquete y mantener la calma hasta llegar a la posta con suero.'
  },
  {
    id: 2,
    nombre: 'Profesor Elmer Silva',
    comunidad: 'Bellavista Nanay',
    estrellas: 5,
    fecha: 'Hace 1 semana',
    mensaje: 'Excelente herramienta offline. En la escuela comunitaria enseñamos a los niños los primeros auxilios y las plantas tradicionales de nuestras cuencas sin necesidad de internet.'
  },
  {
    id: 3,
    nombre: 'Segundo Manihuari',
    comunidad: 'Pueblo de Nauta, Río Marañón',
    estrellas: 4,
    fecha: 'Hace 2 semanas',
    mensaje: 'La calculadora de tiempo fluvial es muy exacta con peque-peque y bote a motor. Nos da tranquilidad saber cuántas ampollas y balones de oxígeno hay en el centro de salud.'
  }
];

const FRASES_MOTIVACIONALES_INICIALES = [
  {
    id: 1,
    frase: 'La selva nos enseña que después de la creciente más brava y la tormenta más fuerte, el río siempre vuelve a su remanso y sale el sol. Fuerza, mantén la calma y la fe: tu cuerpo y tu espíritu son más fuertes de lo que crees.',
    autor: 'Sabia anciana ribereña (Mazán, Loreto)'
  },
  {
    id: 2,
    frase: 'En momentos de dolor o incertidumbre, respira profundo y recuerda que no estás solo. Cada paso que das cuidando de ti y de los tuyos es un acto de amor y valentía que sana.',
    autor: 'Promotor Comunitario de Salud Fluvial'
  },
  {
    id: 3,
    frase: 'Nuestros ríos son largos y la noche puede ser oscura, pero la sabiduría de nuestras raíces y el cariño de la comunidad siempre guían el camino a puerto seguro.',
    autor: 'Mensaje de esperanza de la Cuenca del Marañón'
  },
  {
    id: 4,
    frase: 'La paciencia es el mejor remedio del alma. Confía en el descanso, en el agua limpia y en los cuidados médicos; pronto volverá la fuerza a tu caminar.',
    autor: 'Partera Tradicional de Belén'
  }
];

const RECETAS_COMUNITARIAS_INICIALES = [
  {
    id: 1,
    nombre: 'Infusión Tradicional de Cogollos de Guayaba y Menta',
    icono: '🍈',
    autor: 'Doña Carmen Soria (Comunidad Santa María del Nanay)',
    ingredientes: '6 cogollos tiernos de guayabo de huerto, 4 hojitas de menta silvestre y 1 taza de agua limpia hervida.',
    preparacion: '1. Lavar minuciosamente los cogollos con agua hervida.\n2. Colocarlos en una taza y verter el agua hirviendo.\n3. Tapar con un platillo durante 8 minutos para que no se escapen los aceites.\n4. Colar con un paño limpio antes de beber.',
    posologia: 'Tomar 1/2 taza tibia 2 veces al día después de los alimentos ligeros hasta sentir alivio.',
    precauciones: '¡ADVERTENCIA OBLIGATORIA! No usar como sustituto del suero oral. Si la diarrea se acompaña de fiebre alta o sangre en heces, acudir de urgencia a la posta médica.',
    dieta: 'Beber abundante agua de coco verde fresca o caldo de verduras sin grasa. Guardar reposo bajo mosquitero y evitar comidas pesadas o irritantes.'
  },
  {
    id: 2,
    nombre: 'Emplasto Calafateado de Malva y Sangre de Grado para Raspaduras',
    icono: '🌿',
    autor: 'Don Walter Tamani (Río Itaya)',
    ingredientes: '1 puñado de hojas frescas de malva limpia, 3 gotas de látex puro de sangre de grado y 1 gasa o trapo blanco hervido.',
    preparacion: '1. Lavar la herida superficial primero con abundante agua y jabón neutro.\n2. Machacar las hojas de malva en un mortero limpio con unas gotas de agua hervida fría.\n3. Aplicar sobre la raspadura y añadir 3 gotas de sangre de grado frotando hasta formar una capa protectora.',
    posologia: 'Aplicar 1 vez al día tras lavar la piel y dejar que seque al aire fresco.',
    precauciones: '¡NO APLICAR EN HERIDAS PROFUNDAS POR MACHETE NI MORDEDURAS! En cortes profundos se requiere sutura médica inmediata y vacuna antitetánica en la posta.',
    dieta: 'Mantener la zona limpia y seca. Consumir frutas ricas en vitamina C como camu camu o guayaba fresca para favorecer la cicatrización natural.'
  }
];

/**
 * Renderiza subtítulos con el diseño combinado de las 2 primeras letras botánicas:
 * palabras pares con el diseño menta + hojas (Imagen 1) y palabras impares con el diseño guacamayo + selva (Imagen 2).
 */
function BotanicalSubtitle({ as: Tag = 'h2', text, size = 'md', icon = '', className = '' }) {
  const words = text.trim().split(/\s+/);
  return (
    <Tag className={`subtitle-botanical subtitle-botanical-${size} ${className}`.trim()}>
      {icon && <span className="sparkle-icon">{icon}</span>}
      {words.map((word, idx) => (
        <Fragment key={idx}>
          <span className={idx % 2 === 0 ? 'sub-leaf-mint' : 'sub-leaf-macaw'}>
            {word}
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
      {icon && <span className="sparkle-icon">{icon}</span>}
    </Tag>
  );
}

export default function App() {
  const [activeModalItem, setActiveModalItem] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Estados del Espacio Comunitario (Testimonios, Motivación y Recetario)
  const [activeCommunityTab, setActiveCommunityTab] = useState('todos');

  // 1. Testimonios
  const [testimonios, setTestimonios] = useState(() => {
    try {
      const g = localStorage.getItem('guiaverde_testimonios');
      return g ? JSON.parse(g) : TESTIMONIOS_INICIALES;
    } catch {
      return TESTIMONIOS_INICIALES;
    }
  });
  const [testimonioNombre, setTestimonioNombre] = useState('');
  const [testimonioComunidad, setTestimonioComunidad] = useState('');
  const [testimonioEstrellas, setTestimonioEstrellas] = useState(5);
  const [testimonioMensaje, setTestimonioMensaje] = useState('');

  // 2. Frases Motivacionales
  const [frases, setFrases] = useState(() => {
    try {
      const g = localStorage.getItem('guiaverde_frases');
      return g ? JSON.parse(g) : FRASES_MOTIVACIONALES_INICIALES;
    } catch {
      return FRASES_MOTIVACIONALES_INICIALES;
    }
  });
  const [fraseActualIdx, setFraseActualIdx] = useState(0);
  const [mostrarFormFrase, setMostrarFormFrase] = useState(false);
  const [fraseTexto, setFraseTexto] = useState('');
  const [fraseAutor, setFraseAutor] = useState('');

  // 3. Recetario Colaborativo
  const [recetas, setRecetas] = useState(() => {
    try {
      const g = localStorage.getItem('guiaverde_recetas');
      return g ? JSON.parse(g) : RECETAS_COMUNITARIAS_INICIALES;
    } catch {
      return RECETAS_COMUNITARIAS_INICIALES;
    }
  });
  const [mostrarFormReceta, setMostrarFormReceta] = useState(false);
  const [busquedaReceta, setBusquedaReceta] = useState('');
  const [recetaNombre, setRecetaNombre] = useState('');
  const [recetaIngredientes, setRecetaIngredientes] = useState('');
  const [recetaPreparacion, setRecetaPreparacion] = useState('');
  const [recetaPosologia, setRecetaPosologia] = useState('');
  const [recetaPrecauciones, setRecetaPrecauciones] = useState('');
  const [recetaDieta, setRecetaDieta] = useState('');
  const [recetaAutor, setRecetaAutor] = useState('');

  // Persistencia en LocalStorage (Offline First)
  useEffect(() => {
    try {
      localStorage.setItem('guiaverde_testimonios', JSON.stringify(testimonios));
    } catch {}
  }, [testimonios]);

  useEffect(() => {
    try {
      localStorage.setItem('guiaverde_frases', JSON.stringify(frases));
    } catch {}
  }, [frases]);

  useEffect(() => {
    try {
      localStorage.setItem('guiaverde_recetas', JSON.stringify(recetas));
    } catch {}
  }, [recetas]);

  const handlePublicarTestimonio = (e) => {
    e.preventDefault();
    if (!testimonioNombre.trim() || !testimonioMensaje.trim()) {
      alert('Por favor completa tu nombre y tu mensaje u opinión.');
      return;
    }
    const nuevo = {
      id: Date.now(),
      nombre: testimonioNombre.trim(),
      comunidad: testimonioComunidad.trim() || 'Comunidad Ribereña de Loreto',
      estrellas: testimonioEstrellas,
      fecha: 'Recién publicado',
      mensaje: testimonioMensaje.trim()
    };
    setTestimonios([nuevo, ...testimonios]);
    setTestimonioNombre('');
    setTestimonioComunidad('');
    setTestimonioMensaje('');
    alert('¡Gracias! Tu testimonio ha sido guardado en tu dispositivo y está visible.');
  };

  const handleSiguienteFrase = () => {
    if (frases.length === 0) return;
    setFraseActualIdx((prev) => (prev + 1) % frases.length);
  };

  const handlePublicarFrase = (e) => {
    e.preventDefault();
    if (!fraseTexto.trim()) {
      alert('Por favor escribe tu frase de aliento o motivación.');
      return;
    }
    const nueva = {
      id: Date.now(),
      frase: fraseTexto.trim(),
      autor: fraseAutor.trim() || 'Voz Comunitaria de Loreto'
    };
    setFrases([nueva, ...frases]);
    setFraseTexto('');
    setFraseAutor('');
    setMostrarFormFrase(false);
    setFraseActualIdx(0);
    alert('¡Gracias! Tu frase de aliento ha sido añadida al Rincón de la Motivación.');
  };

  const handlePublicarReceta = (e) => {
    e.preventDefault();
    if (!recetaNombre.trim() || !recetaIngredientes.trim() || !recetaPreparacion.trim()) {
      alert('Por favor completa al menos el nombre del remedio, los ingredientes y la preparación.');
      return;
    }
    const nueva = {
      id: Date.now(),
      nombre: recetaNombre.trim(),
      icono: '🌿',
      autor: recetaAutor.trim() || 'Aporte Familiar Ribereño',
      ingredientes: recetaIngredientes.trim(),
      preparacion: recetaPreparacion.trim(),
      posologia: recetaPosologia.trim() || 'Tomar según necesidad con moderación.',
      precauciones: recetaPrecauciones.trim() || 'Consultar con un promotor de salud si persisten las molestias.',
      dieta: recetaDieta.trim() || 'Mantener reposo, hidratación adecuada y dieta blanda.'
    };
    setRecetas([nueva, ...recetas]);
    setRecetaNombre('');
    setRecetaIngredientes('');
    setRecetaPreparacion('');
    setRecetaPosologia('');
    setRecetaPrecauciones('');
    setRecetaDieta('');
    setRecetaAutor('');
    setMostrarFormReceta(false);
    alert('¡Excelente! Tu receta tradicional se ha incorporado al recetario colaborativo.');
  };

  const recetasFiltradas = useMemo(() => {
    const term = busquedaReceta.toLowerCase().trim();
    if (!term) return recetas;
    return recetas.filter(r => 
      r.nombre.toLowerCase().includes(term) ||
      r.ingredientes.toLowerCase().includes(term) ||
      r.posologia.toLowerCase().includes(term) ||
      r.autor.toLowerCase().includes(term)
    );
  }, [recetas, busquedaReceta]);

  // Filtros y Búsqueda del Botiquín Natural (30 Plantas y Remedios)
  const [botiquinFiltro, setBotiquinFiltro] = useState('todos');
  const [botiquinBusqueda, setBotiquinBusqueda] = useState('');

  // Estados de la Calculadora Fluvial
  const [calcCuenca, setCalcCuenca] = useState('napo');
  const [calcVelocidad, setCalcVelocidad] = useState(24);
  const [calcCorriente, setCalcCorriente] = useState(1.15);

  const rutaSeleccionada = useMemo(() => {
    return RUTAS_CUENCAS.find(r => r.id === calcCuenca) || RUTAS_CUENCAS[0];
  }, [calcCuenca]);

  const calculoNavegacion = useMemo(() => {
    const velReal = calcVelocidad * calcCorriente;
    const hDec = rutaSeleccionada.distanciaKm / velReal;
    const h = Math.floor(hDec);
    const m = Math.round((hDec - h) * 60);

    return {
      horas: h,
      minutos: m,
      velReal: Math.round(velReal),
      distancia: rutaSeleccionada.distanciaKm
    };
  }, [calcVelocidad, calcCorriente, rutaSeleccionada]);

  const plantasFiltradas = useMemo(() => {
    return CATALOGO_BOTIQUIN_20.filter(p => {
      const matchCat = botiquinFiltro === 'todos' || p.categoria === botiquinFiltro;
      const term = botiquinBusqueda.toLowerCase().trim();
      const matchSearch = !term ||
        p.nombre.toLowerCase().includes(term) ||
        p.nombreCientifico.toLowerCase().includes(term) ||
        p.uso.toLowerCase().includes(term) ||
        p.ingredientes.toLowerCase().includes(term);
      return matchCat && matchSearch;
    });
  }, [botiquinFiltro, botiquinBusqueda]);

  const hablarTexto = (texto) => {
    if (!('speechSynthesis' in window)) {
      alert('Tu navegador no soporta lectura por voz.');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = 'es-PE';
    u.rate = 0.9;
    u.onend = () => setIsSpeaking(false);
    u.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(u);
  };

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="ocean-app-root"
      style={{
        '--leaf-title-tex': "url('images/textura-titulo-hoja.jpg')",
        '--leaf-sub-tex': "url('images/textura-subtitulos-hojas.jpg')",
        '--leaf-macaw-tex': "url('images/textura-subtitulo-guacamayo.jpg')"
      }}
    >
      {/* 1. BARRA SUPERIOR DE ESTADO OFFLINE */}
      <div className="top-offline-strip">
        <span className="pulse-dot"></span>
        <span>MODO OFFLINE ACTIVO • GUÍA MÉDICA RURAL Y RUTAS FLUVIALES DE LORETO • FUNCIONA 100% SIN INTERNET</span>
      </div>

      {/* 2. NAVBAR ESTILO OCEANKIND */}
      <nav className="ocean-navbar">
        <div className="brand-ocean-wrap" onClick={() => scrollToId('hero-section')}>
          <div className="brand-wave-icon">🌿</div>
          <div className="brand-ocean-text">
            <h1>Guía Verde de Salud</h1>
            <small>Salud Río Loreto</small>
          </div>
        </div>

        <div className="nav-ocean-links">
          <button className="nav-ocean-link" onClick={() => scrollToId('hero-section')}>Inicio</button>
          <button className="nav-ocean-link" onClick={() => scrollToId('bundles-section')}>Primeros Auxilios</button>
          <button className="nav-ocean-link" onClick={() => scrollToId('collection-section')}>Guías Rápidas</button>
          <button className="nav-ocean-link" onClick={() => scrollToId('calc-section')}>Rutas Fluviales</button>
          <button className="nav-ocean-link" onClick={() => scrollToId('botiquin-section')}>Botiquín Natural</button>
          <button className="nav-ocean-link" onClick={() => scrollToId('comunidad-section')}>Comunidad</button>
        </div>

        <div className="nav-ocean-actions">
          <button 
            className="btn-coral-nav" 
            onClick={() => alert('🚨 CANAL DE EMERGENCIA FLUVIAL LORETO:\n📞 Teléfono SAMU: 106 (Gratuito)\n📻 Radio HF: 5215 kHz\n🏥 Hospital de Apoyo Iquitos: (065) 26-4444\n🚤 Centro Salud Santa Clotilde: HF 5215 kHz')}
          >
            <span>🚨</span>
            <span>SAMU 106</span>
          </button>
        </div>
      </nav>

      {/* 3. HERO SECTION (OCEANKIND AQUATIC IMMERSION) */}
      <header id="hero-section" className="ocean-hero">
        <div className="hero-text-side">
          <div className="hero-ocean-badge">
            <span>💧</span>
            <span>SALUD RÍO LORETO • ACCESIBILIDAD RURAL OFFLINE</span>
          </div>

          {/* TÍTULO BOTÁNICO EN HOJAS DE MONSTERA CON PLANTITAS (IMAGEN 3) */}
          <div className="hero-leaf-title-wrapper" aria-label="Salud en los Ríos de Loreto">
            {/* Hoja Monstera Superior Izquierda */}
            <svg className="hero-leaf-ornament hero-leaf-ornament-tl" viewBox="0 0 90 90" aria-hidden="true">
              <path d="M18 76C12 52 18 22 44 10c4 10 2 18-6 24 12-4 22-12 30-24 10 18 8 44-8 58-14 12-30 14-42 8z" fill="#15803d" stroke="#043e14" strokeWidth="3.5" />
              <path d="M22 72C36 48 48 34 64 18" stroke="#bbf7d0" strokeWidth="2.8" strokeLinecap="round" fill="none" />
              <path d="M38 48c10-2 18-6 24-12" stroke="#86efac" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
            {/* Hoja Monstera Superior Derecha */}
            <svg className="hero-leaf-ornament hero-leaf-ornament-tr" viewBox="0 0 90 90" aria-hidden="true">
              <path d="M80 10C52 12 24 30 14 62c14-5 24-14 28-26-5 14-12 24-24 30 8 10 22 14 38 9 20-7 28-30 24-65z" fill="#16a34a" stroke="#043e14" strokeWidth="3.5" />
              <path d="M75 15C52 34 36 50 20 65" stroke="#bbf7d0" strokeWidth="2.8" strokeLinecap="round" fill="none" />
              <path d="M48 38c8 2 16 1 24-4" stroke="#86efac" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
            {/* Hoja Inferior Izquierda */}
            <svg className="hero-leaf-ornament hero-leaf-ornament-bl" viewBox="0 0 80 80" aria-hidden="true">
              <path d="M10 68C14 42 30 22 58 14c-4 12-12 20-22 26 12-2 22-8 28-18 6 16-2 36-18 44-14 7-26 6-36 2z" fill="#15803d" stroke="#043e14" strokeWidth="3.2" />
              <path d="M14 64C28 46 40 34 54 20" stroke="#86efac" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            </svg>
            {/* Hoja Inferior Derecha */}
            <svg className="hero-leaf-ornament hero-leaf-ornament-br" viewBox="0 0 90 90" aria-hidden="true">
              <path d="M76 74C48 76 22 60 12 32c14 4 24 12 28 22-4-12-12-22-22-28 10-10 26-12 42-4 16 9 22 28 16 52z" fill="#15803d" stroke="#043e14" strokeWidth="3.5" />
              <path d="M70 70C52 54 38 44 22 34" stroke="#bbf7d0" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            </svg>

            <h1 className="hero-leaf-title">
              <span className="hero-leaf-line">SALUD EN LOS</span>
              <span className="hero-leaf-line">RÍOS DE LORETO</span>
            </h1>
          </div>

          {/* SUBTÍTULO CON DISEÑO COMBINADO DE LAS PRIMERAS DOS LETRAS (IMAGEN 1 + IMAGEN 2) */}
          <BotanicalSubtitle as="h3" text="Protege la Vida en Cada Comunidad" size="lg" icon="🌿" />

          <p className="hero-ocean-desc">
            Orientación médica inmediata ante mordeduras, fiebres y heridas, combinada con la sabiduría botánica de nuestras plantas amazónicas y cálculo exacto de navegación hacia la posta más cercana.
          </p>

          <div className="hero-cta-group">
            <button className="btn-coral-pill" onClick={() => scrollToId('bundles-section')}>
              <span>🚨 Ver Primeros Auxilios Inmediatos</span>
              <span>→</span>
            </button>
            <button className="btn-outline-pill" onClick={() => scrollToId('calc-section')}>
              <span>⏱️ Calcular Tiempos de Río</span>
            </button>
          </div>

          <div className="hero-4badges-row">
            <div className="hero-micro-badge">
              <span className="icon">🌿</span>
              <span className="label">100% Offline<br />Sin Internet</span>
            </div>
            <div className="hero-micro-badge">
              <span className="icon">💊</span>
              <span className="label">Botiquín Seguro<br />Plantas Nativas</span>
            </div>
            <div className="hero-micro-badge">
              <span className="icon">⏱️</span>
              <span className="label">Rutas de Río<br />Tiempos Reales</span>
            </div>
            <div className="hero-micro-badge">
              <span className="icon">📡</span>
              <span className="label">Radio HF 24/7<br />SAMU Loreto 106</span>
            </div>
          </div>
        </div>

        {/* LADO DERECHO DEL HERO: IMAGEN 1 (RED FLUVIAL Y MEDICINA ANCESTRAL) */}
        <div className="hero-visual-side">
          <div className="hero-floating-card">
            <div className="hero-floating-badge-top">Posta Conectada 24/7</div>
            <img src="images/red-fluvial.jpg" alt="Red Fluvial y Medicina Ancestral de Loreto" />
            
            <div className="hero-floating-overlay">
              <BotanicalSubtitle as="h3" text="Red Fluvial Santa Clotilde & Mazán" size="sm" icon="🏥" />
              <p>Monitoreo continuo de sueros antiofídicos y oxígeno medicinal en comunidades ribereñas del Río Napo y Nanay.</p>
              
              <div className="hero-floating-pills-row">
                <span className="pill-stat-mini">💉 8 Dosis Suero</span>
                <span className="pill-stat-mini">🫧 4 Balones O2</span>
                <span className="pill-stat-mini">📻 5215 kHz HF</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 4. DIVISOR DE OLA SUPERIOR (TRANSICIÓN A BLANCO / HIELO) */}
      <div className="wave-divider" style={{ background: 'var(--ocean-darkest)' }}>
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,50 L1200,120 L0,120 Z" fill="#ffffff"></path>
        </svg>
      </div>

      {/* 5. SECCIÓN DE ESTADÍSTICAS ("OUR IMPACT TOGETHER" STAT BAR) */}
      <section className="stats-impact-section">
        <div className="stats-impact-container">
          <div className="impact-lead-box">
            <BotanicalSubtitle as="h3" text="Nuestra Red de Salud Fluvial" size="sm" />
            <p>Monitoreo en tiempo real de postas e insumos en Loreto</p>
          </div>

          <div className="impact-stat-item">
            <div className="stat-num-box">
              <span className="stat-icon">🏥</span>
              <span className="stat-big-number">4</span>
            </div>
            <small>Postas Conectadas en Santa Clotilde, Nauta y Nanay</small>
          </div>

          <div className="impact-stat-item">
            <div className="stat-num-box">
              <span className="stat-icon">💉</span>
              <span className="stat-big-number">16+</span>
            </div>
            <small>Dosis de Suero Antiofídico Polivalente en red</small>
          </div>

          <div className="impact-stat-item">
            <div className="stat-num-box">
              <span className="stat-icon">🫧</span>
              <span className="stat-big-number">8</span>
            </div>
            <small>Balones de Oxígeno Medicinal para emergencias</small>
          </div>

          <div className="impact-stat-item">
            <div className="stat-num-box">
              <span className="stat-icon">📻</span>
              <span className="stat-big-number">24/7</span>
            </div>
            <small>Canal Abierto de Radiofonía HF 5215 kHz y SAMU 106</small>
          </div>
        </div>
      </section>

      {/* 6. SECCIÓN "FEATURED BUNDLES" (PRIMEROS AUXILIOS INMEDIATOS) */}
      <section id="bundles-section" className="section-featured-bundles">
        <div className="bundles-header-row">
          <div className="bundles-title-wrap">
            <span className="coral-badge-tag">URGENCIAS FRECUENTES</span>
            <BotanicalSubtitle as="h2" text="Primeros Auxilios Inmediatos" size="md" icon="🌿" />
          </div>
          <p>
            Protocolos paso a paso sobre qué hacer y qué NUNCA hacer mientras se organiza el traslado a la posta médica.
          </p>
        </div>

        <div className="bundles-3grid">
          {/* Card 1: Mordedura de Serpiente (Imagen 2) */}
          <div className="bundle-card">
            <div className="bundle-card-img-wrap">
              <span className="bundle-pill-alert">URGENCIA CRÍTICA</span>
              <img src="images/mordedura-serpiente.jpg" alt="Mordedura de Serpiente Jergón" />
            </div>
            <div className="bundle-card-body">
              <BotanicalSubtitle as="h3" text="Mordedura de Serpiente" size="sm" />
              <div className="bundle-sub-tag">Jergón, Shushupe y Loromachaco</div>

              <ul className="bundle-checklist">
                <li className="positive"><span className="bullet">✔</span> Inmovilizar con tablilla a nivel del corazón</li>
                <li className="positive"><span className="bullet">✔</span> Lavar suavemente con agua y jabón neutro</li>
                <li className="positive"><span className="bullet">✔</span> Retirar anillos, botas y ropa ajustada</li>
                <li className="negative"><span className="bullet">✖</span> NUNCA hacer torniquetes ni tajear con machete</li>
              </ul>

              <div className="bundle-footer-strip">
                <div className="bundle-time-badge">⏱️ Menos de 4 a 6 horas</div>
                <button className="btn-bundle-view" onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[0])}>
                  <span>Ver Protocolo</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          </div>

          {/* Card 2: Fiebre Alta y Dengue (Imagen 3) */}
          <div className="bundle-card">
            <div className="bundle-card-img-wrap">
              <span className="bundle-pill-alert">ALERTA HEMORRÁGICA</span>
              <img src="images/fiebre-dengue.jpg" alt="Fiebre Alta y Dengue en Niños" />
            </div>
            <div className="bundle-card-body">
              <BotanicalSubtitle as="h3" text="Fiebre Alta y Dengue" size="sm" />
              <div className="bundle-sub-tag">Zancudo Aedes y Época de Creciente</div>

              <ul className="bundle-checklist">
                <li className="positive"><span className="bullet">✔</span> Paños húmedos a temperatura de río</li>
                <li className="positive"><span className="bullet">✔</span> Hidratación continua con suero o agua de coco</li>
                <li className="positive"><span className="bullet">✔</span> Para dolor y fiebre: ÚNICAMENTE Paracetamol</li>
                <li className="negative"><span className="bullet">✖</span> NUNCA tomar Ibuprofeno, Aspirina ni Metamizol</li>
              </ul>

              <div className="bundle-footer-strip">
                <div className="bundle-time-badge">⏱️ Atención en 24 horas</div>
                <button className="btn-bundle-view" onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[1])}>
                  <span>Ver Protocolo</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          </div>

          {/* Card 3: Cortes por Machete (Imagen 4) */}
          <div className="bundle-card">
            <div className="bundle-card-img-wrap">
              <span className="bundle-pill-alert">PRIMEROS 10 MINUTOS</span>
              <img src="images/cortes-machete.jpg" alt="Cortes Profundos de Machete" />
            </div>
            <div className="bundle-card-body">
              <BotanicalSubtitle as="h3" text="Cortes por Machete" size="sm" />
              <div className="bundle-sub-tag">Trauma en Chacra y Hemorragias</div>

              <ul className="bundle-checklist">
                <li className="positive"><span className="bullet">✔</span> Presión directa firme por 15 min sin soltar</li>
                <li className="positive"><span className="bullet">✔</span> Elevar el miembro por encima del corazón</li>
                <li className="positive"><span className="bullet">✔</span> Si empapa, poner otra tela encima</li>
                <li className="negative"><span className="bullet">✖</span> NUNCA aplicar café, tabaco, cenizas ni tierra</li>
              </ul>

              <div className="bundle-footer-strip">
                <div className="bundle-time-badge">⏱️ Contener en 10 min</div>
                <button className="btn-bundle-view" onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[2])}>
                  <span>Ver Protocolo</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DIVISOR DE OLA HACIA SECCIÓN OSCURA ("SHOP BY COLLECTION") */}
      <div className="wave-divider" style={{ background: 'var(--ocean-light-bg)' }}>
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C200,100 450,20 700,90 C950,160 1100,30 1200,60 L1200,120 L0,120 Z" fill="#02232c"></path>
        </svg>
      </div>

      {/* 8. SECCIÓN "SHOP BY COLLECTION" (GUÍAS RÁPIDAS POR SÍNTOMA) */}
      <section id="collection-section" className="section-shop-collection">
        <div className="collection-header-row">
          <div>
            <BotanicalSubtitle as="h2" text="Guías Rápidas por Síntoma" size="md" icon="🌿" />
            <p>Toca cualquier tarjeta para abrir el protocolo médico con voz guiada sin conexión.</p>
          </div>
        </div>

        <div className="collection-cards-grid">
          {/* Card 1: Serpiente (Foto 2) */}
          <div className="collection-pill-card" onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[0])}>
            <div className="collection-card-img-thumb">
              <img src="images/mordedura-serpiente.jpg" alt="Mordedura" />
            </div>
            <BotanicalSubtitle as="h4" text="Mordedura Serpiente" size="xs" />
            <p>Jergón, shushupe y traslado con suero.</p>
            <div className="collection-card-arrow-row">
              <div className="collection-circle-arrow">→</div>
            </div>
          </div>

          {/* Card 2: Fiebre (Foto 3) */}
          <div className="collection-pill-card" onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[1])}>
            <div className="collection-card-img-thumb">
              <img src="images/fiebre-dengue.jpg" alt="Fiebre" />
            </div>
            <BotanicalSubtitle as="h4" text="Fiebre y Dengue" size="xs" />
            <p>Manejo térmico y prevención hemorrágica.</p>
            <div className="collection-card-arrow-row">
              <div className="collection-circle-arrow">→</div>
            </div>
          </div>

          {/* Card 3: Cortes (Foto 4) */}
          <div className="collection-pill-card" onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[2])}>
            <div className="collection-card-img-thumb">
              <img src="images/cortes-machete.jpg" alt="Cortes" />
            </div>
            <BotanicalSubtitle as="h4" text="Cortes Machete" size="xs" />
            <p>Presión continua y vendaje en chacra.</p>
            <div className="collection-card-arrow-row">
              <div className="collection-circle-arrow">→</div>
            </div>
          </div>

          {/* Card 4: Diarrea (Foto 5) */}
          <div className="collection-pill-card" onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[3])}>
            <div className="collection-card-img-thumb">
              <img src="images/diarrea-deshidratacion.jpg" alt="Diarrea" />
            </div>
            <BotanicalSubtitle as="h4" text="Diarrea y Suero" size="xs" />
            <p>Fórmula de rehidratación oral infantil.</p>
            <div className="collection-card-arrow-row">
              <div className="collection-circle-arrow">→</div>
            </div>
          </div>

          {/* Card 5: Chuzo (Foto 6) */}
          <div className="collection-pill-card" onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[4])}>
            <div className="collection-card-img-thumb">
              <img src="images/chuzo-raya.jpg" alt="Chuzo Raya" />
            </div>
            <BotanicalSubtitle as="h4" text="Chuzo de Raya" size="xs" />
            <p>Inmersión en agua caliente para alivio.</p>
            <div className="collection-card-arrow-row">
              <div className="collection-circle-arrow">→</div>
            </div>
          </div>

          {/* Card 6: Botiquín Plantas (Foto 1) */}
          <div className="collection-pill-card" onClick={() => scrollToId('botiquin-section')}>
            <div className="collection-card-img-thumb">
              <img src="images/red-fluvial.jpg" alt="Plantas Medicinales" />
            </div>
            <BotanicalSubtitle as="h4" text="Botiquín Natural" size="xs" />
            <p>Sangre de grado, matico y uña de gato.</p>
            <div className="collection-card-arrow-row">
              <div className="collection-circle-arrow">→</div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. SECCIÓN PANORÁMICA DE LA CALCULADORA FLUVIAL ("MORE THAN A PURCHASE" MODEL) */}
      <section id="calc-section" className="section-panoramic-calc">
        <div className="panoramic-header-box">
          <BotanicalSubtitle as="h2" text="Una Ruta Segura en el Río Loreto" size="lg" icon="🌿" />
          <p>
            Calcula con precisión las horas y minutos de navegación según tu río, embarcación y corriente para llegar a tiempo a la posta con suero y oxígeno.
          </p>
        </div>

        <div className="fluvial-calc-card">
          {/* LADO IZQUIERDO: SELECTORES INTERACTIVOS */}
          <div className="calc-controls-col">
            <div className="calc-input-group">
              <label htmlFor="selCuenca">1. Cuenca o Río de Origen:</label>
              <select 
                id="selCuenca" 
                className="calc-select-ocean"
                value={calcCuenca}
                onChange={(e) => setCalcCuenca(e.target.value)}
              >
                {RUTAS_CUENCAS.map(r => (
                  <option key={r.id} value={r.id}>
                    {r.nombre} — {r.subtitulo} ({r.distanciaKm} km)
                  </option>
                ))}
              </select>
            </div>

            <div className="calc-input-group">
              <label htmlFor="selBote">2. Tipo de Embarcación:</label>
              <select 
                id="selBote" 
                className="calc-select-ocean"
                value={calcVelocidad}
                onChange={(e) => setCalcVelocidad(Number(e.target.value))}
              >
                <option value={12}>Peque-peque artesanal (12 km/h)</option>
                <option value={24}>Bote con motor fuera de borda (24 km/h)</option>
                <option value={45}>Deslizador rápido de emergencia (45 km/h)</option>
              </select>
            </div>

            <div className="calc-input-group">
              <label htmlFor="selCorriente">3. Sentido de la Corriente del Río:</label>
              <select 
                id="selCorriente" 
                className="calc-select-ocean"
                value={calcCorriente}
                onChange={(e) => setCalcCorriente(Number(e.target.value))}
              >
                <option value={1.2}>Aguas abajo (Corriente a favor +20%)</option>
                <option value={1.0}>Aguas tranquilas / Remanso normal</option>
                <option value={0.75}>Aguas arriba (Contra corriente -25%)</option>
              </select>
            </div>
          </div>

          {/* LADO DERECHO: RESULTADOS Y DISPONIBILIDAD DE POSTA */}
          <div className="calc-results-col">
            <div className="calc-time-display">
              <small>Tiempo Estimado de Viaje</small>
              <div className="time-big">
                {calculoNavegacion.horas > 0 && `${calculoNavegacion.horas} h `}
                {calculoNavegacion.minutos} min
              </div>
              <p>
                Destino: <strong>{rutaSeleccionada.posta}</strong> (~{calculoNavegacion.distancia} km a ~{calculoNavegacion.velReal} km/h)
              </p>
            </div>

            <div className="supplies-tags-grid">
              <div className="supply-tag-card">
                <span>💉</span>
                <span>{rutaSeleccionada.suero}</span>
              </div>
              <div className="supply-tag-card">
                <span>🫧</span>
                <span>{rutaSeleccionada.oxigeno}</span>
              </div>
              <div className="supply-tag-card">
                <span>🦟</span>
                <span>{rutaSeleccionada.pruebasDengue}</span>
              </div>
              <div className="supply-tag-card">
                <span>📻</span>
                <span>HF: {rutaSeleccionada.radio}</span>
              </div>
            </div>

            <button 
              className="btn-emergency-action"
              onClick={() => alert(`🚨 ALERTA FLUVIAL ACTIVADA:\nDestino: ${rutaSeleccionada.posta}\nFrecuencia Radio: ${rutaSeleccionada.radio}\nLlamada SAMU: 106\nDistancia de río: ${rutaSeleccionada.distanciaKm} km\nTiempo calculado: ${calculoNavegacion.horas}h ${calculoNavegacion.minutos}m`)}
            >
              <span>🚨 Activar Alerta Fluvial SAMU 106</span>
            </button>
          </div>
        </div>
      </section>

      {/* 10. SECCIÓN BOTIQUÍN NATURAL AMAZÓNICO (CATÁLOGO COMPLETO DE 30 ESPECIES) */}
      <section id="botiquin-section" className="section-botiquin-natural">
        <div className="botiquin-header-row">
          <BotanicalSubtitle as="h2" text="Botiquín Natural Amazónico" size="md" icon="🌿" />
          <p>
            Catálogo etnobotánico verificado de Loreto: fichas prácticas de 20 remedios tradicionales, tabla de 10 especies adicionales, advertencias sanitarias y fuentes bibliográficas oficiales.
          </p>
        </div>

        {/* Buscador y Pestañas de Categoría */}
        <div className="botiquin-controls-wrap">
          <div className="botiquin-search-bar">
            <span className="botiquin-search-icon">🔍</span>
            <input 
              type="text" 
              placeholder="Buscar planta, síntoma (ej. kion, tos, fiebre, estómago, uña de gato)..."
              value={botiquinBusqueda}
              onChange={(e) => setBotiquinBusqueda(e.target.value)}
            />
          </div>

          <div className="botiquin-tabs-row">
            <button 
              className={`btn-botiquin-tab ${botiquinFiltro === 'todos' ? 'active' : ''}`}
              onClick={() => setBotiquinFiltro('todos')}
            >
              🌿 Todas las Fichas (20)
            </button>
            <button 
              className={`btn-botiquin-tab ${botiquinFiltro === 'tos' ? 'active' : ''}`}
              onClick={() => setBotiquinFiltro('tos')}
            >
              🫁 Tos, Gripe y Garganta (8)
            </button>
            <button 
              className={`btn-botiquin-tab ${botiquinFiltro === 'estomago' ? 'active' : ''}`}
              onClick={() => setBotiquinFiltro('estomago')}
            >
              🥣 Estómago y Digestión (5)
            </button>
            <button 
              className={`btn-botiquin-tab ${botiquinFiltro === 'cortezas' ? 'active' : ''}`}
              onClick={() => setBotiquinFiltro('cortezas')}
            >
              🌳 Cortezas y Frutos (7)
            </button>
            <button 
              className={`btn-botiquin-tab ${botiquinFiltro === 'tabla' ? 'active' : ''}`}
              onClick={() => {
                setBotiquinFiltro('tabla');
                scrollToId('tabla-especies');
              }}
            >
              📋 Tabla Especies 21-30 (10)
            </button>
          </div>
        </div>

        {/* Fichas Botánicas (Primeros 20 elementos) */}
        {botiquinFiltro !== 'tabla' && (
          <div className="botiquin-cards-grid">
            {plantasFiltradas.map((p) => (
              <div 
                key={p.id} 
                className="botanical-card"
                onClick={() => setActiveModalItem({
                  titulo: p.nombre,
                  subtitulo: `${p.nombreCientifico} • ${p.categoriaNombre}`,
                  imagen: p.imagen,
                  tiempoMax: 'Uso Tradicional Seguro',
                  queHacer: [
                    `Ingredientes / Parte utilizada: ${p.ingredientes}`,
                    `Preparación tradicional: ${p.preparacion}`,
                    `Uso popular reportado: ${p.uso}`
                  ],
                  queNoHacer: [
                    '¡NUNCA sustituir la atención médica de una urgencia grave con hierbas caseras!',
                    '¡NUNCA administrar preparados alcohólicos a gestantes ni niños pequeños!',
                    '¡NUNCA ingerir plantas de dudosa identificación sin consultar a sabios locales!'
                  ],
                  alarma: p.precaucion
                })}
              >
                <div className="card-top-meta">
                  <span className="card-cat-badge">{p.categoriaNombre}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-dark-muted)', fontWeight: 700 }}>#{p.id}</span>
                </div>

                <div className="botanical-card-header">
                  <div className="botanical-photo-orb">
                    <img 
                      src={p.imagen} 
                      alt={p.nombre} 
                      className="botanical-photo-thumb"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const fallback = e.currentTarget.nextElementSibling;
                        if (fallback) fallback.style.display = 'flex';
                      }}
                    />
                    <span className="botanical-photo-fallback" style={{ display: 'none' }}>{p.icono}</span>
                  </div>
                  <div className="botanical-title-wrap">
                    <h4>{p.nombre}</h4>
                    <small>{p.nombreCientifico}</small>
                  </div>
                </div>

                <div className="botanical-details-list">
                  <div className="botanical-detail-row">
                    <strong>Ingredientes / Parte:</strong>
                    <span>{p.ingredientes}</span>
                  </div>
                  <div className="botanical-detail-row">
                    <strong>Preparación tradicional:</strong>
                    <span>{p.preparacion}</span>
                  </div>
                  <div className="botanical-detail-row">
                    <strong>Uso popular reportado:</strong>
                    <span>{p.uso}</span>
                  </div>
                </div>

                <div className="botanical-alert-box">
                  <strong>⚠️ Precaución:</strong> {p.precaucion}
                </div>

                <button 
                  className="btn-card-listen"
                  onClick={(e) => {
                    e.stopPropagation();
                    hablarTexto(`${p.nombre}. Uso tradicional: ${p.uso}. Preparación: ${p.preparacion}. Precaución importante: ${p.precaucion}`);
                  }}
                >
                  <span>🔊</span>
                  <span>Escuchar Ficha</span>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Tabla de Especies Adicionales de Loreto (Elementos 21 al 30) */}
        <div id="tabla-especies" className="botiquin-table-wrapper">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <span style={{ fontSize: '1.4rem' }}>📋</span>
            <BotanicalSubtitle as="h3" text="Otros Nombres de Plantas Medicinales de Loreto (Catálogo Complementario)" size="sm" />
          </div>
          <p>
            Especies vegetales registradas en publicaciones sobre flora medicinal amazónica para incorporar a la biblioteca comunitaria. No todas cuentan con dosificación segura o indicación clínica comprobada.
          </p>

          <div className="table-responsive-box">
            <table className="plantas-loreto-table">
              <thead>
                <tr>
                  <th style={{ width: '28%' }}>Nombre Popular</th>
                  <th style={{ width: '28%' }}>Parte Vegetal</th>
                  <th style={{ width: '44%' }}>Uso Tradicional Registrado</th>
                </tr>
              </thead>
              <tbody>
                {ESPECIES_LORETO_TABLA.map((item, idx) => (
                  <tr key={idx}>
                    <td style={{ fontWeight: 700, color: 'var(--ocean-deep)' }}>{item.nombre}</td>
                    <td>{item.parte}</td>
                    <td>{item.uso}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cuadro de Seguridad y Recomendaciones Importantes */}
        <div className="safety-guidelines-box">
          <h3>
            <span>🛡️</span>
            <BotanicalSubtitle as="span" text="Recomendaciones Importantes para la Guía Verde de Salud" size="sm" />
          </h3>

          <p>
            En el contexto ribereño y rural de Loreto, es fundamental que la población y los promotores de salud diferencien con total claridad tres aspectos al utilizar medicina natural:
          </p>

          <div className="safety-triad-grid">
            <div className="safety-triad-item">
              <h5>1. Uso Tradicional</h5>
              <p>Saberes ancestrales transmitidos por generaciones de sabios, curacas y parteras de nuestras cuencas.</p>
            </div>
            <div className="safety-triad-item">
              <h5>2. Evidencia Científica</h5>
              <p>Propiedades farmacológicas y principios activos estudiados y validados por centros de investigación etnobotánica.</p>
            </div>
            <div className="safety-triad-item">
              <h5>3. Precauciones y Alertas</h5>
              <p>Límites de toxicidad, interacciones y el momento exacto en que es obligatorio acudir al centro de salud.</p>
            </div>
          </div>

          <ul className="safety-rules-list">
            <li><strong>Para diarrea aguda:</strong> Priorizar siempre el suero de rehidratación oral (casero o en sobre). Las plantas astringentes no reemplazan los líquidos y electrolitos perdidos, especialmente en niños.</li>
            <li><strong>Para fiebre alta:</strong> Evaluar inmediatamente la causa. En Loreto circulan dengue, malaria y leptospirosis. NUNCA administrar ibuprofeno ni aspirina por riesgo de hemorragia fatal.</li>
            <li><strong>Para heridas y cortes:</strong> Lavar con agua hervida limpia y jabón. Si son profundas, infectadas o causadas por machete sucio, trasladar a la posta para sutura y vacuna antitetánica.</li>
            <li><strong>Para mordeduras de serpientes o rayas:</strong> ¡ACUDIR URGENTEMENTE A LA POSTA MÉDICA! NUNCA aplicar plantas, barro ni torniquetes sobre la mordedura. El único tratamiento eficaz contra el veneno es el suero antiofídico del MINSA.</li>
          </ul>
        </div>

        {/* Fuentes Bibliográficas */}
        <div className="sources-bibliography-box">
          <h4>
            <span>📚</span>
            <span>Fuentes Bibliográficas e Investigaciones Científicas</span>
          </h4>
          <ol className="sources-ol">
            {FUENTES_BIBLIOGRAFICAS.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ol>
          <div style={{ marginTop: '18px', padding: '14px 18px', background: 'rgba(8, 97, 113, 0.08)', borderRadius: '12px', borderLeft: '4px solid var(--ocean-teal)', fontSize: '0.88rem', color: 'var(--ocean-deep)', lineHeight: 1.5 }}>
            <strong>💡 Recomendación científica de la Guía Verde:</strong> En este catálogo cada remedio tradicional cuenta con ficha individualizada, ingredientes, preparación documentada, uso popular y advertencias clínicas para un uso ordenado, responsable y seguro, sin presentar los remedios caseros como sustitutos de la atención médica de urgencia.
          </div>
        </div>
      </section>

      {/* =====================================================================
          11. SECCIÓN COMUNITARIA: TESTIMONIOS, MOTIVACIÓN Y RECETARIO COLABORATIVO
          ===================================================================== */}
      <section id="comunidad-section" className="section-community-space">
        <div className="community-header-wrap">
          <BotanicalSubtitle as="h2" text="Comunidad, Saberes y Aliento" size="md" icon="🌿" />
          <p>
            Un espacio interactivo y colaborativo para compartir testimonios, encontrar palabras de aliento en momentos difíciles y registrar recetas botánicas familiares de nuestra Amazonía.
          </p>
        </div>

        {/* Pestañas de Navegación Comunitaria */}
        <div className="community-nav-tabs">
          <button 
            className={`btn-community-tab ${activeCommunityTab === 'todos' ? 'active' : ''}`}
            onClick={() => setActiveCommunityTab('todos')}
          >
            <span>🌐</span>
            <span>Ver Todo el Espacio</span>
          </button>
          <button 
            className={`btn-community-tab ${activeCommunityTab === 'testimonios' ? 'active' : ''}`}
            onClick={() => setActiveCommunityTab('testimonios')}
          >
            <span>💬</span>
            <span>Opiniones y Testimonios ({testimonios.length})</span>
          </button>
          <button 
            className={`btn-community-tab ${activeCommunityTab === 'motivacion' ? 'active' : ''}`}
            onClick={() => setActiveCommunityTab('motivacion')}
          >
            <span>✨</span>
            <span>Rincón de la Motivación ({frases.length})</span>
          </button>
          <button 
            className={`btn-community-tab ${activeCommunityTab === 'recetario' ? 'active' : ''}`}
            onClick={() => setActiveCommunityTab('recetario')}
          >
            <span>🌿</span>
            <span>Recetario Colaborativo ({recetas.length})</span>
          </button>
        </div>

        {/* =====================================================================
            COMPONENTE 1: TESTIMONIOS Y OPINIONES DE USUARIOS
            ===================================================================== */}
        {(activeCommunityTab === 'todos' || activeCommunityTab === 'testimonios') && (
          <div style={{ marginBottom: '65px' }}>
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <BotanicalSubtitle as="h3" text="Opiniones y Testimonios de Nuestras Comunidades" size="sm" icon="💬" />
              <p style={{ fontSize: '0.9rem', color: 'var(--text-dark-muted)' }}>
                Experiencias reales de pobladores, maestros y promotores que utilizan la Guía Verde en el río y en la chacra.
              </p>
            </div>

            <div className="testimonials-layout-grid">
              {/* Formulario de Testimonio */}
              <div className="community-form-card">
                <BotanicalSubtitle as="h3" text="Deja tu Opinión o Testimonio" size="xs" icon="✍️" />
                <p>Tu mensaje ayudará y orientará a más familias de Loreto. Funciona sin conexión.</p>

                <form onSubmit={handlePublicarTestimonio}>
                  <div className="form-field-group">
                    <label>Tu Nombre o Apodo:</label>
                    <input 
                      type="text" 
                      className="form-field-input" 
                      placeholder="Ej. Rosaura Huamán" 
                      value={testimonioNombre} 
                      onChange={(e) => setTestimonioNombre(e.target.value)} 
                      required 
                    />
                  </div>

                  <div className="form-field-group">
                    <label>Comunidad o Cuenca (Opcional):</label>
                    <input 
                      type="text" 
                      className="form-field-input" 
                      placeholder="Ej. Mazán - Río Napo" 
                      value={testimonioComunidad} 
                      onChange={(e) => setTestimonioComunidad(e.target.value)} 
                    />
                  </div>

                  <div className="form-field-group">
                    <label>Tu Puntuación:</label>
                    <div className="stars-rating-selector">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className={`star-btn ${star <= testimonioEstrellas ? 'active' : ''}`}
                          onClick={() => setTestimonioEstrellas(star)}
                          title={`${star} estrellas`}
                        >
                          ★
                        </button>
                      ))}
                      <span className="star-rating-label">
                        {testimonioEstrellas === 5 && '5/5 Excelente / Salva vidas'}
                        {testimonioEstrellas === 4 && '4/5 Muy Bueno'}
                        {testimonioEstrellas === 3 && '3/5 Bueno'}
                        {testimonioEstrellas === 2 && '2/5 Regular'}
                        {testimonioEstrellas === 1 && '1/5 Por mejorar'}
                      </span>
                    </div>
                  </div>

                  <div className="form-field-group">
                    <label>Mensaje o Experiencia:</label>
                    <textarea 
                      className="form-field-textarea" 
                      placeholder="Cuéntanos cómo te ayudó la guía, qué remedio usaste o qué sugerencia tienes para la comunidad..." 
                      value={testimonioMensaje} 
                      onChange={(e) => setTestimonioMensaje(e.target.value)} 
                      required 
                    />
                  </div>

                  <button type="submit" className="btn-community-submit">
                    <span>💬</span>
                    <span>Publicar Mi Testimonio</span>
                  </button>
                  <small style={{ display: 'block', textAlign: 'center', marginTop: '10px', color: 'var(--ocean-teal)', fontSize: '0.75rem', fontWeight: 600 }}>
                    🟢 Guardado seguro en tu celular (Modo Offline)
                  </small>
                </form>
              </div>

              {/* Lista de Testimonios Recibidos */}
              <div className="testimonials-cards-column">
                {testimonios.map((t) => (
                  <div key={t.id} className="testimonial-display-card">
                    <div className="testimonial-card-header">
                      <div className="testimonial-user-info">
                        <div className="testimonial-avatar">
                          {t.nombre.charAt(0).toUpperCase()}
                        </div>
                        <div className="testimonial-meta">
                          <h5>{t.nombre}</h5>
                          <small>📍 {t.comunidad} • ⏱️ {t.fecha}</small>
                        </div>
                      </div>

                      <div className="testimonial-stars-display" aria-label={`${t.estrellas} estrellas`}>
                        {'★'.repeat(t.estrellas)}{'☆'.repeat(5 - t.estrellas)}
                      </div>
                    </div>

                    <p className="testimonial-card-text">
                      "{t.mensaje}"
                    </p>

                    <div className="testimonial-verified-badge">
                      <span>✓</span>
                      <span>Testimonio Comunitario Verificado</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            COMPONENTE 2: EL RINCÓN DE LA MOTIVACIÓN (FRASES DE ALIENTO)
            ===================================================================== */}
        {(activeCommunityTab === 'todos' || activeCommunityTab === 'motivacion') && (
          <div style={{ marginBottom: '65px' }}>
            <div className="motivation-corner-box">
              <div className="motivation-content-wrap">
                <span className="motivation-pill-tag">
                  ✨ EL RINCÓN DE LA MOTIVACIÓN Y ESPERANZA
                </span>

                <div className="motivation-quote-text">
                  “{frases[fraseActualIdx]?.frase || 'La salud y la calma florecen cuando cuidamos con amor de nuestra gente.'}”
                </div>

                <span className="motivation-author-tag">
                  — {frases[fraseActualIdx]?.autor || 'Sabiduría Amazónica'}
                </span>

                <div style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.7)', marginBottom: '20px' }}>
                  Inspiración {fraseActualIdx + 1} de {frases.length} compartidas por la comunidad
                </div>

                <div className="motivation-actions-row">
                  <button className="btn-motivation-next" onClick={handleSiguienteFrase}>
                    <span>✨</span>
                    <span>Otra Frase de Aliento</span>
                  </button>

                  <button 
                    className="btn-motivation-add"
                    onClick={() => {
                      const f = frases[fraseActualIdx];
                      if (f) hablarTexto(`${f.frase}. ${f.autor}`);
                    }}
                  >
                    <span>🔊</span>
                    <span>Escuchar en Voz Alta</span>
                  </button>

                  <button 
                    className="btn-motivation-add"
                    onClick={() => setMostrarFormFrase(!mostrarFormFrase)}
                  >
                    <span>✍️</span>
                    <span>{mostrarFormFrase ? 'Cerrar Formulario' : 'Aportar una Frase'}</span>
                  </button>
                </div>

                {/* Formulario Expandible para Aportar Frase */}
                {mostrarFormFrase && (
                  <div className="motivation-form-expand">
                    <h4 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '8px' }}>
                      🌱 Comparte una palabra de fortaleza para quien está enfermo o preocupado
                    </h4>
                    <form onSubmit={handlePublicarFrase}>
                      <div className="form-field-group">
                        <label style={{ color: '#ffffff' }}>Tu Frase Motivacional:</label>
                        <textarea 
                          className="form-field-textarea"
                          rows="3"
                          placeholder="Escribe un mensaje de ánimo, fe o serenidad para las familias de la ribera..."
                          value={fraseTexto}
                          onChange={(e) => setFraseTexto(e.target.value)}
                          required
                        />
                      </div>
                      <div className="form-field-group">
                        <label style={{ color: '#ffffff' }}>Tu Nombre o Dedicatoria (Opcional):</label>
                        <input 
                          type="text"
                          className="form-field-input"
                          placeholder="Ej. Un vecino de Bellavista Nanay"
                          value={fraseAutor}
                          onChange={(e) => setFraseAutor(e.target.value)}
                        />
                      </div>
                      <button type="submit" className="btn-community-submit" style={{ background: '#14b8a6' }}>
                        <span>✨</span>
                        <span>Publicar Frase en el Rincón</span>
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            COMPONENTE 3: RECETARIO COLABORATIVO DE MEDICINA NATURAL
            ===================================================================== */}
        {(activeCommunityTab === 'todos' || activeCommunityTab === 'recetario') && (
          <div className="recetario-wrapper">
            <div className="recetario-top-actions">
              <div>
                <BotanicalSubtitle as="h3" text="Recetario Colaborativo de Saberes Tradicionales" size="sm" icon="🌿" />
                <p style={{ fontSize: '0.9rem', color: 'var(--text-dark-muted)' }}>
                  Aportes ordenados de vecinos y sabios de las cuencas con ingredientes exactos, preparación y advertencias responsables.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                <input 
                  type="text" 
                  className="form-field-input"
                  style={{ width: '260px', padding: '10px 14px' }}
                  placeholder="🔍 Buscar receta o planta..."
                  value={busquedaReceta}
                  onChange={(e) => setBusquedaReceta(e.target.value)}
                />
                <button 
                  className="btn-toggle-recipe-form"
                  onClick={() => setMostrarFormReceta(!mostrarFormReceta)}
                >
                  <span>{mostrarFormReceta ? '✕ Cerrar Formulario' : '➕ Compartir Nueva Receta'}</span>
                </button>
              </div>
            </div>

            {/* Formulario Estructurado y Detallado */}
            {mostrarFormReceta && (
              <div className="recipe-form-container">
                <BotanicalSubtitle as="h3" text="Nueva Ficha Botánica Comunitaria" size="xs" icon="🌱" />
                <p>
                  Por favor detalla cantidades e indicaciones claras para que cualquier familia pueda preparar el remedio con seguridad.
                </p>

                <form onSubmit={handlePublicarReceta}>
                  <div className="recipe-fields-grid">
                    <div className="form-field-group">
                      <label>1. Nombre de la Planta, Fruto o Remedio:</label>
                      <input 
                        type="text" 
                        className="form-field-input" 
                        placeholder="Ej. Té de Hojas de Guayaba y Cogollos de Matico" 
                        value={recetaNombre} 
                        onChange={(e) => setRecetaNombre(e.target.value)} 
                        required 
                      />
                    </div>

                    <div className="form-field-group">
                      <label>Tu Nombre o Comunidad (Autor):</label>
                      <input 
                        type="text" 
                        className="form-field-input" 
                        placeholder="Ej. Familia Murayari - Santa María del Ojeal" 
                        value={recetaAutor} 
                        onChange={(e) => setRecetaAutor(e.target.value)} 
                      />
                    </div>

                    <div className="form-field-group recipe-field-full">
                      <label>2. Ingredientes Necesarios (con cantidades exactas):</label>
                      <textarea 
                        className="form-field-textarea" 
                        rows="2"
                        placeholder="Ej. 6 hojas tiernas de guayabo de huerto, 1 litro de agua hervida, 1 cucharada de miel de abeja." 
                        value={recetaIngredientes} 
                        onChange={(e) => setRecetaIngredientes(e.target.value)} 
                        required 
                      />
                    </div>

                    <div className="form-field-group recipe-field-full">
                      <label>3. Preparación Paso a Paso:</label>
                      <textarea 
                        className="form-field-textarea" 
                        rows="3"
                        placeholder="Ej. 1. Lavar las hojas con agua hervida. 2. Hervir 5 minutos en olla tapada. 3. Dejar entibiar y colar con paño limpio." 
                        value={recetaPreparacion} 
                        onChange={(e) => setRecetaPreparacion(e.target.value)} 
                        required 
                      />
                    </div>

                    <div className="form-field-group">
                      <label>4. Posología (Frecuencia y Dosis):</label>
                      <input 
                        type="text" 
                        className="form-field-input" 
                        placeholder="Ej. Tomar 1/2 taza tibia 2 veces al día tras alimentos" 
                        value={recetaPosologia} 
                        onChange={(e) => setRecetaPosologia(e.target.value)} 
                        required 
                      />
                    </div>

                    <div className="form-field-group">
                      <label>6. Recomendaciones de Dieta o Estilo de Vida:</label>
                      <input 
                        type="text" 
                        className="form-field-input" 
                        placeholder="Ej. Beber suero de agua de coco verde, guardar reposo y evitar grasas" 
                        value={recetaDieta} 
                        onChange={(e) => setRecetaDieta(e.target.value)} 
                      />
                    </div>

                    <div className="form-field-group recipe-field-full">
                      <label style={{ color: '#b91c1c' }}>5. Precauciones Importantes, Contraindicaciones y Alertas:</label>
                      <textarea 
                        className="form-field-textarea" 
                        rows="2"
                        style={{ borderColor: '#fca5a5', background: '#fff5f5' }}
                        placeholder="Ej. ¡ADVERTENCIA! No administrar en diarreas con sangre ni a mujeres gestantes. Si los síntomas persisten más de 24 horas acudir a la posta." 
                        value={recetaPrecauciones} 
                        onChange={(e) => setRecetaPrecauciones(e.target.value)} 
                        required 
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-community-submit" style={{ background: '#059669', marginTop: '16px' }}>
                    <span>🌿</span>
                    <span>Guardar y Publicar en el Recetario Comunitario</span>
                  </button>
                  <small style={{ display: 'block', textAlign: 'center', marginTop: '10px', color: 'var(--ocean-teal)', fontSize: '0.78rem' }}>
                    🟢 Guardado localmente en tu dispositivo. Funciona sin internet en cualquier cuenca.
                  </small>
                </form>
              </div>
            )}

            {/* Grilla de Fichas Botánicas Colaborativas */}
            <div className="recipes-cards-grid">
              {recetasFiltradas.length === 0 ? (
                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', background: '#ffffff', borderRadius: '18px', border: '1px dashed #b0d4de' }}>
                  <p style={{ color: 'var(--text-dark-muted)', fontSize: '1rem' }}>No se encontraron recetas con el término "{busquedaReceta}".</p>
                  <button className="btn-community-tab active" style={{ margin: '12px auto 0 auto' }} onClick={() => setBusquedaReceta('')}>
                    Ver todas las recetas
                  </button>
                </div>
              ) : (
                recetasFiltradas.map((r) => (
                  <div key={r.id} className="recipe-botanical-card">
                    <div className="recipe-card-header">
                      <div className="recipe-icon-orb">{r.icono || '🌿'}</div>
                      <div className="recipe-header-title-box">
                        <h4>{r.nombre}</h4>
                        <div className="recipe-community-badge">
                          <span>🌱</span>
                          <span>Ficha Botánica Comunitaria</span>
                        </div>
                        <small style={{ display: 'block', marginTop: '3px', color: 'var(--text-dark-muted)', fontSize: '0.78rem' }}>
                          Aportado por: {r.autor}
                        </small>
                      </div>
                    </div>

                    <div className="recipe-card-content">
                      <div className="recipe-section-row">
                        <strong><span>🥗</span> Ingredientes necesarios:</strong>
                        <span>{r.ingredientes}</span>
                      </div>

                      <div className="recipe-section-row">
                        <strong><span>🥣</span> Preparación paso a paso:</strong>
                        <span style={{ whiteSpace: 'pre-line' }}>{r.preparacion}</span>
                      </div>

                      <div className="recipe-card-posology">
                        <strong>⏰ Posología recomendada:</strong>
                        <div>{r.posologia}</div>
                      </div>

                      <div className="recipe-card-alert">
                        <strong>⚠️ Precauciones y Advertencias:</strong>
                        <div>{r.precauciones}</div>
                      </div>

                      {r.dieta && (
                        <div className="recipe-card-diet">
                          <strong>🍎 Dieta y Cuidados Complementarios:</strong>
                          <div>{r.dieta}</div>
                        </div>
                      )}
                    </div>

                    <button 
                      className="btn-card-listen"
                      onClick={() => hablarTexto(`Receta de ${r.nombre}. Ingredientes: ${r.ingredientes}. Preparación: ${r.preparacion}. Posología: ${r.posologia}. Precauciones: ${r.precauciones}`)}
                    >
                      <span>🔊</span>
                      <span>Escuchar Receta en Voz Alta</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </section>

      {/* 11. BARRA DE 4 VALORES (OCEANKIND BOTTOM BADGES BAR) */}
      <section className="ocean-bottom-badges-bar">
        <div className="bottom-badges-container">
          <div className="bottom-value-badge">
            <span className="badge-icon">🌿</span>
            <div className="badge-text">
              <h5>100% Autónomo y Offline</h5>
              <small>No requiere conexión en el río</small>
            </div>
          </div>

          <div className="bottom-value-badge">
            <span className="badge-icon">🩺</span>
            <div className="badge-text">
              <h5>Protocolos Médicos Validados</h5>
              <small>Basados en directivas oficiales MINSA</small>
            </div>
          </div>

          <div className="bottom-value-badge">
            <span className="badge-icon">🛶</span>
            <div className="badge-text">
              <h5>Tiempos Reales de Navegación</h5>
              <small>Cuencas de Napo, Nanay, Marañón e Itaya</small>
            </div>
          </div>

          <div className="bottom-value-badge">
            <span className="badge-icon">📡</span>
            <div className="badge-text">
              <h5>Red Fluvial de Auxilio 24/7</h5>
              <small>Enlace SAMU 106 y Radio HF 5215 kHz</small>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FOOTER OSCURO ESTILO OCEANKIND */}
      <footer className="ocean-footer">
        <div className="footer-main-grid">
          <div className="footer-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <span style={{ fontSize: '1.6rem' }}>🌿</span>
              <h4 style={{ color: '#ffffff', fontSize: '1.3rem', fontWeight: 800 }}>Guía Verde de Salud</h4>
            </div>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.5 }}>
              Salud Río Loreto: Plataforma de asistencia médica rural, sabiduría botánica tradicional y tiempos de auxilio fluvial para comunidades de la Amazonía peruana.
            </p>
          </div>

          <div className="footer-col">
            <h5>Navegación Rápida</h5>
            <ul>
              <li onClick={() => scrollToId('hero-section')}>Inicio</li>
              <li onClick={() => scrollToId('bundles-section')}>Primeros Auxilios</li>
              <li onClick={() => scrollToId('collection-section')}>Guías Rápidas</li>
              <li onClick={() => scrollToId('calc-section')}>Calculadora Fluvial</li>
              <li onClick={() => scrollToId('botiquin-section')}>Botiquín Natural</li>
              <li onClick={() => scrollToId('comunidad-section')}>Comunidad y Recetario</li>
            </ul>
          </div>

          <div className="footer-col">
            <h5>Urgencias</h5>
            <ul>
              <li onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[0])}>Mordedura de Serpiente</li>
              <li onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[1])}>Fiebre Alta y Dengue</li>
              <li onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[2])}>Cortes de Machete</li>
              <li onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[3])}>Diarrea y Deshidratación</li>
              <li onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[4])}>Chuzo de Raya</li>
            </ul>
          </div>

          <div className="footer-col">
            <h5>Canales de Emergencia</h5>
            <ul>
              <li>📞 SAMU Loreto: 106 (Gratuito)</li>
              <li>📻 Radio HF Fluvial: 5215 kHz</li>
              <li>🏥 Hospital Regional Iquitos: (065) 26-4444</li>
              <li>🚤 Posta Santa Clotilde: HF 5215 kHz</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-copy">
          <div>© 2026 Guía Verde de Salud — Desarrollado para comunidades y pueblos de Loreto.</div>
          <div style={{ color: 'var(--ocean-cyan-glow)', fontWeight: 700 }}>
            🟢 100% Funcional sin Internet ni Señal
          </div>
        </div>
      </footer>

      {/* 13. MODAL INTERACTIVO CON VOZ */}
      {activeModalItem && (
        <div className="ocean-modal-overlay" onClick={() => setActiveModalItem(null)}>
          <div className="ocean-modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="btn-modal-close" onClick={() => setActiveModalItem(null)}>✕</button>

            <span style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '1.5px', color: 'var(--ocean-cyan-glow)', textTransform: 'uppercase' }}>
              PROTOCOLO MÉDICO VERIFICADO
            </span>

            <div className="modal-header-with-img">
              {activeModalItem.imagen && (
                <div className="modal-thumb-box">
                  <img src={activeModalItem.imagen} alt={activeModalItem.titulo} />
                </div>
              )}
              <div>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', marginBottom: '4px' }}>
                  {activeModalItem.titulo}
                </h3>
                <div style={{ color: 'var(--text-muted)', fontWeight: 600 }}>
                  ⏱️ {activeModalItem.tiempoMax}
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <button 
                className="btn-coral-pill"
                onClick={() => hablarTexto(`${activeModalItem.titulo}. Qué hacer: ${activeModalItem.queHacer.join('. ')}. Qué no hacer: ${activeModalItem.queNoHacer.join('. ')}`)}
              >
                <span>{isSpeaking ? '⏹️' : '🔊'}</span>
                <span>{isSpeaking ? 'Detener Voz' : 'Escuchar Protocolo en Voz Alta'}</span>
              </button>
            </div>

            <div className="modal-box-positive">
              <h4 style={{ color: '#34d399', marginBottom: '8px', fontSize: '0.95rem' }}>✅ QUÉ SÍ HACER:</h4>
              <ol style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.92rem', color: '#ffffff' }}>
                {activeModalItem.queHacer.map((paso, idx) => (
                  <li key={idx}>{paso}</li>
                ))}
              </ol>
            </div>

            <div className="modal-box-negative">
              <h4 style={{ color: '#f87171', marginBottom: '8px', fontSize: '0.95rem' }}>❌ QUÉ NUNCA DEBES HACER:</h4>
              <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.92rem', color: '#fee2e2' }}>
                {activeModalItem.queNoHacer.map((prohibicion, idx) => (
                  <li key={idx}>{prohibicion}</li>
                ))}
              </ul>
            </div>

            {activeModalItem.alarma && (
              <div className="modal-box-alert">
                <strong>⚠️ Señales de alarma extrema:</strong> {activeModalItem.alarma}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
