/* global window, document, navigator, fetch, localStorage, sessionStorage, setTimeout */
(function () {
  'use strict';

  var MAX_TRIES = 6;
  var STORAGE_KEY = 'bda_dsq_state_v1';

  var I18N = {
    en: {
      title: 'Daily Scripture Quest',
      subtitle: 'Deduce the Book, Chapter & Verse in 6 tries (BSB)',
      modes: { daily: 'Daily Quest', christmas: 'Advent & Nativity', resurrection: 'Resurrection', psalms: 'Psalms & Wisdom', gospels: 'Gospels', practice: 'Unlimited Practice' },
      book: 'Book', chapter: 'Chapter', verse: 'Verse',
      selectBook: 'Select book...', filterPlaceholder: 'Filter 66 Bible books...',
      all66: 'All (66)', ot39: 'OT (39)', nt27: 'NT (27)',
      submit: 'Submit Guess', nextField: 'Ch \u2192 V',
      hintGenre: 'Hint 1: Genre', hintCentury: 'Hint 2: Era / Century', hintXref: 'Hint 3: Cross-Reference',
      exactBook: 'Exact Book', sameDiv: 'Same Division', sameTm: 'Same Testament', otherTm: 'Other Testament',
      letters: 'letters', exact: 'Exact', close: 'Within \u00b13', away: '>3 away',
      won: 'Scripture Found!', lost: 'Quest Complete',
      share: 'Share Emoji Grid', playNext: 'Play Next Verse', viewStats: 'View Stats',
      copied: 'Emoji grid copied to clipboard!',
      invalidInput: 'Choose a valid Bible book, chapter, and verse.',
      invalidChapter: 'Selected book only has {max} chapter(s).',
      statsTitle: 'Your Quest Statistics', played: 'Played', winPct: 'Win %', streak: 'Streak', best: 'Max Streak', dist: 'Guess Distribution (1\u20136)',
      helpTitle: 'How to Play Daily Scripture Quest',
      helpBody: [
        'Read the Berean Standard Bible verse and deduce its exact Book, Chapter, and Verse within 6 guesses.',
        'Green = Exact match. Yellow = Right Division/Testament (Book) or within \u00b13 (Chapter/Verse). Gray = Outside division or >3 away.',
        'Book tiles reveal the target Book letter count & division hint; Chapter & Verse tiles show \u25b2 Higher or \u25bc Lower arrows.',
        'Keyboard shortcuts: type digits for Chapter/Verse, Tab to switch fields, Enter to submit.'
      ],
      seasonAuto: 'Season: Auto'
    },
    es: {
      title: 'B\u00fasqueda B\u00edblica Diaria',
      subtitle: 'Deduce el Libro, Cap\u00edtulo y Vers\u00edculo en 6 intentos (BSB)',
      modes: { daily: 'Misi\u00f3n Diaria', christmas: 'Adviento y Navidad', resurrection: 'Resurrecci\u00f3n', psalms: 'Salmos y Sabidur\u00eda', gospels: 'Evangelios', practice: 'Pr\u00e1ctica Ilimitada' },
      book: 'Libro', chapter: 'Cap\u00edtulo', verse: 'Vers\u00edculo',
      selectBook: 'Elegir libro...', filterPlaceholder: 'Filtrar los 66 libros...',
      all66: 'Todos (66)', ot39: 'AT (39)', nt27: 'NT (27)',
      submit: 'Enviar Intento', nextField: 'Cap \u2192 V',
      hintGenre: 'Pista 1: G\u00e9nero', hintCentury: 'Pista 2: \u00c9poca / Siglo', hintXref: 'Pista 3: Referencia Cruzada',
      exactBook: 'Libro Exacto', sameDiv: 'Misma Divisi\u00f3n', sameTm: 'Mismo Testamento', otherTm: 'Otro Testamento',
      letters: 'letras', exact: 'Exacto', close: 'A \u00b13', away: '>3 lejos',
      won: '\u00a1Vers\u00edculo Encontrado!', lost: 'Misi\u00f3n Completada',
      share: 'Compartir Cuadr\u00edcula', playNext: 'Siguiente Vers\u00edculo', viewStats: 'Ver Estad\u00edsticas',
      copied: '\u00a1Cuadr\u00edcula copiada!',
      invalidInput: 'Selecciona un libro, cap\u00edtulo y vers\u00edculo v\u00e1lidos.',
      invalidChapter: 'Este libro solo tiene {max} cap\u00edtulo(s).',
      statsTitle: 'Estad\u00edsticas', played: 'Jugadas', winPct: '% Victoria', streak: 'Racha', best: 'Mejor Racha', dist: 'Distribuci\u00f3n (1\u20136)',
      helpTitle: 'C\u00f3mo Jugar',
      helpBody: [
        'Lee el vers\u00edculo y deduce Libro, Cap\u00edtulo y Vers\u00edculo en 6 intentos.',
        'Verde = Exacto. Amarillo = Misma divisi\u00f3n/testamento o dentro de \u00b13. Gris = Lejos.',
        'Usa teclado num\u00e9rico o teclado f\u00edsico (Tab y Enter).'
      ],
      seasonAuto: 'Temporada: Auto'
    },
    pt: {
      title: 'Desafio B\u00edblico Di\u00e1rio',
      subtitle: 'Descubra o Livro, Cap\u00edtulo e Vers\u00edculo em 6 tentativas (BSB)',
      modes: { daily: 'Desafio Di\u00e1rio', christmas: 'Advento e Natal', resurrection: 'Ressurrei\u00e7\u00e3o', psalms: 'Salmos e Sabedoria', gospels: 'Evangelhos', practice: 'Pr\u00e1tica Ilimitada' },
      book: 'Livro', chapter: 'Cap\u00edtulo', verse: 'Vers\u00edculo',
      selectBook: 'Selecionar livro...', filterPlaceholder: 'Filtrar os 66 livros...',
      all66: 'Todos (66)', ot39: 'AT (39)', nt27: 'NT (27)',
      submit: 'Enviar Palpite', nextField: 'Cap \u2192 V',
      hintGenre: 'Dica 1: G\u00eanero', hintCentury: 'Dica 2: S\u00e9culo / Era', hintXref: 'Dica 3: Refer\u00eancia Cruzada',
      exactBook: 'Livro Exato', sameDiv: 'Mesma Divis\u00e3o', sameTm: 'Mesmo Testamento', otherTm: 'Outro Testamento',
      letters: 'letras', exact: 'Exato', close: 'Dentro de \u00b13', away: '>3 longe',
      won: 'Vers\u00edculo Encontrado!', lost: 'Desafio Conclu\u00eddo',
      share: 'Compartilhar Grade', playNext: 'Pr\u00f3ximo Vers\u00edculo', viewStats: 'Ver Estat\u00edsticas',
      copied: 'Grade copiada!',
      invalidInput: 'Escolha um livro, cap\u00edtulo e vers\u00edculo v\u00e1lidos.',
      invalidChapter: 'Este livro possui apenas {max} cap\u00edtulo(s).',
      statsTitle: 'Estat\u00edsticas', played: 'Jogos', winPct: '% Vit\u00f3rias', streak: 'Sequ\u00eancia', best: 'Recorde', dist: 'Distribui\u00e7\u00e3o (1\u20136)',
      helpTitle: 'Como Jogar',
      helpBody: [
        'Leia o vers\u00edculo e descubra Livro, Cap\u00edtulo e Vers\u00edculo em 6 tentativas.',
        'Verde = Exato. Amarelo = Mesma divis\u00e3o/testamento ou \u00b13. Cinza = Longe.',
        'Compat\u00edvel com teclado t\u00e1til e teclado f\u00edsico.'
      ],
      seasonAuto: 'Esta\u00e7\u00e3o: Auto'
    },
    fr: {
      title: 'Qu\u00eate Biblique Quotidienne',
      subtitle: 'Trouvez le Livre, Chapitre et Verset en 6 essais (BSB)',
      modes: { daily: 'Qu\u00eate du Jour', christmas: 'Avent et No\u00ebl', resurrection: 'R\u00e9surrection', psalms: 'Psaumes et Sagesse', gospels: '\u00c9vangiles', practice: 'Pratique Libre' },
      book: 'Livre', chapter: 'Chapitre', verse: 'Verset',
      selectBook: 'Choisir un livre...', filterPlaceholder: 'Filtrer les 66 livres...',
      all66: 'Tous (66)', ot39: 'AT (39)', nt27: 'NT (27)',
      submit: 'Valider', nextField: 'Ch \u2192 V',
      hintGenre: 'Indice 1 : Genre', hintCentury: 'Indice 2 : \u00c9poque', hintXref: 'Indice 3 : Renvoi',
      exactBook: 'Livre Exact', sameDiv: 'M\u00eame Division', sameTm: 'M\u00eame Testament', otherTm: 'Autre Testament',
      letters: 'lettres', exact: 'Exact', close: '\u00c0 \u00b13', away: '>3 loin',
      won: 'Verset Trouv\u00e9 !', lost: 'Qu\u00eate Termin\u00e9e',
      share: 'Partager la Grille', playNext: 'Verset Suivant', viewStats: 'Statistiques',
      copied: 'Grille copi\u00e9e !',
      invalidInput: 'S\u00e9lectionnez un livre, chapitre et verset valides.',
      invalidChapter: 'Ce livre n\u2019a que {max} chapitre(s).',
      statsTitle: 'Statistiques', played: 'Jou\u00e9es', winPct: '% Victoire', streak: 'S\u00e9rie', best: 'Record', dist: 'Distribution (1\u20136)',
      helpTitle: 'Comment Jouer',
      helpBody: [
        'Trouvez le Livre, Chapitre et Verset en 6 essais.',
        'Vert = Exact. Jaune = M\u00eame division/testament ou \u00b13. Gris = \u00c9loign\u00e9.'
      ],
      seasonAuto: 'Saison : Auto'
    },
    id: {
      title: 'Pencarian Ayat Harian',
      subtitle: 'Tebak Kitab, Pasal & Ayat dalam 6 percobaan (BSB)',
      modes: { daily: 'Misi Harian', christmas: 'Adven & Natal', resurrection: 'Kebangkitan', psalms: 'Mazmur & Hikmat', gospels: 'Injil', practice: 'Latihan Bebas' },
      book: 'Kitab', chapter: 'Pasal', verse: 'Ayat',
      selectBook: 'Pilih kitab...', filterPlaceholder: 'Cari 66 kitab Alkitab...',
      all66: 'Semua (66)', ot39: 'PL (39)', nt27: 'PB (27)',
      submit: 'Kirim Tebakan', nextField: 'Psl \u2192 Ay',
      hintGenre: 'Petunjuk 1: Genre', hintCentury: 'Petunjuk 2: Abad / Era', hintXref: 'Petunjuk 3: Referensi Silang',
      exactBook: 'Kitab Tepat', sameDiv: 'Divisi Sama', sameTm: 'Perjanjian Sama', otherTm: 'Perjanjian Lain',
      letters: 'huruf', exact: 'Tepat', close: 'Dalam \u00b13', away: '>3 jauh',
      won: 'Ayat Ditemukan!', lost: 'Misi Selesai',
      share: 'Bagikan Hasil', playNext: 'Ayat Berikutnya', viewStats: 'Statistik',
      copied: 'Grid emoji disalin!',
      invalidInput: 'Pilih kitab, pasal, dan ayat yang valid.',
      invalidChapter: 'Kitab ini hanya memiliki {max} pasal.',
      statsTitle: 'Statistik Anda', played: 'Main', winPct: '% Menang', streak: 'Beruntun', best: 'Rekor', dist: 'Distribusi (1\u20136)',
      helpTitle: 'Cara Bermain',
      helpBody: [
        'Baca ayat dan tebak Kitab, Pasal, dan Ayat dalam 6 kali tebakan.',
        'Hijau = Tepat. Kuning = Divisi/Perjanjian sama atau dalam \u00b13.'
      ],
      seasonAuto: 'Musim: Otomatis'
    },
    tl: {
      title: 'Araw-araw na Hanap-Talata',
      subtitle: 'Hulaan ang Aklat, Kabanata at Talata sa 6 na subok (BSB)',
      modes: { daily: 'Araw-araw', christmas: 'Adbiyento at Pasko', resurrection: 'Muling Pagkabuhay', psalms: 'Mga Awit', gospels: 'Mga Ebanghelyo', practice: 'Libreng Pagsasanay' },
      book: 'Aklat', chapter: 'Kabanata', verse: 'Talata',
      selectBook: 'Pumili ng aklat...', filterPlaceholder: 'Salain ang 66 na aklat...',
      all66: 'Lahat (66)', ot39: 'LT (39)', nt27: 'BT (27)',
      submit: 'Ipasa ang Hula', nextField: 'Kab \u2192 Tal',
      hintGenre: 'Pahiwatig 1: Uri', hintCentury: 'Pahiwatig 2: Panahon', hintXref: 'Pahiwatig 3: Kaugnay na Talata',
      exactBook: 'Tamang Aklat', sameDiv: 'Parehong Dibisyon', sameTm: 'Parehong Tipan', otherTm: 'Kabilang Tipan',
      letters: 'titik', exact: 'Tama', close: 'Nasa \u00b13', away: '>3 layo',
      won: 'Nahulaan ang Talata!', lost: 'Tapos na ang Laro',
      share: 'Ibahagi ang Grid', playNext: 'Susunod na Talata', viewStats: 'Estadistika',
      copied: 'Nakopya ang emoji grid!',
      invalidInput: 'Pumili ng wastong aklat, kabanata, at talata.',
      invalidChapter: 'May {max} kabanata lamang ang aklat na ito.',
      statsTitle: 'Iyong Estadistika', played: 'Nilaro', winPct: '% Panalo', streak: 'Sunod', best: 'Pinakamataas', dist: 'Distribusyon (1\u20136)',
      helpTitle: 'Paano Maglaro',
      helpBody: [
        'Basahin ang talata at hulaan ang Aklat, Kabanata, at Talata sa 6 na subok.',
        'Berde = Eksakto. Dilaw = Parehong dibisyon/tipan o nasa \u00b13.'
      ],
      seasonAuto: 'Panahon: Auto'
    },
    he: {
      title: '\u05de\u05e9\u05d7\u05e7 \u05d4\u05e4\u05e1\u05d5\u05e7 \u05d4\u05d9\u05d5\u05de\u05d9',
      subtitle: '\u05d6\u05d4\u05d5 \u05d0\u05ea \u05d4\u05e1\u05e4\u05e8, \u05d4\u05e4\u05e8\u05e7 \u05d5\u05d4\u05e4\u05e1\u05d5\u05e7 \u05d1-6 \u05e0\u05d9\u05e1\u05d9\u05d5\u05e0\u05d5\u05ea (BSB)',
      modes: { daily: '\u05d7\u05d9\u05d3\u05d4 \u05d9\u05d5\u05de\u05d9\u05ea', christmas: '\u05d7\u05d2 \u05d4\u05de\u05d5\u05dc\u05d3', resurrection: '\u05d4\u05ea\u05d7\u05d9\u05d9\u05d4', psalms: '\u05ea\u05d4\u05d9\u05dc\u05d9\u05dd \u05d5\u05d7\u05db\u05de\u05d4', gospels: '\u05d4\u05d1\u05e9\u05d5\u05e8\u05d5\u05ea', practice: '\u05ea\u05e8\u05d2\u05d5\u05dc \u05d7\u05d5\u05e4\u05e9\u05d9' },
      book: '\u05e1\u05e4\u05e8', chapter: '\u05e4\u05e8\u05e7', verse: '\u05e4\u05e1\u05d5\u05e7',
      selectBook: '\u05d1\u05d7\u05e8 \u05e1\u05e4\u05e8...', filterPlaceholder: '\u05e1\u05e0\u05df 66 \u05e1\u05e4\u05e8\u05d9\u05dd...',
      all66: '\u05d4\u05db\u05dc (66)', ot39: '\u05ea\u05e0"\u05da (39)', nt27: '\u05d1"\u05d7 (27)',
      submit: '\u05e9\u05dc\u05d7 \u05e0\u05d9\u05d7\u05d5\u05e9', nextField: '\u05e4\u05e8\u05e7 \u2192 \u05e4\u05e1\u05d5\u05e7',
      hintGenre: '\u05e8\u05de\u05d6 1: \u05e1\u05d5\u05d2\u05d4', hintCentury: '\u05e8\u05de\u05d6 2: \u05ea\u05e7\u05d5\u05e4\u05d4', hintXref: '\u05e8\u05de\u05d6 3: \u05d4\u05e4\u05e0\u05d9\u05d4',
      exactBook: '\u05e1\u05e4\u05e8 \u05de\u05d3\u05d5\u05d9\u05e7', sameDiv: '\u05d0\u05d5\u05ea\u05d4 \u05d7\u05d8\u05d9\u05d1\u05d4', sameTm: '\u05d0\u05d5\u05ea\u05d4 \u05d1\u05e8\u05d9\u05ea', otherTm: '\u05d1\u05e8\u05d9\u05ea \u05d0\u05d7\u05e8\u05ea',
      letters: '\u05d0\u05d5\u05ea\u05d9\u05d5\u05ea', exact: '\u05de\u05d3\u05d5\u05d9\u05e7', close: '\u05d1\u05d8\u05d5\u05d5\u05d7 \u00b13', away: '\u05e8\u05d7\u05d5\u05e7 >3',
      won: '\u05d4\u05e4\u05e1\u05d5\u05e7 \u05e0\u05de\u05e6\u05d0!', lost: '\u05d4\u05de\u05e9\u05d7\u05e7 \u05d4\u05e1\u05ea\u05d9\u05d9\u05dd',
      share: '\u05e9\u05ea\u05e3 \u05ea\u05d5\u05e6\u05d0\u05d4', playNext: '\u05e4\u05e1\u05d5\u05e7 \u05d4\u05d1\u05d0', viewStats: '\u05e1\u05d8\u05d8\u05d9\u05e1\u05d8\u05d9\u05e7\u05d4',
      copied: '\u05d4\u05ea\u05d5\u05e6\u05d0\u05d4 \u05d4\u05d5\u05e2\u05ea\u05e7\u05d4!',
      invalidInput: '\u05d1\u05d7\u05e8 \u05e1\u05e4\u05e8, \u05e4\u05e8\u05e7 \u05d5\u05e4\u05e1\u05d5\u05e7 \u05ea\u05e7\u05d9\u05e0\u05d9\u05dd.',
      invalidChapter: '\u05d1\u05e1\u05e4\u05e8 \u05d6\u05d4 \u05d9\u05e9 {max} \u05e4\u05e8\u05e7\u05d9\u05dd \u05d1\u05dc\u05d1\u05d3.',
      statsTitle: '\u05e1\u05d8\u05d8\u05d9\u05e1\u05d8\u05d9\u05e7\u05d4', played: '\u05de\u05e9\u05d7\u05e7\u05d9\u05dd', winPct: '% \u05e0\u05d9\u05e6\u05d7\u05d5\u05df', streak: '\u05e8\u05e6\u05e3', best: '\u05e9\u05d9\u05d0', dist: '\u05d4\u05ea\u05e4\u05dc\u05d2\u05d5\u05ea (1\u20136)',
      helpTitle: '\u05d0\u05d9\u05da \u05de\u05e9\u05d7\u05e7\u05d9\u05dd',
      helpBody: [
        '\u05e7\u05e8\u05d0\u05d5 \u05d0\u05ea \u05d4\u05e4\u05e1\u05d5\u05e7 \u05d5\u05d6\u05d4\u05d5 \u05e1\u05e4\u05e8, \u05e4\u05e8\u05e7 \u05d5\u05e4\u05e1\u05d5\u05e7 \u05d1-6 \u05e0\u05d9\u05e1\u05d9\u05d5\u05e0\u05d5\u05ea.',
        '\u05d9\u05e8\u05d5\u05e7 = \u05d1\u05d3\u05d9\u05d5\u05e7. \u05e6\u05d4\u05d5\u05d1 = \u05e7\u05e8\u05d5\u05d1 (\u00b13).'
      ],
      seasonAuto: '\u05e2\u05d5\u05e0\u05d4: \u05d0\u05d5\u05d8\u05d5\u05de\u05d8\u05d9'
    },
    ar: {
      title: '\u062a\u062d\u062f\u064a \u0627\u0644\u0622\u064a\u0629 \u0627\u0644\u064a\u0648\u0645\u064a',
      subtitle: '\u0627\u0633\u062a\u0646\u062a\u062c \u0627\u0644\u0633\u0641\u0631 \u0648\u0627\u0644\u0623\u0635\u062d\u0627\u062d \u0648\u0627\u0644\u0622\u064a\u0629 \u0641\u064a 6 \u0645\u062d\u0627\u0648\u0644\u0627\u062a (BSB)',
      modes: { daily: '\u0627\u0644\u062a\u062d\u062f\u064a \u0627\u0644\u064a\u0648\u0645\u064a', christmas: '\u0627\u0644\u0645\u064a\u0644\u0627\u062f', resurrection: '\u0627\u0644\u0642\u064a\u0627\u0645\u0629', psalms: '\u0627\u0644\u0645\u0632\u0627\u0645\u064a\u0631 \u0648\u0627\u0644\u062d\u0643\u0645\u0629', gospels: '\u0627\u0644\u0623\u0646\u0627\u062c\u064a\u0644', practice: '\u062a\u062f\u0631\u064a\u0628 \u0645\u0641\u062a\u0648\u062d' },
      book: '\u0627\u0644\u0633\u0641\u0631', chapter: '\u0627\u0644\u0623\u0635\u062d\u0627\u062d', verse: '\u0627\u0644\u0622\u064a\u0629',
      selectBook: '\u0627\u062e\u062a\u0631 \u0633\u0641\u0631\u0627\u064b...', filterPlaceholder: '\u062a\u0635\u0641\u064a\u0629 66 \u0633\u0641\u0631\u0627\u064b...',
      all66: '\u0627\u0644\u0643\u0644 (66)', ot39: '\u0639.\u0642 (39)', nt27: '\u0639.\u062c (27)',
      submit: '\u0625\u0631\u0633\u0627\u0644', nextField: '\u0623\u0635\u062d\u0627\u062d \u2192 \u0622\u064a\u0629',
      hintGenre: '\u062a\u0644\u0645\u064a\u062d 1: \u0627\u0644\u0646\u0648\u0639', hintCentury: '\u062a\u0644\u0645\u064a\u062d 2: \u0627\u0644\u062d\u0642\u0628\u0629', hintXref: '\u062a\u0644\u0645\u064a\u062d 3: \u0634\u0627\u0647\u062f \u0645\u0631\u062c\u0639\u064a',
      exactBook: '\u0633\u0641\u0631 \u0645\u0637\u0627\u0628\u0642', sameDiv: '\u0646\u0641\u0633 \u0627\u0644\u0642\u0633\u0645', sameTm: '\u0646\u0641\u0633 \u0627\u0644\u0639\u0647\u062f', otherTm: '\u0639\u0647\u062f \u0622\u062e\u0631',
      letters: '\u0623\u062d\u0631\u0641', exact: '\u0645\u0637\u0627\u0628\u0642', close: '\u0636\u0645\u0646 \u00b13', away: '>3 \u0628\u0639\u064a\u062f',
      won: '\u062a\u0645 \u0627\u0643\u062a\u0634\u0627\u0641 \u0627\u0644\u0622\u064a\u0629!', lost: '\u0627\u0646\u062a\u0647\u0649 \u0627\u0644\u062a\u062d\u062f\u064a',
      share: '\u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0646\u062a\u064a\u062c\u0629', playNext: '\u0627\u0644\u0622\u064a\u0629 \u0627\u0644\u062a\u0627\u0644\u064a\u0629', viewStats: '\u0627\u0644\u0625\u062d\u0635\u0627\u0626\u064a\u0627\u062a',
      copied: '\u062a\u0645 \u0646\u0633\u062e \u0627\u0644\u0646\u062a\u064a\u062c\u0629!',
      invalidInput: '\u0627\u062e\u062a\u0631 \u0633\u0641\u0631\u0627\u064b \u0648\u0623\u0635\u062d\u0627\u062d\u0627\u064b \u0648\u0622\u064a\u0629 \u0635\u062d\u064a\u062d\u0629.',
      invalidChapter: '\u064a\u062d\u062a\u0648\u064a \u0647\u0630\u0627 \u0627\u0644\u0633\u0641\u0631 \u0639\u0644\u0649 {max} \u0623\u0635\u062d\u0627\u062d \u0641\u0642\u0637.',
      statsTitle: '\u0627\u0644\u0625\u062d\u0635\u0627\u0626\u064a\u0627\u062a', played: '\u0627\u0644\u0645\u0628\u0627\u0631\u064a\u0627\u062a', winPct: '% \u0627\u0644\u0641\u0648\u0632', streak: '\u0627\u0644\u062a\u062a\u0627\u0628\u0639', best: '\u0623\u0641\u0636\u0644 \u062a\u062a\u0627\u0628\u0639', dist: '\u0627\u0644\u062a\u0648\u0632\u064a\u0639 (1\u20136)',
      helpTitle: '\u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u0644\u0639\u0628',
      helpBody: [
        '\u0627\u0642\u0631\u0623 \u0627\u0644\u0622\u064a\u0629 \u0648\u0627\u0633\u062a\u0646\u062a\u062c \u0627\u0644\u0633\u0641\u0631 \u0648\u0627\u0644\u0623\u0635\u062d\u0627\u062d \u0648\u0627\u0644\u0622\u064a\u0629 \u0641\u064a 6 \u0645\u062d\u0627\u0648\u0644\u0627\u062a.',
        '\u0623\u062e\u0636\u0631 = \u0645\u0637\u0627\u0628\u0642. \u0623\u0635\u0641\u0631 = \u0642\u0631\u064a\u0628 (\u00b13).'
      ],
      seasonAuto: '\u0627\u0644\u0645\u0648\u0633\u0645: \u062a\u0644\u0642\u0627\u0626\u064a'
    },
    fa: {
      title: '\u0645\u0639\u0645\u0627\u06cc \u0631\u0648\u0632\u0627\u0646\u0647 \u06a9\u062a\u0627\u0628 \u0645\u0642\u062f\u0633',
      subtitle: '\u06a9\u062a\u0627\u0628\u060c \u0628\u0627\u0628 \u0648 \u0622\u06cc\u0647 \u0631\u0627 \u062f\u0631 6 \u062a\u0644\u0627\u0634 \u062d\u062f\u0633 \u0628\u0632\u0646\u06cc\u062f (BSB)',
      modes: { daily: '\u0645\u0639\u0645\u0627\u06cc \u0631\u0648\u0632\u0627\u0646\u0647', christmas: '\u0645\u06cc\u0644\u0627\u062f \u0645\u0633\u06cc\u062d', resurrection: '\u0631\u0633\u062a\u0627\u062e\u06cc\u0632', psalms: '\u0645\u0632\u0627\u0645\u06cc\u0631 \u0648 \u062d\u06a9\u0645\u062a', gospels: '\u0627\u0646\u0627\u062c\u06cc\u0644', practice: '\u062a\u0645\u0631\u06cc\u0646 \u0622\u0632\u0627\u062f' },
      book: '\u06a9\u062a\u0627\u0628', chapter: '\u0628\u0627\u0628', verse: '\u0622\u06cc\u0647',
      selectBook: '\u0627\u0646\u062a\u062e\u0627\u0628 \u06a9\u062a\u0627\u0628...', filterPlaceholder: '\u062c\u0633\u062a\u062c\u0648\u06cc 66 \u06a9\u062a\u0627\u0628...',
      all66: '\u0647\u0645\u0647 (66)', ot39: '\u0639.\u0639\u062a\u06cc\u0642 (39)', nt27: '\u0639.\u062c\u062f\u06cc\u062f (27)',
      submit: '\u062b\u0628\u062a \u062d\u062f\u0633', nextField: '\u0628\u0627\u0628 \u2192 \u0622\u06cc\u0647',
      hintGenre: '\u0631\u0627\u0647\u0646\u0645\u0627 1: \u0633\u0628\u06a9', hintCentury: '\u0631\u0627\u0647\u0646\u0645\u0627 2: \u062f\u0648\u0631\u0647', hintXref: '\u0631\u0627\u0647\u0646\u0645\u0627 3: \u0627\u0631\u062c\u0627\u0639',
      exactBook: '\u06a9\u062a\u0627\u0628 \u062f\u0642\u06cc\u0642', sameDiv: '\u0628\u062e\u0634 \u0645\u0634\u0627\u0628\u0647', sameTm: '\u0639\u0647\u062f \u0645\u0634\u0627\u0628\u0647', otherTm: '\u0639\u0647\u062f \u062f\u06cc\u06af\u0631',
      letters: '\u062d\u0631\u0641', exact: '\u062f\u0642\u06cc\u0642', close: '\u062f\u0631 \u00b13', away: '>3 \u062f\u0648\u0631',
      won: '\u0622\u06cc\u0647 \u067e\u06cc\u062f\u0627 \u0634\u062f!', lost: '\u067e\u0627\u06cc\u0627\u0646 \u0628\u0627\u0632\u06cc',
      share: '\u0627\u0634\u062a\u0631\u0627\u06a9\u200c\u06af\u0630\u0627\u0631\u06cc', playNext: '\u0622\u06cc\u0647 \u0628\u0639\u062f\u06cc', viewStats: '\u0622\u0645\u0627\u0631',
      copied: '\u062c\u062f\u0648\u0644 \u06a9\u067e\u06cc \u0634\u062f!',
      invalidInput: '\u06a9\u062a\u0627\u0628\u060c \u0628\u0627\u0628 \u0648 \u0622\u06cc\u0647 \u0645\u0639\u062a\u0628\u0631 \u0627\u0646\u062a\u062e\u0627\u0628 \u06a9\u0646\u06cc\u062f.',
      invalidChapter: '\u0627\u06cc\u0646 \u06a9\u062a\u0627\u0628 \u0641\u0642\u0637 {max} \u0628\u0627\u0628 \u062f\u0627\u0631\u062f.',
      statsTitle: '\u0622\u0645\u0627\u0631 \u0634\u0645\u0627', played: '\u0628\u0627\u0632\u06cc', winPct: '% \u0628\u0631\u062f', streak: '\u0631\u06a9\u0648\u0631\u062f \u0641\u0639\u0644\u06cc', best: '\u0628\u0647\u062a\u0631\u06cc\u0646', dist: '\u062a\u0648\u0632\u06cc\u0639 (1\u20136)',
      helpTitle: '\u0631\u0627\u0647\u0646\u0645\u0627\u06cc \u0628\u0627\u0632\u06cc',
      helpBody: [
        '\u0622\u06cc\u0647 \u0631\u0627 \u0628\u062e\u0648\u0627\u0646\u06cc\u062f \u0648 \u06a9\u062a\u0627\u0628\u060c \u0628\u0627\u0628 \u0648 \u0622\u06cc\u0647 \u0631\u0627 \u062f\u0631 6 \u062a\u0644\u0627\u0634 \u067e\u06cc\u062f\u0627 \u06a9\u0646\u06cc\u062f.',
        '\u0633\u0628\u0632 = \u062f\u0642\u06cc\u0642. \u0632\u0631\u062f = \u0646\u0632\u062f\u06cc\u06a9 (\u00b13).'
      ],
      seasonAuto: '\u0641\u0635\u0644: \u062e\u0648\u062f\u06a9\u0627\u0631'
    }
  };

  var dataset = null;
  var state = {
    played: 0,
    wins: 0,
    streak: 0,
    maxStreak: 0,
    dist: [0, 0, 0, 0, 0, 0],
    solvedKeys: {},
    dailyProgress: {}
  };

  var ui = {
    lang: document.documentElement.lang || 'en',
    mode: 'daily',
    packIndex: 0,
    practiceIndex: 0,
    target: null,
    guesses: [],
    status: 'playing', // 'playing' | 'won' | 'lost'
    selectedBookIdx: null,
    chapterStr: '',
    verseStr: '',
    activeField: 'book', // 'book' | 'chapter' | 'verse'
    tmFilter: 'ALL',
    bookSearch: '',
    hintsUnlocked: { genre: false, century: false, xref: false }
  };

  function t() {
    return I18N[ui.lang] || I18N.en;
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function showToast(msg) {
    var el = document.getElementById('dsq-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (el.__timer) clearTimeout(el.__timer);
    el.__timer = setTimeout(function () { el.classList.remove('show'); }, 2800);
  }

  function getUtcDateKey() {
    var now = new Date();
    var y = now.getUTCFullYear();
    var m = String(now.getUTCMonth() + 1).padStart(2, '0');
    var d = String(now.getUTCDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function getUtcDayOfYearIndex() {
    var now = new Date();
    var start = Date.UTC(now.getUTCFullYear(), 0, 1);
    var today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
    return Math.floor((today - start) / 86400000) % 366;
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          state.played = Number(parsed.played) || 0;
          state.wins = Number(parsed.wins) || 0;
          state.streak = Number(parsed.streak) || 0;
          state.maxStreak = Number(parsed.maxStreak) || 0;
          state.dist = Array.isArray(parsed.dist) && parsed.dist.length === 6 ? parsed.dist : [0, 0, 0, 0, 0, 0];
          state.solvedKeys = parsed.solvedKeys && typeof parsed.solvedKeys === 'object' ? parsed.solvedKeys : {};
          state.dailyProgress = parsed.dailyProgress && typeof parsed.dailyProgress === 'object' ? parsed.dailyProgress : {};
        }
      }
    } catch (e) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    var mastered = Math.min(30, Object.keys(state.solvedKeys).length);
    var winPct = state.played > 0 ? Math.round((state.wins / state.played) * 100) : 0;
    if (typeof window.bdaReportProgress === 'function') {
      window.bdaReportProgress('daily-scripture-quest', mastered, 30, winPct);
    }
  }

  function evaluateGuess(guess, target) {
    var gBook = dataset.books[guess.b];
    var tBook = dataset.books[target.b];

    var bookState = 'miss';
    var bookBadge = t().otherTm;
    if (guess.b === target.b) {
      bookState = 'exact';
      bookBadge = t().exactBook;
    } else if (gBook.d === tBook.d) {
      bookState = 'close';
      bookBadge = t().sameDiv;
    } else if (gBook.tm === tBook.tm) {
      bookState = 'close';
      bookBadge = t().sameTm;
    }

    var targetLetters = tBook.n.replace(/\s+/g, '').length;
    var bookSub = bookBadge + ' \u00b7 ' + targetLetters + ' ' + t().letters + ' (' + tBook.tm + ')';

    function evalNum(gVal, tVal) {
      if (gVal === tVal) {
        return { state: 'exact', arrow: '\u2713', label: t().exact };
      }
      var diff = Math.abs(gVal - tVal);
      var arrow = tVal > gVal ? '\u25b2' : '\u25bc';
      if (diff <= 3) {
        return { state: 'close', arrow: arrow, label: arrow + ' ' + t().close };
      }
      return { state: 'miss', arrow: arrow, label: arrow + ' ' + t().away };
    }

    return {
      b: guess.b,
      c: guess.c,
      v: guess.v,
      bookName: gBook.n,
      bookState: bookState,
      bookSub: bookSub,
      chEval: evalNum(guess.c, target.c),
      vEval: evalNum(guess.v, target.v)
    };
  }

  function pickTargetForMode(mode, advance) {
    ui.mode = mode;
    ui.guesses = [];
    ui.status = 'playing';
    ui.selectedBookIdx = null;
    ui.chapterStr = '';
    ui.verseStr = '';
    ui.activeField = 'book';
    ui.hintsUnlocked = { genre: false, century: false, xref: false };

    if (mode === 'daily') {
      var dayIdx = getUtcDayOfYearIndex();
      ui.target = dataset.verses[dayIdx];
      var dateKey = getUtcDateKey();
      var savedDaily = state.dailyProgress[dateKey];
      if (savedDaily && Array.isArray(savedDaily.guesses)) {
        ui.guesses = savedDaily.guesses;
        ui.status = savedDaily.status || 'playing';
        ui.hintsUnlocked = savedDaily.hintsUnlocked || ui.hintsUnlocked;
      }
    } else if (mode === 'practice') {
      if (advance) {
        ui.practiceIndex = (ui.practiceIndex + 1 + Math.floor(Math.random() * 17)) % dataset.verses.length;
      } else {
        ui.practiceIndex = Math.floor(Math.random() * dataset.verses.length);
      }
      ui.target = dataset.verses[ui.practiceIndex];
    } else {
      var packList = dataset.verses.filter(function (v) { return v.p === mode; });
      if (!packList.length) packList = dataset.verses;
      if (advance) {
        ui.packIndex = (ui.packIndex + 1) % packList.length;
      } else {
        ui.packIndex = 0;
      }
      ui.target = packList[ui.packIndex];
    }

    renderAll();
  }

  function submitGuess() {
    if (ui.status !== 'playing' || !ui.target) return;
    if (ui.selectedBookIdx === null || !ui.chapterStr || !ui.verseStr) {
      showToast(t().invalidInput);
      return;
    }
    var book = dataset.books[ui.selectedBookIdx];
    var ch = parseInt(ui.chapterStr, 10);
    var v = parseInt(ui.verseStr, 10);
    if (!book || isNaN(ch) || ch < 1 || ch > book.ch) {
      showToast(t().invalidChapter.replace('{max}', String(book ? book.ch : 1)));
      return;
    }
    if (isNaN(v) || v < 1 || v > 176) {
      showToast(t().invalidInput);
      return;
    }

    var evalRow = evaluateGuess({ b: ui.selectedBookIdx, c: ch, v: v }, ui.target);
    ui.guesses.push(evalRow);

    if (ui.guesses.length >= 1) ui.hintsUnlocked.genre = true;
    if (ui.guesses.length >= 3) ui.hintsUnlocked.century = true;
    if (ui.guesses.length >= 5) ui.hintsUnlocked.xref = true;

    var isWin = (ui.selectedBookIdx === ui.target.b && ch === ui.target.c && v === ui.target.v);
    if (isWin) {
      ui.status = 'won';
      state.played += 1;
      state.wins += 1;
      state.streak += 1;
      if (state.streak > state.maxStreak) state.maxStreak = state.streak;
      state.dist[ui.guesses.length - 1] += 1;
      state.solvedKeys[ui.target.b + ':' + ui.target.c + ':' + ui.target.v] = 1;
    } else if (ui.guesses.length >= MAX_TRIES) {
      ui.status = 'lost';
      state.played += 1;
      state.streak = 0;
    }

    if (ui.mode === 'daily') {
      state.dailyProgress[getUtcDateKey()] = {
        guesses: ui.guesses,
        status: ui.status,
        hintsUnlocked: ui.hintsUnlocked
      };
    }

    ui.chapterStr = '';
    ui.verseStr = '';
    ui.activeField = 'book';
    saveState();
    renderAll();
  }

  function buildEmojiGrid() {
    var targetBook = dataset.books[ui.target.b];
    var header = 'Daily Scripture Quest (' + (ui.mode === 'daily' ? getUtcDateKey() : t().modes[ui.mode]) + ') ' +
      (ui.status === 'won' ? ui.guesses.length : 'X') + '/' + MAX_TRIES;
    var rows = ui.guesses.map(function (g) {
      var bSq = g.bookState === 'exact' ? '\ud83d\udfe9' : g.bookState === 'close' ? '\ud83d\udfe8' : '\u2b1c';
      var cSq = g.chEval.state === 'exact' ? '\ud83d\udfe9' : (g.chEval.state === 'close' ? '\ud83d\udfe8' : '\u2b1c') + (g.chEval.state === 'exact' ? '' : (g.chEval.arrow === '\u25b2' ? '\u2b06\ufe0f' : '\u2b07\ufe0f'));
      var vSq = g.vEval.state === 'exact' ? '\ud83d\udfe9' : (g.vEval.state === 'close' ? '\ud83d\udfe8' : '\u2b1c') + (g.vEval.state === 'exact' ? '' : (g.vEval.arrow === '\u25b2' ? '\u2b06\ufe0f' : '\u2b07\ufe0f'));
      return bSq + ' ' + cSq + ' ' + vSq;
    });
    return header + '\n' + rows.join('\n') + '\n(' + targetBook.n + ' ' + ui.target.c + ':' + ui.target.v + ' BSB)';
  }

  function renderSeasonBanner() {
    var engine = window.BDA_SEASON_ENGINE;
    if (!engine) return;
    var banner = document.getElementById('dsq-season-banner');
    var select = document.getElementById('dsq-season-select');
    var active = engine.getActiveSeason(null);

    if (select && !select.options.length) {
      var optAuto = document.createElement('option');
      optAuto.value = 'auto';
      optAuto.textContent = t().seasonAuto;
      select.appendChild(optAuto);
      engine.getAllSeasons().forEach(function (s) {
        var o = document.createElement('option');
        o.value = s.slug;
        o.textContent = s.badge;
        select.appendChild(o);
      });
      var optOff = document.createElement('option');
      optOff.value = 'off';
      optOff.textContent = 'Season: Off';
      select.appendChild(optOff);
    }

    if (!active) {
      banner.style.opacity = '0.88';
      document.getElementById('dsq-season-badge').textContent = 'Standard Theme';
      document.getElementById('dsq-season-verse').textContent = 'Berean Standard Bible (BSB)';
    } else {
      banner.style.opacity = '1';
      document.getElementById('dsq-season-badge').textContent = active.badge;
      document.getElementById('dsq-season-verse').textContent = active.verse_ref + ' \u2014 ' + active.verse_text;
    }
  }

  function renderBooks() {
    var grid = document.getElementById('dsq-book-grid');
    if (!grid || !dataset) return;
    var q = ui.bookSearch.trim().toLowerCase();
    var filtered = dataset.books.map(function (b, idx) {
      return { book: b, idx: idx };
    }).filter(function (item) {
      if (ui.tmFilter !== 'ALL' && item.book.tm !== ui.tmFilter) return false;
      if (!q) return true;
      return item.book.n.toLowerCase().indexOf(q) !== -1 || item.book.d.toLowerCase().indexOf(q) !== -1;
    });

    grid.innerHTML = filtered.map(function (item) {
      var isSel = ui.selectedBookIdx === item.idx;
      return '<button type="button" role="option" aria-selected="' + (isSel ? 'true' : 'false') + '" class="dsq-book-item' + (isSel ? ' selected' : '') + '" data-bidx="' + item.idx + '">' +
        '<span>' + esc(item.book.n) + '</span>' +
        '<span class="dsq-book-ch">' + item.book.ch + 'c</span>' +
      '</button>';
    }).join('');
  }

  function renderGrid() {
    var grid = document.getElementById('dsq-grid');
    var html = '';
    for (var r = 0; r < MAX_TRIES; r++) {
      var g = ui.guesses[r];
      var isCurrent = (r === ui.guesses.length && ui.status === 'playing');
      if (g) {
        html += '<div class="dsq-row">' +
          '<div class="dsq-tile tile-' + g.bookState + '"><span class="dsq-tile-main">' + esc(g.bookName) + '</span><span class="dsq-tile-sub">' + esc(g.bookSub) + '</span></div>' +
          '<div class="dsq-tile tile-' + g.chEval.state + '"><span class="dsq-tile-main">' + g.c + ' ' + g.chEval.arrow + '</span><span class="dsq-tile-sub">' + esc(g.chEval.label) + '</span></div>' +
          '<div class="dsq-tile tile-' + g.vEval.state + '"><span class="dsq-tile-main">' + g.v + ' ' + g.vEval.arrow + '</span><span class="dsq-tile-sub">' + esc(g.vEval.label) + '</span></div>' +
        '</div>';
      } else {
        html += '<div class="dsq-row">' +
          '<div class="dsq-tile' + (isCurrent ? ' tile-active' : '') + '"><span class="dsq-tile-main">&nbsp;</span></div>' +
          '<div class="dsq-tile' + (isCurrent ? ' tile-active' : '') + '"><span class="dsq-tile-main">&nbsp;</span></div>' +
          '<div class="dsq-tile' + (isCurrent ? ' tile-active' : '') + '"><span class="dsq-tile-main">&nbsp;</span></div>' +
        '</div>';
      }
    }
    grid.innerHTML = html;
  }

  function renderHints() {
    var tr = t();
    var targetBook = dataset.books[ui.target.b];
    var genreBtn = document.getElementById('hint-genre-btn');
    var cenBtn = document.getElementById('hint-century-btn');
    var xrefBtn = document.getElementById('hint-xref-btn');
    genreBtn.textContent = tr.hintGenre;
    cenBtn.textContent = tr.hintCentury;
    xrefBtn.textContent = tr.hintXref;
    genreBtn.classList.toggle('unlocked', ui.hintsUnlocked.genre);
    cenBtn.classList.toggle('unlocked', ui.hintsUnlocked.century);
    xrefBtn.classList.toggle('unlocked', ui.hintsUnlocked.xref);

    var panel = document.getElementById('dsq-hint-panel');
    var lines = [];
    if (ui.hintsUnlocked.genre) lines.push('<div><strong>' + esc(tr.hintGenre) + ':</strong> ' + esc(targetBook.tm + ' \u00b7 ' + targetBook.d) + '</div>');
    if (ui.hintsUnlocked.century) lines.push('<div><strong>' + esc(tr.hintCentury) + ':</strong> ' + esc(targetBook.ce) + '</div>');
    if (ui.hintsUnlocked.xref) lines.push('<div><strong>' + esc(tr.hintXref) + ':</strong> ' + esc(ui.target.x) + '</div>');

    if (lines.length) {
      panel.hidden = false;
      panel.innerHTML = lines.join('');
    } else {
      panel.hidden = true;
      panel.innerHTML = '';
    }
  }

  function renderTextsAndControls() {
    var tr = t();
    document.getElementById('dsq-app-title').textContent = tr.title;
    document.getElementById('dsq-app-subtitle').textContent = tr.subtitle;
    document.getElementById('hdr-book').textContent = tr.book;
    document.getElementById('hdr-chapter').textContent = tr.chapter;
    document.getElementById('hdr-verse').textContent = tr.verse;
    document.getElementById('lbl-book').textContent = tr.book;
    document.getElementById('lbl-chapter').textContent = tr.chapter;
    document.getElementById('lbl-verse').textContent = tr.verse;
    document.getElementById('dsq-book-search').placeholder = tr.filterPlaceholder;
    document.getElementById('key-submit').textContent = tr.submit;
    document.getElementById('key-next').textContent = tr.nextField;

    document.querySelectorAll('.dsq-mode-btn').forEach(function (btn) {
      var m = btn.getAttribute('data-mode');
      btn.textContent = tr.modes[m] || m;
      var active = (m === ui.mode);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    var tmButtons = document.querySelectorAll('.dsq-tm-pill');
    if (tmButtons.length >= 3) {
      tmButtons[0].textContent = tr.all66;
      tmButtons[1].textContent = tr.ot39;
      tmButtons[2].textContent = tr.nt27;
      tmButtons.forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-tm') === ui.tmFilter); });
    }

    document.getElementById('val-book').textContent = ui.selectedBookIdx !== null ? dataset.books[ui.selectedBookIdx].n : tr.selectBook;
    document.getElementById('val-chapter').textContent = ui.chapterStr || '\u2014';
    document.getElementById('val-verse').textContent = ui.verseStr || '\u2014';

    document.getElementById('field-book-btn').classList.toggle('focused', ui.activeField === 'book');
    document.getElementById('field-chapter-btn').classList.toggle('focused', ui.activeField === 'chapter');
    document.getElementById('field-verse-btn').classList.toggle('focused', ui.activeField === 'verse');
  }

  function renderAll() {
    if (!dataset || !ui.target) return;
    var tr = t();
    renderSeasonBanner();
    renderTextsAndControls();
    renderBooks();
    renderGrid();
    renderHints();

    document.getElementById('dsq-quest-tag').textContent = ui.mode === 'daily' ? (tr.modes.daily + ' \u00b7 ' + getUtcDateKey()) : tr.modes[ui.mode];
    document.getElementById('dsq-streak-pill').textContent = tr.streak + ': ' + state.streak;
    document.getElementById('dsq-verse-text').textContent = '\u201c' + ui.target.t + '\u201d';

    var controlsCard = document.getElementById('dsq-controls-card');
    var resultBox = document.getElementById('dsq-result-box');
    if (ui.status === 'playing') {
      controlsCard.hidden = false;
      resultBox.hidden = true;
    } else {
      controlsCard.hidden = true;
      resultBox.hidden = false;
      var targetBook = dataset.books[ui.target.b];
      document.getElementById('dsq-result-title').textContent = ui.status === 'won' ? tr.won : tr.lost;
      document.getElementById('dsq-result-detail').textContent =
        targetBook.n + ' ' + ui.target.c + ':' + ui.target.v + ' (BSB) \u2014 ' + targetBook.d + ' \u00b7 ' + targetBook.ce + ' \u00b7 Cross-Ref: ' + ui.target.x;
      document.getElementById('dsq-share-btn').textContent = tr.share;
      document.getElementById('dsq-next-btn').textContent = tr.playNext;
      document.getElementById('dsq-next-btn').hidden = (ui.mode === 'daily');
      document.getElementById('dsq-open-stats-btn').textContent = tr.viewStats;
    }
  }

  function openModal(kind) {
    var tr = t();
    var titleEl = document.getElementById('dsq-modal-title');
    var bodyEl = document.getElementById('dsq-modal-body');
    if (kind === 'stats') {
      titleEl.textContent = tr.statsTitle;
      var winPct = state.played > 0 ? Math.round((state.wins / state.played) * 100) : 0;
      var maxDist = Math.max.apply(null, [1].concat(state.dist));
      var bars = state.dist.map(function (count, idx) {
        var pct = Math.max(8, Math.round((count / maxDist) * 100));
        return '<div class="dsq-hist-row"><span>' + (idx + 1) + '</span><div class="dsq-hist-track"><div class="dsq-hist-fill" style="width:' + pct + '%">' + count + '</div></div></div>';
      }).join('');
      bodyEl.innerHTML =
        '<div class="dsq-stats-kpis">' +
          '<div class="dsq-kpi"><strong>' + state.played + '</strong><span>' + esc(tr.played) + '</span></div>' +
          '<div class="dsq-kpi"><strong>' + winPct + '%</strong><span>' + esc(tr.winPct) + '</span></div>' +
          '<div class="dsq-kpi"><strong>' + state.streak + '</strong><span>' + esc(tr.streak) + '</span></div>' +
          '<div class="dsq-kpi"><strong>' + state.maxStreak + '</strong><span>' + esc(tr.best) + '</span></div>' +
        '</div>' +
        '<h3 style="margin:0 0 8px;font-size:14px;">' + esc(tr.dist) + '</h3>' + bars;
    } else {
      titleEl.textContent = tr.helpTitle;
      bodyEl.innerHTML = tr.helpBody.map(function (p) {
        return '<p style="margin:0 0 10px;font-size:14px;">' + esc(p) + '</p>';
      }).join('');
    }
    document.getElementById('dsq-modal-backdrop').classList.add('open');
  }

  function closeModal() {
    document.getElementById('dsq-modal-backdrop').classList.remove('open');
  }

  function handleKeypad(key) {
    if (ui.status !== 'playing') return;
    if (key === 'submit') {
      submitGuess();
      return;
    }
    if (key === 'next') {
      ui.activeField = ui.activeField === 'chapter' ? 'verse' : 'chapter';
      renderTextsAndControls();
      return;
    }
    if (ui.activeField === 'book') {
      ui.activeField = 'chapter';
    }
    if (key === 'back') {
      if (ui.activeField === 'chapter') ui.chapterStr = ui.chapterStr.slice(0, -1);
      else ui.verseStr = ui.verseStr.slice(0, -1);
      renderTextsAndControls();
      return;
    }
    if (/^\d$/.test(key)) {
      if (ui.activeField === 'chapter' && ui.chapterStr.length < 3) {
        ui.chapterStr = ui.chapterStr === '0' ? key : ui.chapterStr + key;
      } else if (ui.activeField === 'verse' && ui.verseStr.length < 3) {
        ui.verseStr = ui.verseStr === '0' ? key : ui.verseStr + key;
      }
      renderTextsAndControls();
    }
  }

  function bindEvents() {
    document.getElementById('dsq-lang-select').value = ui.lang;
    document.getElementById('dsq-lang-select').addEventListener('change', function (e) {
      ui.lang = e.target.value;
      document.documentElement.lang = ui.lang;
      document.documentElement.dir = (ui.lang === 'he' || ui.lang === 'ar' || ui.lang === 'fa') ? 'rtl' : 'ltr';
      try { localStorage.setItem('bda_lang_v31', ui.lang); } catch (err) {}
      renderAll();
    });

    document.getElementById('dsq-theme-btn').addEventListener('click', function () {
      var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem('bda_theme_v31', next);
        sessionStorage.setItem('bda_theme_v31', next);
      } catch (e) {}
    });

    document.getElementById('dsq-season-select').addEventListener('change', function (e) {
      if (window.BDA_SEASON_ENGINE) {
        window.BDA_SEASON_ENGINE.applySeason(e.target.value);
        renderSeasonBanner();
      }
    });

    document.querySelectorAll('.dsq-mode-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        pickTargetForMode(btn.getAttribute('data-mode'), false);
      });
    });

    document.getElementById('dsq-book-search').addEventListener('input', function (e) {
      ui.bookSearch = e.target.value || '';
      renderBooks();
    });

    document.querySelectorAll('.dsq-tm-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        ui.tmFilter = btn.getAttribute('data-tm') || 'ALL';
        renderTextsAndControls();
        renderBooks();
      });
    });

    document.getElementById('dsq-book-grid').addEventListener('click', function (e) {
      var btn = e.target.closest('.dsq-book-item');
      if (!btn) return;
      ui.selectedBookIdx = Number(btn.getAttribute('data-bidx'));
      ui.activeField = 'chapter';
      renderTextsAndControls();
      renderBooks();
    });

    document.getElementById('field-book-btn').addEventListener('click', function () {
      ui.activeField = 'book';
      renderTextsAndControls();
      document.getElementById('dsq-book-search').focus();
    });
    document.getElementById('field-chapter-btn').addEventListener('click', function () {
      ui.activeField = 'chapter';
      renderTextsAndControls();
    });
    document.getElementById('field-verse-btn').addEventListener('click', function () {
      ui.activeField = 'verse';
      renderTextsAndControls();
    });

    document.getElementById('dsq-keypad').addEventListener('click', function (e) {
      var btn = e.target.closest('.dsq-key');
      if (!btn) return;
      handleKeypad(btn.getAttribute('data-key'));
    });

    document.querySelectorAll('.dsq-hint-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var h = btn.getAttribute('data-hint');
        if (h) {
          ui.hintsUnlocked[h] = true;
          renderHints();
        }
      });
    });

    document.getElementById('dsq-share-btn').addEventListener('click', function () {
      var text = buildEmojiGrid();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { showToast(t().copied); }).catch(function () { showToast(t().copied); });
      } else {
        showToast(t().copied);
      }
    });

    document.getElementById('dsq-next-btn').addEventListener('click', function () {
      pickTargetForMode(ui.mode, true);
    });

    document.getElementById('dsq-stats-btn').addEventListener('click', function () { openModal('stats'); });
    document.getElementById('dsq-open-stats-btn').addEventListener('click', function () { openModal('stats'); });
    document.getElementById('dsq-help-btn').addEventListener('click', function () { openModal('help'); });
    document.getElementById('dsq-modal-close').addEventListener('click', closeModal);
    document.getElementById('dsq-modal-backdrop').addEventListener('click', function (e) {
      if (e.target === e.currentTarget) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeModal();
        return;
      }
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'SELECT') return;
      if (ui.status !== 'playing') return;
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        handleKeypad(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleKeypad('back');
      } else if (e.key === ':' || e.key === '/') {
        e.preventDefault();
        ui.activeField = 'verse';
        renderTextsAndControls();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        submitGuess();
      }
    });
  }

  function boot() {
    loadState();
    bindEvents();
    fetch('./data/verses-bsb.json')
      .then(function (r) { return r.json(); })
      .then(function (data) {
        dataset = data;
        var initialMode = 'daily';
        try {
          var p = new URLSearchParams(window.location.search);
          var m = p.get('mode') || p.get('pack');
          if (m && ['daily', 'christmas', 'resurrection', 'psalms', 'gospels', 'practice'].indexOf(m) !== -1) {
            initialMode = m;
          }
        } catch (e) {}
        pickTargetForMode(initialMode, false);
      })
      .catch(function () {
        document.getElementById('dsq-verse-text').textContent = 'Unable to load offline BSB dataset.';
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
