import { Fragment, useState, useMemo, useEffect, useRef } from 'react';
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
  { num: 21, nombre: 'Malva', imagen: 'images/plantas/21_malva.jpg', parte: 'Hojas', uso: 'Refrescante en fiebres leves y lavados dérmicos.' },
  { num: 22, nombre: 'Amor seco', imagen: 'images/plantas/22_amor_seco.jpg', parte: 'Hojas y partes aéreas', uso: 'Inflamaciones leves y molestias urinarias tradicionales.' },
  { num: 23, nombre: 'Abuta', imagen: 'images/plantas/23_abuta.jpg', parte: 'Corteza y raíces', uso: 'Cólicos menstruales y dolores de espalda en el bosque.' },
  { num: 24, nombre: 'Clavo huasca', imagen: 'images/plantas/24_clavo_huasca.jpg', parte: 'Corteza', uso: 'Macerados tradicionales vigorizantes y dolor muscular.' },
  { num: 25, nombre: 'Amasisa', imagen: 'images/plantas/20_amasisa.jpg', parte: 'Corteza y hojas', uso: 'Baños corporales externos y cicatrización de contusiones.' },
  { num: 26, nombre: 'Ayahuma', imagen: 'images/plantas/26_ayahuma.jpg', parte: 'Fruto', uso: 'Emplastos tradicionales y baños contra dolores reumáticos.' },
  { num: 27, nombre: 'Huito (Jagua)', imagen: 'images/plantas/27_huito.jpg', parte: 'Fruto', uso: 'Tinte protector contra zancudos y cuidado dérmico y capilar.' },
  { num: 28, nombre: 'Azúcar huayo', imagen: 'images/plantas/28_azucar_huayo.jpg', parte: 'Corteza', uso: 'Afecciones bronquiales y debilidad física general.' },
  { num: 29, nombre: 'Achira', imagen: 'images/plantas/29_achira.jpg', parte: 'Rizoma', uso: 'Emplastos emolientes en quemaduras superficiales y llagas.' },
  { num: 30, nombre: 'Algodón', imagen: 'images/plantas/30_algodon.jpg', parte: 'Hojas y semillas', uso: 'Emplastos tradicionales en picaduras y afecciones de oídos.' }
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
    avatarImagen: 'images/sabio_kukama.jpg',
    comunidad: 'Comunidad Mazán, Río Napo',
    estrellas: 5,
    fecha: 'Hace 3 días',
    mensaje: 'La guía nos salvó la vida en la chacra. Un sobrino pisó un jergón y supimos de inmediato que NO debíamos hacer torniquete y mantener la calma hasta llegar a la posta con suero.'
  },
  {
    id: 2,
    nombre: 'Profesor Elmer Silva',
    avatarImagen: 'images/sabio_ticuna.jpg',
    comunidad: 'Bellavista Nanay',
    estrellas: 5,
    fecha: 'Hace 1 semana',
    mensaje: 'Excelente herramienta offline. En la escuela comunitaria enseñamos a los niños los primeros auxilios y las plantas tradicionales de nuestras cuencas sin necesidad de internet.'
  },
  {
    id: 3,
    nombre: 'Segundo Manihuari',
    avatarImagen: 'images/red-fluvial.jpg',
    comunidad: 'Pueblo de Nauta, Río Marañón',
    estrellas: 4,
    fecha: 'Hace 2 semanas',
    mensaje: 'La calculadora de tiempo fluvial es muy exacta con peque-peque y bote a motor. Nos da tranquilidad saber cuántas ampollas y balones de oxígeno hay en el centro de salud.'
  }
];

function resolverTestimonioAvatar(t) {
  if (t?.avatarImagen) return t.avatarImagen;
  if (t?.id === 1) return 'images/sabio_kukama.jpg';
  if (t?.id === 2) return 'images/sabio_ticuna.jpg';
  if (t?.id === 3) return 'images/red-fluvial.jpg';
  return '';
}

function resolverRecetaImagen(r) {
  if (r?.imagen) {
    return { src: r.imagen, caption: r.imagenCaption || 'Planta Medicinal Amazónica' };
  }
  const meta = resolverRecetaMeta(r);
  if (r?.id === 1) return { src: 'images/plantas/11_guayaba.jpg', caption: 'Hojas y fruto real de Guayaba' };
  if (r?.id === 2) return { src: 'images/plantas/14_sangre_grado.jpg', caption: 'Látex natural de Sangre de Grado' };
  const mapaImagenes = {
    hoja: { src: 'images/plantas/4_matico.jpg', caption: 'Hojas medicinales del Botiquín Amazónico' },
    fruto: { src: 'images/plantas/19_bolsa_mullaca.jpg', caption: 'Fruto medicinal del Botiquín Amazónico' },
    corteza: { src: 'images/plantas/16_una_gato.jpg', caption: 'Corteza amazónica verificada' },
    infusion: { src: 'images/plantas/12_hierba_luisa.jpg', caption: 'Planta aromática para infusión tradicional' },
    emplasto: { src: 'images/plantas/20_amasisa.jpg', caption: 'Planta amazónica de uso externo tradicional' }
  };
  return mapaImagenes[meta.id] || mapaImagenes.hoja;
}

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

const RECETA_ICONOS_OPCIONES = [
  { id: 'hoja', label: 'Hoja', badge: 'Hojas Medicinales' },
  { id: 'fruto', label: 'Fruto', badge: 'Frutos y Semillas' },
  { id: 'corteza', label: 'Corteza', badge: 'Cortezas y Resinas' },
  { id: 'infusion', label: 'Infusión', badge: 'Infusión / Cocimiento' },
  { id: 'emplasto', label: 'Emplasto', badge: 'Emplasto / Cataplasma' }
];

function RecetaTipoSvg({ tipo }) {
  switch (tipo) {
    case 'fruto':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 6c3.8 0 6.8 3 6.8 7 0 4.2-3 7.5-6.8 7.5S5.2 17.2 5.2 13c0-4 3-7 6.8-7Z" />
          <path d="M12 6c0-2 1.2-3.5 3-4" />
          <path d="M12 4.5C10 3.2 7.8 3.5 6.8 5c1.8.8 3.6.7 5.2-.5Z" />
        </svg>
      );
    case 'corteza':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3.5" />
          <path d="M9 4v16" />
          <path d="M14.5 4v6.5M14.5 14v6" />
          <path d="M6.5 9.5v4M17 9.5v5" />
        </svg>
      );
    case 'infusion':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 10h11v4.5a5.5 5.5 0 0 1-11 0V10Z" />
          <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16" />
          <path d="M8 6.5c0-1 .8-1.6.8-2.5M11.5 6.5c0-1 .8-1.6.8-2.5M15 6.5c0-1 .8-1.6.8-2.5" />
          <path d="M4 20h14" />
        </svg>
      );
    case 'emplasto':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 12h16v1.5a7 7 0 0 1-14 0V12Z" />
          <path d="M7.5 20.5h9" />
          <path d="m14.5 12 3.8-6.5a1.2 1.2 0 0 1 2 1.2L17 12" />
          <path d="M8.5 9.5c.8-1.3 2.5-1.6 3.8-.5" />
        </svg>
      );
    case 'hoja':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 4C11 4 5.5 8.5 5.5 15.5c0 1.4.4 2.7 1.1 3.7C13.6 19.2 19 14.2 19 4Z" />
          <path d="M5 20c2.5-3.2 6.2-6.5 11-9.5" />
          <path d="M11 13.5 9.5 10.5M14.2 11 12.8 8.3" />
        </svg>
      );
  }
}

function resolverRecetaMeta(receta) {
  let tipo = receta?.tipoIcono;
  if (!RECETA_ICONOS_OPCIONES.some((o) => o.id === tipo)) {
    const txt = `${receta?.nombre || ''} ${receta?.icono || ''}`.toLowerCase();
    if (receta?.id === 1 || /infusi|té|te |cocimiento|agua/.test(txt)) tipo = 'infusion';
    else if (receta?.id === 2 || /emplasto|cataplasma|baño|pomada/.test(txt)) tipo = 'emplasto';
    else if (/corteza|resina|látex|latex|raíz|raiz/.test(txt)) tipo = 'corteza';
    else if (/fruto|semilla|pepa|jugo|guayaba|limón|🍈/.test(txt)) tipo = 'fruto';
    else tipo = 'hoja';
  }
  return RECETA_ICONOS_OPCIONES.find((o) => o.id === tipo) || RECETA_ICONOS_OPCIONES[0];
}

function BotiquinDetailIcon({ kind }) {
  if (kind === 'ingredientes') {
    return (
      <span className="detail-vector-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18.5 4.5C11.5 4.5 6 8.8 6 15.5c0 1.2.3 2.3.8 3.2 6.6-.2 11.7-5 11.7-14.2Z" />
          <path d="M5.5 19.5c2.2-2.8 5.5-5.6 9.5-8.2" />
        </svg>
      </span>
    );
  }
  if (kind === 'preparacion') {
    return (
      <span className="detail-vector-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 8.5h14v4a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-4Z" />
          <path d="M3.5 8.5h17" />
          <path d="M9.5 4.8c0-.9.7-1.4.7-2.1M14 4.8c0-.9.7-1.4.7-2.1" />
          <path d="M12 18.2c-1.4 1.2-1.8 2.3-1.2 3.3M15.2 18.5c-.9 1-.9 2-.3 3M8.8 18.5c-.7 1-.6 2 .1 3" />
        </svg>
      </span>
    );
  }
  return (
    <span className="detail-vector-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3.5 5 6.5v5.2c0 4.6 3 8.5 7 9.8 4-1.3 7-5.2 7-9.8V6.5l-7-3Z" />
        <path d="M9.5 12.2 11.3 14l3.5-3.8" />
      </svg>
    </span>
  );
}

const RECETAS_COMUNITARIAS_INICIALES = [
  {
    id: 1,
    nombre: 'Infusión Tradicional de Cogollos de Guayaba y Menta',
    tipoIcono: 'infusion',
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
    tipoIcono: 'emplasto',
    icono: '🌿',
    autor: 'Don Walter Tamani (Río Itaya)',
    ingredientes: '1 puñado de hojas frescas de malva limpia, 3 gotas de látex puro de sangre de grado y 1 gasa o trapo blanco hervido.',
    preparacion: '1. Lavar la herida superficial primero con abundante agua y jabón neutro.\n2. Machacar las hojas de malva en un mortero limpio con unas gotas de agua hervida fría.\n3. Aplicar sobre la raspadura y añadir 3 gotas de sangre de grado frotando hasta formar una capa protectora.',
    posologia: 'Aplicar 1 vez al día tras lavar la piel y dejar que seque al aire fresco.',
    precauciones: '¡NO APLICAR EN HERIDAS PROFUNDAS POR MACHETE NI MORDEDURAS! En cortes profundos se requiere sutura médica inmediata y vacuna antitetánica en la posta.',
    dieta: 'Mantener la zona limpia y seca. Consumir frutas ricas en vitamina C como camu camu o guayaba fresca para favorecer la cicatrización natural.'
  }
];

function getParteBadges(parteText = '') {
  const txt = parteText.toLowerCase();
  const badges = [];
  if (/hoja|aérea|aerea|cogollo|flor/.test(txt)) {
    badges.push({ tipo: 'hojas', icono: '🌿', etiqueta: txt.includes('aérea') ? 'Hojas y partes aéreas' : 'Hojas' });
  }
  if (/corteza|raíz|raices|raíces|rizoma|tallo|resina/.test(txt)) {
    badges.push({ tipo: 'corteza', icono: '🪵', etiqueta: txt.includes('rizoma') ? 'Rizoma' : (txt.includes('raíc') || txt.includes('raiz') ? 'Corteza y raíces' : 'Corteza') });
  }
  if (/fruto|semilla|pepa/.test(txt)) {
    badges.push({ tipo: 'fruto', icono: '🍊', etiqueta: txt.includes('semilla') ? 'Semillas' : 'Fruto' });
  }
  if (badges.length === 0) {
    badges.push({ tipo: 'hojas', icono: '🌿', etiqueta: parteText });
  }
  return badges;
}

