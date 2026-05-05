const gameData = {
  es:{
  Palabras: [
    "GATO","TIGRE","LEÓN","ELEFANTE","JIRAFA","PINGÜINO","DELFÍN","TIBURÓN","ÁGUILA","SERPIENTE",
    "PIZZA","HAMBURGUESA","SUSHI","PASTA","HELADO","CHOCOLATE","CAFÉ","CERVEZA","VINO","AGUA",
    "HOSPITAL","ESCUELA","AEROPUERTO","CINE","BIBLIOTECA","GIMNASIO","SUPERMERCADO","RESTAURANTE","MUSEO","HOTEL",
    "COCHE","BICICLETA","AVIÓN","TREN","BARCO","AUTOBÚS","MOTO","HELICÓPTERO","COHETE","SUBMARINO",
    "GUITARRA","PIANO","BATERÍA","VIOLÍN","TROMPETA","MICRÓFONO","ALTAVOZ","AURICULARES","CÁMARA","TELEVISIÓN",
    "ZAPATO","CAMISETA","PANTALÓN","VESTIDO","SOMBRERO","GAFAS","RELOJ","ANILLO","COLLAR","MOCHILA",
    "MÉDICO","POLICÍA","BOMBERO","PROFESOR","COCINERO","ASTRONAUTA","PIRATA","PAYASO","MAGO","REY",
    "SOL","NIEVE","LLUVIA","VIENTO","FUEGO","BOSQUE","DESIERTO","ISLA","VOLCÁN","CUEVA",
    "FANTASMA","ZOMBIE","VAMPIRO","ROBOT","ALIENÍGENA","DRAGÓN","UNICORNIO","SUPERHÉROE","NINJA","MOMIA",
    "SILLA","CAMA","SOFÁ","PUERTA","VENTANA","ESPEJO","LLAVE","MONEDA","BILLETE","MAPA",
    "FÚTBOL","BALONCESTO","TENIS","NATACIÓN","VOLEIBOL","BOXEO","GOLF","RUGBY","BÉISBOL",
    "ATLETISMO","CICLISMO","FÓRMULA 1","ESQUÍ","SURF","KÁRATE","JUDO","PING PONG","BÁDMINTON","ESCALADA",
    "HOCKEY","WATERPOLO","GIMNASIA","TIRO CON ARCO","REMO","BALONMANO","ESGRIMA","HÍPICA","SNOWBOARD","MOTOCICLISMO",
    "MECÁNICO","ABOGADO","PERIODISTA","ACTOR","CANTANTE","INGENIERO","ARQUITECTO","CARPINTERO","ELECTRICISTA","FONTANERO",
    "PELUQUERO","JARDINERO","VETERINARIO","PILOTO","AZAFATO/A","CAMARERO","PINTOR","JUEZ","CIENTÍFICO","PROGRAMADOR",
    "DENTISTA","FOTÓGRAFO","MODELO","GRANJERO",
    "PERA","SANDÍA","MELÓN","KIWI","PIÑA",
    "HAMBURGUESERÍA","CAFETERÍA","FARMACIA","PANADERÍA","JOYERÍA",
    "ORDENADOR","TABLETA","TECLADO","RATÓN","IMPRESORA","SATÉLITE","PLANETA","GALAXIA","COMETA","METEORITO",
    "BUFANDA","CHAQUETA","GUANTES","CALCETINES","PIJAMA",
    "PRINCESA","CABALLERO","SAMURÁI","VIKINGO","HECHICERO",
    "CASTILLO","PUENTE","TORRE","ESTADIO","FARO",
    "CANGREJO","MEDUSA","PULPO","ERIZO","FOCA",
    "TRINEO","CARRETA","VELERO","CANOA","DIRIGIBLE",
    "GALLETAS","MAGDALENA","DONUT","BATIDO","ZUMO","LECHE","YOGUR","QUESO","PAN","ARROZ","PASTEL","CHURROS",
    "FÚTBOL SALA","PÁDEL","PSICÓLOGO","CONTABLE",

    // 🔥 NUEVAS (interesantes para impostor)
    "CÁRCEL","BANCO","OFICINA","PLAYA","SELVA","MONTAÑA","BASE MILITAR","NAVE ESPACIAL","CIRCO","PARQUE DE ATRACCIONES",
    "BRÚJULA","LINTERNA","WALKIE-TALKIE","DADO","CAJA FUERTE","MÁSCARA","DISFRAZ","RELOJ DE ARENA","IMÁN","CANDADO",
    "VILLANO","HÉROE","MUTANTE","CLON","ÁNGEL","DEMONIO",
    "CAMALÉON","PANTERA","HIENA","MAPACHE","HURÓN","CASTOR","ALCE","BISONTE","ORCA","MORSA",
    "CROISSANT","NACHOS","KEBAB","FALAFEL","RAMEN","CURRY","GAZPACHO","CREPE","FLAN",
    "SEGWAY","LIMUSINA","BUGGY","GÓNDOLA","ZEPPELÍN","KAYAK","TREN BALA","FURGONETA","CARAVANA",
    "DETECTIVE","ESPÍA","YOUTUBER","INFLUENCER","TRADUCTOR","GUÍA TURÍSTICO","REPARTIDOR","DISEÑADOR","ENTRENADOR",
    "PARKOUR","SKATE","BMX","CROSSFIT","HALTEROFILIA","TRIATLÓN","PENTATLÓN","LUCHA LIBRE","ESQUÍ ACUÁTICO","SLACKLINE"
  ],

  Deportes: [
    "Fútbol","Baloncesto","Tenis","Natación","Voleibol","Boxeo","Golf","Rugby","Béisbol","Atletismo",
    "Ciclismo","Fórmula 1","Esquí","Surf","Kárate","Judo","Ping Pong","Bádminton","Escalada","Patinaje",
    "Hockey","Waterpolo","Gimnasia","Tiro con Arco","Remo","Balonmano","Esgrima","Hípica","Snowboard","Motociclismo",
    "Fútbol Sala","Pádel",

    // nuevos
    "Parkour","Skate","BMX","Crossfit","Halterofilia","Triatlón","Pentatlón","Lucha libre","Esquí acuático","Slackline"
  ],

  Profesiones: [
    "Médico","Bombero","Policía","Profesor","Cocinero","Astronauta","Mecánico","Abogado","Periodista","Actor",
    "Cantante","Ingeniero","Arquitecto","Carpintero","Electricista","Fontanero","Peluquero","Jardinero","Veterinario","Piloto",
    "Azafato/a","Camarero","Pintor","Juez","Científico","Programador","Dentista","Fotógrafo","Modelo","Granjero",
    "Psicólogo","Contable",

    // nuevas
    "Detective","Espía","Youtuber","Influencer","Traductor","Guía turístico","Repartidor","Diseñador","Entrenador"
  ],

  Comida: [
    "Pizza","Hamburguesa","Sushi","Paella","Tacos","Espaguetis","Ensalada","Helado","Chocolate","Tortilla",
    "Pollo Asado","Sopa","Queso","Pan","Huevo Frito","Croquetas","Lasaña","Burrito","Hot Dog",
    "Filete","Pescado","Marisco","Arroz","Fruta","Yogur","Pastel","Churros","Jamón","Empanada",
    "Galletas","Magdalena","Donut","Batido","Zumo","Leche",

    // nuevas
    "Croissant","Nachos","Kebab","Falafel","Ramen","Curry","Gazpacho","Crepe","Flan"
  ],

  Animales: [
    "León","Tigre","Elefante","Jirafa","Perro","Gato","Ratón","Serpiente","Águila","Tiburón",
    "Ballena","Pingüino","Canguro","Mono","Vaca","Cerdo","Caballo","Gallina","Rana","Tortuga",
    "Araña","Abeja","Mariposa","Lobo","Oso","Conejo","Pato","Búho","Cocodrilo","Cebra",
    "Cangrejo","Medusa","Pulpo","Erizo","Foca",

    // nuevos
    "Camaleón","Pantera","Hiena","Mapache","Hurón","Castor","Alce","Bisonte","Orca","Morsa"
  ],

  Transporte: [
    "Coche","Autobús","Tren","Avión","Bicicleta","Moto","Barco","Submarino","Helicóptero","Cohete",
    "Monopatín","Taxi","Camión","Ambulancia","Camión de Bomberos","Coche de Policía","Tractor","Patinete","Globo Aerostático","Paracaídas",
    "Metro","Tranvía","Crucero","Moto de Agua","Ascensor","Teleférico","Velero","Canoa","Dirigible",

    // nuevos
    "Segway","Limusina","Buggy","Góndola","Zepelín","Kayak","Tren bala","Furgoneta","Caravana"
  ]
},
  en: {
    Palabras: [
  "CAT", "TIGER", "LION", "ELEPHANT", "GIRAFFE", "PENGUIN", "DOLPHIN", "SHARK", "EAGLE", "SNAKE",
  "PIZZA", "HAMBURGER", "SUSHI", "PASTA", "ICE CREAM", "CHOCOLATE", "COFFEE", "BEER", "WINE", "WATER",
  "HOSPITAL", "SCHOOL", "AIRPORT", "CINEMA", "LIBRARY", "GYM", "SUPERMARKET", "RESTAURANT", "MUSEUM", "HOTEL",
  "CAR", "BICYCLE", "AIRPLANE", "TRAIN", "BOAT", "BUS", "MOTORCYCLE", "HELICOPTER", "ROCKET", "SUBMARINE",
  "GUITAR", "PIANO", "DRUMS", "VIOLIN", "TRUMPET", "MICROPHONE", "SPEAKER", "HEADPHONES", "CAMERA", "TELEVISION",
  "SHOE", "T-SHIRT", "PANTS", "DRESS", "HAT", "GLASSES", "WATCH", "RING", "NECKLACE", "BACKPACK",
  "DOCTOR", "POLICE OFFICER", "FIREFIGHTER", "TEACHER", "COOK", "ASTRONAUT", "PIRATE", "CLOWN", "MAGICIAN", "KING",
  "SUN", "SNOW", "RAIN", "WIND", "FIRE", "FOREST", "DESERT", "ISLAND", "VOLCANO", "CAVE",
  "GHOST", "ZOMBIE", "VAMPIRE", "ROBOT", "ALIEN", "DRAGON", "UNICORN", "SUPERHERO", "NINJA", "MUMMY",
  "CHAIR", "BED", "SOFA", "DOOR", "WINDOW", "MIRROR", "KEY", "COIN", "BANKNOTE", "MAP",
  "MOTHER-IN-LAW", "POLITICIAN", "FOOTBALL", "BASKETBALL", "TENNIS", "SWIMMING", "VOLLEYBALL", "BOXING", "GOLF", "RUGBY", "BASEBALL",
  "ATHLETICS", "CYCLING", "FORMULA 1", "SKIING", "SURFING", "KARATE", "JUDO", "TABLE TENNIS", "BADMINTON", "CLIMBING", "SKATING",
  "HOCKEY", "WATER POLO", "GYMNASTICS", "ARCHERY", "ROWING", "HANDBALL", "FENCING", "HORSE RIDING", "SNOWBOARDING", "MOTORCYCLING",
  "MECHANIC", "LAWYER", "JOURNALIST", "ACTOR", "SINGER", "ENGINEER", "ARCHITECT", "CARPENTER", "ELECTRICIAN", "PLUMBER",
  "HAIRDRESSER", "GARDENER", "VET", "PILOT", "FLIGHT ATTENDANT", "WAITER", "PAINTER", "JUDGE", "SCIENTIST", "PROGRAMMER",
  "DENTIST", "PHOTOGRAPHER", "MODEL", "FARMER", "PEAR", "WATERMELON", "MELON", "KIWI", "PINEAPPLE",
  "BURGER RESTAURANT", "CAFÉ", "PHARMACY", "BAKERY", "JEWELRY STORE",
  "COMPUTER", "TABLET", "KEYBOARD", "MOUSE", "PRINTER", "SATELLITE", "PLANET", "GALAXY", "COMET", "METEORITE",
  "SCARF", "JACKET", "GLOVES", "SOCKS", "PYJAMAS", "PRINCESS", "KNIGHT", "SAMURAI", "VIKING", "SORCERER",
  "CASTLE", "BRIDGE", "TOWER", "STADIUM", "LIGHTHOUSE",
  "CRAB", "JELLYFISH", "OCTOPUS", "SEA URCHIN", "SEAL",
  "SLED", "CART", "SAILBOAT", "CANOE", "AIRSHIP",
  "COOKIES", "MUFFIN", "DONUT", "MILKSHAKE", "JUICE", "MILK", "YOGURT", "CHEESE",
  "BREAD", "RICE", "CAKE", "CHURROS",
  "FUTSAL", "PADEL", "PSYCHOLOGIST", "ACCOUNTANT", 
  "PRISON","BANK","OFFICE","BEACH","JUNGLE","MOUNTAIN","MILITARY BASE","SPACESHIP","CIRCUS","AMUSEMENT PARK",
  "COMPASS","FLASHLIGHT","WALKIE-TALKIE","DICE","SAFE","MASK","COSTUME","HOURGLASS","MAGNET","PADLOCK",
  "VILLAIN","HERO","MUTANT","CLONE","ANGEL","DEMON",
  "CHAMELEON","PANTHER","HYENA","RACCOON","FERRET","BEAVER","MOOSE","BISON","ORCA","WALRUS",
  "CROISSANT","NACHOS","KEBAB","FALAFEL","RAMEN","CURRY","GAZPACHO","CREPE","FLAN",
  "SEGWAY","LIMOUSINE","BUGGY","GONDOLA","ZEPPELIN","KAYAK","BULLET TRAIN","VAN","CARAVAN",
  "DETECTIVE","SPY","YOUTUBER","INFLUENCER","TRANSLATOR","TOUR GUIDE","DELIVERY PERSON","DESIGNER","COACH",
  "PARKOUR","SKATE","BMX","CROSSFIT","HALTEROPHILIA","TRIATHLON","PENTATHLON","WRESTLING","WATER SKIING","SLACKLINE"
],
    Deportes: ["Soccer", "Basketball", "Tennis", "Swimming", "Volleyball", "Boxing", "Golf", "Rugby", "Baseball", "Athletics", "Cycling", "Formula 1", "Skiing", "Surfing", "Karate", "Judo", "Ping Pong", "Badminton", "Climbing", "Skating", "Hockey", "Water Polo", "Gymnastics", "Archery", "Rowing", "Handball", "Fencing", "Horse Riding", "Snowboard", "Motorcycling", "Futsal", "Padel", "Parkour","Skate","BMX","Crossfit","Halterophilia","Triathlon","Pentathlon","Wrestling","Water Skiing","Slackline"],
    Profesiones: ["Doctor", "Firefighter", "Police Officer", "Teacher", "Chef", "Astronaut", "Mechanic", "Lawyer", "Journalist", "Actor", "Singer", "Engineer", "Architect", "Carpenter", "Electrician", "Plumber", "Hairdresser", "Gardener", "Veterinarian", "Pilot", "Flight Attendant", "Waiter", "Painter", "Judge", "Scientist", "Programmer", "Dentist", "Photographer", "Model", "Farmer", "Psychologist", "Accountant", "Detective","Spy","Youtuber","Influencer","Translator","Tour Guide","Delivery Person","Designer","Coach"],
    Comida: ["Pizza", "Burger", "Sushi", "Paella", "Tacos", "Spaghetti", "Salad", "Ice Cream", "Chocolate", "Omelette", "Roast Chicken", "Soup", "Cheese", "Bread", "Fried Egg", "Croquettes", "Lasagna", "Burrito", "Hot Dog", "Steak", "Fish", "Seafood", "Rice", "Fruit", "Yogurt", "Cake", "Churros", "Ham", "Pie", "Croissant","Nachos","Kebab","Falafel","Ramen","Curry","Gazpacho","Crepe","Flan"],
    Animales: ["Lion", "Tiger", "Elephant", "Giraffe", "Dog", "Cat", "Mouse", "Snake", "Eagle", "Shark", "Whale", "Penguin", "Kangaroo", "Monkey", "Cow", "Pig", "Horse", "Chicken", "Frog", "Turtle", "Spider", "Bee", "Butterfly", "Wolf", "Bear", "Rabbit", "Duck", "Owl", "Crocodile", "Zebra",   "CHAMELEON","PANTHER","HYENA","RACCOON","FERRET","BEAVER","MOOSE","BISON","ORCA","WALRUS"],
    Transporte: ["Car", "Bus", "Train", "Airplane", "Bicycle", "Motorcycle", "Boat", "Submarine", "Helicopter", "Rocket", "Skateboard", "Taxi", "Truck", "Ambulance", "Fire Truck", "Police Car", "Tractor", "Scooter", "Hot Air Balloon", "Parachute", "Subway", "Tram", "Cruise Ship", "Jet Ski", "Elevator", "Cable Car", "Dirigible", "Segway","Limousine","Buggy","Gondola","Zeppelin","Kayak","Bullet Train","Van","Caravan"]
  },
  de: {
    Palabras: [
      "KATZE", "TIGER", "LÖWE", "ELEFANT", "GIRAFFE", "PINGUIN", "DELFIN", "HAI", "ADLER", "SCHLANGE",
      "PIZZA", "HAMBURGER", "SUSHI", "PASTA", "EIS", "SCHOKOLADE", "KAFFEE", "BIER", "WEIN", "WASSER",
      "KRANKENHAUS", "SCHULE", "FLUGHAFEN", "KINO", "BIBLIOTHEK", "FITNESSSTUDIO", "SUPERMARKT", "RESTAURANT", "MUSEUM", "HOTEL",
      "AUTO", "FAHRRAD", "FLUGZEUG", "ZUG", "SCHIFF", "BUS", "MOTORRAD", "HUBSCHRAUBER", "RAKETE", "U-BOOT",
      "GITARRE", "KLAVIER", "SCHLAGZEUG", "GEIGE", "TROMPETE", "MIKROFON", "LAUTSPRECHER", "KOPFHÖRER", "KAMERA", "FERNSEHER",
      "SCHUH", "T-SHIRT", "HOSE", "KLEID", "HUT", "BRILLE", "UHR", "RING", "HALSKETTE", "RUCKSACK",
      "ARZT", "POLIZIST", "FEUERWEHRMANN", "LEHRER", "KOCH", "ASTRONAUT", "PIRAT", "CLOWN", "ZAUBERER", "KÖNIG",
      "SONNE", "SCHNEE", "REGEN", "WIND", "FEUER", "WALD", "WÜSTE", "INSEL", "VULKAN", "HÖHLE",
      "GEIST", "ZOMBIE", "VAMPIR", "ROBOTER", "ALIEN", "DRACHE", "EINHORN", "SUPERHELD", "NINJA", "MUMIE",
      "STUHL", "BETT", "SOFA", "TÜR", "FENSTER", "SPIEGEL", "SCHLÜSSEL", "MÜNZE", "GELDSCHEIN", "KARTE",
      "SCHWIEGERMUTTER", "POLITIKER", "FUSSBALL", "BASKETBALL", "TENNIS", "SCHWIMMEN", "VOLLEYBALL", "BOXEN", "GOLF", "RUGBY", "BASEBALL",
      "LEICHTATHLETIK", "RADFAHREN", "FORMEL 1", "SKIFAHREN", "SURFEN", "KARATE", "JUDO", "TISCHTENNIS", "BADMINTON", "KLETTERN", "EISLAUFEN",
      "HOCKEY", "WASSERBALL", "TURNEN", "BOGENSCHIESSEN", "RUDERN", "HANDBALL", "FECHTEN", "REITEN", "SNOWBOARD", "MOTORRADFAHREN",
      "MECHANIKER", "ANWALT", "JOURNALIST", "SCHAUSPIELER", "SÄNGER", "INGENIEUR", "ARCHITEKT", "TISCHLER", "ELEKTRIKER", "KLEMPNER",
      "FRISEUR", "GÄRTNER", "TIERARZT", "PILOT", "FLUGBEGLEITER", "KELLNER", "MALER", "RICHTER", "WISSENSCHAFTLER", "PROGRAMMIERER",
      "ZAHNARZT", "FOTOGRAF", "MODEL", "BAUER",
      "BIRNE", "WASSERMELONE", "MELONE", "KIWI", "ANANAS",
    "HAMBURGERLADEN", "CAFÉ", "APOTHEKE", "BÄCKEREI", "JUWELIER",
    "COMPUTER", "TABLET", "TASTATUR", "MAUS", "DRUCKER", "SATELLIT", "PLANET", "GALAXIE", "KOMET", "METEORIT",
    "SCHAL", "JACKE", "HANDSCHUHE", "SOCKEN", "PYJAMA",
    "PRINZESSIN", "RITTER", "SAMURAI", "VIKINGER", "ZAUBERER",
    "SCHLOSS", "BRÜCKE", "TURM", "STADION", "LEUCHTTURM",
    "KRABBE", "MEDUSE", "OCTOPUS", "SEEIGEL", "SEEHUND",
    "SCHLITTEN", "KARRE", "SEGELBOOT", "KANU", "LUFTSCHIFF",
    "KEKSE", "MUFFIN", "DONUT", "MILKSHAKE", "SAFT", "MILCH", "YOGHURT", "KÄSE",
    "BROT", "REIS", "PASTETE", "CHURROS",
    "FUSSBALL SALA", "PÁDEL", "PSYCHOLOGE", "BUCHHALTER",
    "GEFÄNGNIS", "BANK", "BÜRO", "STRAND", "DSCHUNGEL", "BERG", "MILITÄRBASIS", "RAUMSCHIFF", "ZIRKUS", "VERGNÜGUNGSPARK",
    "KOMPASS", "TASCHENLAMPE", "WALKIE-TALKIE", "WÜRFEL", "SAFE", "MASKE", "KOSTÜM", "STUNDENGLAS", "MAGNET", "VORHANGSCHLOSS",
    "SCHURKE", "HELD", "MUTANT", "KLON", "ENGEL", "DEMON",
    "CHAMÄLEON", "PANTHER", "HYÄNE", "WASCHBÄR", "FRETTCHEN", "BIBER", "ELCH", "BISON", "ORCA", "WALROSS",
    "CROISSANT", "NACHOS", "KEBAB", "FALAFEL", "RAMEN", "CURRY", "GAZPACHO", "CREPE", "FLAN",
    "SEGWAY", "LIMUSINE", "BUGGY", "GONDOLA", "ZEPPELIN", "KAYAK", "HOCHGESCHWINDIGKEITSZUG", "VAN", "CARAVAN",
    "DETEKTIV", "SPION", "YOUTUBER", "INFLUENCER", "ÜBERSETZER", "REISEFÜHRER", "LIEFERANT", "DESIGNER", "TRAINER",
    "PARKOUR", "SKATE", "BMX", "CROSSFIT", "HALTEROFILIE", "TRIATHLON", "PENTATHLON", "WRESTLING", "WASSERSKI", "SLACKLINE"

    
    ],
    Deportes: ["Fußball", "Basketball", "Tennis", "Schwimmen", "Volleyball", "Boxen", "Golf", "Rugby", "Baseball", "Leichtathletik", "Radfahren", "Formel 1", "Skifahren", "Surfen", "Karate", "Judo", "Tischtennis", "Badminton", "Klettern", "Eislaufen", "Hockey", "Wasserball", "Turnen", "Bogenschießen", "Rudern", "Handball", "Fechten", "Reiten", "Snowboard", "Motorradfahren", "Fußball Sala", "Pádel", "Parkour","Skate","BMX","Crossfit","Halterofilie","Triathlon","Pentathlon","Wrestling","Wasserski","Slackline"],
    Profesiones: ["Arzt", "Feuerwehrmann", "Polizist", "Lehrer", "Koch", "Astronaut", "Mechaniker", "Anwalt", "Journalist", "Schauspieler", "Sänger", "Ingenieur", "Architekt", "Tischler", "Elektriker", "Klempner", "Friseur", "Gärtner", "Tierarzt", "Pilot", "Flugbegleiter", "Kellner", "Maler", "Richter", "Wissenschaftler", "Programmierer", "Zahnarzt", "Fotograf", "Model", "Bauer", "Psychologe", "Buchhalter", "Detektiv","Spion","Youtuber","Influencer","Übersetzer","Reiseführer","Lieferant","Designer","Trainer"],
    Comida: ["Pizza", "Burger", "Sushi", "Paella", "Tacos", "Spaghetti", "Salat", "Eis", "Schokolade", "Omelett", "Brathähnchen", "Suppe", "Käse", "Brot", "Spiegelei", "Kroketten", "Lasagne", "Burrito", "Hot Dog", "Steak", "Fisch", "Meeresfrüchte", "Reis", "Obst", "Joghurt", "Kuchen", "Churros", "Schinken", "Empanada", "Croissant","Nachos","Kebab","Falafel","Ramen","Curry","Gazpacho","Crepe","Flan"],
    Animales: ["Löwe", "Tiger", "Elefant", "Giraffe", "Hund", "Katze", "Maus", "Schlange", "Adler", "Hai", "Wal", "Pinguin", "Känguru", "Affe", "Kuh", "Schwein", "Pferd", "Huhn", "Frosch", "Schildkröte", "Spinne", "Biene", "Schmetterling", "Wolf", "Bär", "Hase", "Ente", "Eule", "Krokodil", "Zebra",
    "CHAMÄLEON", "PANTHER", "HYÄNE", "WASCHBÄR", "FRETTCHEN", "BIBER", "ELCH", "BISON", "ORCA", "WALROSS"
     ],
    Transporte: ["Auto", "Bus", "Zug", "Flugzeug", "Fahrrad", "Motorrad", "Schiff", "U-Boot", "Hubschrauber", "Rakete", "Skateboard", "Taxi", "LKW", "Krankenwagen", "Feuerwehrauto", "Polizeiauto", "Traktor", "Roller", "Heißluftballon", "Fallschirm", "U-Bahn", "Straßenbahn", "Kreuzfahrtschiff", "Jetski", "Aufzug", "Seilbahn", "Luftschiff", "Segway","Limousine","Buggy","Gondola","Zeppelin","Kayak","Hochgeschwindigkeitszug","Van","Caravan"]
  },
  it: {
    Palabras: [
      "GATTO", "TIGRE", "LEONE", "ELEFANTE", "GIRAFFA", "PINGUINO", "DELFINO", "SQUALO", "AQUILA", "SERPENTE",
      "PIZZA", "HAMBURGER", "SUSHI", "PASTA", "GELATO", "CIOCCOLATO", "CAFFÈ", "BIRRA", "VINO", "ACQUA",
      "OSPEDALE", "SCUOLA", "AEROPORTO", "CINEMA", "BIBLIOTECA", "PALESTRA", "SUPERMERCATO", "RISTORANTE", "MUSEO", "HOTEL",
      "AUTO", "BICICLETTA", "AEREO", "TRENO", "BARCA", "AUTOBUS", "MOTO", "ELICOTTERO", "RAZZO", "SOTTOMARINO",
      "CHITARRA", "PIANOFORTE", "BATTERIA", "VIOLINO", "TROMBA", "MICROFONO", "ALTOPARLANTE", "CUFFIE", "FOTOCAMERA", "TELEVISIONE",
      "SCARPA", "MAGLIETTA", "PANTALONI", "VESTITO", "CAPPELLO", "OCCHIALI", "OROLOGIO", "ANELLO", "COLLANA", "ZAINO",
      "MEDICO", "POLIZIOTTO", "POMPIERE", "INSEGNANTE", "CUOCO", "ASTRONAUTA", "PIRATA", "PAGLIACCIO", "MAGO", "RE",
      "SOLE", "NEVE", "PIOGGIA", "VENTO", "FUOCO", "FORESTA", "DESERTO", "ISOLA", "VULCANO", "GROTTA",
      "FANTASMA", "ZOMBIE", "VAMPIRO", "ROBOT", "ALIENO", "DRAGO", "UNICORNO", "SUPEREROE", "NINJA", "MUMMIA",
      "SEDIA", "LETTO", "DIVANO", "PORTA", "FINESTRA", "SPECCHIO", "CHIAVE", "MONETA", "BANCONOTA", "MAPPA",
      "SUOCERA", "POLITICO", "CALCIO", "PALLACANESTRO", "TENNIS", "NUOTO", "PALLAVOLO", "PUGILATO", "GOLF", "RUGBY", "BASEBALL",
      "ATLETICA", "CICLISMO", "FORMULA 1", "SCI", "SURF", "KARATE", "JUDO", "PING PONG", "BADMINTON", "ARRAMPICATA", "PATTINAGGIO",
      "HOCKEY", "PALLANUOTO", "GINNASTICA", "TIRO CON L'ARCO", "CANOTTAGGIO", "PALLAMANO", "SCHERMA", "EQUITAZIONE", "SNOWBOARD", "MOTOCICLISMO",
      "MECCANICO", "AVVOCATO", "GIORNALISTA", "ATTORE", "CANTANTE", "INGEGNERE", "ARCHITETTO", "FALEGNAME", "ELETTRICISTA", "IDRAULICO",
      "PARRUCCHIERE", "GIARDINIERE", "VETERINARIO", "PILOTA", "ASSISTENTE DI VOLO", "CAMERIERE", "PITTORE", "GIUDICE", "SCIENZIATO", "PROGRAMMATORE",
      "DENTISTA", "FOTOGRAFO", "MODELLO", "CONTADINO",
      "PSICOLOGO", "CONTABILE",

      // nuevos
      "DETECTIVE", "SPIONAGGIO", "YOUTUBER", "INFLUENCER", "TRADUTTORE", "GUIDA TURISTICA", "RIDER", "DESIGNER", "ALLENATORE",
      "PARKOUR", "SKATE", "BMX", "CROSSFIT", "HALTEROFILIA", "TRIATLÓN", "PENTATLÓN", "LUCHA LIBRE", "ESQUÍ ACUÁTICO", "SLACKLINE",
      "PRIGIONE", "BANCA", "UFFICIO", "SPIAGGIA", "GIUNGLA", "MONTAGNA", "BASE MILITARE", "SPAZIOLANCIA", "CIRCO", "PARCO DIVERTIMENTI",
      "BUSSOLA", "TORCIA", "RICETRASMETTITORE", "DADO", "CASSAFORTE", "MASCHERA", "COSTUME", "CLESSIDRA", "MAGNETE", "LUCCCHETTO",
      "VILLAIN", "HERO", "MUTANT", "CLONE", "ANGEL", "DEMON",
      "CHAMELEON", "PANTHER", "HYENA", "RACCOON", "FERRET", "BEAVER", "MOOSE", "BISON", "ORCA", "WALRUS",
      "CROISSANT", "NACHOS", "KEBAB", "FALAFEL", "RAMEN", "CURRY", "GAZPACHO", "CREPE", "FLAN",
      "SEGWAY", "LIMUSINE", "BUGGY", "GONDOLA", "ZEPPELIN", "KAYAK", "BULLET TRAIN", "VAN", "CARAVAN",
    ],
    Deportes: ["Calcio", "Pallacanestro", "Tennis", "Nuoto", "Pallavolo", "Pugilato", "Golf", "Rugby", "Baseball", "Atletica", "Ciclismo", "Formula 1", "Sci", "Surf", "Karate", "Judo", "Ping Pong", "Badminton", "Arrampicata", "Pattinaggio", "Hockey", "Pallanuoto", "Ginnastica", "Tiro con l'arco", "Canottaggio", "Pallamano", "Scherma", "Equitazione", "Snowboard", "Motociclismo", "Futsal", "Padel", "Parkour","Skate","BMX","Crossfit","Halterofilia","Triatlón","Pentatlón","Lucha Libre","Esquí Acuático","Slackline"],
    Profesiones: ["Medico", "Vigile del Fuoco", "Poliziotto", "Insegnante", "Cuoco", "Astronauta", "Meccanico", "Avvocato", "Giornalista", "Attore", "Cantante", "Ingegnere", "Architetto", "Falegname", "Elettricista", "Idraulico", "Parrucchiere", "Giardiniere", "Veterinario", "Pilota", "Assistente di Volo", "Cameriere", "Pittore", "Giudice", "Scienziato", "Programmatore", "Dentista", "Fotografo", "Modello", "Contadino", "Psicologo", "Contabile",],
    Comida: ["Pizza", "Hamburger", "Sushi", "Paella", "Tacos", "Spaghetti", "Insalata", "Gelato", "Cioccolato", "Frittata", "Pollo Arrosto", "Zuppa", "Formaggio", "Pane", "Uovo Fritto", "Crocchette", "Lasagna", "Burrito", "Hot Dog", "Bistecca", "Pesce", "Frutti di Mare", "Riso", "Frutta", "Yogurt", "Torta", "Churros", "Prosciutto", "Empanada", "Croissant","Nachos","Kebab","Falafel","Ramen","Curry","Gazpacho","Crepe","Flan"],
    Animales: ["Leone", "Tigre", "Elefante", "Giraffa", "Cane", "Gatto", "Topo", "Serpente", "Aquila", "Squalo", "Balena", "Pinguino", "Canguro", "Scimmia", "Mucca", "Maiale", "Cavallo", "Gallina", "Rana", "Tartaruga", "Ragno", "Ape", "Farfalla", "Lupo", "Orso", "Coniglio", "Anatra", "Gufo", "Coccodrillo", "Zebra", "CHAMELEON", "PANTHER", "HYENA", "RACCOON", "FERRET", "BEAVER", "MOOSE", "BISON", "ORCA", "WALRUS"],
    Transporte: ["Auto", "Autobus", "Treno", "Aereo", "Bicicletta", "Moto", "Barca", "Sottomarino", "Elicottero", "Razzo", "Skateboard", "Taxi", "Camion", "Ambulanza", "Camion dei Pompieri", "Auto della Polizia", "Trattore", "Monopattino", "Mongolfiera", "Paracadute", "Metropolitana", "Tram", "Nave da Crociera", "Moto d'acqua", "Ascensore", "Funivia", "Dirigibile", "Segway","Limousine","Buggy","Gondola","Zeppelin","Kayak","Bullet Train","Van","Caravan"]
  },
  fr: {
    Palabras: [
      "CHAT", "TIGRE", "LION", "ÉLÉPHANT", "GIRAFE", "PINGOUIN", "DOLPHIN", "REQUIN", "AIGLE", "SERPENT",
      "PIZZA", "HAMBURGER", "SUSHI", "PASTA", "GLACE", "CHOCOLAT", "CAFÉ", "BIÈRE", "VIN", "EAU",
      "HÔPITAL", "ÉCOLE", "AÉROPORT", "CINÉMA", "BIBLIOTHÈQUE", "SALLE DE SPORT", "SUPERMARCHÉ", "RESTAURANT", "MUSÉE", "HÔTEL",
      "VOITURE", "VÉLO", "AVION", "TRAIN", "BATEAU", "BUS", "MOTO", "HÉLICOPTÈRE", "ROQUETTE", "SOUS-MARIN",
      "GUITARE", "PIANO", "BATTERIE", "VIOLON", "TROMPETTE", "MICROPHONE", "ENCEINTE", "CASQUE AUDIO", "CAMÉRA", "TÉLÉVISION",
      "CHAUSSURE", "T-SHIRT", "PANTALON", "ROBE", "CHAPEAU", "LUNETTES", "MONTRE", "BAGUE", "COLLIER", "SAC À DOS",
      "DOCTEUR", "POLICIER", "POMPIER", "ENSEIGNANT", "CUISINIER", "ASTRONAUTE", "PIRATE", "CLOWN", "MAGICIEN", "ROI",
      "SOLEIL", "NEIGE", "PLUIE", "VENT", "FEU", "FORÊT", "DÉSERT", "ÎLE", "VOLCAN", "GROTTE",
      "FANTÔME", "ZOMBIE", "VAMPIRE", "ROBOT", "ALIEN", "DRAGON", "UNICORNE", "SUPERHÉROS", "NINJA", "MOMIE",
      "CHAISE", "LIT", "CANAPÉ", "PORTE", "FENÊTRE", "MIROIR", "CLÉ", "PIÈCE DE MONNAIE", "BILLET", "CARTE",
      "BELLE-MÈRE", "POLITICIEN", "FOOTBALL", "BASKETBALL", "TENNIS", "NATATION", "VOLLEYBALL", "BOXE", "GOLF", "RUGBY", "BASEBALL",
      "ATHLÉTISME", "CYCLISME", "FORMULE 1", "SKI", "SURF", "KARATE", "JUDO", "PING PONG", "BADMINTON", "ESCALADE", "PATINAGE",
      "HOCKEY", "WATER POLO", "GYMNASTIQUE", "TIR À L'ARC", "AVIRON", "HANDBALL", "ESCRIME", "ÉQUITATION", "SNOWBOARD", "MOTOCYCLISME",
      "MÉCANICIEN", "AVOCAT", "JOURNALISTE", "ACTEUR", "CHANTEUR", "INGÉNIEUR", "ARCHITECTE", "MENUISIER", "ÉLECTRICIEN", "PLOMBIER",
      "COIFFEUR", "JARDINIER", "VÉTÉRINAIRE", "PILOTE", "HÔTESSE DE L'AIR", "SERVEUR", "PEINTRE", "JUGE", "SCIENTIFIQUE", "PROGRAMMEUR",
      "DENTISTE", "PHOTOGRAPHE", "MANNEQUIN", "FERMIER",
      "PSYCHOLOGUE", "COMPTABLE",
      // nuevos
      "DÉTECTIVE", "ESPION", "YOUTUBER", "INFLUENCEUR", "TRADUCTEUR", "GUIDE TOURISTIQUE", "LIVREUR", "DESIGNER", "COACH",
      "PARKOUR", "SKATE", "BMX", "CROSSFIT", "HALTEROPHILIE", "TRIATHLON", "PENTATHLON", "WRESTLING", "WATER SKIING", "SLACKLINE",
      "PRISON", "BANQUE", "BUREAU", "PLAGE", "JUNGLE", "MONTAGNE", "BASE MILITAIRE", "VAISSEAU SPATIAL", "CIRQUE", "PARC D'ATTRACTIONS",
      "BOUSSOLE", "LAMPE TORCHE", "RADIO", "DÉ", "COFFRE-FORT", "MASQUE", "COSTUME", "SABLIER", "AIMANT", "CADENAS",
      "VILLAIN", "HÉROS", "MUTANT", "CLONE", "ANGE", "DÉMON",
      "CHAMÉLÉON", "PANTHÈRE", "HYÈNE", "RATON LAVEUR", "FURET", "CASTOR", "ORIGNAL", "BISON", "ORQUE", "MORSE",
      "CROISSANT", "NACHOS", "KEBAB", "FALAFEL", "RAMEN", "CURRY", "GAZPACHO", "CRÊPE", "FLAN",
      "SEGWAY", "LIMOUSINE", "BUGGY", "GONDOLA", "ZEPPELIN", "KAYAK", "BULLET TRAIN", "VAN", "CARAVAN"
    ],
    Deportes: ["Football", "Basketball", "Tennis", "Natation", "Volley-ball", "Boxe", "Golf", "Rugby", "Baseball", "Athlétisme", "Cyclisme", "Formule 1", "Ski", "Surf", "Karate", "Judo", "Ping Pong", "Badminton", "Escalade", "Patinage", "Hockey", "Water Polo", "Gymnastique", "Tir à l'arc", "Aviron", "Handball", "Escrime", "Équitation", "Snowboard", "Motocyclisme", "Football Sala", "Pádel", "Parkour","Skate","BMX","Crossfit","Halterophilie","Triathlon","Pentathlon","Wrestling","Water Skiing","Slackline"],
    Profesiones: ["Docteur", "Pompier", "Policier", "Enseignant", "Cuisinier", "Astronaute", "Mécanicien", "Avocat", "Journaliste", "Acteur", "Chanteur", "Ingénieur", "Architecte", "Menuisier", "Électricien", "Plombier", "Coiffeur", "Jardinier", "Vétérinaire", "Pilote", "Hôtesse de l'air", "Serveur", "Peintre", "Juge", "Scientifique", "Programmeur", "Dentiste", "Photographe", "Mannequin", "Fermier", "Psychologue", "Comptable", "Détective", "Espion", "Youtuber", "Influenceur", "Traducteur", "Guide Touristique", "Livreur", "Designer", "Coach"],
    Comida: ["Pizza", "Hamburger", "Sushi", "Pasta", "Glace", "Chocolat", "Café", "Bièrre", "Vin", "Eau",
      "Hachis Parmentier", "Soupe", "Fromage", "Pain", "Omelette", "Croquettes", "Lasagne", "Burrito", "Hot Dog",
      "Steak", "Poisson", "Fruits de Mer", "Riz", "Fruit", "Yogourt", "Gâteau", "Churros", "Jambon", "Empanada",
      "Croissant","Nachos","Kebab","Falafel","Ramen","Curry","Gazpacho","Crêpe","Flan"
    ],
    Animales: ["Lion", "Tigre", "Éléphant", "Girafe", "Chien", "Chat", "Souris", "Serpent", "Aigle", "Requin", "Baleine", "Pingouin", "Kangourou", "Singe", "Vache", "Cochon", "Cheval", "Poulet", "Grenouille", "Tortue", "Araignée", "Abeille", "Papillon", "Loup", "Ours", "Lapin", "Canard", "Hibou", "Crocodile", "Zèbre", "CHAMÉLÉON", "PANTHÈRE", "HYÈNE", "RATON LAVEUR", "FURET", "CASTOR", "ORIGNAL", "BISON", "ORQUE", "MORSE"],
    Transporte: ["Voiture", "Bus", "Train", "Avion", "Bicyclette", "Moto", "Bateau", "Sous-marin", "Hélicoptère", "Roquette", "Skateboard", "Taxi", "Camion", "Ambulance", "Camion de pompiers", "Voiture de police", "Tracteur", "Trottinette électrique", "Montgolfière", "Parachute", "Métro", "Tramway", "Croisière", "Jet ski", "Ascenseur", "Téléphérique", "Dirigeable", "Segway","Limousine","Buggy","Gondola","Zeppelin","Kayak","Bullet Train","Van","Caravan"]
  },
  pt: {
    Palabras: [
      "GATO", "TIGRE", "LEÃO", "ELEFANTE", "GIRAFA", "PINGUIM", "DOLPHIN", "TUBARÃO", "ÁGUIA", "SERPENTE",
      "PIZZA", "HAMBÚRGUER", "SUSHI", "MASSA", "SORVETE", "CHOCOLATE", "CAFÉ", "CERVEJA", "VINHO", "ÁGUA",
      "HOSPITAL", "ESCOLA", "AEROPORTO", "CINEMA", "BIBLIOTECA", "ACADEMIA", "SUPERMERCADO", "RESTAURANTE", "MUSEU", "HOTEL",
      "CARRO", "BICICLETA", "AVIÃO", "TREM", "BARCO", "ÔNIBUS", "MOTO", "HELICÓPTERO", "Foguete", "SUBMARINO",
      "VIOLÃO", "PIANO", "BATERIA", "VIOLINO", "TROMPETE", "MICROFONE", "ALTO-FALANTE", "FONE DE OUVIDO", "CÂMERA", "TELEVISÃO",
      "SAPATO", "CAMISETA", "CALÇA", "VESTIDO", "CHAPÉU", "ÓCULOS", "RELÓGIO", "ANEL", "COLAR", "MOCHILA",
      "DOUTOR", "POLICIAL", "BOMBEIRO", "PROFESSOR", "COZINHEIRO", "ASTRONAUTA", "PIRATA", "PALHAÇO", "MÁGICO", "REI",
      "SOL", "NEVE", "CHUVA", "VENTO", "FOGO", "FLORESTA", "DESERTO", "ILHA", "VULCÃO", "CAVERNA",
      "FANTASMA", "ZUMBI", "VAMPIRO", "ROBÔ", "ALIENÍGENA", "DRAGÃO", "UNICÓRNIO", "SUPER-HERÓI", "NINJA", "MÚMIA",
      "CADEIRA", "CAMA", "SOFÁ", "PORTA", "JANELA", "ESPELHO", "CHAVE", "MOEDA", "NOTA", "MAPA",
      "SOGRA", "POLÍTICO", "FUTEBOL", "BASQUETE", "TÊNIS", "NATAÇÃO", "VOLEIBOL", "BOXE", "GOLFE", "RÚGBI", "BEISEBOL",
      "ATLETISMO", "CICLISMO", "FÓRMULA 1", "ESQUI", "SURFE", "KARATE", "JUDÔ", "PING PONG", "BADMINTON", "ESCALADA", "PATINAÇÃO",
      "HOQUEI", "POLO AQUÁTICO", "GINÁSTICA", "TIRO COM ARCO", "REMO", "HANDEBOL", "ESGRIMA", "EQUITACÃO", "SNOWBOARD", "MOTOCICLISMO",
      "MECÂNICO", "ADVOGADO", "JORNALISTA", "ATOR", "CANTOR", "ENGENHEIRO", "ARQUITETO", "CARPINTEIRO", "ELETRICISTA", "ENCANADOR",
      "BARBEIRO", "JARDINEIRO", "VETERINÁRIO", "PILOTO", "COMISSÁRIO DE BORDO", "GARÇOM", "PINTOR", "JUIZ", "CIENTISTA", "PROGRAMADOR",
      "DENTISTA", "FOTÓGRAFO", "MODELO", "FAZENDEIRO", "PSICÓLOGO", "CONTADOR",
      "DETECTIVE", "ESPIONAGEM", "YOUTUBER", "INFLUENCER", "TRADUTOR", "GUIA TURÍSTICO", "ENTREGADOR", "DESIGNER", "TREINADOR",
      "PARKOUR", "SKATE", "BMX", "CROSSFIT", "HALTEROFILIA", "TRIATHLON", "PENTATHLON", "WRESTLING", "WASSER SKIING", "SLACKLINE",
      "PRISÃO", "BANCO", "ESCRITÓRIO", "PRAIA", "SELVA", "MONTANHA", "BASE MILITAR", "NAVE ESPACIAL", "CIRCO", "PARQUE DE DIVERSÕES",
      "BUSSOLA", "TOCHA", "RÁDIO", "DADO", "COFRE", "MÁSCARA", "COSTUME", "AMPULHETA", "ÍMÃ", "CADEADO",
      "VILÃO", "HERÓI", "MUTANTE", "CLONE", "ANJO", "DEMON",
      "CHAMELEON", "PANTERA","HIENA","GUAXINIM","FURÃO","CASTOR","ALCE","BISÃO","ORCA","MORSA",
"CROISSANT","NACHOS","KEBAB","FALAFEL","RAMEN","CURRY","GAZPACHO","CREPE","FLAN",
"SEGWAY","LIMOUSINE","BUGGY","GÔNDOLA","ZEPPELIN","CAIAQUE","TREM-BALA","VAN","CARAVANA",
"DETETIVE","ESPIÃO","YOUTUBER","INFLUENCER","TRADUTOR","GUIA TURÍSTICO","ENTREGADOR","DESIGNER","TREINADOR",
"PARKOUR","SKATE","BMX","CROSSFIT","HALTEROFILISMO","TRIATLO","PENTATLO","LUTA LIVRE","ESQUI AQUÁTICO","SLACKLINE"
    ],
    Deportes: ["Futebol", "Basquete", "Tênis", "Natação", "Voleibol", "Boxe", "Golfe", "Rúgbi", "Beisebol", "Atletismo", "Ciclismo", "Fórmula 1", "Esqui", "Surfe", "Karate", "Judô", "Ping Pong", "Badminton", "Escalada", "Patinação", "Hoquei", "Polo Aquático", "Ginástica", "Tiro com Arco", "Remo", "Handebol", "Esgrima", "Equitação", "Snowboard", "Motociclismo", "Futsal", "Pádel", "Parkour","Skate","BMX","Crossfit","Halterofilia","Triatlo","Pentatlo","Luta Livre","Esqui Aquático","Slackline"],
    Profesiones: ["Doutor", "Bombeiro", "Policial", "Professor", "Cozinheiro", "Astronauta", "Mecânico", "Advogado", "Jornalista", "Ator", "Cantor", "Engenheiro", "Arquiteto", "Carpinteiro", "Eletricista", "Encanador", "Barbeiro", "Jardineiro", "Veterinário", "Piloto", "Comissário de Bordo", "Garçom", "Pintor", "Juiz", "Cientista", "Programador", "Dentista", "Fotógrafo", "Modelo", "Fazendeiro", "Psicólogo", "Contador", "Detetive", "Espião", "Youtuber", "Influencer", "Tradutor", "Guia Turístico", "Entregador", "Designer", "Treinador"],
    Comida: ["Pizza", "Hambúrguer", "Sushi", "Massa", "Sorvete", "Chocolate", "Café", "Cerveja", "Vinho", "Água",
      "Escondidinho", "Sopa", "Queijo", "Pão", "Omelete", "Croquete", "Lasanha", "Burrito", "Hot Dog",
      "Bife", "Peixe", "Frutos do Mar", "Arroz", "Fruta", "Iogurte", "Bolo", "Churros", "Presunto", "Empanada",
      "Croissant","Nachos","Kebab","Falafel","Ramen","Curry","Gazpacho","Crepe","Flan"
    ],
    Animales: ["Leão", "Tigre", "Elefante", "Girafa", "Cachorro", "Gato", "Rato", "Serpente", "Águia", "Tubarão", "Baleia", "Pinguim", "Canguru", "Macaco", "Vaca", "Porco", "Cavalo", "Frango", "Sapo", "Tartaruga", "Aranha", "Abelha", "Borboleta", "Lobo", "Urso", "Coelho", "Pato", "Coruja", "Crocodilo", "Zebra"
    ],
    Transporte: ["Carro", "Ônibus", "Trem", "Avião", "Bicicleta", "Moto", "Barco", "Submarino", "Helicóptero", "Foguete", "Skateboard", "Táxi", "Caminhão", "Ambulância", "Caminhão de Bombeiros", "Carro de Polícia", "Trator", "Patinete Elétrico", "Mongolfiera", "Paraquedas", "Metrô", "Tramway", "Cruzeiro", "Jet Ski", "Elevador", "Teleférico"]
  },
  ja: {
    Palabras: ["ネコ", "トラ", "ライオン", "ゾウ", "キリン", "ペンギン", "イルカ", "サメ", "ワシ", "ヘビ", "ピザ", "ハンバーガー", "寿司", "パスタ", "アイスクリーム", "チョコレート", "コーヒー", "ビール", "ワイン", "水", "病院", "学校", "空港", "映画館", "図書館", "ジム", "スーパーマーケット", "レストラン", "博物館", "ホテル", "車", "自転車", "飛行機", "電車", "船", "バス", "バイク", "ヘリコプター", "ロケット", "潜水艦"],
    Deportes: ["サッカー", "バスケットボール", "テニス", "水泳", "バレーボール", "ボクシング", "ゴルフ", "ラグビー", "野球", "陸上競技", "サイクリング", "フォーミュラ1", "スキー", "サーフィン", "空手", "柔道", "ピンポン", "バドミントン", "クライミング", "スケートボード", "ホッケー", "水球", "体操", "アーチェリー", "ボート競技", "ハンドボール", "フェンシング", "乗馬", "スノーボード", "モーターサイクル"],
    Profesiones: ["医者", "消防士", "警察官", "教師", "料理人", "宇宙飛行士", "機械工", "弁護士", "ジャーナリスト", "俳優", "歌手", "エンジニア", "建築家", "大工", "電気技師", "配管工", "美容師", "庭師", "獣医", "パイロット", "フライトアテンダント", "ウェイター", "画家", "裁判官", "科学者", "プログラマー", "歯科医師", "写真家", "モデル", "農家"],
    Comida: ["ピザ", "ハンバーガー", "寿司", "パスタ", "アイスクリーム", "チョコレート", "コーヒー", "ビール", "ワイン", "水",  "ドリア", "スープ", "チーズ", "パン", "オムレツ", "コロッケ", "ラザニア", "ブリトー", "ホットドッグ", "ステーキ", "魚", "シーフード", "ご飯", "フルーツ", "ヨーグルト", "ケーキ", "チュロス", "ハム"],  
    Animales: ["ライオン", "トラ", "ゾウ", "キリン", "犬", "猫", "ネズミ", "ヘビ", "ワシ", "サメ", "クジラ", "ペンギン", "カンガルー", "サル", "牛", "豚", "馬", "鶏", "カエル", "カメ", "クモ", "ハチ", "チョウ", "オオカミ", "クマ", "ウサギ", "アヒル", "フクロウ", "ワニ", "シマウマ"],
    Transporte: ["車", "バス", "電車", "飛行機", "自転車", "バイク", "船", "潜水艦", "ヘリコプター", "ロケット", "スケートボード", "タクシー", "トラック", "救急車", "消防車", "パトカー", "トラクター", "スクーター", "熱気球", "パラシュート", "地下鉄", "路面電車", "クルーズ船", "ジェットスキー", "エレベーター", "ケーブルカー"]
  },
  ko: {
    Palabras: ["고양이", "호랑이", "사자", "코끼리", "기린", "펭귄", "돌고래", "상어", "독수리", "뱀", "피자", "햄버거", "초밥", "파스타", "아이스크림", "초콜릿", "커피", "맥주", "와인", "물", "병원", "학교", "공항", "영화관", "도서관", "체육관", "슈퍼마켓", "레스토랑", "박물관", "호텔", "자동차", "자전거", "비행기", "기차", "배", "버스", "오토바이", "헬리콥터", "로켓", "잠수함"],
    Deportes: ["축구", "농구", "테니스", "수영", "배구", "복싱", "골프", "럭비", "야구", "육상 경기", "사이클링", "포뮬러 1", "스키", "서핑", "가라테", "유도", "핑퐁", "배드민턴", "클라이밍", "스케이트보드", "하키", "수구", "체조", "양궁", "보트 경기", "핸드볼", "펜싱", "승마", "스노보드", "모터사이클"],
    Profesiones: ["의사", "소방관", "경찰관", "교사", "요리사", "우주 비행사", "기계공", "변호사", "언론인", "배우", "가수", "엔지니어", "건축가", "목수", "전기 기술자", "배관공", "미용사", "정원사", "수의사", "파일럿", "승무원", "웨이터", "화가", "판사", "과학자", "프로그래머", "치과 의사", "사진작가", "모델", "농부"],
    Comida: ["피자", "햄버거", "초밥", "파스타", "아이스크림", "초콜릿", "커피", "맥주", "와인", "물", "도리아", "수프", "치즈", "빵", "오믈렛", "코로케", "라자냐", "부리토", "핫도그", "스테이크", "생선", "해산물", "밥", "과일", "요구르트", "케이크", "츄러스", "햄"],
    Animales: ["사자", "호랑이", "코끼리", "기린", "개", "고양이", "쥐", "뱀", "독수리", "상어", "고래", "펭귄", "캥거루", "원숭이", "소", "돼지", "말", "닭", "개구리", "거북이", "거미", "벌", "나비", "늑대", "곰", "토끼", "오리", "부엉이", "악어", "얼룩말"],
    Transporte: ["자동차", "버스", "기차", "비행기", "자전거", "오토바이", "배", "잠수함", "헬리콥터", "로켓", "스케이트보드", "택시", "트럭", "구급차", "소방차", "경찰차", "트랙터", "전동 스쿠터", "열기구", "낙하산", "지하철", "노면 전차", "크루즈선", "제트 스키", "엘리베이터", "케이블카"]
  },
  zh: {
    Palabras: ["猫", "老虎", "狮子", "大象", "长颈鹿", "企鹅", "海豚", "鲨鱼", "鹰", "蛇", "披萨", "汉堡包", "寿司", "意大利面", "冰淇淋", "巧克力", "咖啡", "啤酒", "葡萄酒", "水", "医院", "学校", "机场", "电影院", "图书馆", "健身房", "超市", "餐厅", "博物馆", "酒店", "汽车", "自行车", "飞机", "火车", "船只", "公交车", "摩托车", "直升机", "火箭", "潜水艇"],
    Deportes: ["足球", "篮球", "网球", "游泳", "排球", "拳击", "高尔夫", "橄榄球", "棒球", "田径", "自行车赛", "一级方程式赛车", "滑雪", "冲浪", "空手道", "柔道", "乒乓球", "羽毛球", "攀岩", "滑板", "曲棍球", "水球", "体操", "射箭", "划船比赛", "手球", "击剑", "马术", "单板滑雪", "摩托车赛"],
    Profesiones: ["医生", "消防员", "警察", "教师", "厨师", "宇航员", "机械师", "律师", "记者", "演员", "歌手", "工程师", "建筑师", "木匠", "电工", "水管工", "理发师", "园丁", "兽医", "飞行员", "空乘人员", "服务员", "画家", "法官", "科学家", "程序员", "牙医", "摄影师", "模特儿", "农民"],
    Comida: ["披萨", "汉堡包", "寿司", "意大利面", "冰淇淋", "巧克力", "咖啡", "啤酒", "葡萄酒", "水", "焗饭", "汤", "奶酪", "面包", "蛋卷", "炸肉饼", "千层面", "墨西哥卷饼", "热狗", "牛排", "鱼肉", "海鲜", "米饭", "水果", "酸奶", "蛋糕", "油条", "火腿"],
    Animales: ["狮子", "老虎", "大象", "长颈鹿", "狗", "猫", "老鼠", "蛇", "鹰", "鲨鱼", "鲸鱼", "企鹅", "袋鼠", "猴子", "牛", "猪", "马", "鸡", "青蛙", "乌龟", "蜘蛛", "蜜蜂", "蝴蝶", "狼", "熊", "兔子", "鸭子", "猫头鹰", "鳄鱼", "斑马"],
    Transporte: ["汽车", "公交车", "火车", "飞机", "自行车", "摩托车", "船只", "潜水艇", "直升机", "火箭", "滑板", "出租车", "卡车", "救护车", "消防车", "警车", "拖拉机", "电动滑板车", "热气球", "降落伞", "地铁", "有轨电车", "游轮", "水上摩托", "电梯", "缆车"]
  },
  ru: {
    Palabras: ["КОТ", "ТИГР", "ЛЕВ", "СЛОН", "ЖИРАФ", "ПИНГВИН", "ДЕЛЬФИН", "АКУЛА", "ОРЁЛ", "ЗМЕЯ", "ПИЦЦА", "ГАМБУРГЕР", "СУШИ", "ПАСТА", "МОРОЖЕНОЕ", "ШОКОЛАД", "КОФЕ", "ПИВО", "ВИНО", "ВОДА", "БОЛЬНИЦА", "ШКОЛА", "АЭРОПОРТ", "КИНОТЕАТР", "БИБЛИОТЕКА", "СПОРТЗАЛ", "СУПЕРМАРКЕТ", "РЕСТОРАН", "МУЗЕЙ", "ОТЕЛЬ", "МАШИНА", "ВЕЛОСИПЕД", "САМОЛЁТ", "ПОЕЗД", "КОРАБЛЬ", "АВТОБУС", "МОТОЦИКЛ", "ВЕРТОЛЁТ", "РОКЕТА", "ПОДВОДНАЯ ЛОДКА"],
    Deportes: ["Футбол", "Баскетбол", "Теннис", "Плавание", "Волейбол", "Бокс", "Гольф", "Регби", "Бейсбол", "Лёгкая атлетика", "Велоспорт", "Формула 1", "Лыжи", "Сёрфинг", "Каратэ", "Дзюдо", "Пинг-понг", "Бадминтон", "Скалолазание", "Скейтбординг", "Хоккей", "Водное поло", "Гимнастика", "Стрельба из лука", "Гребля", "Гандбол", "Фехтование", "Конный спорт", "Сноуборд", "Мотоспорт"],
    Profesiones: ["Врач", "Пожарный", "Полицейский", "Учитель", "Повар", "Астронавт", "Механик", "Юрист", "Журналист", "Актёр", "Певец", "Инженер", "Архитектор", "Плотник", "Электрик", "Сантехник", "Парикмахер", "Садовник", "Ветеринар", "Пилот", "Стюардесса", "Официант", "Художник", "Судья", "Учёный", "Программист", "Стоматолог", "Фотограф", "Модельер", "Фермер"],
    Comida: ["Пицца", "Гамбургер", "Суши", "Паста", "Мороженое", "Шоколад", "Кофе", "Пиво", "Вино", "Вода", "Дория", "Суп", "Сыр", "Хлеб", "Омлет", "Котлета", "Лазанья", "Буррито", "Хот-дог", "Стейк", "Рыба", "Морепродукты", "Рис", "Фрукты", "Йогурт", "Торт", "Чуррос", "Ветчина"],
    Animales: ["Лев", "Тигр", "Слон", "Жираф", "Собака", "Кошка", "Мышь", "Змея", "Орёл", "Акула", "Кит", "Пингвин", "Кенгуру", "Обезьяна", "Корова", "Свинья", "Лошадь", "Курица", "Лягушка", "Черепаха", "Паук", "Пчела", "Бабочка", "Волк", "Медведь", "Кролик", "Утка", "Сова", "Крокодил", "Зебра"],
    Transporte: ["Машина", "Автобус", "Поезд", "Самолёт", "Велосипед", "Мотоцикл", "Корабль", "Подводная лодка", "Вертолёт", "Ракета", "Скейтборд", "Такси", "Грузовик", "Скорая помощь", "Пожарная машина", "Полицейская машина", "Трактор", "Электросамокат", "Воздушный шар", "Парашют", "Метро", "Трамвай", "Круизный лайнер", "Гидроцикл", "Лифт", "Канатная дорога"]
  },
  es_mx: {
    Palabras: [
      "GATO", "TIGRE", "LEÓN", "ELEFANTE", "JIRAFA", "PINGÜINO", "DELFÍN", "TIBURÓN", "ÁGUILA", "SERPIENTE",
      "PIZZA", "HAMBURGUESA", "SUSHI", "PASTA", "HELADO", "CHOCOLATE", "CAFÉ", "CERVEZA", "VINO", "AGUA",
      "HOSPITAL", "ESCUELA", "AEROPUERTO", "CINE", "BIBLIOTECA", "GIMNASIO", "SUPERMERCADO", "RESTAURANTE", "MUSEO", "HOTEL",
      "CARRO", "BICICLETA", "AVIÓN", "TREN", "BARCO", "AUTOBÚS", "MOTO", "HELICÓPTERO", "COHETE", "SUBMARINO",
      "GUITARRA", "PIANO", "BATERÍA", "VIOLÍN", "TROMPETA", "MICRÓFONO", "BOCINA", "AUDÍFONOS", "CÁMARA", "TELEVISIÓN",
      "ZAPATO", "PLAYERA", "PANTALÓN", "VESTIDO", "SOMBRERO", "LENTES", "RELOJ", "ANILLO", "COLLAR", "MOCHILA",
      "MÉDICO", "POLICÍA", "BOMBERO", "PROFESOR", "COCINERO", "ASTRONAUTA", "PIRATA", "PAYASO", "MAGO", "REY",
      "SOL", "NIEVE", "LLUVIA", "VIENTO", "FUEGO", "BOSQUE", "DESIERTO", "ISLA", "VOLCÁN", "CUEVA",
      "FANTASMA", "ZOMBIE", "VAMPIRO", "ROBOT", "ALIENÍGENA", "DRAGÓN", "UNICORNIO", "SUPERHÉROE", "NINJA", "MOMIA",
      "SILLA", "CAMA", "SOFÁ", "PUERTA", "VENTANA", "ESPEJO", "LLAVE", "MONEDA", "BILLETE", "MAPA",
      "SUEGRA", "POLÍTICO", "FÚTBOL", "BÁSQUETBOL", "TENIS", "NATACIÓN", "VOLEIBOL", "BOXEO", "GOLF", "RUGBY", "BÉISBOL",
      "ATLETISMO", "CICLISMO", "FÓRMULA 1", "ESQUÍ", "SURF", "KARATE", "JUDO", "PING PONG", "BÁDMINTON", "ESCALADA", "PATINAJE",
      "HOCKEY", "WATERPOLO", "GIMNASIA", "TIRO CON ARCO", "REMO", "BALONMANO", "ESGRIMA", "EQUITACIÓN", "SNOWBOARD", "MOTOCICLISMO",
      "MECÁNICO", "ABOGADO", "PERIODISTA", "ACTOR", "CANTANTE", "INGENIERO", "ARQUITECTO", "CARPINTERO", "ELECTRICISTA", "PLOMERO",
      "PELUQUERO", "JARDINERO", "VETERINARIO", "PILOTO", "SOBRECARGO", "MESERO", "PINTOR", "JUEZ", "CIENTÍFICO", "PROGRAMADOR",
      "DENTISTA", "FOTÓGRAFO", "MODELO", "GRANJERO"
    ],
    Deportes: [
      "Fútbol", "Básquetbol", "Tenis", "Natación", "Voleibol", "Boxeo", "Golf", "Rugby", "Béisbol", "Atletismo",
      "Ciclismo", "Fórmula 1", "Esquí", "Surf", "Karate", "Judo", "Ping Pong", "Bádminton", "Escalada", "Patinaje",
      "Hockey", "Waterpolo", "Gimnasia", "Tiro con Arco", "Remo", "Balonmano", "Esgrima", "Equitación", "Snowboard", "Motociclismo"
    ],
    Profesiones: [
      "Médico", "Bombero", "Policía", "Profesor", "Cocinero", "Astronauta", "Mecánico", "Abogado", "Periodista", "Actor",
      "Cantante", "Ingeniero", "Arquitecto", "Carpintero", "Electricista", "Plomero", "Peluquero", "Jardinero", "Veterinario", "Piloto",
      "Sobrecargo", "Mesero", "Pintor", "Juez", "Científico", "Programador", "Dentista", "Fotógrafo", "Modelo", "Granjero"
    ],
    Comida: [
      "Pizza", "Hamburguesa", "Sushi", "Paella", "Tacos", "Espagueti", "Ensalada", "Helado", "Chocolate", "Omelet",
      "Pollo Rostizado", "Sopa", "Queso", "Pan", "Huevo Estrellado", "Croquetas", "Lasaña", "Burrito", "Hot Dog",
      "Bistec", "Pescado", "Mariscos", "Arroz", "Fruta", "Yogur", "Pastel", "Churros", "Jamón", "Empanada"
    ],
    Animales: [
      "León", "Tigre", "Elefante", "Jirafa", "Perro", "Gato", "Ratón", "Serpiente", "Águila", "Tiburón",
      "Ballena", "Pingüino", "Canguro", "Mono", "Vaca", "Cerdo", "Caballo", "Gallina", "Rana", "Tortuga",
      "Araña", "Abeja", "Mariposa", "Lobo", "Oso", "Conejo", "Pato", "Búho", "Cocodrilo", "Cebra"
    ],
    Transporte: [
      "Carro", "Autobús", "Tren", "Avión", "Bicicleta", "Moto", "Barco", "Submarino", "Helicóptero", "Cohete",
      "Patineta", "Taxi", "Camión", "Ambulancia", "Camión de Bomberos", "Patrulla", "Tractor", "Scooter", "Globo Aerostático", "Paracaídas",
      "Metro", "Tranvía", "Crucero", "Moto Acuática", "Elevador", "Teleférico"
    ]
  },
  hi:{
    Palabras: [
      "बिल्ली", "टाइगर", "शेर", "हाथी", "जिराफ", "पेंगुइन", "डॉल्फिन", "शार्क", "गरुड़", "साँप",
      "पिज़्ज़ा", "हैम्बर्गर", "सुशी", "पास्ता", "आइसक्रीम", "चॉकलेट", "कॉफ़ी", "बीयर", "वाइन", "पानी",
      "अस्पताल", "स्कूल", "हवाई अड्डा", "सिनेमा हॉल", "पुस्तकालय", "जिम्नेजियम", "सुपरमार्केट", "रेस्तरां", "संग्रहालय", "होटल",
      "कार", "साइकिल", "हवाई जहाज", "ट्रेन", "जहाज", "बस", "मोटरसाइकिल", "हेलीकॉप्टर", "रॉकेट", "सबमरीन",
      "गिटार", "पियानो", "ड्रम्स", "वायलिन", "ट्रंपेट", "माइक्रोफोन", "स्पीकर", "हेडफोन", "कैमरा", "टेलीविजन",
      "जूता", "टी-शर्ट", "पैंट", "ड्रेस", "टोपी", "चश्मा", "घड़ी", "अंगूठी", "हार", "बैग",
      "डॉक्टर", "फायरमैन", "पुलिस", "प्रोफेसर", "कुक", "एस्ट्रोनॉट", "मेकैनिक", "वकील", "पत्रकार", "अभिनेता",
      "गायक", "इंजीनियर", "आर्किटेक्ट", "कारपेंटर", "इलेक्ट्रिशियन", "प्लंबर", "हेयरड्रेसर", "गार्डनर", "वेटरनरी", "पायलट",
      "फ्लाइट अटेंडेंट", "वेटर", "पेंटर", "जज", "साइंटिस्ट", "प्रोग्रामर", "डेंटिस्ट", "फोटोग्राफर", "मॉडल", "किसान"
    ],
    Deportes: [
      "फुटबॉल", "बास्केटबॉल", "टेनिस", "तैराकी", "वॉलीबॉल", "बॉक्सिंग", "गोल्फ़", "रग्बी", "बेसबॉल", "एथलेटिक्स",
      "साइकिलिंग", "फॉर्मूला 1", "स्कीइंग", "सर्फिंग", "कराटे", "जूडो", "पिंग पोंग", "बैडमिंटन", "चढ़ाई", "स्केटबोर्डिंग",
      "हॉकी", "वाटर पोलो", "जिम्नास्टिक्स", "आर्चरी", "रोइंग", "हैंडबॉल", "फेंसिंग", "घुड़सवारी", "स्नोबोर्डिंग", "मोटरसाइकिल रेसिंग"
    ],
    Profesiones: [
      "डॉक्टर", "फायरमैन", "पुलिस", "प्रोफेसर", "कुक", "एस्ट्रोनॉट", "मेकैनिक", "वकील", "पत्रकार", "अभिनेता",
      "गायक", "इंजीनियर", "आर्किटेक्ट", "कारपेंटर", "इलेक्ट्रिशियन", "प्लंबर", "हेयरड्रेसर", "गार्डनर", "वेटरनरी", "पायलट",
      "फ्लाइट अटेंडेंट", "वेटर", "पेंटर", "जज", "साइंटिस्ट", "प्रोग्रामर", "डेंटिस्ट", "फोटोग्राफर", "मॉडल", "किसान"
    ],
    Comida: [
      "पिज़्ज़ा", "हैम्बर्गर", "सुशी", "पास्ता", "आइसक्रीम", "चॉकलेट", "कॉफ़ी", "बीयर", "वाइन", "पानी",
      "डोरिया", "सूप", "पनीर", "ब्रेड", "ऑमलेट", "कोरोक्के", "लज़ान्या", "बुरिटो", "हॉट डॉग",
      "स्टेक", "मछली", "समुद्री भोजन", "चावल", "फल", "दही", "केक", "चुरोस", "हैम", "एम्पनाडा"
      ],
    Animales: [
      "शेर", "टाइगर", "हाथी", "जिराफ", "कुत्ता", "बिल्ली", "चूहा", "साँप", "गरुड़", "तिमिंगल",
      "व्हेल", "पेंगुइन", "कंगारू", "बंदर", "गाय", "सूअर", "घोड़ा", "मुर्गी", "मेंढक", "कछुआ",
      "मकड़ी", "मधुमक्खी", "तितली", "भेड़िया", "भालू", "खरगोश", "बतख", "उल्लू", "मगरमच्छ", "ज़ेबरा"
    ],
    Transporte: [
      "कार", "बस", "ट्रेन", "हवाई जहाज", "साइकिल", "मोटरसाइकिल", "जहाज", "सबमरीन", "हेलीकॉप्टर", "रॉकेट",
      "स्केटबोर्ड", "टैक्सी", "ट्रक", "एम्बुलेंस", "फायर ट्रक", "पुलिस कार", "ट्रैक्टर", "इलेक्ट्रिक स्कूटर", "हॉट एयर बलून", "पैराशूट",
      "मेट्रो", "ट्रामवे", "क्रूज़ शिप", "जेट स्की", "लिफ्ट", "केबल कार"
      ]
  }

};

export default gameData;
