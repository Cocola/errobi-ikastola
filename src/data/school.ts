import type { copy } from './content';

export const school = {
  email: 'errobi.ikastola@orange.fr',
  phone: '06 01 64 28 79',
  phoneHref: 'tel:+33601642879',
  donations: 'https://www.helloasso.com/associations/errobi-ikastola/formulaires/1',
  meals: 'https://sivu-artzamendi.fr/',
  map: 'https://www.google.com/maps/search/?api=1&query=Errobi+Ikastola+Cambo-les-Bains',
};

interface Person {
  name: string;
  photo: string;
  role: keyof typeof copy.eu.teamRoles | 'assistant';
  needsCutout?: boolean;
}

export const team: Person[] = [
  { name: 'Maiana', photo: 'maiana', role: 'nursery' },
  { name: 'Pantxika', photo: 'pantxika', role: 'nursery' },
  { name: 'Elenita', photo: 'elenita', role: 'autumn' },
  { name: 'Maia', photo: 'maia', role: 'winter' },
  { name: 'Naia', photo: 'naia', role: 'lower' },
  { name: 'Aloña', photo: 'alona', role: 'upper' },
  { name: 'Joanes', photo: 'joanes', role: 'french' },
  { name: 'Eukene', photo: 'eukene', role: 'assistant' },
  { name: 'Saski', photo: 'saski', role: 'assistant' },
  { name: 'Floriane', photo: 'floriane', role: 'assistant' },
  { name: 'Sarah', photo: 'sarah', role: 'assistant', needsCutout: true }
];

export interface Photograph {
  file: string;
  width: number;
  height: number;
  source?: string;
  credit?: string;
  fr: [string, string];
  eu: [string, string];
}