const SABIOS_COMUNIDAD = [
  {
    id: 'kukama',
    nombre: 'Abuela Maruja Tapayuri',
    rol: 'Sabia Tradicional y Partera — Pueblo Kukama (Río Marañón)',
    dialecto: '🗣️ Kukama Kukamiria',
    imagen: 'images/sabio_kukama.jpg',
    fraseDialecto: '“Yaku purara tsapikama yumi tsikimari.” — Agua limpia y hervida cuida la vida.',
    consejo: 'Para proteger a los wawas de la diarrea, hierve el agua del río aunque parezca clara y ofrece siempre suero oral o agua de coco fresca antes de usar cualquier infusión de hojas.',
    audioTexto: 'Consejo de la Abuela Maruja Tapayuri en idioma Kukama Kukamiria: Yaku purara tsapikama yumi tsikimari. El agua limpia y hervida cuida la vida. Para proteger a nuestros niños de la diarrea, hierve el agua del río y ofrece siempre suero oral antes de cualquier planta.'
  },
  {
    id: 'doctora',
    nombre: 'Dra. Elena Vásquez Ríos',
    rol: 'Médica Rural SERUMS — Posta Fluvial Santa Clotilde (Río Napo)',
    dialecto: '🩺 Español & Kukama',
    imagen: 'images/doctora_loreto.jpg',
    fraseDialecto: '“Tupapari tsawa (fiebre alta) no se trata con aspirina ni ibuprofeno.”',
    consejo: 'Si hay fiebre alta y dolor detrás de los ojos, puede ser dengue. Hidrátate bien, usa solo paracetamol según peso, coloca mosquitero y navega rápido a la posta si aparece dolor de barriga o sangrado.',
    audioTexto: 'Consejo preventivo de la Doctora Elena Vásquez Ríos desde Santa Clotilde: Tupapari tsawa, fiebre alta, no se trata con aspirina ni ibuprofeno. Usa solo paracetamol, mantén buena hidratación bajo mosquitero y acude rápido en bote a la posta ante signos de alarma.'
  },
  {
    id: 'ticuna',
    nombre: 'Don Aurelio Ahuanari',
    rol: 'Promotor de Salud Indígena — Pueblo Ticuna & Shipibo-Konibo',
    dialecto: '🗣️ Ticuna & Shipibo',
    imagen: 'images/sabio_ticuna.jpg',
    fraseDialecto: '“Naãtü ngemaücü na i rü nane. Jene shinanbo.” — Protejamos la sangre y la calma.',
    consejo: 'En faenas de monte, si ocurre mordedura de jergón o shushupe, mantén quieta la pierna con tablilla, no hagas cortes ni torniquetes, y traslada en menos de 4 horas para recibir suero antiofídico.',
    audioTexto: 'Consejo de Don Aurelio Ahuanari en lengua Ticuna y Shipibo: Naãtü ngemaücü na i rü nane, Jene shinanbo. Protejamos la vida con calma. Ante mordedura de serpiente, inmoviliza sin hacer torniquetes ni cortes, y traslada de inmediato a la posta médica por suero antiofídico.'
  }
];

/**
 * Renderiza subtítulos con el diseño "Eco Text" verde brillante y redondeado (solo subtítulos).
 */
function BotanicalSubtitle({ as: Tag = 'h2', text, size = 'md', icon = '', className = '' }) {
  return (
    <Tag className={`subtitle-botanical subtitle-botanical-${size} ${className}`.trim()}>
      {icon && <span className="sparkle-icon" aria-hidden="true">{icon}</span>}
      <span className="eco-sub-text">{text.trim()}</span>
      {icon && <span className="sparkle-icon" aria-hidden="true">{icon}</span>}
    </Tag>
  );
}

const MAPA_FLUVIAL_RUTAS = {
  napo: {
    riverPath: 'M 38 44 C 92 64, 130 78, 162 94 C 218 122, 280 142, 336 160 L 368 182',
    boatPath: 'M 336 160 C 280 142, 218 122, 162 94',
    destino: { x: 162, y: 94, label: 'C.S. Santa Clotilde' },
    nombreRio: 'Río Napo'
  },
  nanay: {
    riverPath: 'M 34 178 C 88 186, 128 206, 168 214 C 212 222, 248 230, 286 244',
    boatPath: 'M 42 180 C 90 187, 130 206, 168 214',
    destino: { x: 168, y: 214, label: 'P.S. Santa María' },
    nombreRio: 'Río Nanay'
  },
  itaya: {
    riverPath: 'M 158 308 C 194 292, 226 278, 250 266 C 268 256, 278 249, 286 244',
    boatPath: 'M 164 306 C 198 290, 226 278, 250 266',
    destino: { x: 250, y: 266, label: 'P.S. San Juan / Belén' },
    nombreRio: 'Río Itaya'
  },
  maranon: {
    riverPath: 'M 24 368 C 76 356, 118 344, 156 332 C 196 318, 228 302, 264 282',
    boatPath: 'M 30 366 C 78 355, 118 344, 156 332',
    destino: { x: 156, y: 332, label: 'C.S. Nauta' },
    nombreRio: 'Río Marañón'
  }
};

/**
 * Mapa Fluvial Interactivo SVG 100% Offline:
 * Ilumina la cuenca elegida, pulsa en la posta de destino y anima el barquito
 * en tiempo real según el tipo de embarcación y la corriente del río.
 */
