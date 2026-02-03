import { I18n } from 'i18n-js';
import { use } from 'react';

const translations = {
  // 🇪🇸 ESPAÑOL
  es: {
    // Pantalla Inicio
    newGame: 'NUEVA PARTIDA',
    impostor: 'IMPOSTOR',
    whoIs: '¿Quién oculta su identidad?',
    
    // Pantalla Jugadores
    selectPlayers: 'Añadir Jugadores',
    addPlayerPlaceholder: 'Nombre del jugador...',
    add: 'Añadir',
    next: 'Siguiente',
    alertMinPlayers: 'Se necesitan al menos 3 jugadores.',
    alertNameEmpty: 'Por favor, escribe un nombre.',
    emptyList: 'Añade jugadores...',
    impostors: 'Impostores',
    randomImpostors: '¿Impostores aleatorios?',
    amount: 'Cantidad',
    playersTitle: 'Jugadores',
    
    // Pantalla Categorías
    categoriesTitle: 'Selección de categorías',
    selectCategory: 'Elige una Categoría',
    useCustomWords : 'Usar mis propias palabras',
    allCategories: 'Todas (Mix Global)',
    back:'Atrás',
    start: 'Empezar',
    selectOneOrMore: 'Selecciona una o varias'
  },

  // 🇬🇧 INGLÉS
  en: {
    newGame: 'NEW GAME',
    impostor: 'IMPOSTOR',
    whoIs: 'Who is hiding their identity?',
    
    selectPlayers: 'Add Players',
    addPlayerPlaceholder: 'Player name...',
    add: 'Add',
    next: 'Next',
    alertMinPlayers: 'Need at least 3 players.',
    alertNameEmpty: 'Please type a name.',
    emptyList: 'Add players...',
    randomImpostors: 'Random Impostors?',
    amount: 'Amount',
    impostors: 'Impostors',
    playersTitle: 'Players',
    
    selectCategory: 'Choose a Category',
    allCategories: 'All (Global Mix)',
    useCustomWords : 'Use my own words',
    back:'Back',
    start: 'Start',
    selectOneOrMore: 'Select one or more'
  },

  // 🇩🇪 ALEMÁN
  de: {
    newGame: 'NEUES SPIEL',
    impostor: 'HOCHSTAPLER',
    whoIs: 'Wer verbirgt seine Identität?',
    
    selectPlayers: 'Spieler hinzufügen',
    addPlayerPlaceholder: 'Spielername...',
    add: 'Hinzufügen',
    next: 'Weiter',
    alertMinPlayers: 'Mindestens 3 Spieler erforderlich.',
    alertNameEmpty: 'Bitte einen Namen eingeben.',
    emptyList: 'Spieler hinzufügen...',
    randomImpostors: 'Zufällige Hochstapler?',
    amount: 'Anzahl',
    impostors: 'Hochstapler',
    playersTitle: 'Spieler',
    
    selectCategory: 'Kategorie wählen',
    useCustomWords : 'Meine eigenen Wörter verwenden',
    allCategories: 'Alle (Globaler Mix)',
    back:'Zurück',
    start: 'Starten',
    selectOneOrMore: 'Wähle eine oder mehrere'
  },

  // 🇮🇹 ITALIANO
  it: {
    newGame: 'NUOVA PARTITA',
    impostor: 'IMPOSTORE',
    whoIs: 'Chi nasconde la sua identità?',
    
    selectPlayers: 'Aggiungi Giocatori',
    addPlayerPlaceholder: 'Nome del giocatore...',
    add: 'Aggiungi',
    next: 'Avanti',
    alertMinPlayers: 'Servono almeno 3 giocatori.',
    alertNameEmpty: 'Per favore scrivi un nome.',
    emptyList: 'Aggiungi giocatori...',
    randomImpostors: 'Impostori casuali?',
    amount: 'Quantità',
    impostors: 'Impostori',
    playersTitle: 'Giocatori',
    
    selectCategory: 'Scegli una Categoria',
    allCategories: 'Tutte (Mix Globale)',
    useCustomWords : 'Usa le mie parole',
    back:'Indietro',
    start: 'Inizia',
    selectOneOrMore: 'Seleziona una o più'
  }
};

const i18n = new I18n(translations);

// Configuración manual: Español por defecto
i18n.locale = 'es'; 
i18n.enableFallback = true;

export default i18n;