export const photographs = {
  mosaic: {
    file: 'koloretako-laukiak', width: 348, height: 352,
    source: 'https://www.instagram.com/errobi_ikastola/p/DgAO_DMlcM6/',
    fr: ['« Euskal Herrian Euskaraz » en couleurs', 'Les lettres noires se détachent sur une mosaïque de carrés dessinés et coloriés.'],
    eu: ['« Euskal Herrian Euskaraz » kolorez', 'Letra beltzak ageri dira eskuz marraztu eta margotutako laukien gainean.']
  },
  bookBins: {
    file: 'mediatekako-albumak', width: 380, height: 364,
    source: 'https://www.instagram.com/errobi_ikastola/p/DFqSN8ioL3W/',
    fr: ['Des albums à feuilleter à la médiathèque', 'Des albums illustrés sont rangés à hauteur d’enfant dans des bacs en bois.'],
    eu: ['Albumak hostokatzeko parada mediatekan', 'Zurezko kutxetan, haurren eskura daude album irudidunak.']
  },
  trail: {
    file: 'kanbokorrika-bidea', width: 640, height: 480,
    fr: ['Sur les chemins de Kanboko’rrika', 'Un chemin bordé de grands arbres longe une prairie. On aperçoit les collines au loin.'],
    eu: ['Kanboko’rrikako bideetan', 'Zuhaitz handiz inguratua den bidea pentze baten bazterretik doa. Mendiak ageri dira urrunean.']
  },
  plaque: {
    file: 'errobi-zurezko-plaka', width: 960, height: 640,
    source: 'https://www.instagram.com/errobi_ikastola/p/DaN_6EGjts9/',
    credit: 'Marc Mittoux',
    fr: ['Le nom de l’ikastola gravé dans le bois', 'Sur une plaque de bois, un personnage et une croix basque entourent les mots « Errobi Ikastola ».'],
    eu: ['Ikastolaren izena zurean zizelkatua', 'Zurezko plakan, pertsonaia bat eta lauburu bat ageri dira « Errobi Ikastola » izenaren bi aldeetan.']
  },
  playground: {
    file: 'jostalekuan', width: 337, height: 515,
    source: 'https://www.instagram.com/errobi_ikastola/reel/CpLVSpHjf7p/',
    fr: ['Un jeu d’équilibre dans la cour', 'Un enfant tend les bras pour garder l’équilibre en traversant une palette en bois.'],
    eu: ['Oreka jolasa ikastolako jostalekuan', 'Haur batek besoak zabaltzen ditu oreka atxikitzeko, zurezko paleta baten gainean dabilela.']
  },
  singing: {
    file: '50-urte-kantuz', width: 1080, height: 720,
    source: 'https://www.instagram.com/errobi_ikastola/p/DaN_6EGjts9/',
    credit: 'Marc Mittoux',
    eu: ['Ikastolako haurrak kantuz', 'Haurrak ikastolako jostalekuan, akordeoi-jole baten ondoan.'],
    fr: ['Les enfants chantent dans la cour', 'Les enfants sont réunis devant le bâtiment avec un accordéoniste.']
  },
  artwork: {
    file: 'euskal-herrian', width: 512, height: 640,
    source: 'https://www.instagram.com/errobi_ikastola/p/DgAO_DMlcM6/',
    eu: ['Euskal Herrian Euskaraz', 'Haurrak, bizkarrez, kolorezko laukiz osatutako banderolaren aitzinean.'],
    fr: ['Euskal Herrian Euskaraz', 'Des enfants de dos lèvent les mains devant une banderole faite de carrés de couleur.']
  },
  feast: {
    file: 'biper-besta', width: 512, height: 640,
    source: 'https://www.instagram.com/errobi_ikastola/p/DfFg9YlkS6G/',
    eu: ['Mahai beraren inguruan', 'Besta aretoan, mahai luze baten bi aldeetan, bazkaltiarrek eskuak altxatzen dituzte.'],
    fr: ['Autour d’une grande table', 'Dans la salle des fêtes, les convives lèvent les bras de part et d’autre d’une longue table.']
  },
  gate: {
    file: 'kanbo-720', width: 720, height: 412,
    eu: ['Ikastolako atarian', 'Errobi Ikastolako izena, heskaia eta sartzeko ataria.'],
    fr: ['Au portail de l’ikastola', 'L’enseigne Errobi Ikastola et le portail qui donne accès à l’école.']
  },
  reading: {
    file: 'juul-irakurketa', width: 840, height: 1050,
    source: 'https://www.instagram.com/errobi_ikastola/p/DFa2wFJIpay/',
    fr: ['Des livres en euskara à échanger en classe', 'Une élève de dos tient un livre ouvert devant le tableau de lecture Juul. Les couvertures des albums sont affichées au-dessus de gommettes colorées.'],
    eu: ['Euskarazko liburuak elkarrekin trukatzen', 'Ikasle bat bizkarrez, liburu idekia eskuetan, Juul kanpainako taularen aitzinean. Liburuen azalak kolorezko gometsen gainean ageri dira.']
  },
  firstAid: {
    file: 'lehen-sorospenak', width: 625, height: 625,
    source: 'https://www.instagram.com/errobi_ikastola/p/DZ6u6MJj3hx/',
    fr: ['Les CM2 s’initient aux premiers secours', 'Des élèves assis au sol observent deux camarades qui réalisent un exercice sur un tapis blanc.'],
    eu: ['LM5eko ikasleak lehen sorospenak ikasten', 'Lurrean jarririk, ikasleek bi ikaskideri begiratzen diete, tapiz zuri baten gainean ariketa egiten ari diren bitartean.']
  },
  library: {
    file: 'kanboko-mediateka', width: 840, height: 1050,
    source: 'https://www.instagram.com/errobi_ikastola/p/DFqSN8ioL3W/',
    fr: ['Les maternelles à la médiathèque de Cambo', 'Les enfants avancent entre les rayonnages et les bacs à albums de la médiathèque.'],
    eu: ['Ama ikastolako haurrak Kanboko mediatekan', 'Haurrak mediatekako apalen eta albumen kutxen artean dabiltza.']
  }
} satisfies Record<string, Photograph>;
