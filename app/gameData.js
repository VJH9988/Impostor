import wordsEs from './words.json';

const buildPalabras = (categories) =>
  Object.values(categories).flat();

const enCategories = {
  Deportes: [
    'SOCCER', 'BASKETBALL', 'TENNIS', 'SWIMMING', 'VOLLEYBALL',
    'BOXING', 'GOLF', 'RUGBY', 'BASEBALL', 'ATHLETICS'
  ],
  Profesiones: [
    'DOCTOR', 'POLICE OFFICER', 'FIREFIGHTER', 'TEACHER', 'CHEF',
    'ASTRONAUT', 'PIRATE', 'MAGICIAN', 'ENGINEER', 'PROGRAMMER'
  ],
  Comida: [
    'PIZZA', 'HAMBURGER', 'SUSHI', 'PASTA', 'ICE CREAM',
    'CHOCOLATE', 'COFFEE', 'BEER', 'WINE', 'WATER'
  ],
  Animales: [
    'CAT', 'TIGER', 'LION', 'ELEPHANT', 'GIRAFFE',
    'PENGUIN', 'DOLPHIN', 'SHARK', 'EAGLE', 'SNAKE'
  ],
  Transporte: [
    'CAR', 'BICYCLE', 'PLANE', 'TRAIN', 'BOAT',
    'BUS', 'MOTORCYCLE', 'HELICOPTER', 'ROCKET', 'SUBMARINE'
  ]
};

const deCategories = {
  Deportes: [
    'FUSSBALL', 'BASKETBALL', 'TENNIS', 'SCHWIMMEN', 'VOLLEYBALL',
    'BOXEN', 'GOLF', 'RUGBY', 'BASEBALL', 'LEICHTATHLETIK'
  ],
  Profesiones: [
    'ARZT', 'POLIZIST', 'FEUERWEHRMANN', 'LEHRER', 'KOCH',
    'ASTRONAUT', 'PIRAT', 'MAGIER', 'INGENIEUR', 'PROGRAMMIERER'
  ],
  Comida: [
    'PIZZA', 'HAMBURGER', 'SUSHI', 'PASTA', 'EIS',
    'SCHOKOLADE', 'KAFFEE', 'BIER', 'WEIN', 'WASSER'
  ],
  Animales: [
    'KATZE', 'TIGER', 'LÖWE', 'ELEFANT', 'GIRAFFE',
    'PINGUIN', 'DELFIN', 'HAI', 'ADLER', 'SCHLANGE'
  ],
  Transporte: [
    'AUTO', 'FAHRRAD', 'FLUGZEUG', 'ZUG', 'BOOT',
    'BUS', 'MOTORRAD', 'HUBSCHRAUBER', 'RAKETE', 'U-BOOT'
  ]
};

const itCategories = {
  Deportes: [
    'CALCIO', 'BASKET', 'TENNIS', 'NUOTO', 'PALLAVOLO',
    'BOXE', 'GOLF', 'RUGBY', 'BASEBALL', 'ATLETICA'
  ],
  Profesiones: [
    'MEDICO', 'POLIZIOTTO', 'VIGILE DEL FUOCO', 'INSEGNANTE', 'CUOCO',
    'ASTRONAUTA', 'PIRATA', 'MAGO', 'INGEGNERE', 'PROGRAMMATORE'
  ],
  Comida: [
    'PIZZA', 'HAMBURGER', 'SUSHI', 'PASTA', 'GELATO',
    'CIOCCOLATO', 'CAFFE', 'BIRRA', 'VINO', 'ACQUA'
  ],
  Animales: [
    'GATTO', 'TIGRE', 'LEONE', 'ELEFANTE', 'GIRAFFA',
    'PINGUINO', 'DELFINO', 'SQUALO', 'AQUILA', 'SERPENTE'
  ],
  Transporte: [
    'AUTO', 'BICICLETTA', 'AEREO', 'TRENO', 'BARCA',
    'AUTOBUS', 'MOTO', 'ELICOTTERO', 'RAZZO', 'SOTTOMARINO'
  ]
};

const gameData = {
  es: wordsEs,
  en: {
    ...enCategories,
    Palabras: buildPalabras(enCategories)
  },
  de: {
    ...deCategories,
    Palabras: buildPalabras(deCategories)
  },
  it: {
    ...itCategories,
    Palabras: buildPalabras(itCategories)
  }
};

export default gameData;
