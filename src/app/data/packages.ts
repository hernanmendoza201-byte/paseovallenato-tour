import { MapPin, Calendar, Users, Star, Check } from 'lucide-react';
import piloneraImage from 'figma:asset/a086e80ca73256e0940f992db5e364f57d3a9065.png';
import centroHistoricoImage from 'figma:asset/9b41d9506aa359e836d69cb5cebf7567732032be.png';
import reconocimientoCiudadImage from 'figma:asset/ba5621e62b5dfc16846e66173cb6969b064177e9.png';
import cuentoVallenatoImage from 'figma:asset/f2d4202554fd4af12c6b0a0728b4a460f9c6f0fc.png';
import manaureImage from 'figma:asset/2cd90483e82a7f0750fd3f3f4f580727c236a7c0.png';
import manaureNewImage from 'figma:asset/011d13ef12631696869ed1e244820b6ddb40233c.png';
import puebloBelloImage from 'figma:asset/8e6eccc250c9f4a52a3466c620330e326b1fdff2.png';
import tananeosImage from 'figma:asset/92b317d0ba263760ef8691b50086f6c5c45fd9a9.png';
import vivirValleduparImage from 'figma:asset/cbefecf1db53d5bcbaea7ef51a2b9462b626a441.png';
import mompoxImage from 'figma:asset/82e620488c5d93b025c8ab53919d80ebd07d5e6f.png';
import museosImage from 'figma:asset/f806bd2b15b959601a5089ac15a3c437a6503c73.png';
import serviciosMusicalesImage from 'figma:asset/7142eb2235ee16a4975f12e23275fd94eeadfe03.png';
import besotesImage from 'figma:asset/5f90ff06c5b91c291ddce6bcfd3d69c67a951446.png';
import chimichaguaImage from 'figma:asset/a1435ac40caa0760482e473f0228d2e32f7008ac.png';
import guajiraSurImage from 'figma:asset/0fb26136c35fc722e916fb004f80139f6d366f1f.png';
import caciqueImage from 'figma:asset/69a9e7f3fa65bd8fc7adcb57f0b52e70a916751f.png';
import guajiraExoticaImage from 'figma:asset/e25cc646e294a1796d8ccb2809ff5a94b3176916.png';
import experienciaNaturalImage from 'figma:asset/e680968f0808c976f063ee478ea44387160cf20a.png';

// New images for special packages
import cunaAcordeonesImage from 'figma:asset/829ab3aa446b0adeaf5cdc65f86350d272d145d0.png';
import entreSaberesImage from 'figma:asset/c916300d68a3b242e4a7d13a9fae1788279b16b7.png';
import rutaMagicaImage from 'figma:asset/077a2b1dc6020c819ff9fb6310b3a6864599b867.png';
import kingDobleImage from 'figma:asset/29e1e4b756f8705296a5bfbf2df9de47f708dd9c.png';
import sonestaLogoImage from 'figma:asset/9c7eec924b98a601d92d7fdd923a04d77500c65e.png';
import sicarareLogoImage from 'figma:asset/4d13589afb77b0b1c39afb263be4857c81635ff9.png';
import transporteImage from 'figma:asset/582ebb8e3bd7f87182ea165e1b6f1c039355bd1a.png';
import semanaSantaImage from 'figma:asset/9b6f548baed942396cb180096dbec6408a48cd8f.png';
import ritmoRaicesImage from 'figma:asset/47161b03df22ba543a59f4784cc8699090c917fc.png';

// Real images for special packages
import sonestaPiscinaImage from 'figma:asset/328be809d5f6002973e5f88ee5882a41ceea03c0.png';
import sonestaLobbyImage from 'figma:asset/dd93c47186d67b878fc6d86056411e89b9b6e5f6.png';
import sonestaRestauranteImage from 'figma:asset/da4d156fe0ecb39af50f1336117f9a52122ba69c.png';
import sicarereFachadaV2Image from 'figma:asset/597c1d08412bcf017ad521a63984cfcbc9dea77e.png';
import sicarereFachadaV3Image from 'figma:asset/65204e09d5ac9e1e14b7777ee469a70e8dd00813.png';
import sicarerePiscinaImage from 'figma:asset/61e86016565858d148fcde4f4b3480c9c22c33f4.png';
import sicareRestaImage from 'figma:asset/117df4dea7bade9d93859996081dfeb5d67e126e.png';
import salidasProgramadasCardImage from 'figma:asset/cac595dadd8c793045aefe2cade41e6de728ce97.png';
import hotelesCardImage from 'figma:asset/1dce5b0f78e8a03ab41e2ec3cfd9e5c0e8245ea4.png';
import monumentoImage17 from 'figma:asset/b5e3c1a3299710777598c1221f9745c1109a96ea.png';
import acordeonValleduparImage from 'figma:asset/531b317d01b2be54ee760b76f1d8cacb01ca0af6.png';
import paseoVallenatoSonestaImage from 'figma:asset/f3429b0c19a9af25c82d4bfaacec016ee435c16e.png';
import monumentoAcordeonCajaImage from 'figma:asset/c39c48c730e8ac9c19df724b3ef65e4612aa59b3.png';
import parrandaTipicaImage from 'figma:asset/b3c18a843a697024fdfab9ee29af0f4f7711f42d.png';
import parrandaBlancaImage from 'figma:asset/51226c6ae66b3e57d31adac32bc4d91c6c5c6fd5.png';
import receptivosFestivalVallenatoImage from 'figma:asset/c321f0b1d51941fad01135c66fce2bddd3eb14ae.png';
import festivalLeyendaVallenataImage from 'figma:asset/89c2b7f2eae29ef8d5681158608ac973628c75e9.png';

export interface HotelInfo {
  name: string;
  logo: string;
  features: string[];
  pricingTiers: { people: string; price: number }[];
  childrenNote: string;
  galleryImages: string[];
}

export interface Package {
  id: string;
  title: string;
  location: string;
  city: string; // For filtering
  group: 'clasico' | 'extras';
  layoutType?: 'standard' | 'circuitos' | 'hotel-tabs' | 'transport' | 'event-gallery';
  price: number;
  description: string;
  image: string;
  duration: string;
  rating: number;
  features: string[];
  itinerary?: string;
  optionalExtras?: string[];
  departureSchedule?: string;
  pricingTiers?: { people: string; price: number; pricePernoctada?: number }[];
  priceLabel?: string;
  priceSecondaryLabel?: string;
  tierUnit?: string;
  featuresLabel?: string;
  features2?: string[];
  features2Label?: string;
  pricingTiersLabel?: string;
  pricingTiers2?: { people: string; price: number; pricePernoctada?: number }[];
  pricingTiers2Label?: string;
  galleryImages?: string[];
  hotelTabs?: HotelInfo[];
  descriptionTitle?: string;
  seasonalNote?: string;
  eventDetails?: {
    lugar: string;
    vestimenta: string;
    horarios: string;
    duracion: string;
  };
  pricingHeader?: string;
}