function FluvialInteractiveMap({ cuenca, velocidad, corriente, velReal, onSelectCuenca }) {
  const activeRoute = MAPA_FLUVIAL_RUTAS[cuenca] || MAPA_FLUVIAL_RUTAS.napo;
  const boatPathRef = useRef(null);
  const boatGroupRef = useRef(null);
  const speedRef = useRef(velocidad * corriente);
  const distRef = useRef(0);

  useEffect(() => {
    speedRef.current = velocidad * corriente;
  }, [velocidad, corriente]);

  useEffect(() => {
    distRef.current = 0;
  }, [cuenca]);

  useEffect(() => {
    let rafId = null;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min(0.08, (now - lastTime) / 1000);
      lastTime = now;

      const pathEl = boatPathRef.current;
      const boatEl = boatGroupRef.current;
      if (pathEl && boatEl) {
        const totalLen = pathEl.getTotalLength();
        if (totalLen > 0) {
          const pxPerSec = Math.max(8, speedRef.current * 1.45);
          distRef.current = (distRef.current + pxPerSec * dt) % totalLen;
          const d = distRef.current;
          const p1 = pathEl.getPointAtLength(d);
          const p2 = d + 2 <= totalLen
            ? pathEl.getPointAtLength(d + 2)
            : pathEl.getPointAtLength(Math.max(0, d - 2));
          const angle = d + 2 <= totalLen
            ? Math.atan2(p2.y - p1.y, p2.x - p1.x) * (180 / Math.PI)
            : Math.atan2(p1.y - p2.y, p1.x - p2.x) * (180 / Math.PI);

          boatEl.setAttribute('transform', `translate(${p1.x.toFixed(1)}, ${p1.y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
        }
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [cuenca]);

  const corrienteTexto = corriente > 1 ? 'Aguas abajo' : corriente < 1 ? 'Aguas arriba' : 'Remanso';

  return (
    <div className="herb-map-card">
      <div className="herb-map-header">
        <div className="herb-map-title">
          <span>🗺️</span>
          <span>Mapa Fluvial de Loreto</span>
        </div>
        <div className="herb-map-speed-badge">
          🚤 ~{velReal} km/h • {corrienteTexto}
        </div>
      </div>

      <div className="herb-map-svg-wrap">
        <svg className="herb-map-svg" viewBox="0 0 480 390" role="img" aria-label="Mapa fluvial interactivo de los ríos Napo, Nanay, Marañón, Itaya y Amazonas en Loreto">
          {/* Fondo selva amazónica */}
          <rect className="map-land-bg" x="0" y="0" width="480" height="390" fill="#071a0e" />

          {/* Masas de vegetación estilizadas */}
          <path className="map-jungle-patch" d="M0,0 L240,0 C200,55 150,70 110,120 C70,150 30,155 0,145 Z" fill="#0c2a16" stroke="#14532d" strokeWidth="1" />
          <path className="map-jungle-patch" d="M270,0 L480,0 L480,125 C420,135 375,155 325,130 C275,105 245,55 270,0 Z" fill="#0e2f19" stroke="#14532d" strokeWidth="1" />
          <path className="map-jungle-patch" d="M0,210 C65,220 135,235 165,275 C120,315 55,335 0,340 Z" fill="#0d2b17" stroke="#14532d" strokeWidth="1" />
          <path className="map-jungle-patch" d="M315,245 C375,215 435,205 480,210 L480,390 L225,390 C245,335 280,275 315,245 Z" fill="#0b2614" stroke="#14532d" strokeWidth="1" />

          {/* Grilla topográfica sutil */}
          <g stroke="rgba(167, 243, 208, 0.06)" strokeWidth="1">
            <line x1="0" y1="98" x2="480" y2="98" />
            <line x1="0" y1="195" x2="480" y2="195" />
            <line x1="0" y1="292" x2="480" y2="292" />
            <line x1="120" y1="0" x2="120" y2="390" />
            <line x1="240" y1="0" x2="240" y2="390" />
            <line x1="360" y1="0" x2="360" y2="390" />
          </g>

          {/* RÍO AMAZONAS (Eje troncal principal) */}
          <path
            className="map-river-base"
            d="M 264 282 C 276 266, 282 254, 286 244 C 308 218, 336 198, 368 182 C 405 166, 438 156, 474 146"
            strokeWidth="12"
            style={{ cursor: 'default' }}
          />
          <path
            className="map-river-sheen"
            d="M 264 282 C 276 266, 282 254, 286 244 C 308 218, 336 198, 368 182 C 405 166, 438 156, 474 146"
            strokeWidth="3.5"
          />

          {/* CUENCAS SECUNDARIAS / SELECCIONABLES (Clickeables) */}
          {Object.entries(MAPA_FLUVIAL_RUTAS).map(([id, cfg]) => (
            <g key={id} onClick={() => onSelectCuenca(id)}>
              <path
                className="map-river-base"
                d={cfg.riverPath}
                strokeWidth={id === 'napo' || id === 'maranon' ? 9 : 7}
              />
              <path
                className="map-river-sheen"
                d={cfg.riverPath}
                strokeWidth="2.5"
              />
            </g>
          ))}

          {/* ILUMINACIÓN NEÓN DE LA RUTA ACTIVA */}
          <path className="map-river-active-glow" d={activeRoute.riverPath} />
          <path className="map-river-active-core" d={activeRoute.riverPath} />
          <path
            ref={boatPathRef}
            className={`map-river-flow-dashes ${corriente < 1 ? 'upstream' : ''}`}
            d={activeRoute.boatPath}
          />

          {/* ETIQUETAS DE LOS RÍOS */}
          <text className="map-river-label" x="78" y="42">Río Napo</text>
          <text className="map-river-label" x="70" y="168">Río Nanay</text>
          <text className="map-river-label" x="172" y="294">Río Itaya</text>
          <text className="map-river-label" x="62" y="336">Río Marañón</text>
          <text className="map-river-label" x="372" y="196">Río Amazonas</text>

          {/* PUNTOS CLAVE Y POSTAS MÉDICAS */}
          {/* Santa Clotilde (Napo) */}
          <g onClick={() => onSelectCuenca('napo')} style={{ cursor: 'pointer' }}>
            <circle cx="162" cy="94" r={cuenca === 'napo' ? 6.5 : 5} fill={cuenca === 'napo' ? '#fde047' : '#38bdf8'} stroke="#04130a" strokeWidth="2" />
            <text className="map-town-label" x="170" y="84">Santa Clotilde 🏥</text>
          </g>

          {/* Mazán (Confluencia Napo) */}
          <g onClick={() => onSelectCuenca('napo')} style={{ cursor: 'pointer' }}>
            <circle cx="336" cy="160" r="5" fill="#94d82d" stroke="#04130a" strokeWidth="2" />
            <text className="map-town-label" x="330" y="146">Mazán</text>
          </g>

          {/* Santa María (Nanay) */}
          <g onClick={() => onSelectCuenca('nanay')} style={{ cursor: 'pointer' }}>
            <circle cx="168" cy="214" r={cuenca === 'nanay' ? 6.5 : 5} fill={cuenca === 'nanay' ? '#fde047' : '#38bdf8'} stroke="#04130a" strokeWidth="2" />
            <text className="map-town-label" x="122" y="232">Santa María 🏥</text>
          </g>

          {/* San Juan / Belén (Itaya) */}
          <g onClick={() => onSelectCuenca('itaya')} style={{ cursor: 'pointer' }}>
            <circle cx="250" cy="266" r={cuenca === 'itaya' ? 6.5 : 5} fill={cuenca === 'itaya' ? '#fde047' : '#38bdf8'} stroke="#04130a" strokeWidth="2" />
            <text className="map-town-label" x="256" y="284">San Juan 🏥</text>
          </g>

          {/* Nauta (Marañón) */}
          <g onClick={() => onSelectCuenca('maranon')} style={{ cursor: 'pointer' }}>
            <circle cx="156" cy="332" r={cuenca === 'maranon' ? 6.5 : 5} fill={cuenca === 'maranon' ? '#fde047' : '#38bdf8'} stroke="#04130a" strokeWidth="2" />
            <text className="map-town-label" x="136" y="354">Nauta 🏥</text>
          </g>

          {/* Iquitos (Hub Principal Amazonas) */}
          <g>
            <circle cx="286" cy="244" r="6.5" fill="#ffffff" stroke="#04130a" strokeWidth="2.5" />
            <circle cx="286" cy="244" r="2.8" fill="#dc2626" />
            <text className="map-town-label" x="297" y="246">Iquitos (Hosp.)</text>
          </g>

          {/* BEACON PULSANTE EN LA POSTA DE DESTINO ELEGIDA */}
          <g transform={`translate(${activeRoute.destino.x}, ${activeRoute.destino.y})`} style={{ pointerEvents: 'none' }}>
            <circle className="map-beacon-ring" cx="0" cy="0" r="10" />
            <circle className="map-beacon-ring map-beacon-ring-delay" cx="0" cy="0" r="10" />
            <circle cx="0" cy="0" r="7" fill="#f97316" stroke="#ffffff" strokeWidth="2" />
            <path d="M -3 0 L 3 0 M 0 -3 L 0 3" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          </g>

          {/* BARQUITO ANIMADO EN SVG */}
          <g ref={boatGroupRef} transform={`translate(${activeRoute.destino.x}, ${activeRoute.destino.y})`} style={{ pointerEvents: 'none' }}>
            {/* Estela de agua detrás del bote */}
            <path d="M -16 -3 Q -21 0 -16 3" fill="none" stroke="#bae6fd" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
            <path d="M -20 -5 Q -26 0 -20 5" fill="none" stroke="#7dd3fc" strokeWidth="1.1" strokeLinecap="round" opacity="0.55" />
            {/* Casco estilizado de embarcación amazónica */}
            <path d="M -11 -4.5 L 5 -4.5 L 13 0 L 5 4.5 L -11 4.5 Q -13 0 -11 -4.5 Z" fill="#fde047" stroke="#04130a" strokeWidth="1.8" />
            {/* Techo / Cabina médica */}
            <rect x="-6" y="-2.6" width="8" height="5.2" rx="1.5" fill="#ffffff" stroke="#04130a" strokeWidth="1.1" />
            {/* Cruz médica roja sobre el bote */}
            <path d="M -3.5 0 L -0.5 0 M -2 -1.5 L -2 1.5" stroke="#dc2626" strokeWidth="1.4" strokeLinecap="round" />
            {/* Luz de proa */}
            <circle cx="11" cy="0" r="1.8" fill="#ffffff" />
          </g>
        </svg>
      </div>

      <div className="herb-map-legend">
        <span className="herb-legend-item"><span className="legend-dot" style={{ background: '#34d399' }}></span> Ruta Iluminada</span>
        <span className="herb-legend-item"><span className="legend-dot" style={{ background: '#f97316' }}></span> Posta Destino</span>
        <span className="herb-legend-item">🚤 Toca un río o usa el selector</span>
      </div>
    </div>
  );
}

const SAPITO_FLOWER_WHITE =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="#ffffff" stroke="#1f2937" stroke-width="0.9"><circle cx="12" cy="6.2" r="3.4"/><circle cx="17.5" cy="10.2" r="3.4"/><circle cx="15.4" cy="16.6" r="3.4"/><circle cx="8.6" cy="16.6" r="3.4"/><circle cx="6.5" cy="10.2" r="3.4"/></g><circle cx="12" cy="11.8" r="2.7" fill="#fde047" stroke="#ca8a04" stroke-width="0.6"/></svg>';

const SAPITO_FLOWER_PINK =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="#fbcfe8" stroke="#be185d" stroke-width="0.75"><circle cx="12" cy="6.2" r="3.4"/><circle cx="17.5" cy="10.2" r="3.4"/><circle cx="15.4" cy="16.6" r="3.4"/><circle cx="8.6" cy="16.6" r="3.4"/><circle cx="6.5" cy="10.2" r="3.4"/></g><circle cx="12" cy="11.8" r="2.6" fill="#fef08a" stroke="#eab308" stroke-width="0.6"/></svg>';

const SAPITO_FLOWER_YELLOW =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="#fef08a" stroke="#ca8a04" stroke-width="0.8"><circle cx="12" cy="6.2" r="3.4"/><circle cx="17.5" cy="10.2" r="3.4"/><circle cx="15.4" cy="16.6" r="3.4"/><circle cx="8.6" cy="16.6" r="3.4"/><circle cx="6.5" cy="10.2" r="3.4"/></g><circle cx="12" cy="11.8" r="2.6" fill="#f97316" stroke="#c2410c" stroke-width="0.55"/></svg>';

const SAPITO_LEAF_GREEN =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 5C12 5 6.5 9.2 6.5 15.8c0 1.2.4 2.4 1 3.2 6.6-.2 11.5-4.8 11.5-14Z" fill="#84cc16" stroke="#14532d" stroke-width="1.2" stroke-linejoin="round"/><path d="M6.8 18.8c2.4-2.9 5.8-5.9 9.8-8.6" fill="none" stroke="#14532d" stroke-width="1.1" stroke-linecap="round"/></svg>';

const SAPITO_TRAIL_ITEMS = [
  SAPITO_FLOWER_WHITE,
  SAPITO_FLOWER_PINK,
  SAPITO_FLOWER_YELLOW,
  SAPITO_LEAF_GREEN,
  SAPITO_FLOWER_PINK,
  SAPITO_FLOWER_WHITE,
  SAPITO_LEAF_GREEN,
  SAPITO_FLOWER_YELLOW
];

/**
 * Cursor personalizado con el sapito de referencia y estela mágica de flores blancas y rosadas.
 * Se desactiva automáticamente en dispositivos táctiles para no interferir con scroll ni toques.
 */
function SapitoCursorTrail() {
  const followerRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const fineMouseQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!fineMouseQuery.matches) return;

    const htmlEl = document.documentElement;
    const followerEl = followerRef.current;
    const trailEl = trailRef.current;
    if (!followerEl || !trailEl) return;

    let enabled = true;
    let visible = false;
    let targetX = -100;
    let targetY = -100;
    let currX = -100;
    let currY = -100;
    let lastFlowerX = -999;
    let lastFlowerY = -999;
    let lastFlowerTime = 0;
    let flowerStep = 0;
    let rafId = null;

    const enableCursor = () => {
      enabled = true;
      htmlEl.classList.add('sapito-cursor-activo');
    };

    const disableCursor = () => {
      enabled = false;
      visible = false;
      followerEl.classList.remove('is-visible');
      htmlEl.classList.remove('sapito-cursor-activo');
    };

    enableCursor();

    const spawnFlower = (x, y) => {
      if (!enabled) return;
      while (trailEl.childElementCount >= 18) {
        trailEl.firstElementChild.remove();
      }
      const p = document.createElement('div');
      p.className = 'sapito-flower-particle';
      const size = 14 + (flowerStep % 4) * 2;
      const spreadX = ((flowerStep % 5) - 2) * 8;
      const spreadY = ((flowerStep % 3) - 1) * 7 + 8;
      const driftX = (((flowerStep * 7) % 9) - 4) * 5;
      const driftY = 12 + (flowerStep % 4) * 5;
      const rot = ((flowerStep % 2 === 0 ? 1 : -1) * (32 + (flowerStep % 4) * 14));

      p.style.left = `${x + spreadX}px`;
      p.style.top = `${y + spreadY}px`;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.setProperty('--tx', `${driftX}px`);
      p.style.setProperty('--ty', `${driftY}px`);
      p.style.setProperty('--rot', `${rot}deg`);
      p.innerHTML = SAPITO_TRAIL_ITEMS[flowerStep % SAPITO_TRAIL_ITEMS.length];
      flowerStep += 1;

      trailEl.appendChild(p);
      setTimeout(() => {
        if (p.parentNode) p.remove();
      }, 940);
    };

    const handlePointerMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') {
        disableCursor();
        return;
      }
      if (!enabled) enableCursor();

      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        currX = targetX;
        currY = targetY;
        visible = true;
        followerEl.classList.add('is-visible');
      }

      const interactiveTarget = e.target && e.target.closest
        ? e.target.closest('button, a, input, select, textarea, [role="button"], .botanical-card, .herb-intent-tile, .bundle-card, .map-river-base, .herb-scroll-cue')
        : null;
      followerEl.classList.toggle('is-hovering', Boolean(interactiveTarget));

      const now = performance.now();
      const dist = Math.hypot(targetX - lastFlowerX, targetY - lastFlowerY);
      if (dist >= 24 && now - lastFlowerTime >= 42) {
        lastFlowerX = targetX;
        lastFlowerY = targetY;
        lastFlowerTime = now;
        spawnFlower(targetX + 8, targetY + 12);
      }
    };

    const handlePointerDown = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      followerEl.classList.add('is-pressed');
      if (visible) spawnFlower(e.clientX + 6, e.clientY + 10);
    };

    const handlePointerUp = () => {
      followerEl.classList.remove('is-pressed');
    };

    const handleMouseLeave = () => {
      visible = false;
      followerEl.classList.remove('is-visible');
    };

    const handleTouchStart = () => {
      disableCursor();
    };

    const handleMediaChange = (ev) => {
      if (!ev.matches) disableCursor();
      else enableCursor();
    };

    const tick = () => {
      if (enabled && visible) {
        currX += (targetX - currX) * 0.28;
        currY += (targetY - currY) * 0.28;
        const tilt = Math.max(-14, Math.min(14, (targetX - currX) * 0.45));
        followerEl.style.transform = `translate3d(${currX - 12}px, ${currY - 8}px, 0) rotate(${tilt.toFixed(1)}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    if (fineMouseQuery.addEventListener) {
      fineMouseQuery.addEventListener('change', handleMediaChange);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      htmlEl.classList.remove('sapito-cursor-activo');
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchstart', handleTouchStart);
      if (fineMouseQuery.removeEventListener) {
        fineMouseQuery.removeEventListener('change', handleMediaChange);
      }
      trailEl.innerHTML = '';
    };
  }, []);

  return (
    <div className="sapito-cursor-layer" aria-hidden="true">
      <div ref={trailRef} className="sapito-trail-container" />
      <div ref={followerRef} className="sapito-cursor-follower">
        <img src="images/sapito_frasco_cursor.png" alt="" draggable={false} />
      </div>
    </div>
  );
}

export default function App() {
  const [activeModalItem, setActiveModalItem] = useState(null);
  const [speakingTargetId, setSpeakingTargetId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const speechTimerRef = useRef(null);
  const isSpeaking = speakingTargetId !== null;

  // Modo Sol (Alto Contraste Diurno para uso bajo sol intenso en ríos)
  const [modoSol, setModoSol] = useState(() => {
    try {
      return localStorage.getItem('guiaverde_modo_sol') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('guiaverde_modo_sol', String(modoSol));
    } catch {}
    if (modoSol) {
      document.body.classList.add('modo-sol-activo');
    } else {
      document.body.classList.remove('modo-sol-activo');
    }
  }, [modoSol]);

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
  const [recetaTipoIcono, setRecetaTipoIcono] = useState('hoja');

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
      tipoIcono: recetaTipoIcono,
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
    setRecetaTipoIcono('hoja');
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
  const [tablaBusqueda, setTablaBusqueda] = useState('');
  const [tablaFiltroParte, setTablaFiltroParte] = useState('todos');
  const botiquinSearchRef = useRef(null);

  const especiesTablaFiltradas = useMemo(() => {
    const term = tablaBusqueda.toLowerCase().trim();
    return ESPECIES_LORETO_TABLA.filter((item) => {
      const badges = getParteBadges(item.parte);
      const matchParte = tablaFiltroParte === 'todos' || badges.some((b) => b.tipo === tablaFiltroParte);
      const matchSearch =
        !term ||
        item.nombre.toLowerCase().includes(term) ||
        item.parte.toLowerCase().includes(term) ||
        item.uso.toLowerCase().includes(term);
      return matchParte && matchSearch;
    });
  }, [tablaBusqueda, tablaFiltroParte]);

  // Barra de Suscripción / Red Comunitaria Offline
  const [suscripcionContacto, setSuscripcionContacto] = useState('');
  const [suscripcionMensaje, setSuscripcionMensaje] = useState('');

  const handleSuscripcion = (e) => {
    e.preventDefault();
    const val = suscripcionContacto.trim();
    if (!val) return;
    try {
      const prev = JSON.parse(localStorage.getItem('guiaverde_suscriptores') || '[]');
      localStorage.setItem('guiaverde_suscriptores', JSON.stringify([{ contacto: val, fecha: new Date().toISOString() }, ...prev]));
    } catch {}
    setSuscripcionContacto('');
    setSuscripcionMensaje('¡Registro guardado! Recibirás boletines comunitarios y actualizaciones de la guía.');
  };

  const irABusqueda = () => {
    scrollToId('botiquin-section');
    setTimeout(() => {
      if (botiquinSearchRef.current) botiquinSearchRef.current.focus();
    }, 350);
  };

  // Estados de la Calculadora Fluvial
  const [calcCuenca, setCalcCuenca] = useState('napo');
  const [calcVelocidad, setCalcVelocidad] = useState(24);
  const [calcCorriente, setCalcCorriente] = useState(1.2);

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

  const stopSpeech = () => {
    if (speechTimerRef.current) {
      clearTimeout(speechTimerRef.current);
      speechTimerRef.current = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingTargetId(null);
  };

  const hablarTexto = (texto, targetId = 'general') => {
    if (speakingTargetId === targetId) {
      stopSpeech();
      return;
    }

    stopSpeech();
    setSpeakingTargetId(targetId);

    // Respaldo de duración estimada para animar ondas y resaltado incluso si el dispositivo no tiene voces TTS
    const fallbackDuration = Math.min(Math.max(texto.length * 62, 5000), 22000);
    speechTimerRef.current = setTimeout(() => {
      speechTimerRef.current = null;
      setSpeakingTargetId(null);
    }, fallbackDuration);

    if ('speechSynthesis' in window) {
      try {
        const u = new SpeechSynthesisUtterance(texto);
        u.lang = 'es-PE';
        u.rate = 0.9;
        u.onend = () => stopSpeech();
        window.speechSynthesis.speak(u);
      } catch {
        // Mantiene activa la simulación visual con ondas de audio
      }
    }
  };

  useEffect(() => {
    return () => {
      if (speechTimerRef.current) {
        clearTimeout(speechTimerRef.current);
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const scrollToId = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className={`herb-app-root ${modoSol ? 'modo-sol-activo' : ''}`}
      style={{
        '--leaf-title-tex': "url('/images/textura-titulo-hoja.jpg')",
        '--leaf-sub-tex': "url('/images/textura-subtitulos-hojas.jpg')",
        '--leaf-macaw-tex': "url('/images/textura-subtitulo-guacamayo.jpg')"
      }}
    >
      {/* Hojas ambientales en las esquinas (Modelo Herboria) */}
      <svg className="herb-corner-leaf herb-corner-leaf-l" viewBox="0 0 180 180" aria-hidden="true">
        <path d="M10 170C15 100 50 40 150 10c-20 45-40 70-80 85 45-5 80-20 100-45-10 55-55 110-160 120z" fill="#22c55e" />
      </svg>
      <svg className="herb-corner-leaf herb-corner-leaf-r" viewBox="0 0 180 180" aria-hidden="true">
        <path d="M170 170C165 100 130 40 30 10c20 45 40 70 80 85-45-5-80-20-100-45 10 55 55 110 160 120z" fill="#84cc16" />
      </svg>

      {/* 1. BARRA SUPERIOR DE ESTADO OFFLINE */}
      <div className="top-offline-strip">
        <span className="pulse-dot"></span>
        <span>MODO OFFLINE ACTIVO • GUÍA MÉDICA RURAL Y RUTAS FLUVIALES DE LORETO • FUNCIONA 100% SIN INTERNET</span>
      </div>

      {/* 2. NAVBAR HERBORIA CON BOTÓN MODO SOL Y SAMU 106 */}
      <nav className="herb-navbar">
        <div className="brand-herb-wrap" onClick={() => scrollToId('hero-section')}>
          <div className="brand-herb-icon">🌿</div>
          <div className="brand-herb-text">
            <h1>Guía Verde de Salud</h1>
            <small>Salud Río Loreto</small>
          </div>
        </div>

        <div className="nav-herb-links">
          <button className="nav-herb-link" onClick={() => scrollToId('hero-section')}>Inicio</button>
          <button className="nav-herb-link" onClick={() => scrollToId('collection-section')}>Guías Rápidas</button>
          <button className="nav-herb-link" onClick={() => scrollToId('bundles-section')}>Primeros Auxilios</button>
          <button className="nav-herb-link" onClick={() => scrollToId('calc-section')}>Rutas Fluviales</button>
          <button className="nav-herb-link" onClick={() => scrollToId('botiquin-section')}>Botiquín Natural</button>
          <button className="nav-herb-link" onClick={() => scrollToId('comunidad-section')}>Comunidad</button>
        </div>

        <div className="nav-herb-actions">
          <button
            type="button"
            className="nav-icon-circle-btn"
            onClick={irABusqueda}
            title="Buscar plantas o síntomas en el Botiquín"
            aria-label="Buscar plantas o síntomas"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>

          <button
            type="button"
            className="nav-icon-circle-btn"
            onClick={() => scrollToId('comunidad-section')}
            title="Espacio Comunitario y Perfil de Aportantes"
            aria-label="Ir al Espacio Comunitario"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M5 20a7 7 0 0 1 14 0" />
            </svg>
          </button>

          <button
            className="btn-sun-mode"
            onClick={() => setModoSol(prev => !prev)}
            title="Activar o desactivar Modo Sol (Alto Contraste para exteriores)"
            aria-pressed={modoSol}
          >
            <span>{modoSol ? '🌙' : '☀️'}</span>
            <span className="sun-mode-text">{modoSol ? 'Modo Selva' : 'Modo Sol'}</span>
          </button>

          <button
            className="btn-emergency-nav btn-emergency-high-contrast"
            onClick={() => alert('🚨 CANAL DE EMERGENCIA FLUVIAL LORETO:\n📞 Teléfono SAMU: 106 (Gratuito)\n📻 Radio HF: 5215 kHz\n🏥 Hospital de Apoyo Iquitos: (065) 26-4444\n🚤 Centro Salud Santa Clotilde: HF 5215 kHz')}
          >
            <span>🚨</span>
            <span>SAMU 106</span>
          </button>

          <button
            type="button"
            className="btn-mobile-menu"
            onClick={() => setMobileMenuOpen(prev => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          >
            {mobileMenuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Menú Desplegable Móvil (solo visible en pantallas pequeñas/tablets) */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`} role="navigation" aria-label="Menú móvil">
        <button type="button" className="mobile-nav-link-btn" onClick={() => scrollToId('hero-section')}>
          <span>🏠 Inicio</span><span>›</span>
        </button>
        <button type="button" className="mobile-nav-link-btn" onClick={() => scrollToId('collection-section')}>
          <span>⚡ Guías Rápidas por Síntoma</span><span>›</span>
        </button>
        <button type="button" className="mobile-nav-link-btn" onClick={() => scrollToId('bundles-section')}>
          <span>🚑 Primeros Auxilios Inmediatos</span><span>›</span>
        </button>
        <button type="button" className="mobile-nav-link-btn" onClick={() => scrollToId('calc-section')}>
          <span>🚤 Rutas Fluviales y Mapa</span><span>›</span>
        </button>
        <button type="button" className="mobile-nav-link-btn" onClick={() => scrollToId('botiquin-section')}>
          <span>🌿 Botiquín Natural (20 Plantas)</span><span>›</span>
        </button>
        <button type="button" className="mobile-nav-link-btn" onClick={() => scrollToId('comunidad-section')}>
          <span>💬 Comunidad, Sabios y Recetario</span><span>›</span>
        </button>
        <button type="button" className="mobile-nav-link-btn" onClick={() => { setMobileMenuOpen(false); irABusqueda(); }}>
          <span>🔍 Buscar Planta o Síntoma</span><span>›</span>
        </button>
      </div>

      {/* 3. HERO SECTION (MODELO HERBORIA DOME GLASS) */}
      <header id="hero-section" className="herb-hero">
        <div className="herb-hero-left">
          <span className="herb-eyebrow">NATURALEZA • CIENCIA • MEDICINA RURAL</span>

          {/* TÍTULO BOTÁNICO EN HOJAS DE MONSTERA CON PLANTITAS (IMAGEN 3) */}
          <div className="hero-leaf-title-wrapper" aria-label="Salud en los Ríos de Loreto">
            <svg className="hero-leaf-ornament hero-leaf-ornament-tl" viewBox="0 0 90 90" aria-hidden="true">
              <path d="M18 76C12 52 18 22 44 10c4 10 2 18-6 24 12-4 22-12 30-24 10 18 8 44-8 58-14 12-30 14-42 8z" fill="#15803d" stroke="#043e14" strokeWidth="3.5" />
              <path d="M22 72C36 48 48 34 64 18" stroke="#bbf7d0" strokeWidth="2.8" strokeLinecap="round" fill="none" />
              <path d="M38 48c10-2 18-6 24-12" stroke="#86efac" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
            <svg className="hero-leaf-ornament hero-leaf-ornament-tr" viewBox="0 0 90 90" aria-hidden="true">
              <path d="M80 10C52 12 24 30 14 62c14-5 24-14 28-26-5 14-12 24-24 30 8 10 22 14 38 9 20-7 28-30 24-65z" fill="#16a34a" stroke="#043e14" strokeWidth="3.5" />
              <path d="M75 15C52 34 36 50 20 65" stroke="#bbf7d0" strokeWidth="2.8" strokeLinecap="round" fill="none" />
              <path d="M48 38c8 2 16 1 24-4" stroke="#86efac" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
            <svg className="hero-leaf-ornament hero-leaf-ornament-bl" viewBox="0 0 80 80" aria-hidden="true">
              <path d="M10 68C14 42 30 22 58 14c-4 12-12 20-22 26 12-2 22-8 28-18 6 16-2 36-18 44-14 7-26 6-36 2z" fill="#15803d" stroke="#043e14" strokeWidth="3.2" />
              <path d="M14 64C28 46 40 34 54 20" stroke="#86efac" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            </svg>
            <svg className="hero-leaf-ornament hero-leaf-ornament-br" viewBox="0 0 90 90" aria-hidden="true">
              <path d="M76 74C48 76 22 60 12 32c14 4 24 12 28 22-4-12-12-22-22-28 10-10 26-12 42-4 16 9 22 28 16 52z" fill="#15803d" stroke="#043e14" strokeWidth="3.5" />
              <path d="M70 70C52 54 38 44 22 34" stroke="#bbf7d0" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            </svg>

            <h1 className="hero-leaf-title">
              <span className="hero-leaf-line">SALUD EN LOS</span>
              <span className="hero-leaf-line">RÍOS DE LORETO</span>
            </h1>
          </div>

          <BotanicalSubtitle as="h3" text="Protege la Vida en Cada Comunidad" size="lg" icon="🌿" />

          <p className="herb-hero-desc">
            Orientación médica inmediata ante mordeduras, fiebres y heridas, combinada con la sabiduría botánica de nuestras plantas amazónicas y cálculo exacto de navegación hacia la posta más cercana.
          </p>

          <div className="herb-hero-cta-row">
            <button className="btn-herb-lime" onClick={() => scrollToId('bundles-section')}>
              <span>🚨 Ver Primeros Auxilios</span>
              <span>→</span>
            </button>
            <button className="btn-herb-glass" onClick={() => scrollToId('calc-section')}>
              <span>⏱️ Calcular Tiempos de Río</span>
            </button>
          </div>

          <div className="herb-scroll-cue" onClick={() => scrollToId('collection-section')} style={{ cursor: 'pointer' }}>
            <span className="herb-scroll-mouse"></span>
            <span>Desliza para explorar la Guía Verde</span>
          </div>
        </div>

        {/* Lado Derecho: Campana de Cristal Botánica (Hero Glass Dome Herboria) */}
        <div className="herb-hero-dome-wrap">
          <div className="herb-iridescent-arc" aria-hidden="true"></div>
          <div className="herb-glass-dome">
            <div className="herb-dome-badge">Posta Conectada 24/7</div>
            <img src="images/red-fluvial.jpg" alt="Red Fluvial y Medicina Ancestral de Loreto" />
            <div className="herb-dome-overlay">
              <BotanicalSubtitle as="h3" text="Red Fluvial Santa Clotilde & Mazán" size="sm" icon="🏥" />
              <p>Monitoreo continuo de sueros antiofídicos y oxígeno medicinal en comunidades ribereñas del Río Napo y Nanay.</p>
              <div className="herb-dome-pills">
                <span className="herb-mini-pill">💉 8 Dosis Suero</span>
                <span className="herb-mini-pill">🫧 4 Balones O2</span>
                <span className="herb-mini-pill">📻 5215 kHz HF</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 4. BANDA CÁPSULA HORIZONTAL ("DISCOVER BY INTENTION" -> GUÍAS RÁPIDAS) */}
      <section id="collection-section" className="herb-intention-section">
        <div className="herb-intention-bar">
          <div className="herb-intention-intro">
            <BotanicalSubtitle as="h2" text="Guías Rápidas por Síntoma" size="sm" icon="🌿" />
            <p>Toca cualquier tarjeta para abrir el protocolo médico con voz guiada sin conexión.</p>
            <div className="herb-arrows-pair">
              <button className="herb-round-nav-btn" onClick={() => scrollToId('bundles-section')} title="Ver Urgencias">←</button>
              <button className="herb-round-nav-btn" onClick={() => scrollToId('botiquin-section')} title="Ver Botiquín">→</button>
            </div>
          </div>

          <div className="herb-intention-cards-row">
            <div className="herb-intent-tile" onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[0])}>
              <div className="herb-intent-img-box"><img src="images/mordedura-serpiente.jpg" alt="Mordedura" /></div>
              <BotanicalSubtitle as="h4" text="Mordedura Serpiente" size="xs" />
              <span className="intent-sub">Jergón, shushupe y suero.</span>
            </div>

            <div className="herb-intent-tile" onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[1])}>
              <div className="herb-intent-img-box"><img src="images/fiebre-dengue.jpg" alt="Fiebre" /></div>
              <BotanicalSubtitle as="h4" text="Fiebre y Dengue" size="xs" />
              <span className="intent-sub">Manejo térmico y alerta.</span>
            </div>

            <div className="herb-intent-tile" onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[2])}>
              <div className="herb-intent-img-box"><img src="images/cortes-machete.jpg" alt="Cortes" /></div>
              <BotanicalSubtitle as="h4" text="Cortes Machete" size="xs" />
              <span className="intent-sub">Presión firme y vendaje.</span>
            </div>

            <div className="herb-intent-tile" onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[3])}>
              <div className="herb-intent-img-box"><img src="images/diarrea-deshidratacion.jpg" alt="Diarrea" /></div>
              <BotanicalSubtitle as="h4" text="Diarrea y Suero" size="xs" />
              <span className="intent-sub">Rehidratación oral infantil.</span>
            </div>

            <div className="herb-intent-tile" onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[4])}>
              <div className="herb-intent-img-box"><img src="images/chuzo-raya.jpg" alt="Chuzo Raya" /></div>
              <BotanicalSubtitle as="h4" text="Chuzo de Raya" size="xs" />
              <span className="intent-sub">Agua caliente para alivio.</span>
            </div>

            <div className="herb-intent-tile" onClick={() => scrollToId('botiquin-section')}>
              <div className="herb-intent-img-box"><img src="images/plantas/4_matico.jpg" alt="Botiquín Natural" /></div>
              <BotanicalSubtitle as="h4" text="Botiquín Natural" size="xs" />
              <span className="intent-sub">20 plantas amazónicas reales.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BANDA "THE SCIENCE WITHIN" + TARJETAS DE PRIMEROS AUXILIOS INMEDIATOS */}
      <section id="bundles-section" className="herb-science-section">
        <div className="herb-science-showcase">
          <div className="herb-sphere-telemetry">
            <div className="herb-orb-frame">
              <img src="images/doctora_loreto.jpg" alt="Validación Clínica MINSA y Posta Médica Fluvial" />
            </div>
            <div className="herb-telemetry-card">
              <div className="telemetry-top-row">
                <span>Suero Antiofídico</span>
                <span className="telemetry-pct">100% Vital</span>
              </div>
              <div className="telemetry-bars">
                <span></span><span></span><span></span><span></span><span></span>
              </div>
              <div className="telemetry-kv-row">
                <span>Oxígeno Medicinal</span>
                <strong>8 Balones</strong>
              </div>
              <div className="telemetry-kv-row">
                <span>Validación Clínica</span>
                <strong>MINSA Loreto</strong>
              </div>
            </div>
          </div>

          <div className="herb-science-center">
            <span className="herb-eyebrow">LA CIENCIA EN LA SELVA • URGENCIAS FRECUENTES</span>
            <BotanicalSubtitle as="h2" text="Primeros Auxilios Inmediatos" size="md" icon="🌿" />
            <p>
              Protocolos paso a paso sobre qué hacer y qué NUNCA hacer mientras se organiza el traslado fluvial a la posta médica más cercana.
            </p>
            <div>
              <button className="btn-herb-lime" onClick={() => scrollToId('botiquin-section')}>
                <span>Explorar Botiquín Natural</span>
                <span>→</span>
              </button>
            </div>
          </div>

          <div className="herb-4pillars-col">
            <div className="herb-pillar-item">
              <div className="herb-pillar-icon">🛡️</div>
              <div>
                <strong>Suero Antiofídico 24/7</strong>
                <small>Stock verificado en postas de red</small>
              </div>
            </div>
            <div className="herb-pillar-item">
              <div className="herb-pillar-icon">💧</div>
              <div>
                <strong>Hidratación Oral Segura</strong>
                <small>Suero casero ante dengue y diarrea</small>
              </div>
            </div>
            <div className="herb-pillar-item">
              <div className="herb-pillar-icon">🩹</div>
              <div>
                <strong>Control de Hemorragias</strong>
                <small>Atención de cortes en chacra</small>
              </div>
            </div>
            <div className="herb-pillar-item">
              <div className="herb-pillar-icon">📡</div>
              <div>
                <strong>Radiofonía HF Activa</strong>
                <small>Canal 5215 kHz y SAMU 106</small>
              </div>
            </div>
          </div>
        </div>

        <div className="bundles-3grid">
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
                <button className="herb-circle-arrow-btn" onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[0])} title="Ver Protocolo">→</button>
              </div>
            </div>
          </div>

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
                <button className="herb-circle-arrow-btn" onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[1])} title="Ver Protocolo">→</button>
              </div>
            </div>
          </div>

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
                <button className="herb-circle-arrow-btn" onClick={() => setActiveModalItem(EMERGENCIAS_DATOS[2])} title="Ver Protocolo">→</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BANDA FLUVIAL INTERACTIVA: MAPA SVG ANIMADO + CALCULADORA + HOJA ORGÁNICA */}
      <section id="calc-section" className="herb-sourcing-section">
        <div className="herb-sourcing-grid">
          <FluvialInteractiveMap
            cuenca={calcCuenca}
            velocidad={calcVelocidad}
            corriente={calcCorriente}
            velReal={calculoNavegacion.velReal}
            onSelectCuenca={setCalcCuenca}
          />

          <div className="herb-calc-panel">
            <span className="herb-eyebrow">RUTAS Y TIEMPOS DE RÍO</span>
            <BotanicalSubtitle as="h2" text="Una Ruta Segura en el Río Loreto" size="md" icon="🌿" />
            <p>
              Calcula las horas y minutos exactos de navegación según tu cuenca, embarcación y corriente para llegar a tiempo con suero y oxígeno.
            </p>

            <div className="calc-inputs-stack">
              <div className="calc-input-group">
                <label htmlFor="selCuenca">1. Cuenca o Río de Origen:</label>
                <select id="selCuenca" className="calc-select-herb" value={calcCuenca} onChange={(e) => setCalcCuenca(e.target.value)}>
                  {RUTAS_CUENCAS.map(r => (
                    <option key={r.id} value={r.id}>{r.nombre} — {r.subtitulo} ({r.distanciaKm} km)</option>
                  ))}
                </select>
              </div>

              <div className="calc-input-group">
                <label htmlFor="selBote">2. Tipo de Embarcación:</label>
                <select id="selBote" className="calc-select-herb" value={calcVelocidad} onChange={(e) => setCalcVelocidad(Number(e.target.value))}>
                  <option value={12}>Peque-peque artesanal (12 km/h)</option>
                  <option value={24}>Bote con motor fuera de borda (24 km/h)</option>
                  <option value={45}>Deslizador rápido de emergencia (45 km/h)</option>
                </select>
              </div>

              <div className="calc-input-group">
                <label htmlFor="selCorriente">3. Sentido de la Corriente del Río:</label>
                <select id="selCorriente" className="calc-select-herb" value={calcCorriente} onChange={(e) => setCalcCorriente(Number(e.target.value))}>
                  <option value={1.2}>Aguas abajo (Corriente a favor +20%)</option>
                  <option value={1.0}>Aguas tranquilas / Remanso normal</option>
                  <option value={0.75}>Aguas arriba (Contra corriente -25%)</option>
                </select>
              </div>
            </div>

            <div className="calc-result-banner">
              <div>
                <small style={{ fontWeight: 700, display: 'block' }}>Tiempo Estimado de Viaje</small>
                <div className="calc-time-big">
                  {calculoNavegacion.horas > 0 && `${calculoNavegacion.horas} h `}{calculoNavegacion.minutos} min
                </div>
              </div>
              <div className="calc-dest-txt">
                Destino: <strong>{rutaSeleccionada.posta}</strong><br />
                ~{calculoNavegacion.distancia} km a ~{calculoNavegacion.velReal} km/h
              </div>
            </div>

            <div className="supplies-mini-row">
              <div className="supply-chip">💉 {rutaSeleccionada.suero}</div>
              <div className="supply-chip">🫧 {rutaSeleccionada.oxigeno}</div>
              <div className="supply-chip">🦟 {rutaSeleccionada.pruebasDengue}</div>
              <div className="supply-chip">📻 HF: {rutaSeleccionada.radio}</div>
            </div>

            <button
              className="btn-emergency-nav btn-emergency-high-contrast"
              style={{ justifyContent: 'center', width: '100%', padding: '13px 20px' }}
              onClick={() => alert(`🚨 ALERTA FLUVIAL ACTIVADA:\nDestino: ${rutaSeleccionada.posta}\nFrecuencia Radio: ${rutaSeleccionada.radio}\nLlamada SAMU: 106\nDistancia de río: ${rutaSeleccionada.distanciaKm} km\nTiempo calculado: ${calculoNavegacion.horas}h ${calculoNavegacion.minutos}m`)}
            >
              <span>🚨 Activar Alerta Fluvial SAMU 106</span>
            </button>
          </div>

          <div className="herb-leaf-pod">
            <div className="pod-photo-banner">
              <img src="images/red-fluvial.jpg" alt="Red de Salud Fluvial y Transporte en Loreto" />
            </div>
            <BotanicalSubtitle as="h3" text="Nuestra Red de Salud Fluvial" size="sm" />
            <div className="herb-pod-row">
              <div className="herb-pod-ico">🏥</div>
              <div>
                <strong>4 Postas Conectadas</strong>
                <small>Santa Clotilde, Nauta y Nanay</small>
              </div>
            </div>
            <div className="herb-pod-row">
              <div className="herb-pod-ico">💉</div>
              <div>
                <strong>16+ Sueros Polivalentes</strong>
                <small>Stock antiofídico permanente</small>
              </div>
            </div>
            <div className="herb-pod-row">
              <div className="herb-pod-ico">🫧</div>
              <div>
                <strong>8 Balones de Oxígeno</strong>
                <small>Recarga fluvial garantizada</small>
              </div>
            </div>
            <div className="herb-pod-row">
              <div className="herb-pod-ico">📻</div>
              <div>
                <strong>Radio HF 24/7 • SAMU 106</strong>
                <small>Enlace directo 5215 kHz</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BANDA BOTIQUÍN NATURAL AMAZÓNICO */}
      <section id="botiquin-section" className="herb-botiquin-section">
        <div className="herb-botiquin-header">
          <div>
            <span className="herb-eyebrow">ETNOBOTÁNICA DE LORETO • 20 FICHAS CON FOTOS REALES</span>
            <BotanicalSubtitle as="h2" text="Botiquín Natural Amazónico" size="md" icon="🌿" />
          </div>
          <p>
            Catálogo etnobotánico verificado de Loreto: fichas prácticas de 20 remedios tradicionales con fotos reales, tabla de 10 especies adicionales, advertencias sanitarias y fuentes bibliográficas oficiales.
          </p>
        </div>

        <div className="herb-controls-bar">
          <div className="herb-search-box">
            <span className="herb-search-ico">🔍</span>
            <input
              ref={botiquinSearchRef}
              type="text"
              placeholder="Buscar planta, síntoma (ej. kion, tos, fiebre, estómago, uña de gato)..."
              value={botiquinBusqueda}
              onChange={(e) => setBotiquinBusqueda(e.target.value)}
            />
          </div>

          <div className="herb-filter-tabs">
            <button className={`btn-herb-tab ${botiquinFiltro === 'todos' ? 'active' : ''}`} onClick={() => setBotiquinFiltro('todos')}>
              🌿 Todas (20)
            </button>
            <button className={`btn-herb-tab ${botiquinFiltro === 'tos' ? 'active' : ''}`} onClick={() => setBotiquinFiltro('tos')}>
              🍵 Tos, Gripe y Garganta (8)
            </button>
            <button className={`btn-herb-tab ${botiquinFiltro === 'estomago' ? 'active' : ''}`} onClick={() => setBotiquinFiltro('estomago')}>
              🌱 Estómago y Digestión (5)
            </button>
            <button className={`btn-herb-tab ${botiquinFiltro === 'cortezas' ? 'active' : ''}`} onClick={() => setBotiquinFiltro('cortezas')}>
              🪵 Cortezas y Frutos (7)
            </button>
            <button className={`btn-herb-tab ${botiquinFiltro === 'tabla' ? 'active' : ''}`} onClick={() => setBotiquinFiltro('tabla')}>
              📋 Ver Tabla Loreto (10)
            </button>
          </div>
        </div>

        {botiquinFiltro !== 'tabla' && (
          <div className="botiquin-cards-grid">
            {plantasFiltradas.map((p) => {
              const cardAudioId = `planta-${p.id}`;
              const isCardSpeaking = speakingTargetId === cardAudioId;
              return (
                <div
                  key={p.id}
                  className={`botanical-card ${isCardSpeaking ? 'is-speaking-card' : ''}`}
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
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, opacity: 0.75 }}>#{p.id}</span>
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
                      <span className="botanical-detail-label">
                        <BotiquinDetailIcon kind="ingredientes" />
                        <span>Ingredientes / Parte:</span>
                      </span>
                      <span>{p.ingredientes}</span>
                    </div>
                    <div className="botanical-detail-row">
                      <span className="botanical-detail-label">
                        <BotiquinDetailIcon kind="preparacion" />
                        <span>Preparación tradicional:</span>
                      </span>
                      <span>{p.preparacion}</span>
                    </div>
                    <div className="botanical-detail-row">
                      <span className="botanical-detail-label">
                        <BotiquinDetailIcon kind="uso" />
                        <span>Uso popular reportado:</span>
                      </span>
                      <span>{p.uso}</span>
                    </div>
                  </div>

                  <div className="botanical-alert-box">
                    <strong>⚠️ Precaución:</strong> {p.precaucion}
                  </div>

                  <div className="botanical-card-actions">
                    <button
                      type="button"
                      className={`btn-card-listen ${isCardSpeaking ? 'is-speaking' : ''}`}
                      aria-pressed={isCardSpeaking}
                      onClick={(e) => {
                        e.stopPropagation();
                        hablarTexto(
                          `${p.nombre}. Ingredientes: ${p.ingredientes}. Preparación tradicional: ${p.preparacion}. Uso tradicional: ${p.uso}. Precaución importante: ${p.precaucion}`,
                          cardAudioId
                        );
                      }}
                    >
                      {isCardSpeaking ? (
                        <>
                          <span className="audio-wave-bars" aria-hidden="true">
                            <span className="audio-wave-bar"></span>
                            <span className="audio-wave-bar"></span>
                            <span className="audio-wave-bar"></span>
                            <span className="audio-wave-bar"></span>
                            <span className="audio-wave-bar"></span>
                          </span>
                          <span>Leyendo ficha... (Detener)</span>
                        </>
                      ) : (
                        <>
                          <span>🔊</span>
                          <span>Escuchar Ficha</span>
                        </>
                      )}
                    </button>
                    <button className="herb-circle-arrow-btn" aria-label={`Ver ficha de ${p.nombre}`}>›</button>
                  </div>
                </div>
              );
            })}

            {plantasFiltradas.length === 0 && (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', borderRadius: '20px', border: '1px dashed var(--herb-lime)' }}>
                <p style={{ marginBottom: '12px' }}>No se encontraron plantas medicinales con "{botiquinBusqueda}".</p>
                <button className="btn-herb-lime" onClick={() => { setBotiquinBusqueda(''); setBotiquinFiltro('todos'); }}>
                  Ver todo el catálogo
                </button>
              </div>
            )}
          </div>
        )}

        <div id="tabla-especies" className="botiquin-table-wrapper">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <span style={{ fontSize: '1.4rem' }}>📋</span>
            <BotanicalSubtitle as="h3" text="Otros Nombres de Plantas Medicinales de Loreto (Catálogo Complementario)" size="sm" />
          </div>
          <p>
            Especies vegetales registradas en publicaciones sobre flora medicinal amazónica para incorporar a la biblioteca comunitaria. No todas cuentan con dosificación segura o indicación clínica comprobada.
          </p>

          <div className="table-controls-row">
            <div className="table-search-box">
              <span aria-hidden="true">🔍</span>
              <input
                type="text"
                placeholder="Filtrar especie, parte vegetal o uso (ej. abuta, corteza, fiebre)..."
                value={tablaBusqueda}
                onChange={(e) => setTablaBusqueda(e.target.value)}
                aria-label="Buscar en catálogo complementario de Loreto"
              />
            </div>

            <div className="table-filter-pills" role="group" aria-label="Filtrar tabla por parte vegetal">
              <button
                type="button"
                className={`btn-table-filter ${tablaFiltroParte === 'todos' ? 'active' : ''}`}
                onClick={() => setTablaFiltroParte('todos')}
              >
                Todas ({ESPECIES_LORETO_TABLA.length})
              </button>
              <button
                type="button"
                className={`btn-table-filter ${tablaFiltroParte === 'hojas' ? 'active' : ''}`}
                onClick={() => setTablaFiltroParte('hojas')}
              >
                🌿 Hojas
              </button>
              <button
                type="button"
                className={`btn-table-filter ${tablaFiltroParte === 'corteza' ? 'active' : ''}`}
                onClick={() => setTablaFiltroParte('corteza')}
              >
                🪵 Corteza / Raíz
              </button>
              <button
                type="button"
                className={`btn-table-filter ${tablaFiltroParte === 'fruto' ? 'active' : ''}`}
                onClick={() => setTablaFiltroParte('fruto')}
              >
                🍊 Fruto / Semilla
              </button>
            </div>
          </div>

          <div className="table-responsive-box">
            <table className="plantas-loreto-table">
              <thead>
                <tr>
                  <th style={{ width: '26%' }}>Nombre Popular</th>
                  <th style={{ width: '30%' }}>Parte Vegetal</th>
                  <th style={{ width: '44%' }}>Uso Tradicional Registrado</th>
                </tr>
              </thead>
              <tbody>
                {especiesTablaFiltradas.map((item, idx) => {
                  const badges = getParteBadges(item.parte);
                  return (
                    <tr key={idx}>
                      <td>
                        <div className="table-species-cell">
                          {item.imagen && (
                            <img src={item.imagen} alt={item.nombre} className="table-species-thumb" />
                          )}
                          <span style={{ fontWeight: 800, color: 'var(--herb-lime-bright)' }}>{item.nombre}</span>
                        </div>
                      </td>
                      <td>
                        <div className="parte-pills-wrap">
                          {badges.map((b, bIdx) => (
                            <span key={bIdx} className={`parte-pill parte-pill--${b.tipo}`}>
                              <span aria-hidden="true">{b.icono}</span>
                              <span>{b.etiqueta}</span>
                            </span>
                          ))}
                        </div>
                      </td>
                      <td>{item.uso}</td>
                    </tr>
                  );
                })}
                {especiesTablaFiltradas.length === 0 && (
                  <tr>
                    <td colSpan={3} style={{ textAlign: 'center', padding: '22px' }}>
                      No hay coincidencias con "{tablaBusqueda}".{' '}
                      <button
                        type="button"
                        className="btn-table-filter active"
                        style={{ marginLeft: '8px' }}
                        onClick={() => { setTablaBusqueda(''); setTablaFiltroParte('todos'); }}
                      >
                        Mostrar todas
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="safety-guidelines-box">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span>🛡️</span>
            <BotanicalSubtitle as="span" text="Recomendaciones Importantes para la Guía Verde de Salud" size="sm" />
          </h3>
          <p>
            En el contexto ribereño y rural de Loreto, es fundamental diferenciar con total claridad tres aspectos al utilizar medicina natural:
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
            <li><strong>Para diarrea aguda:</strong> Priorizar siempre el suero de rehidratación oral. Las plantas astringentes no reemplazan líquidos ni electrolitos.</li>
            <li><strong>Para fiebre alta:</strong> En Loreto circulan dengue, malaria y leptospirosis. NUNCA administrar ibuprofeno ni aspirina por riesgo de hemorragia fatal.</li>
            <li><strong>Para heridas y cortes:</strong> Lavar con agua hervida limpia y jabón. Si son profundas o por machete sucio, trasladar a la posta para sutura y vacuna antitetánica.</li>
            <li><strong>Para mordeduras de serpientes o rayas:</strong> ¡ACUDIR URGENTEMENTE A LA POSTA MÉDICA! El único tratamiento eficaz contra el veneno es el suero antiofídico del MINSA.</li>
          </ul>
        </div>

        <div className="sources-bibliography-box">
          <h4>📚 Fuentes Bibliográficas e Investigaciones Científicas</h4>
          <ol className="sources-ol">
            {FUENTES_BIBLIOGRAFICAS.map((fuente, idx) => (
              <li key={idx}>{fuente}</li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. BANDA COMUNITARIA: TESTIMONIOS + CÁPSULA MOTIVACIÓN + RECETARIO COLABORATIVO */}
      <section id="comunidad-section" className="herb-community-section">
        <div className="community-header-wrap">
          <BotanicalSubtitle as="h2" text="Comunidad, Saberes y Aliento" size="md" icon="🌿" />
          <p>
            Espacio interactivo offline para compartir testimonios, recibir palabras de aliento en momentos difíciles y guardar recetas botánicas familiares.
          </p>
        </div>

        <div className="community-nav-tabs">
          <button className={`btn-community-tab ${activeCommunityTab === 'todos' ? 'active' : ''}`} onClick={() => setActiveCommunityTab('todos')}>
            🌐 Ver Todo ({SABIOS_COMUNIDAD.length + testimonios.length + frases.length + recetas.length})
          </button>
          <button className={`btn-community-tab ${activeCommunityTab === 'sabios' ? 'active' : ''}`} onClick={() => setActiveCommunityTab('sabios')}>
            👵 Sabios y Promotores ({SABIOS_COMUNIDAD.length})
          </button>
          <button className={`btn-community-tab ${activeCommunityTab === 'testimonios' ? 'active' : ''}`} onClick={() => setActiveCommunityTab('testimonios')}>
            💬 Opiniones ({testimonios.length})
          </button>
          <button className={`btn-community-tab ${activeCommunityTab === 'motivacion' ? 'active' : ''}`} onClick={() => setActiveCommunityTab('motivacion')}>
            ✨ Motivación ({frases.length})
          </button>
          <button className={`btn-community-tab ${activeCommunityTab === 'recetario' ? 'active' : ''}`} onClick={() => setActiveCommunityTab('recetario')}>
            🌿 Recetario ({recetas.length})
          </button>
        </div>

        {(activeCommunityTab === 'todos' || activeCommunityTab === 'sabios') && (
          <div className="sabios-block-wrap">
            <div className="sabios-section-head">
              <div>
                <BotanicalSubtitle as="h3" text="Historias y Sabios Locales de Loreto" size="sm" icon="🗣️" />
                <p>
                  Promotores de salud, médicas rurales y sabias tradicionales comparten prevención en lenguas amazónicas (Kukama, Ticuna y Shipibo) con lectura en voz alta.
                </p>
              </div>
            </div>

            <div className="sabios-cards-grid">
              {SABIOS_COMUNIDAD.map((s) => {
                const sabioAudioId = `sabio-${s.id}`;
                const isSabioSpeaking = speakingTargetId === sabioAudioId;
                return (
                  <article key={s.id} className={`sabio-card ${isSabioSpeaking ? 'is-speaking-card' : ''}`}>
                    <div className="sabio-card-top">
                      <div className="sabio-portrait-ring">
                        <img src={s.imagen} alt={s.nombre} />
                      </div>
                      <div className="sabio-identity">
                        <h4>{s.nombre}</h4>
                        <span className="sabio-role-sub">{s.rol}</span>
                      </div>
                    </div>

                    <span className="sabio-dialect-pill">{s.dialecto}</span>

                    <div className="sabio-quote-dialect">{s.fraseDialecto}</div>

                    <p className="sabio-quote-es">{s.consejo}</p>

                    <button
                      type="button"
                      className={`btn-card-listen ${isSabioSpeaking ? 'is-speaking' : ''}`}
                      aria-pressed={isSabioSpeaking}
                      onClick={() => hablarTexto(s.audioTexto, sabioAudioId)}
                    >
                      {isSabioSpeaking ? (
                        <>
                          <span className="audio-wave-bars" aria-hidden="true">
                            <span className="audio-wave-bar"></span>
                            <span className="audio-wave-bar"></span>
                            <span className="audio-wave-bar"></span>
                            <span className="audio-wave-bar"></span>
                            <span className="audio-wave-bar"></span>
                          </span>
                          <span>Escuchando consejo... (Detener)</span>
                        </>
                      ) : (
                        <>
                          <span>🔊</span>
                          <span>Escuchar Consejo en Voz Alta</span>
                        </>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {(activeCommunityTab === 'todos' || activeCommunityTab === 'testimonios') && (
          <div style={{ marginBottom: '48px' }}>
            <div className="herb-testimonials-row">
              <div>
                <BotanicalSubtitle as="h3" text="Opiniones y Testimonios de Nuestras Comunidades" size="sm" icon="💬" />
                <p style={{ fontSize: '0.88rem', color: 'var(--herb-text-soft)', marginTop: '8px' }}>
                  Experiencias reales de pobladores, maestros y promotores en el río y la chacra.
                </p>
              </div>

              <div className="testimonials-cards-grid">
                {testimonios.map((t) => {
                  const avatarSrc = resolverTestimonioAvatar(t);
                  return (
                    <div key={t.id} className="testimonial-display-card">
                      <div className="testimonial-card-header">
                        <div className="testimonial-avatar">
                          {avatarSrc ? (
                            <img src={avatarSrc} alt={t.nombre} />
                          ) : (
                            t.nombre.charAt(0).toUpperCase()
                          )}
                        </div>
                        <div className="testimonial-meta">
                          <h5>{t.nombre}</h5>
                          <small>📍 {t.comunidad} • {t.fecha}</small>
                        </div>
                      </div>
                      <div className="testimonial-stars-display">{'★'.repeat(t.estrellas)}{'☆'.repeat(5 - t.estrellas)}</div>
                      <p className="testimonial-card-text">“{t.mensaje}”</p>
                      <div className="testimonial-verified-badge">✓ Testimonio Comunitario Verificado</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="community-form-card">
              <BotanicalSubtitle as="h3" text="Deja tu Opinión o Testimonio" size="xs" icon="✍️" />
              <p>Tu mensaje ayudará y orientará a más familias de Loreto. Funciona sin conexión.</p>
              <form onSubmit={handlePublicarTestimonio}>
                <div className="recipe-fields-grid">
                  <div className="form-field-group">
                    <label>Tu Nombre o Apodo:</label>
                    <input type="text" className="form-field-input" placeholder="Ej. Rosaura Huamán" value={testimonioNombre} onChange={(e) => setTestimonioNombre(e.target.value)} required />
                  </div>
                  <div className="form-field-group">
                    <label>Comunidad o Cuenca (Opcional):</label>
                    <input type="text" className="form-field-input" placeholder="Ej. Mazán - Río Napo" value={testimonioComunidad} onChange={(e) => setTestimonioComunidad(e.target.value)} />
                  </div>
                </div>
                <div className="form-field-group">
                  <label>Tu Puntuación:</label>
                  <div className="stars-rating-selector">
                    {[1, 2, 3, 4, 5].map(num => (
                      <button key={num} type="button" className={`star-btn ${testimonioEstrellas >= num ? 'active' : ''}`} onClick={() => setTestimonioEstrellas(num)}>★</button>
                    ))}
                    <span className="star-rating-label">{testimonioEstrellas}/5 Excelente</span>
                  </div>
                </div>
                <div className="form-field-group">
                  <label>Mensaje o Experiencia:</label>
                  <textarea className="form-field-textarea" placeholder="Cuéntanos cómo te ayudó la guía..." value={testimonioMensaje} onChange={(e) => setTestimonioMensaje(e.target.value)} required />
                </div>
                <button type="submit" className="btn-herb-lime">💬 Publicar Mi Testimonio →</button>
              </form>
            </div>
          </div>
        )}

        {(activeCommunityTab === 'todos' || activeCommunityTab === 'motivacion') && (
          <div className="herb-motivation-capsule">
            <span className="motivation-pill-tag">✨ EL RINCÓN DE LA MOTIVACIÓN Y ESPERANZA</span>
            <div className="motivation-quote-text">
              “{frases[fraseActualIdx]?.frase || 'La salud y la calma florecen cuando cuidamos con amor de nuestra gente.'}”
            </div>
            <span className="motivation-author-tag">— {frases[fraseActualIdx]?.autor || 'Sabiduría Amazónica'}</span>
            <div className="motivation-actions-row">
              <button className="btn-herb-lime" onClick={handleSiguienteFrase}>✨ Otra Frase de Aliento →</button>
              <button
                className="btn-herb-glass"
                onClick={() => {
                  const f = frases[fraseActualIdx];
                  if (f) hablarTexto(`${f.frase}. ${f.autor}`, 'frase-motivacion');
                }}
              >
                {speakingTargetId === 'frase-motivacion' ? '⏹️ Detener Voz' : '🔊 Escuchar en Voz Alta'}
              </button>
              <button className="btn-herb-glass" onClick={() => setMostrarFormFrase(!mostrarFormFrase)}>
                ✍️ {mostrarFormFrase ? 'Cerrar' : 'Aportar una Frase'}
              </button>
            </div>

            {mostrarFormFrase && (
              <div className="motivation-form-expand">
                <form onSubmit={handlePublicarFrase}>
                  <div className="form-field-group">
                    <label>Tu Frase Motivacional:</label>
                    <textarea className="form-field-textarea" rows="3" placeholder="Escribe un mensaje de ánimo para las familias..." value={fraseTexto} onChange={(e) => setFraseTexto(e.target.value)} required />
                  </div>
                  <div className="form-field-group">
                    <label>Tu Nombre o Dedicatoria (Opcional):</label>
                    <input type="text" className="form-field-input" placeholder="Ej. Un vecino de Bellavista Nanay" value={fraseAutor} onChange={(e) => setFraseAutor(e.target.value)} />
                  </div>
                  <button type="submit" className="btn-herb-lime" style={{ width: '100%', justifyContent: 'center' }}>✨ Publicar Frase</button>
                </form>
              </div>
            )}
          </div>
        )}

        {(activeCommunityTab === 'todos' || activeCommunityTab === 'recetario') && (
          <div>
            <div className="recetario-top-actions">
              <div>
                <BotanicalSubtitle as="h3" text="Recetario Colaborativo de Saberes Tradicionales" size="sm" icon="🌿" />
                <p style={{ fontSize: '0.88rem', color: 'var(--herb-text-soft)' }}>Aportes de familias de Loreto con ingredientes exactos y precauciones responsables.</p>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                <input type="text" className="form-field-input" style={{ width: '240px' }} placeholder="🔍 Buscar receta o planta..." value={busquedaReceta} onChange={(e) => setBusquedaReceta(e.target.value)} />
                <button className="btn-herb-lime" onClick={() => setMostrarFormReceta(!mostrarFormReceta)}>
                  {mostrarFormReceta ? '✕ Cerrar Formulario' : '➕ Compartir Receta'}
                </button>
              </div>
            </div>

            {mostrarFormReceta && (
              <div className="recipe-form-container">
                <BotanicalSubtitle as="h3" text="Nueva Ficha Botánica Comunitaria" size="xs" icon="🌱" />
                <p>Detalla cantidades e indicaciones claras para un uso familiar seguro.</p>
                <form onSubmit={handlePublicarReceta}>
                  <div className="recipe-fields-grid">
                    <div className="form-field-group">
                      <label>1. Nombre de la Planta o Remedio:</label>
                      <input type="text" className="form-field-input" placeholder="Ej. Té de Hojas de Guayaba" value={recetaNombre} onChange={(e) => setRecetaNombre(e.target.value)} required />
                    </div>
                    <div className="form-field-group">
                      <label>Tu Nombre o Comunidad:</label>
                      <input type="text" className="form-field-input" placeholder="Ej. Familia Murayari" value={recetaAutor} onChange={(e) => setRecetaAutor(e.target.value)} />
                    </div>
                    <div className="form-field-group recipe-field-full">
                      <label>Identidad Visual / Ícono de la Receta:</label>
                      <div className="recipe-icon-selector" role="group" aria-label="Elegir ícono representativo de la receta">
                        {RECETA_ICONOS_OPCIONES.map((op) => (
                          <button
                            key={op.id}
                            type="button"
                            className={`recipe-icon-option ${recetaTipoIcono === op.id ? 'active' : ''}`}
                            aria-pressed={recetaTipoIcono === op.id}
                            onClick={() => setRecetaTipoIcono(op.id)}
                          >
                            <RecetaTipoSvg tipo={op.id} />
                            <span>{op.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="form-field-group recipe-field-full">
                      <label>2. Ingredientes Necesarios (con cantidades):</label>
                      <textarea className="form-field-textarea" rows="2" placeholder="Ej. 6 hojas tiernas de guayabo, 1 litro de agua hervida..." value={recetaIngredientes} onChange={(e) => setRecetaIngredientes(e.target.value)} required />
                    </div>
                    <div className="form-field-group recipe-field-full">
                      <label>3. Preparación Paso a Paso:</label>
                      <textarea className="form-field-textarea" rows="3" placeholder="1. Lavar las hojas. 2. Hervir 5 minutos..." value={recetaPreparacion} onChange={(e) => setRecetaPreparacion(e.target.value)} required />
                    </div>
                    <div className="form-field-group">
                      <label>4. Posología / Frecuencia:</label>
                      <input type="text" className="form-field-input" placeholder="Ej. 1/2 taza tibia 2 veces al día" value={recetaPosologia} onChange={(e) => setRecetaPosologia(e.target.value)} />
                    </div>
                    <div className="form-field-group">
                      <label>5. Dieta o Estilo de Vida:</label>
                      <input type="text" className="form-field-input" placeholder="Ej. Guardar reposo y tomar agua limpia" value={recetaDieta} onChange={(e) => setRecetaDieta(e.target.value)} />
                    </div>
                    <div className="form-field-group recipe-field-full">
                      <label>6. Precauciones e Incompatibilidades:</label>
                      <textarea className="form-field-textarea" rows="2" placeholder="Ej. No dar a menores de 1 año..." value={recetaPrecauciones} onChange={(e) => setRecetaPrecauciones(e.target.value)} />
                    </div>
                  </div>
                  <button type="submit" className="btn-herb-lime">🌱 Guardar Ficha Botánica →</button>
                </form>
              </div>
            )}

            <div className="recipes-cards-grid">
              {recetasFiltradas.map((r) => {
                const metaIcono = resolverRecetaMeta(r);
                const imgReceta = resolverRecetaImagen(r);
                const recetaAudioId = `receta-${r.id}`;
                const isRecetaSpeaking = speakingTargetId === recetaAudioId;
                return (
                  <div key={r.id} className={`recipe-botanical-card ${isRecetaSpeaking ? 'is-speaking-card' : ''}`}>
                    <div className="recipe-photo-banner">
                      <img src={imgReceta.src} alt={r.nombre} />
                      <span className="recipe-photo-caption">📷 {imgReceta.caption}</span>
                    </div>
                    <div className="recipe-card-header">
                      <div className={`recipe-icon-orb recipe-orb--${metaIcono.id}`} title={metaIcono.badge}>
                        <RecetaTipoSvg tipo={metaIcono.id} />
                      </div>
                      <div className="recipe-header-title-box">
                        <h4>{r.nombre}</h4>
                        <div className="recipe-header-meta-row">
                          <span className="recipe-type-pill">{metaIcono.label}</span>
                          <div className="recipe-community-badge">🌱 Ficha Botánica • Por: {r.autor}</div>
                        </div>
                      </div>
                    </div>
                    <div className="recipe-detail-block"><strong>🥣 Ingredientes:</strong> {r.ingredientes}</div>
                    <div className="recipe-detail-block"><strong>⚗️ Preparación:</strong> {r.preparacion}</div>
                    <div className="recipe-detail-block"><strong>⏱️ Posología:</strong> {r.posologia}</div>
                    <div className="recipe-diet-box"><strong>🥗 Dieta y Cuidado:</strong> {r.dieta}</div>
                    <div className="recipe-alert-warning"><strong>⚠️ Precauciones:</strong> {r.precauciones}</div>
                    <button
                      type="button"
                      className={`btn-card-listen ${isRecetaSpeaking ? 'is-speaking' : ''}`}
                      aria-pressed={isRecetaSpeaking}
                      onClick={() =>
                        hablarTexto(
                          `${r.nombre}. Ingredientes: ${r.ingredientes}. Preparación: ${r.preparacion}. Precauciones: ${r.precauciones}`,
                          recetaAudioId
                        )
                      }
                    >
                      {isRecetaSpeaking ? (
                        <>
                          <span className="audio-wave-bars" aria-hidden="true">
                            <span className="audio-wave-bar"></span>
                            <span className="audio-wave-bar"></span>
                            <span className="audio-wave-bar"></span>
                            <span className="audio-wave-bar"></span>
                            <span className="audio-wave-bar"></span>
                          </span>
                          <span>Leyendo receta... (Detener)</span>
                        </>
                      ) : (
                        <>
                          <span>🔊</span>
                          <span>Escuchar Receta en Voz Alta</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* 9. FRANJA DE 5 GARANTÍAS (HERBORIA TRUST STRIP) */}
      <section className="herb-trust-strip">
        <div className="herb-trust-grid">
          <div className="herb-trust-item"><span className="t-ico">📡</span><span>100% Offline Sin Internet</span></div>
          <div className="herb-trust-item"><span className="t-ico">🌿</span><span>20 Plantas Verificadas</span></div>
          <div className="herb-trust-item"><span className="t-ico">⏱️</span><span>Rutas Fluviales Exactas</span></div>
          <div className="herb-trust-item"><span className="t-ico">🩺</span><span>Protocolos MINSA</span></div>
          <div className="herb-trust-item"><span className="t-ico">☀️</span><span>Modo Sol Alto Contraste</span></div>
        </div>
      </section>

      {/* 9.5 BARRA CENTRALIZADA DE SUSCRIPCIÓN / RED COMUNITARIA */}
      <section className="herb-subscribe-section" aria-label="Suscripción comunitaria">
        <div className="herb-subscribe-capsule">
          <div className="herb-subscribe-copy">
            <h3>Únete a la Red Comunitaria</h3>
            <p>Recibe nuevas fichas botánicas, alertas fluviales y actualizaciones de salud para tu cuenca.</p>
          </div>
          <div>
            <form className="herb-subscribe-form" onSubmit={handleSuscripcion}>
              <div className="herb-subscribe-input-wrap">
                <span aria-hidden="true">✉️</span>
                <input
                  type="text"
                  className="herb-subscribe-input"
                  placeholder="Ingresa tu correo o contacto comunitario..."
                  value={suscripcionContacto}
                  onChange={(e) => setSuscripcionContacto(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn-herb-lime">
                <span>Suscribirme</span>
                <span>→</span>
              </button>
            </form>
            {suscripcionMensaje && (
              <div className="herb-subscribe-confirm">{suscripcionMensaje}</div>
            )}
          </div>
        </div>
      </section>

      {/* 10. FOOTER OSCURO PROFESIONAL CON ESTADO OFFLINE, ENLACES Y NOTAS LEGALES */}
      <footer className="herb-footer">
        <div className="herb-footer-grid">
          <div className="herb-footer-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <span style={{ fontSize: '1.6rem' }}>🌿</span>
              <div>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', color: '#ffffff', lineHeight: 1.05 }}>
                  Guía Verde de Salud
                </h4>
                <small style={{ color: 'var(--herb-lime)', fontWeight: 700, letterSpacing: '1.2px', textTransform: 'uppercase', fontSize: '0.68rem' }}>
                  Salud Río Loreto
                </small>
              </div>
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--herb-text-soft)', lineHeight: 1.55 }}>
              Plataforma de orientación médica rural, botiquín amazónico ilustrado con fotos reales y cálculo de rutas fluviales diseñada para zonas sin cobertura móvil.
            </p>
            <div className="footer-offline-status-badge" role="status" aria-live="polite">
              <span className="footer-offline-dot" aria-hidden="true"></span>
              <span>Estado: Listo para usar SIN INTERNET (Offline)</span>
            </div>
          </div>

          <div className="herb-footer-col">
            <h5>Enlaces Rápidos</h5>
            <ul>
              <li><button className="footer-nav-link" onClick={() => scrollToId('hero-section')}>→ Inicio</button></li>
              <li><button className="footer-nav-link" onClick={() => scrollToId('bundles-section')}>→ Primeros Auxilios</button></li>
              <li><button className="footer-nav-link" onClick={() => scrollToId('collection-section')}>→ Guías Rápidas</button></li>
              <li><button className="footer-nav-link" onClick={() => scrollToId('calc-section')}>→ Rutas Fluviales</button></li>
              <li><button className="footer-nav-link" onClick={() => scrollToId('botiquin-section')}>→ Botiquín Natural</button></li>
              <li><button className="footer-nav-link" onClick={() => scrollToId('comunidad-section')}>→ Comunidad y Recetario</button></li>
            </ul>
          </div>

          <div className="herb-footer-col">
            <h5>Notas Legales y Autoría</h5>
            <div className="herb-footer-legal-box">
              <p>
                Contenido elaborado con base en <strong>directrices oficiales de salud rural (MINSA / SAMU)</strong> e investigaciones etnobotánicas del <strong>IIAP y saberes tradicionales ancestrales de la Amazonía</strong> (comunidades Ticuna, Shawi y ribereñas).
              </p>
              <p>
                <em>Aviso responsable:</em> La información botánica tiene carácter orientativo y preventivo; ante emergencias graves, acude siempre al centro de salud más cercano.
              </p>
            </div>
          </div>

          <div className="herb-footer-col">
            <h5>Emergencias 24/7</h5>
            <div className="herb-footer-emergency-box">
              <div className="herb-emergency-num">📞 SAMU: 106</div>
              <div style={{ fontSize: '0.84rem', fontWeight: 700, marginTop: '4px' }}>📻 Radio HF: 5215 kHz</div>
              <div style={{ fontSize: '0.8rem', marginTop: '4px' }}>🏥 Hospital Iquitos: (065) 26-4444</div>
            </div>
          </div>
        </div>

        <div className="herb-footer-copy">
          <div>© 2026 Guía Verde de Salud — Todos los derechos reservados.</div>
          <div style={{ color: 'var(--herb-lime)', fontWeight: 700 }}>
            🛶 Herramienta comunitaria en apoyo a las comunidades ribereñas de Loreto.
          </div>
        </div>
      </footer>

      {/* 11. MODAL INTERACTIVO CON VOZ */}
      {activeModalItem && (
        <div className="herb-modal-overlay" onClick={() => setActiveModalItem(null)}>
          <div className="herb-modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="btn-modal-close" onClick={() => setActiveModalItem(null)}>✕</button>
            <span className="herb-eyebrow">PROTOCOLO MÉDICO VERIFICADO</span>

            <div className="modal-header-with-img">
              {activeModalItem.imagen && (
                <div className="modal-thumb-box">
                  <img src={activeModalItem.imagen} alt={activeModalItem.titulo} />
                </div>
              )}
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.85rem', fontWeight: 700, marginBottom: '4px' }}>
                  {activeModalItem.titulo}
                </h3>
                <div style={{ color: 'var(--herb-lime)', fontWeight: 700 }}>
                  ⏱️ {activeModalItem.tiempoMax}
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '18px' }}>
              <button
                className="btn-herb-lime"
                onClick={() => hablarTexto(`${activeModalItem.titulo}. Qué hacer: ${activeModalItem.queHacer.join('. ')}. Qué no hacer: ${activeModalItem.queNoHacer.join('. ')}`, 'modal-emergencia')}
              >
                <span>{isSpeaking ? '⏹️' : '🔊'}</span>
                <span>{isSpeaking ? 'Detener Voz' : 'Escuchar Protocolo en Voz Alta'}</span>
              </button>
            </div>

            <div className="modal-box-positive">
              <h4 style={{ color: '#4ade80', marginBottom: '8px', fontSize: '0.95rem' }}>✅ QUÉ SÍ HACER:</h4>
              <ol style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.92rem' }}>
                {activeModalItem.queHacer.map((paso, idx) => (
                  <li key={idx}>{paso}</li>
                ))}
              </ol>
            </div>

            <div className="modal-box-negative">
              <h4 style={{ color: '#f87171', marginBottom: '8px', fontSize: '0.95rem' }}>❌ QUÉ NUNCA DEBES HACER:</h4>
              <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.92rem' }}>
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

      <SapitoCursorTrail />
    </div>
  );
}