export const packages: Package[] = [
  {
    id: '1',
    group: 'clasico',
    title: 'Recorrido Histórico y Cultural',
    location: 'Plaza Alfonso López, Valledupar',
    city: 'Valledupar',
    price: 950000,
    description: 'Experiencias: Descubre la Historia de un Bien de interés Cultural y un referente musical en Colombia.',
    image: piloneraImage,
    duration: '3 Días / 2 Noches',
    rating: 4.9,
    features: [
      'Visitas lugares emblemáticos',
      'Degustación de bolis de frutas tropicales',
      'Transporte climatizado',
      'Recogida en alojamiento',
      'Guía profesional',
      'Hidratación',
      'Tarjeta de asistencia al viajero',
      'Ruta musical ambiental'
    ],
    itinerary: 'Haciendo estaciones y fotografías. Visita a los sitios emblemáticos de la ciudad de Valledupar. Plaza Alfonso López Pumarejo y su historia fundacional, callejones coloniales y sus murales, arte urbano a cielo abierto por la avenida patrimonial, Parque de Los Juglares y La Provincia, espacio creativo y musical, contemplar el Rio Guatapurí y sus leyendas, Cerro Murillo tutelar que vió conquistar Valledupar, Zona rosa contemporánea. Observación de la ciudad administrativa: palacio de gobierno, centro cultural de la música vallenata, catedral moderna con vitrales culturales de la región.',
    optionalExtras: [
      'Entrada al Museo del Acordeón único espacio cultural interpretado por su mismo autor, donde se conoce el origen del acordeón, la música Vallenata y su cultura. Valor $40.000 por persona.',
      'Grupo típico vallenato durante el recorrido.'
    ],
    departureSchedule: '9:00 a.m. a 12:00 a.m. y 3:00 p.m. a 6:00 p.m.',
    pricingTiers: [
      { people: '1', price: 403000 },
      { people: '2', price: 206000 },
      { people: '3', price: 157000 },
      { people: '4', price: 192000 },
      { people: '5', price: 179000 },
      { people: '6', price: 143000 },
      { people: '7-10', price: 117000 }
    ]
  },
  {
    id: '2',
    group: 'clasico',
    title: 'Callejoneando por el Centro Histórico',
    location: 'Plaza Alfonso López, Valledupar',
    city: 'Valledupar',
    price: 195000,
    description: 'Experiencias: Recorrido caminando con estaciones fotográficas, Visita al Palacio de Gobierno, la plaza de Banderas y el monumento a la heroína Vallenata. Observación del Centro Cultural de la Música Vallenata donde se resguardan los bienes culturales, Iglesia representativa, Visita a uno de los cementerios mas antiguos de la provincia, entre leyendas, arte urbano, callejones coloniales y murales de artistas locales, la emblemática Plaza Alfonso López Pumarejo y Centro Calle Grande, un espacio dedicado al arte y la cultura del Caribe Colombiano.',
    image: centroHistoricoImage,
    duration: '1 Día',
    rating: 4.8,
    features: ['Visitas lugares emblemáticos', 'Guía profesional', 'Degustación de bolis de frutas tropicales', 'Tarjeta de asistencia al viajero'],
    departureSchedule: 'Opción 1: 9:00 am a 12:00 m. | Opción 2: 3:00 pm a 6:00 pm.',
    pricingTiers: [
      { people: '1', price: 195000 },
      { people: '2', price: 111000 },
      { people: '3', price: 101000 },
      { people: '4', price: 79000 },
      { people: '5', price: 66000 },
      { people: '6', price: 59000 },
      { people: '7-10', price: 41000 }
    ]
  },
  {
    id: '3',
    group: 'clasico',
    title: 'Recorrido Panorámico, Paisaje Ciudad',
    location: 'Valledupar, Cesar',
    city: 'Valledupar',
    price: 782000,
    description: 'Experiencias: Disfrutar de la cultura, la música y la tradición es sumergirse en lo propio, valorar sus expresiones y dejarse llevar por la alegría que inspira la ciudad. Incluye visita al Museo del Acordeón, Esparcimiento en el Rio Guatapurí y Casa Museo del Dulce.',
    image: reconocimientoCiudadImage,
    duration: '1 Día',
    rating: 4.8,
    features: [
      'Visitas lugares emblemáticos',
      'Transporte climatizado',
      'Entrada a Museo del acordeón',
      'Entrada a Casa Museo del dulce típico',
      'Alimentación y bebida',
      'Saludo vallenato de grupo típico en vivo',
      'Esparcimiento en el rio Guatapurí',
      'Tarjeta de asistencia al viajero',
      'Guía profesional'
    ],
    itinerary: 'Recorrido haciendo estaciones y fotografías. Visita a los sitios emblemáticos de la ciudad creativa y musical. Plaza Alfonso López Pumarejo y su historia, callejones coloniales, interpretación de la ciudad administrativa, el centro cultural de la música Vallenata, catedral moderna del caribe, Centro artesanal y arte cultural, Parque de la Vida del Bosque Seco Tropical, Parque la provincia y su juglaría, contemplar el Rio Guatapurí y sus leyendas, Ambientación musical (selección de canciones de poetas de Valledupar). ENTRADA AL MUSEO DEL ACORDEÓN: Único espacio cultural guiado por su mismo autor, donde se conoce el origen del acordeón, la música Vallenata y su cultura, interpretación en vivo de los 4 aires musicales. ESPARCIMIENTO EN EL RIO GUATAPURI: Conexión con la naturaleza y la tradición del Rey del valle. Balneario con zonas para bañare y disfrutar su gastronomía típica del rio con sabores propios de la región. SALUDO VALLENATO con canciones típicas en vivo con acordeón. ENTRADA A LA CASA MUSEO DEL DULCE TIPICO DE FIDELENA: Elaboración y preservación de nuestro dulce típico desde 1960. Experiencia sensorial que te lleva a deleitar los saberes y sabores de una gama de dulces tradicionales que cuentan su historia. Canción que la identifica "Nació Mi Poesía".',
    departureSchedule: '9:00 a.m. a 5:00 p.m.',
    pricingTiers: [
      { people: '1', price: 782000 },
      { people: '2', price: 470000 },
      { people: '3', price: 372000 },
      { people: '4', price: 421000 },
      { people: '5', price: 351000 },
      { people: '6', price: 293000 },
      { people: '7-10', price: 298000 }
    ]
  },
  {
    id: '4',
    group: 'clasico',
    title: 'Cuento Vallenato y Ancestral (Pasadía)',
    location: 'Estribaciones Sierra Nevada, Cesar',
    city: 'Sierra Nevada',
    price: 658000,
    description: 'Experiencias: Haciendo estaciones y fotografías. Sumérgete al paseo de los ríos en un encuentro con la madre tierra, territorio sagrado de uno de los cuatro pueblos indígenas patrimonio de la humanidad. Los Kankuamos, Interpretación cultural del Resguardo sus saberes, tradiciones y festividades folclóricas.',
    image: cuentoVallenatoImage,
    duration: '1 Día',
    rating: 4.9,
    features: [
      'Transporte climatizado',
      'Almuerzo y bebida',
      'Guía profesional',
      'Muestra tejeduría',
      'Esparcimiento en el rio',
      'Tarjeta de asistencia al viajero'
    ],
    itinerary: `Recorrido: Estribaciones Sierra Nevada "Zona Cesar", Valledupar, Patillal, La Mina, Río Badillo, Río Candela, Atànquez, Valledupar. A 32 km. Entre VALLEDUPAR Y PATILLAL disfruta de los paisajes propios de la región, tierra de cofradía del canto y la poesía vallenata; que son motivos de inspiración de sus habitantes. Visita interpretativa del parque de los compositores, primera gliptoteca de compositores del Caribe Colombiano y recorrido de casas de arquitectura costumbrista habitadas por leyendas vivas. Pueblo con muchas canciones, historia de gente amable y de linaje musical como Rafael Escalona, Freddy Molina y más por recordar.

LA MINA – A 17 km. de Patillal: «aldea Kankuama» que representa el territorio ancestral, lugar comercial entre indgenas y provincianos, contemplación y disfrute del Balneario del Rio Badillo, lugar sagrado y de inspiración de canciones emblemáticas, adornado por moles de piedras y cañones milenarios. Cuenta con centros ceremoniales con autoridades sabias hombres y mujeres.

ATÁNQUEZ – A 7 km. de La Mina: La capital Kankuama es un valle a 783 msnm aprox., donde se observan los cerros tutelares que marcan los límites del mundo ancestral y la atractiva orografía de la Sierra Nevada, caminos empedrados. Centros ceremoniales que confirman los saberes. Se deleita la bebida típica y productos orgánicos como la panela, alfandoque, el café serrano. Muestra del proceso de tejeduría de las mochilas en fique por nativas. Al final los turistas visten de indígenas haciéndole honor a la cultura.

Atractivo PILA E PIEDRA a 7 km de regreso desde Atánquez: Estancia para disfrutar de la cocina típica de la región, contemplación, exploración y baño por el cálido rio candela que abraza a este lugar natural.`,
    optionalExtras: ['Grupo típico vallenato durante todo el recorrido.'],
    departureSchedule: 'Salida: 9:00 a.m. – Llegada: 4:00 p.m.',
    pricingTiers: [
      { people: '1', price: 658000 },
      { people: '2', price: 384000 },
      { people: '3', price: 284000 },
      { people: '4', price: 349000 },
      { people: '5', price: 291000 },
      { people: '6', price: 251000 },
      { people: '7-10', price: 248000 }
    ]
  },
  {
    id: '5',
    group: 'clasico',
    title: 'Corredor Turístico: San Diego/La Paz/Manaure',
    location: 'Serranía del Perijá, Cesar',
    city: 'Cesar',
    price: 655000,
    description: 'Experiencias: Haciendo estaciones y fotografías. Brindamos momentos gratos e inolvidables. Saliendo hacia al sur de Valledupar por el circuito del área metropolitana, observando el paisajismo perijano, sus ríos y aves cantoras. Asentamientos de indígenas Chimilas y Tupes belicosos que hicieron parte de la conquista en este corredor. Circuito musical y de novelas costumbristas como "Escalona, Rafael Orozco y Leandro Díaz"',
    image: manaureNewImage,
    duration: '1 Día o 2 Días',
    rating: 4.8,
    features: [
      'Transporte climatizado',
      'Alimentación',
      'Guía profesional',
      'Hidratación',
      'Degustación almojábana',
      'Experiencia del cacao',
      'Tarjeta de asistencia al viajero'
    ],
    itinerary: `Pasadía
Recorrido: Estribaciones Serranía del Perijá – Cesar: Valledupar, San Diego, La Paz, Manaure, Valledupar.

Seguimos a 20 km A SANDIEGO DE LAS FLORES, bañado por el rio Chiriaimo, antigua aldea precolombina de la etnia Tupes. Paseando por la historia y su emblemática plaza e iglesia, pueblo de tradiciones, único porque cuenta con murales religiosos en las fachadas de las casas. Tierra que inspiró por 45 años al poeta Leandro Díaz y Juan Muñoz el juglar cantor y mensajeros de los caminos reales.

De regreso a 6 km A LA PAZ, ROBLES región agrícola y comercial. Visita a la emblemática plaza e iglesia San Francisco, lugar predilecto de Gabriel García Márquez para su venta literaria a diferentes personalidades, juglares y dinastías de música vallenata, sede eterna del Jilguero de América Jorge Oñate, imperdible degustación de almojábanas, elaboradas en hornos artesanales por mujeres y hacen parte del patrimonio gastronómico local.

Se Continua a 30 minutos hacia MANAURE EL BALCÓN TURÍSTICO DEL CESAR, se observa un inmenso valle y su rio que te invitan a disfrutar de la Manauridad, su histórica plaza para caminar, Senderos de flores exóticas y muestra de cacao guiado desde su siembra, recolección y producto final para degustar o similar El Mirador Otero donde se contempla el paisaje biodiverso. Almuerzo típico en el centro ecológico Villadelaida o Similar.

Pernoctada (1 Noche, 2 días)
Recorrido: Estribaciones Serranía del Perijá – Cesar: Valledupar, La Paz, Manaure / Rio Manaure, San Diego, Valledupar. Incluye alojamiento y caminata.`,
    optionalExtras: ['Grupo típico vallenato durante el recorrido.'],
    departureSchedule: 'Pasadía: 9:00 a.m. – 4:00 p.m. | Pernoctada: Salida 8:00 a.m. – Regreso 3:00 p.m.',
    pricingTiers: [
      { people: '1', price: 655000, pricePernoctada: 1192000 },
      { people: '2', price: 387000, pricePernoctada: 807000 },
      { people: '3', price: 299000, pricePernoctada: 666000 },
      { people: '4', price: 338000, pricePernoctada: 676000 },
      { people: '5', price: 284000, pricePernoctada: 640000 },
      { people: '6', price: 232000, pricePernoctada: 594000 },
      { people: '7-10', price: 249000, pricePernoctada: 606000 }
    ]
  },
  {
    id: '6',
    group: 'clasico',
    title: 'Pueblo Bello Biodiverso',
    location: 'Estribaciones Sierra Nevada, Cesar',
    city: 'Sierra Nevada',
    price: 843000,
    description: 'Experiencias: Haciendo estaciones y fotografías. Salida de VALLEDUPAR hacia PUEBLO BELLO, observando el majestuoso paisaje entre las montañas que hacen parte de la línea negra de origen que garantiza la protección de los cuatro pueblos indígenas, manos prodigiosas que van tejiendo artesanías de fascinantes diseños de lana. Ver el transitar de los arhuacos por los caminos largos hacia el corazón del mundo que nos permiten adentrarmos respetuosamente a su cultura.',
    image: puebloBelloImage,
    duration: '1 Día o 2 Días',
    rating: 4.9,
    features: [
      'Transporte climatizado',
      'Alimentación y bebida',
      'Hidratación',
      'Guía profesional',
      'Charla cultural y colocación hilos de armonización',
      'Interpretación pueblo Jimain pueblo arhuaco',
      'Degustación café orgánico',
      'Tarjeta de asistencia al viajero',
      'Esparcimiento en el rio Ariguaní',
      'Visita Ermita Valencia de Jesús'
    ],
    itinerary: `Pasadía
Recorrido: Estribaciones Sierra Nevada zona Cesar: Valledupar, Pueblo Bello, Rio Ariguaní, Valencia de Jesús, Valledupar.

Hacia adelante y a 15 minutos del cruce a la derecha interpretación de JIMAIN un pueblo talanquera que tienen como propósito recuperar el territorio, permanecer la cultura, su arquitectura, tradiciones y el trabajo comunitario. Escuela donde se enseña la lengua Iku a los niños de todo el resguardo y sus valores artísticos.

Seguimos hacia PUEBLO BELLO. A 30 minutos. Territorio con Encantos y suave clima a 1.200 msnm, excelso productor de café con sellos de calidad internacional. Único municipio enclavado en la Sierra Nevada, territorio que se comparte con la etnia Arhuaca quienes con su sabiduría y espiritualidad mantienen la armonía del mundo. Reconocimiento por la calle principal y sus casas pintorescas hogar de los hermanos menores, una comunidad laboriosa donde se aprecia el trueque de los productos en el mercado campesino. Charla de la Cultura Arhuaca y colocación de hilos de armonización de energías por un nativo, senderismo de bienestar por el rio Ariguaní. Almuerzo variado según menús típicos seleccionados. Visitas a tiendas de café orgánico y artesanías propias de la región.

De regreso visitamos al corregimiento VALENCIA DE JESÚS: fue enclave administrativo de la corona española, cultivos y ganadería extensiva desde la época colonial, rodeado de comunidades afrodescendientes dedicados a la alfarería. Cuenta con la capilla Jesús de Nazareno del siglo XVII declarado Monumento de Interés Cultural de la Nación, un lugar de fé y tradición más visitado en Semana Santa en la región.

Pernoctada (1 Noche, 2 días)
Recorrido: Estribaciones Sierra Nevada Cesar. Valledupar, Valencia de Jesús, Pueblo Bello / Rio Ariguaní, Valledupar.
Incluye: Transporte climatizado, Alimentación (4), Alojamiento (1 noche), Guía Certificado, Noche Cultural, Caminata y Tarjeta de Asistencia al Viajero.`,
    departureSchedule: 'Pasadía: 8:30 a.m. – 5:00 p.m. | Pernoctada: Salida 8:00 a.m. – Regreso 4:00 p.m.',
    pricingTiers: [
      { people: '1', price: 843000, pricePernoctada: 1369000 },
      { people: '2', price: 486000, pricePernoctada: 881000 },
      { people: '3', price: 372000, pricePernoctada: 706000 },
      { people: '4', price: 409000, pricePernoctada: 712000 },
      { people: '5', price: 344000, pricePernoctada: 654000 },
      { people: '6', price: 289000, pricePernoctada: 598000 },
      { people: '7-10', price: 293000, pricePernoctada: 595000 }
    ]
  },
  {
    id: '7',
    group: 'clasico',
    title: 'Reserva Natural los Tananeos (Senderismo)',
    location: 'Serranía del Perijá, Cesar',
    city: 'Cesar',
    price: 553000,
    description: 'Experiencias: Sumérgete en el bosque seco tropical, podrás explorar cascadas impresionantes y maravillarte con la increíble diversidad de árboles, pájaros, flores tropicales y fauna que habitan en este lugar mágico y sentir la emoción de estar rodeado por el sonido armonioso y particular de la naturaleza, que te envolverá en una atmósfera de paz y tranquilidad. Además, podrás conocer sobre los procesos de reforestación asistida con árboles nativos, cada uno con su propia historia macondiana y sagrada.',
    image: tananeosImage,
    duration: '5 Horas',
    rating: 4.8,
    features: [
      'Transporte climatizado',
      'Entrada Reserva',
      'Guía local naturaleza o guarda bosque',
      'Tarjeta de asistencia al viajero'
    ],
    itinerary: `Actividad: Saliendo de Valledupar por el circuito del área metropolitana a 20 minutos; llegamos a LA PAZ-ROBLES, región agrícola y comercial, tierra de reyes y dinastías de música vallenata. Seguimos a la reserva natural Los Tananeos haciendo Estación de cuatro horas de observación y contemplación de naturaleza.`,
    departureSchedule: 'Salida: 7:00 am – Llegada: 12:00 pm',
    pricingTiers: [
      { people: '1', price: 553000 },
      { people: '2', price: 305000 },
      { people: '3', price: 222000 },
      { people: '4', price: 192000 },
      { people: '5', price: 230000 },
      { people: '6', price: 210000 },
      { people: '7-10', price: 172000 }
    ]
  },
  {
    id: '8',
    group: 'clasico',
    title: 'Reserva Natural Ecoparque los Besotes (Pasadía)',
    location: 'Ruta Sierra Nevada-Cesar, Valledupar',
    city: 'Sierra Nevada',
    price: 355000,
    description: 'Experiencias: Bienvenidos a la Primera AICA de Colombia, Reserva Natural ecológica "LOS BESOTES", denominada santuario de vida silvestre que invita conectar y disfrutar de las riquezas naturales de Senderismo de montaña del bosque seco tropical. Encantador lugar que acoge infinitas aves migratorias, semiendémicas, regional entre otras. Contemplar el universo ancestral del tutelar cerro Murillo, arroyos y cascadas. Lugar de investigación y conciencia ambiental.',
    image: besotesImage,
    duration: '1 Día',
    rating: 4.9,
    features: [
      'Transporte Climatizado',
      'Entrada a la reserva',
      'Guía local de naturaleza',
      'Alimentación 2',
      'Tarjeta de asistencia al viajero'
    ],
    itinerary: 'Actividad: Saliendo hacia el norte del municipio de Valledupar por las estribaciones sur oriente de la sierra nevada por un tramo de 3,5 km a la primera Estación en vehículo privado. Seguimos caminando por 3 km con ligeros ascensos en diferentes niveles, hasta llegar al campamento y zona social que está a unos 500 msnm, lugar de descanso y alimentación. Se brinda el desayuno. Senderismo de montaña de cuatro horas camino de observación y contemplación por el insospechable paisaje biodiverso. Regreso al campamento para almorzar Tiempo libre y Regreso caminando hasta la primera estación donde el vehículo los espera para llevarlos a Valledupar lugar de origen.',
    departureSchedule: 'Salida: 5:00 a.m. – Llegada: 5:00 p.m.',
    pricingTiers: [
      { people: '4', price: 355000 },
      { people: '5', price: 345000 },
      { people: '6', price: 361000 },
      { people: '7-10', price: 357000 }
    ]
  },
  {
    id: '9',
    group: 'clasico',
    title: 'Paseo de Amor en Chimichagua – Cienega Zapatosa (Pasadía)',
    location: 'Chimichagua, Cesar',
    city: 'Cesar',
    price: 1005000,
    description: 'Experiencias: Descubre la cultura anfibia y pesquera, rodeada de atardeceres de colores de ensueños. Recorre la Ciénega de Zapatosa a cielo abierto, humedal de aguadulce que tiene Colombia a lo largo del río Magdalena con certificación Ramsar. Pasear por las islas cercanas, compartir con un pescador lanchero, sus habilidades y su cultura.',
    image: chimichaguaImage,
    duration: '1 Día',
    rating: 4.8,
    features: [
      'Transporte climatizado',
      'Guía Profesional',
      'Alimentación 2',
      'Hidratación',
      'Paseo Muelle Flotante',
      'Guía Lanchero',
      'Recorrido histórico',
      'Refrigerio típico',
      'Tarjeta de asistencia al viajero'
    ],
    itinerary: `Recorrido: Valledupar – Bosconia – Cuatro Vientos – Chimichagua – Valledupar.

Bosconia: Dista a 1 hora de Valledupar, estación comercial y de conexión con el Caribe y el interior del país.

Seguimos a 2:30 horas. Observando el territorio a cielo abierto, caseríos, su gente, la hospitalidad y sus costumbres pueblerinas.

Chimichagua: Estación. Déjate encantar por sus historias y leyendas. Observa y disfruta de un paseo por el muelle flotante, el contacto directo con la naturaleza, la observación de aves nativas y migratorias. Pasear por las islas cercanas, compartir con un pescador lanchero, sus habilidades y su cultura. Sus artesanías certificadas de palma Estera de colores con tintes naturales y tejido ancestral, patios costumbristas, narradores orales. Disfruta el paladar con cocina típica como un bocachico a la orilla de un islote, y escuchar la sabrosura que trasmite el sonido del tambor identidad ribereña.`,
    departureSchedule: '5:00 am a 6:00 pm.',
    pricingTiers: [
      { people: '1', price: 1005000 },
      { people: '2', price: 540000 },
      { people: '3', price: 378000 },
      { people: '4', price: 303000 },
      { people: '5', price: 317000 }
    ]
  },
  {
    id: '10',
    group: 'clasico',
    title: 'Musical La Guajira Sur (Pasadía)',
    location: 'Estribaciones Serranía del Perijá, Guajira',
    city: 'Guajira',
    price: 669000,
    description: 'Experiencias: Haciendo Estaciones y Fotografías. Recorriendo el piedemonte de la Serranía del Perijá zona oriental y su paisaje natural multicolor, cordón andino de la música vallenata que se unen por ramales cercanos y caminos reales. Corredor musical privilegiado por ser ganador de muchos Grammy Latinos y un millar de canciones para el universo.',
    image: guajiraSurImage,
    duration: '1 Día',
    rating: 4.8,
    features: [
      'Transporte climatizado',
      'Almuerzo y bebida',
      'Hidratación',
      'Guía profesional',
      'Visitas plazas emblemáticas de la provincia',
      'Entrada Museo Dinastías Vallenatas',
      'Tarjeta de asistencia al viajero'
    ],
    itinerary: `Recorrido: Estribaciones Serranía del Perijá zona Guajira: Valledupar, La Jagua del Pilar Urumita, Villanueva, El Molino, San Juan del Cesar, Valledupar.

LA JAGUA DEL PILAR desde Valledupar dista a 35 km. El cruce del ramal a la derecha a 7 km. Reconocimiento por el pueblo enclavado en la serranía, atractiva arquitectura vernácula, historia fundacional, Eco Parque "El Cardenal Guajiro" bañado por el río Velas de Marquesote, plaza folclórica de festivales vallenatos, Tierra fértil y prodigiosa que vio nacer al distinguido cantautor y gestor Rafael Manjarrez, Juan Segundo Lago, Emiliano Zuleta Baquero, Toño Salas, y verseadores que comparten su alegría con el visitante, entre otros.

URUMITA dista a 14 km. El cruce del ramal a la derecha a 1.5 km. Un caserío indígena mezclado con inmigrantes europeos sorprende por su historia cafetera, arquitectura colonial y tradición. Se disfruta de sus festivales y flores, del abrazo cálido y alegre de una comunidad que los une el folclor. Reconocimiento a las plazas emblemáticas, gliptoteca a cielo abierto de cantores, casas emblemáticas dónde nace la canción La Gota Fría. Urumita Real cuenta con una nómina de juglares, cantautores, intérpretes y jóvenes cantores como Fabián Corrales, Orlando Liñán, v Silvestre Dangond, Churo Díaz, dinastía Ramos, Maestre y demás. Visita tienda de café orgánico.

VILLANUEVA. Dista A 7 km. Historias y anécdotas macondianas con personajes de renombres como Rafael Escalona, Tite Socarras, que te llevan a un viaje físico y musical de mucha recordación. Visita a lugares emblemáticos como la glorieta de Cuna de acordeones, tutelar Cerro pintao despensa agrícola de la provincia. Recorrido por los barrios San Luis y El Cafetal origen de músicos, maestros y gestores culturales por excelencia. Villanueva Grande sede de la Parranda Blanca ritual sagrado dónde se le dá valor a la amistad; cuna de dinastías, intérpretes y grupos musicales, que giran por el mundo brindando alegría y felicidad como Israel Romero (El Binomio de Oro), Jean Carlos Centeno, Jorge Celedón, Egidio Cuadrado, Rosendo Romero, Daniel Celedón, Dinastías Murgas, Maestre, Zuleta y El Turco Gil, y más. Almuerzo típico en el pueblo o Similar. Visita tienda de café orgánico.

EL MOLINO. Dista a 10 km. El cruce del ramal a la derecha A 2 km. Se distingue por la mezcla étnica, religiosa y folclórica, además por la historia de todo lo que la rodea, caminos reales que conducen a la línea divisoria colombo-venezolana. Se reviste con varios puentes ornamentales bañado por el río de su mismo nombre, su Ermita de San Lucas conservada impecable hace parte del Bien de Interés Patrimonial Nacional. Festividades folclóricas y religiosas. Tierra de Juglares y cantores del Magdalena Grande como Francisco Irino Marzal "Chico" Bolaño notable interprete y narrador musical, dinastías como Meriño, Rosado, Oñate, Diaz y el cantante vallenato de todos los tiempos Alberto Beto Zabaleta Celedón.

SAN JUAN DEL CESAR: A 17 km. Municipio con Encantos, una historia para Contar y Cantar desde la colonia, con arquitectura republicana y sede de filmaciones de novelas por su entorno natural bañado por el patrimonial e inspirador Río Cesar. Visitas a las plazas representativas y folclóricas, arte urbano; Museo de la composición vallenata, cuenta con una gama de compositores que lo hacen único en el país vallenato como la dinastía Marín, Roberto Calderón, Luis Egurrola, Roberto Daza Urbina, Aurelio Núñez, Sergio Moya, Máximo Móvil, Franklin Moya, Silvio Brito, Hernán Urbina Joiro, Isaac Carrillo, y más.`,
    optionalExtras: ['Acompañamiento con música típica vallenata en vivo durante todo el recorrido.'],
    departureSchedule: 'Salida: 8:30 a.m. – Llegada: 5:00 p.m.',
    pricingTiers: [
      { people: '1', price: 669000 },
      { people: '2', price: 411000 },
      { people: '3', price: 318000 },
      { people: '4', price: 345000 },
      { people: '5', price: 291000 },
      { people: '6', price: 234000 },
      { people: '7-10', price: 256000 }
    ]
  },
  {
    id: '11',
    group: 'clasico',
    title: 'Los Pasos del Cacique de la Junta (Pasadía)',
    location: 'Estribaciones Sierra Nevada, Guajira',
    city: 'Guajira',
    price: 711000,
    description: 'Experiencias: Estribaciones de la Sierra Nevada zona Cesar y Guajira: Valledupar, La Peña, La Junta, Carrizal, San Juan del Cesar, Jardines del Ecce Homo, Valledupar. LA PEÑA: Dista de a 15 km de San Juan: Tradicional y colorido caserío, muralismo que interpretan los haceres de la comunidad, terruño de sus ancestros y terreno fértil que lo vió crecer desde niño.',
    image: caciqueImage,
    duration: '1 Día',
    rating: 4.8,
    features: [
      'Transporte climatizado',
      'Almuerzo y bebida',
      'Museo en Carrizal',
      'Guía profesional',
      'Hidratación',
      'Tarjeta de asistencia al viajero',
      'Entrada Casa Museo Rosa Elvira'
    ],
    itinerary: `Recorrido: Estribaciones de la Sierra Nevada zona Cesar y Guajira: Valledupar, La Peña, La Junta, Carrizal, San Juan del Cesar, Jardines del Ecce Homo, Valledupar.

LA PEÑA: Dista de a 15 km de San Juan: Tradicional y colorido caserío, muralismo que interpretan los haceres de la comunidad, terruño de sus ancestros y terreno fértil que lo vió crecer desde niño. Paisajes insospechables, sabanas, festividades y cultivos de patillas que le dieron identidad cultural. Tierra que vió nacer a su biógrafo, escultor, pintores y cantores en su infancia.

LA JUNTA: Dista a 5 km de La Peña: El pueblo más querido de La Guajira, rodeado de cerros y colinas, visitas a la emblemática "La Ventana Marroncita" canción que delató los amores prohibidos entre Diomedes y Patricia, Calle principal Parque del Cacique y la colección de sus discos, escultura arte de hilandería en fibra de fique, el contacto con las tradiciones como el festival folclórico, su gente autentica. Visita a la primogénita Rosa Elvira Díaz, CASA GALERIA donde guarda los mejores recuerdos de su padre y su vida familiar.

CARRIZAL: Dista a 7 km de La Junta: Desde La Junta por vías terciarias, se encuentra la Casa Museo que cuenta su historia familiar, se interpreta su entorno de manera jocosa, sus travesuras de niño, sus principales anécdotas, la vida sentimental, legado musical como compositor y cantante. Sin olvidar sus amores furtivos motivos de inspiración para sus canciones.

SAN JUAN DEL CESAR: De regreso a 20 km: Municipio con Encantos y arquitectura republicana, abrazado por el Rio Cesar y una historia que contar y cantar, la iglesia que inspiró al Cacique a casarse con su Musa, Casa Museo sede de la composición vallenata, arte urbano, escenarios de novelas reconocidas. Compositores excelsos que aportaron a su obra musical dándole canciones que fueron grabadas de mucha recordación para sus seguidores.

Visita de regreso
Parque Cementerio Jardines del Ecce Homo: Data de 1974 un lugar rodeado de naturaleza, un lago que lo hace tranquilo rodeado de artistas vallenatos de fama internacional como Diomedes Díaz, Martín Elías Díaz, Kaleh Morales, Colacho Mendoza y el Mausoleo de Rafael Escalona Martínez.`,
    optionalExtras: ['Grupo típico vallenato durante el recorrido.'],
    departureSchedule: 'Salida: 9:00 a.m. – Llegada: 4:00 p.m.',
    pricingTiers: [
      { people: '1', price: 711000 },
      { people: '2', price: 386000 },
      { people: '3', price: 305000 },
      { people: '4', price: 357000 },
      { people: '5', price: 304000 },
      { people: '6', price: 259000 },
      { people: '7-10', price: 265000 }
    ]
  },
  {
    id: '12',
    group: 'clasico',
    title: 'Guajira Exótica',
    location: 'La Guajira',
    city: 'Guajira',
    price: 0,
    description: 'Experiencia: Embárcate en un viaje inolvidable mientras te sumerges en el paisaje más épico y ancestral de Colombia. Viaja hacia La Guajira, donde el desierto se encuentra con un mar que te susurra historias de la cultura Wayuu.',
    image: guajiraExoticaImage,
    duration: '2 Noches - 3 Días',
    rating: 4.9,
    features: [
      'Traslado Valledupar – Riohacha y/o Riohacha – Valledupar',
      'Alojamiento 1 noche en Riohacha',
      'Alojamiento 1 noche en el Cabo de La Vela en cabañas con camas',
      'Alimentación (6) (Opción variada, menú seleccionado)',
      'Impuestos hoteleros',
      'Tarjeta de asistencia al viajero',
      'Guía turístico'
    ],
    itinerary: `Tours: Historia y los atractivos emblemáticos de la ciudad, visita Ranchería Wayuu. Tour Cabo de la Vela, visita Uribía, Salinas de Manaure, desierto de Carrizal.

No incluye: Gastos no especificados en el plan.

Tarifa menores de 5 años: Servicio de transporte gratis. No incluye cama adicional y alimentación, tiene un valor adicional de $682.000.`,
    pricingTiers: [
      { people: '2', price: 1915000 },
      { people: '3', price: 1571000 },
      { people: '4', price: 1288000 },
      { people: '5', price: 1296000 },
      { people: '6', price: 1309000 },
      { people: '7', price: 1353000 },
      { people: '8', price: 1386000 },
      { people: '9', price: 1377000 },
      { people: '10', price: 989000 }
    ]
  },
  {
    id: '13',
    group: 'clasico',
    title: 'Vivir Mompox (Pernoctada)',
    location: 'Mompox, Bolívar',
    city: 'Mompox',
    price: 1285000,
    description: 'Experiencia: Desde lo patrimonial y la magia que envuelve este lugar donde se siente el abrazo del rio magdalena y su riqueza natural. ¡Vive la cultura! Nota: No Aplican estas tarifas en Semana Santa, Festival de Jazz y Festival Vallenato.',
    image: mompoxImage,
    duration: '2 a 4 Noches',
    rating: 4.8,
    featuresLabel: '2 Noches a 3 Días',
    features: [
      'Transporte climatizado, se recoge en el alojamiento señalado dentro de la ciudad',
      'Alojamiento 2 noches',
      'Alimentación (5)',
      'Recorrido Histórico y Religioso en moto carro',
      'Guía profesional Local',
      'Paseo cultural por el brazo del Río Magdalena',
      'Muestra de Orfebrería',
      'Tarjeta de Asistencia al Viajero',
      'Ruta musical ambiental (selección de canciones ribereñas)'
    ],
    features2Label: '3 Noches a 4 Días',
    features2: [
      'Transporte climatizado Valledupar - Mompox - Valledupar',
      '3 Noches de alojamiento en Hotel Boutique',
      'Alimentación: 3 desayunos, 4 almuerzos y 3 cenas',
      'Recorrido Histórico y Cultural en moto carro',
      'Guía Local Profesional',
      'Paseo cultural por el brazo del Río Magdalena',
      'Experiencia Ruta de la Filigrana',
      'Experiencia Ruta Gastronómica',
      'Hidratación',
      'Tarjeta de asistencia al viajero (4 días)',
      'Acompañamiento por parte de la empresa desde Valledupar a partir de 6 pax'
    ],
    itinerary: `Programa: 2 Noches, 3 Días. / 3 Noches, 4 Días.
Recorrido: Valledupar, Bosconia, Mompox, Valledupar.

Recorrido Histórico y Religioso: De paseo vespertino por sus calles que inspiran, el arte se observa, deleita la mirada por la arquitectura colonial y sevillana, sobresalen ventanas de hierro. Enriquecedor recorrido guiado por costumbres y tradiciones religiosas, museos, sus Iglesias y cementerio colonial que permiten el contacto con la comunidad Momposina.

Paseo Ciénaga de Pijiño: Un paseo paisajístico y de avistamiento por la ciénaga de pijiño que evoca los tiempos de las culturas étnicas anfibias del Caribe Colombiano. En el retorno un atardecer soleado insospechable que ilumina la villa.

Muestra de Orfebrería: visita a taller de filigrana técnica ancestral que nace de una mixtura entre la orfebrería árabe y española, interpretada por maestros locales que han adquirido su conocimiento de generación en generación que comparten sus saberes con los visitantes. Además, Pioneros en oficios como pescadores, ebanistería y joyeros.`,
    optionalExtras: ['Grupo musical con tambora en vivo.'],
    departureSchedule: 'Salida: 5:00 a.m. – Regreso: 2:00 p.m.',
    pricingTiersLabel: '2 Noches\n3 Días',
    pricingTiers: [
      { people: '2', price: 1502000 },
      { people: '3 a 4', price: 1285000 },
      { people: '5 a 6', price: 1206000 },
      { people: '7 a 8', price: 1476000 },
      { people: '9 a 10', price: 1387000 }
    ],
    pricingTiers2Label: '3 Noches\n4 Días',
    pricingTiers2: [
      { people: '2', price: 2183000 },
      { people: '3 a 4', price: 1819000 },
      { people: '5 a 6', price: 1702000 },
      { people: '7 a 8', price: 1998000 },
      { people: '9 a 10', price: 1835000 }
    ]
  },
  {
    id: '14',
    group: 'clasico',
    title: 'Vivir Valledupar (Pernoctada)',
    location: 'Estribaciones Sierra Nevada, Cesar',
    city: 'Valledupar',
    price: 1005000,
    priceLabel: 'Hotel Categorizado',
    priceSecondaryLabel: 'Hotel Tipo Turista',
    description: 'Experiencias: Haciendo estaciones y fotografías. Inicias disfrutando de un hotel urbano categorizado en el corazón de la ciudad histórica. Vive Valledupar y su cultura, la música creativa de un territorio que cuenta su historia cantando. Déjate abrazar por su gente amable y auténtica. Sumrgete al paseo de los ríos en un encuentro con la madre tierra, territorio sagrado de los 4 pueblos patrimonio de la Humanidad. Baila y canta con una bienvenida tradicional vallenata donde conocerás en vivo sus instrumentos, los aires y la historia de cada canción. Acompaña la noche con una cena a la usanza provincial.',
    image: vivirValleduparImage,
    duration: '2 a 4 Noches',
    rating: 4.8,
    featuresLabel: '2 a 3 Noches',
    features: [
      'Transfer ida y regreso',
      '2 Noches de alojamiento con piscina',
      'Alimentación (5)',
      'Recorrido Histórico y Cultural',
      'Entrada al Museo del Acordeón',
      'Guía Profesional',
      'Cena y Bienvenida con grupo típico Vallenato',
      'Transporte climatizado',
      'Hidratación',
      'Degustación jugos ancestrales',
      'Muestra de tejeduría',
      'Seguro hotelero',
      'Tarjeta asistencia'
    ],
    features2Label: '3 a 4 Noches',
    features2: [
      'Transfer In/Out',
      '3 Noches de alojamiento Hotel tipo turista',
      'Alimentación: 3 desayunos en hotel, 3 almuerzos en pasadías y Restaurante Compai Chipuco y 3 cenas en hotel',
      'Recorrido Histórico y Cultural',
      'Entrada al Museo del Acordeón',
      'Guía profesional',
      'Bienvenida con grupo típico vallenato',
      'Pasadía: Cuento Vallenato y Ancestral',
      'Transporte climatizado',
      'Muestra de tejeduría ancestral',
      'Pasadía Corredor Turístico: La Paz, San Diego y Manaure',
      'Hidratación',
      'Ruta musical ambiental',
      'Seguro hotelero',
      'Tarjeta de asistencia al viajero'
    ],
    itinerary: `RECORRIDO HISTÓRICO Y CULTURAL EN LA CIUDAD
Recorrido: Haciendo estaciones y fotografías. Visita a los sitios emblemáticos de la ciudad de Valledupar. Plaza Alfonso López Pumarejo y su historia fundacional, callejones coloniales y sus murales, arte urbano a cielo abierto por la avenida patrimonial, Parque de Los Juglares y La Provincia, espacio creativo y musical, contemplar el Río Guatapurí y sus leyendas, Cerro Murillo tutelar que vio conquistar Valledupar, Zona rosa contemporánea. Paseo de la ciudad por el palacio de gobierno, centro cultural de la música vallenata, catedral moderna con vitrales culturales de la región.

MUSEO DEL ACORDEON: Visita al Museo del Acordeón único espacio cultural de la región Andina en Latinoamérica, interpretado por su mismo autor, un juglar contemporáneo, donde se conoce el origen del acordeón, la música Vallenata y su cultura.

BIENVENIDA MUSICAL: grupo típico de acordeón en vivo, ejecución y experticia donde se siente y se vive el folclor; cofradía de sus juglares y cantores en el país vallenato, único en esta región.

CUENTO VALLENATO Y ANCESTRAL
Entre VALLEDUPAR Y PATILLAL A 32 km. Se disfruta de los paisajes propios de la región, tierra de cofradía del canto y la poesía vallenata; parajes que son motivos de inspiración de sus habitantes y caseríos vecinos. Visita interpretativa del parque de los compositores, primera gliptoteca de compositores del Caribe Colombiano y recorrido de casas de arquitectura costumbrista habitadas por leyendas vivas.

LA MINA: A 17 km desde Patillal: aldea kankuama que representa el territorio ancestral, lugar comercial entre indígenas wiwas y provincianos, contemplación y disfrute del Balneario del Río Badillo, lugar sagrado y de inspiración de canciones emblemáticas, adornado por moles de piedras y cañones milenarios.

ATÁNQUEZ: A 7 km desde La Mina: Conocer la capital kankuama es un valle a 783 msnm aprox., donde se observan los cerros tutelares que marcan los límites del mundo ancestral y la atractiva orografía de la Sierra Nevada, caminos empedrados y arquitectura precolombina. Centros ceremoniales que confirman los saberes.

Atractivo PILA E PIEDRA a 7 km de regreso desde Atánquez: Estancia para disfrutar de la cocina típica de la región, contemplación, exploración y baño por el cálido rio candela que abraza a este lugar natural.`,
    departureSchedule: '2 a 3 Noches: Salida 9:00 a.m. – Llegada 4:00 p.m. | 3 a 4 Noches: Salida 9:00 a.m. – Llegada 4:00 p.m.',
    pricingTiersLabel: '2 a 3 Noches',
    pricingTiers: [
      { people: '1',     price: 3095000, pricePernoctada: 3009000 },
      { people: '2',     price: 1861000, pricePernoctada: 1736000 },
      { people: '3',     price: 1447000, pricePernoctada: 1359000 },
      { people: '4',     price: 1508000, pricePernoctada: 1383000 },
      { people: '5',     price: 1350000, pricePernoctada: 1247000 },
      { people: '6',     price: 1215000, pricePernoctada: 1126000 },
      { people: '7-10',  price: 1253000, pricePernoctada: 1141000 },
      { people: '10-18', price: 1247000, pricePernoctada: 1128000 },
      { people: '19-25', price: 1156000, pricePernoctada: 1037000 },
      { people: '26-30', price: 1126000, pricePernoctada: 1009000 }
    ],
    pricingTiers2Label: '3 a 4 Noches',
    pricingTiers2: [
      { people: '1',     price: 4224000, pricePernoctada: 4094000 },
      { people: '2',     price: 2549000, pricePernoctada: 2396000 },
      { people: '3',     price: 1986000, pricePernoctada: 1888000 },
      { people: '4',     price: 2118000, pricePernoctada: 1965000 },
      { people: '5',     price: 1886000, pricePernoctada: 1766000 },
      { people: '6',     price: 1684000, pricePernoctada: 1585000 },
      { people: '7-10',  price: 1761000, pricePernoctada: 1632000 },
      { people: '11-18', price: 1758000, pricePernoctada: 1624000 },
      { people: '19-25', price: 1646000, pricePernoctada: 1513000 },
      { people: '26-30', price: 1605000, pricePernoctada: 1126000 }
    ]
  },
  {
    id: '15',
    group: 'clasico',
    title: 'Servicios Musicales y Culturales',
    location: 'Valledupar y Alrededores',
    city: 'Valledupar',
    price: 0,
    description: `Vive la experiencia definitiva en la capital mundial del vallenato.

**Bienvenida con Grupo Típico Vallenato:**
En el restaurante, hotel o aeropuerto. Duración: 1 hora. Grupos desde 2 pax.

**Recorrido Histórico:**
Con grupo típico vallenato durante el recorrido. Grupos desde 2 pax.

**Pasadías:**
Con grupo típico vallenato, durante todo el recorrido.

**Parranda Vallenata (Diurnas y Nocturnas):**
Duración: 4 horas. En el lugar seleccionado. Grupos desde 2 pax.

**Prestación de Servicio de Guías Profesionales:**
Por el territorio del Cesar y sur de la Guajira. Grupos desde 2 pax.

**El Pilón Vallenato - Muestra Folclórica:**
4 aires del vallenato. Con música en vivo y tambora.
Opciones: 2 parejas, 4 parejas, 6 parejas.`,
    image: serviciosMusicalesImage,
    duration: 'A convenir',
    rating: 4.9,
    features: []
  },
  {
    id: '16',
    group: 'clasico',
    title: 'Museos Vivos en Valledupar',
    location: 'Valledupar, Cesar',
    city: 'Valledupar',
    price: 40000,
    priceLabel: 'Adultos',
    priceSecondaryLabel: 'Niños (7-10)',
    tierUnit: '',
    description: 'Descubre el alma de la ciudad a través de nuestro paquete exclusivo de museos. Un recorrido diseñado para conectar con la historia, el arte y las tradiciones que nos definen.',
    image: museosImage,
    duration: 'Varía por Museo',
    rating: 4.8,
    features: [
      'Entrada a Museo',
      'Experiencias Sensoriales',
      'Encuentro con Juglares',
      'Guía Profesional',
      'Refrigerio Típico (Según plan)',
      'Historia Vallenata'
    ],
    itinerary: `MUSEO DEL COMPOSITOR (Servicio privado):
¡Bienvenidos al único museo vivo guiado por cantautores! Aquí podrás vivir una experiencia única, convirtiéndote en compositor y artista del momento mientras conoces la historia y el proceso creativo de los juglares y cantautores referentes del género musical.
Incluye: Historia, experiencia sensorial, tiempo con cantautor (máximo 3 canciones), narrativa, historia Alicia Adorada, estudio de grabación, el artista del momento.

MUSEO CASA DEL CUARTICO:
Refugio histórico donde la arquitectura vernácula y su mobiliario antiguo hablan y describen cómo se vivía en el siglo XIX en el viejo Valledupar. Lugar que ha sido conservado meticulosamente por sus herederos, donde se recrea su diario vivir, un estilo de vida en la provincia del Valle de Upar.

ESCUELA TURCO GIL:
Escuela de música vallenata con más de 30 años de experiencia en el territorio del país vallenato, dirigida por el maestro Turco Gil. Donde han formado más del 80% de los Reyes del Acordeón del Festival Vallenato, emblema cultural del ámbito nacional e internacional.

MUSEO DEL ACORDEÓN (Servicio privado). 1 Hora:
Museo Vivo, único referente cultural andino en Latinoamérica, interpretado por su mismo autor, donde se conoce el origen del acordeón, la música vallenata y su cultura, ejecución de los 4 aires, entre otras experiencias.

FÁBRICA DE ACORDEONES:
Primera y única fábrica de acordeón en Valledupar "Mileto Acordeones", fábrica de acordeones diatónicos para niños y jóvenes para ejecutar el acordeón.`,
    departureSchedule: 'Vara según museo. Consultar detalles.',
    pricingTiers: [
      { people: 'Museo Compositor', price: 105000 },
      { people: 'Casa Cuartico', price: 13000 },
      { people: 'Casa Granados', price: 150000 },
      { people: 'Museo Acordeón', price: 40000, pricePernoctada: 25000 },
      { people: 'Escuela Turco Gil', price: 0 },
      { people: 'Fábrica Acordeones', price: 0 }
    ]
  },
  {
    id: '17',
    group: 'clasico',
    layoutType: 'circuitos',
    title: 'PaseoVallenato tour/Sonesta Valledupar',
    location: 'Valledupar, Cesar',
    city: 'Circuitos',
    price: 4651412,
    pricingHeader: 'Precios a partir de',
    description: `¡Bienvenido a una experiencia completa en el corazón del Caribe colombiano!

Nos enorgullece presentar nuestro nuevo servicio de Hospedaje y Alojamiento Turístico, basado en convenios con nuestras empresas hoteleras y de alojamientos de nuestra región, diseñado especialmente para que tu estadía, sea tan mágica como los paisajes que te esperan. Desde acogedoras habitaciones con el calor caribeño hasta espacios pensados para el descanso, la comodidad y la conexión cultural, ahora ponemos en tus manos la experiencia turística completa: el destino, el recorrido y el hogar lejos de casa.`,
    descriptionTitle: 'Acerca de los Circuitos',
    image: paseoVallenatoSonestaImage,
    duration: '',
    rating: 4.9,
    features: [],
    galleryImages: [
      cunaAcordeonesImage,
      entreSaberesImage,
      rutaMagicaImage
    ]
  },
  {
    id: '18',
    group: 'clasico',
    title: 'Parranda Típica Turística',
    location: 'Valledupar, Cesar',
    city: 'Valledupar',
    price: 0,
    description: 'Reunión social o ritual de amistad que se celebra preferiblemente en un entorno natural, bajo el sombrío de un palo e mango, donde se le hace culto a la música Vallenata en todas sus expresiones culturales y folclóricas con mucho respeto. La calidez de sus anfitriones invita a estrechar lazos afectivos y los sentimientos de la música Vallenata. Es acompañada de una exquisita gastronomía local y de un trago de Old Parr, que con el éxtasis del momento nos sabe a miel.',
    eventDetails: {
      lugar: 'Kiosco campestre',
      vestimenta: 'Casual/Informal',
      horarios: 'Diurnos y Nocturnos',
      duracion: '3 Horas'
    },
    image: parrandaTipicaImage,
    duration: '3 Horas',
    rating: 4.9,
    features: [
      'Grupo típico vallenato en vivo',
      '3 Presentaciones diurnas o nocturnas',
      'Traslado Hotel - Sitio Evento - Hotel',
      'Servicio de botanas y mesero',
      'Cena: Picada típica servida',
      'Seguro de Asistencia al turista',
      'Decoración con elementos culturales',
      'Acompañamiento de la Agencia',
      'Servicio a la mesa: Whisky Old Parr'
    ],
    pricingHeader: 'Tarifas por grupos de',
    pricingTiers: [
      { people: '4', price: 3647000 },
      { people: '5', price: 3717000 },
      { people: '6', price: 3841000 },
      { people: '7', price: 3911000 },
      { people: '8', price: 4238000 },
      { people: '9', price: 4308000 },
      { people: '10', price: 4432000 },
      { people: '11', price: 4755000 },
      { people: '12', price: 4882000 },
      { people: '13', price: 4953000 },
      { people: '14', price: 5289000 },
      { people: '15', price: 5361000 },
      { people: '16', price: 5745000 },
      { people: '17', price: 5817000 },
      { people: '18', price: 5944000 },
      { people: '19', price: 6015000 },
      { people: '20', price: 6351000 },
      { people: '21', price: 6652000 },
      { people: '22', price: 6779000 },
      { people: '23', price: 6851000 },
      { people: '24', price: 6978000 },
      { people: '25', price: 7050000 }
    ]
  },
  {
    id: '19',
    group: 'clasico',
    title: 'Nuevo producto en camino',
    location: '',
    city: 'Próximamente',
    price: 0,
    description: 'Explorando rutas',
    image: 'https://images.unsplash.com/photo-1587331722574-acf78f587c4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCYXJyYW5xdWlsbGElMjBDYXJuaXZhbCUyMGNvbG9yZnVsJTIwY29zdHVtZXN8ZW58MXx8fHwxNzcxNTE5NDQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    duration: '',
    rating: 4.7,
    features: []
  },
  // ===================== GRUPO EXTRAS =====================
  {
    id: 'extra-1',
    group: 'extras',
    layoutType: 'hotel-tabs',
    title: 'Hoteles',
    location: 'Valledupar, Cesar',
    city: 'Hoteles',
    price: 0,
    description: '',
    descriptionTitle: 'Acerca del Hotel',
    image: hotelesCardImage,
    duration: '',
    rating: 4.9,
    features: [],
    hotelTabs: [
      {
        name: 'Hotel Sonesta',
        logo: sonestaLogoImage,
        features: [
          'Alojamiento',
          'Seguro hotelero + IVA 19%',
          'Desayuno',
          'WiFi',
          'Parqueadero',
          'Gym',
          'Piscina'
        ],
        pricingTiers: [
          { people: '1', price: 429950 },
          { people: '2', price: 460350 },
          { people: '3', price: 575900 }
        ],
        childrenNote: 'Niños de 5 a 12 años: $82.800',
        galleryImages: [
          sonestaLobbyImage,
          sonestaRestauranteImage,
          kingDobleImage
        ]
      },
      {
        name: 'Hotel Sicarare',
        logo: sicarareLogoImage,
        features: [
          'Alojamiento',
          'Seguro hotelero + IVA 19%',
          'Desayuno',
          'WiFi',
          'Parqueadero',
          'Piscina'
        ],
        pricingTiers: [
          { people: '1', price: 266000 },
          { people: '2', price: 348600 },
          { people: '3', price: 424650 }
        ],
        childrenNote: 'Niños de 6 años en adelante: $89.150',
        galleryImages: [
          sicarereFachadaV2Image,
          sicarereFachadaV3Image,
          sicarerePiscinaImage,
          sicareRestaImage
        ]
      }
    ]
  },
  {
    id: 'extra-2',
    group: 'extras',
    layoutType: 'transport',
    title: 'Transporte',
    location: 'Caribe colombiano',
    city: 'Servicio',
    price: 0,
    description: `Transfer diurnos y nocturnos: Aeropuerto – Hotel – Aeropuerto

Transportes: Individual, grupal y corporativo

Traslados por el Caribe colombiano: Valledupar, Riohacha, Santa Marta, Mompox, Barranquilla, Cartagena, Sincelejo, Montería.`,
    image: transporteImage,
    duration: '',
    rating: 4.8,
    features: []
  },
  {
    id: 'extra-3',
    group: 'extras',
    layoutType: 'event-gallery',
    title: 'Salidas Programadas',
    location: 'Valledupar, Cesar',
    city: 'Temporada',
    price: 0,
    description: '',
    seasonalNote: 'Los servicios presentados en esta sección operan bajo una modalidad estacional, su disponibilidad real depende del calendario de temporada. Recomendamos consultar disponibilidad antes de programar su visita.',
    image: monumentoAcordeonCajaImage,
    duration: '',
    rating: 4.9,
    features: [],
    galleryImages: [
      festivalLeyendaVallenataImage,
      semanaSantaImage,
      ritmoRaicesImage,
      parrandaBlancaImage,
      receptivosFestivalVallenatoImage
    ]
  },
  {
    id: 'extra-4',
    group: 'extras',
    title: 'Nuevo servicio en camino',
    location: '',
    city: 'Próximamente',
    price: 0,
    description: 'Explorando opciones',
    image: 'https://images.unsplash.com/photo-1587331722574-acf78f587c4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCYXJyYW5xdWlsbGElMjBDYXJuaXZhbCUyMGNvbG9yZnVsJTIwY29zdHVtZXN8ZW58MXx8fHwxNzcxNTE5NDQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    duration: '',
    rating: 4.7,
    features: []
  }
];
