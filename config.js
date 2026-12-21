/* =========================================================
   CONFIGURACIÓ — EDITA NOMÉS AQUEST FITXER
   =========================================================
   Tot el contingut del regal és aquí: textos, cançons i fotos.
   No cal tocar app.js ni style.css.

   · "canta" = què diu la cançó, explicat amb paraules nostres
               (no hi copiïs la lletra original: té drets d'autor).
   · "nos"   = què vam viure nosaltres.
   · [[X]]   = lletra daurada amagada. Juntes, de la cançó 1 a la 9,
               formen la paraula de "secret". Si canvies un text,
               vigila de no perdre'n cap.
   · spotify = l'identificador de la cançó (el tros final de l'enllaç
               open.spotify.com/track/XXXXXXXX).
   ========================================================= */
window.CONFIG = {

  names: 'Natàlia & Jaume',
  year: '2026',
  secret: 'PER SEMPRE',

  /* ---- PORTADA ------------------------------------------- */
  cover: {
    photo: 'photos/o4.jpg',
    photoAlt: 'Natàlia i Jaume al capvespre',
    sticker: "Jaume's Version",
    title: 'El nostre disc',
    version: "(Jaume's Version)",
    confession: [
      "T'he fet un disc.",
      "Les cançons són de la Taylor, i d'uns quants convidats que t'agraden.",
      'La història és la nostra.',
      'Natàlia: és per a tu.',
    ],
    button: "Posa l'agulla",
    hint: 'Millor amb auriculars, i sense pressa',
  },

  /* ---- TEXTOS PETITS ------------------------------------- */
  ui: {
    voice: 'La cançó diu',
    us: 'Nosaltres',
    notes: 'Per què aquesta cançó',
    next: 'Ara ve',
    last: 'I ara, una carta',
    stackHint: 'toca la foto, que n’hi ha més',
    playLabel: 'Escolta',
    nudge: 'Toca ▶ al reproductor per sentir-la',
  },

  tracklist: {
    kicker: 'Contraportada',
    title: 'Tracklist',
    lead: 'Cada cançó és un tros de la nostra història. Baixa a poc a poc: la música canvia sola.',
  },
  sides: {
    A: 'Cara A · El que hem viscut',
    B: 'Cara B · From the Vault',
  },

  /* ---- EL VAULT (porta del futur) ------------------------ */
  vault: {
    kicker: 'Cara B',
    dial: '13',
    title: 'From the Vault',
    lead: "Ella en diu «vault» de les cançons que va escriure i va guardar en un calaix, fins que va arribar el moment de treure-les. Les nostres encara no han sortit.",
    button: 'Obre el vault',
    stamp: 'Encara no ha passat',
    // el tràiler que surt just en obrir el vault (deixa src buit per treure'l)
    reel: {
      src: 'media/reel.mp4', poster: 'media/reel.jpg',
      // la cançó que sona amb el tràiler (pel reproductor d'Spotify)
      spotify: '6ON9UuIq49xXY9GPmHIYRp',
      song: "The Best Day (Taylor's Version)", artist: 'Taylor Swift', album: "Fearless (Taylor's Version)",
      kicker: 'Tràiler',
      title: 'Pròximament',
      lead: 'Abans de les cançons que falten, un avançament de la pel·lícula.',
      cap: 'cap escena és real. encara.',
      alt: 'Tràiler imaginat de la nostra família',
    },
  },

  /* ---- LES CANÇONS --------------------------------------- */
  tracks: [

    /* 0 · PRÒLEG -------------------------------------------- */
    {
      n: '0', kick: 'Cara A · Pròleg', side: 'A', era: 'midnights', dot: '#A9B8EE', fx: 'snow',
      title: 'Nevar a la platja',
      when: 'Abans de la primera cançó',
      song: 'Snow on the Beach', artist: 'Taylor Swift feat. Lana Del Rey', album: 'Midnights, 2022',
      spotify: '1wtOxkiel43cVs0Yux5Q4h',
      photos: [
        { src: 'photos/n2.jpg', cap: 'abans de tot', alt: 'Natàlia i Jaume de nit, amb llums blaves' },
        { src: 'photos/n7.jpg', cap: 'tu i jo, i moltes llums', alt: 'Natàlia i Jaume sota un túnel de llums' },
      ],
      pairs: [
        { canta: "Que agradar-se tots dos alhora és tan estrany i tan bonic com veure nevar a la platja.",
          nos: "A nosaltres ens va passar. Vam trigar una mica a dir-nos-ho, això sí. Aquest disc explica com va anar." },
        { canta: "Que no s'ho acaba de creure, de tan improbable que és el que li està passant.",
          nos: "Jo tampoc, a vegades. Per això ho he volgut deixar gravat: cada cançó és un tros de nosaltres. Les que ja hem viscut, i les que encara han de venir." },
      ],
      notes: "És una cançó sobre la sorpresa: que la persona que t'agrada et miri igual, i justament ara. Per això obre el disc. Tot el que ve després comença aquí, en el fet que tu també em miressis.",
    },

    /* 1 · AMICS ---------------------------------------------- */
    {
      n: '1', side: 'A', era: 'speaknow', dot: '#B98BE0',
      title: 'Primer, amics',
      when: 'Palafrugell',
      song: "Enchanted (Taylor's Version)", artist: 'Taylor Swift', album: "Speak Now (Taylor's Version)",
      spotify: '3sW3oSbzsfecv9XoUdGs7h',
      photos: [
        { src: 'photos/n3.jpg', cap: 'encantat', alt: 'Natàlia i Jaume sota llums liles' },
        { src: 'photos/n4.jpg', cap: 'de conèixer-te', alt: 'Natàlia i Jaume sota llums blaves' },
      ],
      pairs: [
        { canta: "Una nit qualsevol, somriures de compromís, i de cop algú a l'altra punta de la sala que ho canvia tot.",
          nos: "[[P]]alafrugell. Érem amics d'amics: sortíem en colla i ens trobàvem de tant en tant. Jo et vaig veure i ja està. Ja ho sabia." },
        { canta: "Que se'n torna a casa vermella, preguntant-se si l'altre també ho ha notat.",
          nos: "Tu em veies «interessant, però inabastable». Jo tornava a casa fent veure que res. Em va durar força, fer veure que res." },
        { canta: "Que tant de bo allò sigui la primera pàgina i no l'última.",
          nos: "Ho era. La primera." },
      ],
      notes: "Parla de la nit que coneixes algú i ja no te'l treus del cap, i de l'esperança que allò sigui un principi. Jo vaig tenir aquesta nit amb tu molt abans que tu ho sabessis. No l'he oblidada mai.",
    },

    /* INTERLUDI · SENYALS (convidats: Els Amics de les Arts) -- */
    {
      n: '·', kick: 'Cara A · Interludi', side: 'A', era: 'amics', dot: '#FF5A5F',
      feat: 'Artista convidat',
      title: 'Senyals',
      when: 'Quan encara érem amics',
      song: 'Jean-Luc', artist: 'Els Amics de les Arts', album: 'Bed & Breakfast, 2009',
      spotify: '5KLRR7qPSJH4XHd6DrjOgQ',
      photos: [
        { src: 'photos/o2.jpg', cap: 'amics, deien', alt: 'Natàlia i Jaume fent-se una foto en una celebració' },
        { src: 'photos/o5.jpg', cap: 'cap senyal, zero', alt: 'Natàlia i Jaume mudats, al capvespre' },
      ],
      pairs: [
        { canta: "Una nit de cinema francès a la fresca que s'allarga, i ell que acaba dormint a casa d'ella. A l'habitació dels convidats.",
          nos: "Tu fas francès. Jo, escacs. En teoria hauria de saber llegir una posició. Amb tu no en llegia ni una." },
        { canta: "Es passa la nit sota un pòster de Godard donant-hi voltes: li agrado o no li agrado? I no gosa fer res.",
          nos: "Molt més tard em vas dir que sí, que jo t'agradava des del principi. Encara somric quan hi penso." },
      ],
      notes: "Dos amics, una nit, i cap dels dos s'atreveix a dir res. Nosaltres vam ser això durant un temps: jo mirant-te i fent veure que no. Ara hi penso i em sembla bonic que comencéssim així, a poc a poc.",
    },

    /* 2 · EL COTXE ------------------------------------------- */
    {
      n: '2', side: 'A', era: 'fearless', dot: '#E0B04A', fx: 'sparks',
      title: 'El cotxe',
      when: 'Un dia que et vaig demanar si podíem quedar',
      song: "Fearless (Taylor's Version)", artist: 'Taylor Swift', album: "Fearless (Taylor's Version)",
      spotify: '77sMIMlNaSURUAXq5coCxE',
      photos: [
        { src: 'photos/n6.jpg', cap: 'sense por', alt: 'Natàlia i Jaume davant de llums daurades' },
        { src: 'photos/n1.jpg', cap: '(una mica sí)', alt: 'Natàlia i Jaume amb llums daurades al fons' },
      ],
      pairs: [
        { canta: "Un cotxe, el carrer moll, i unes ganes boges de ballar allà mateix, al mig de l'aparcament.",
          nos: "El nostre també va ser un cotxe. El meu. [[E]]t vaig demanar si podíem quedar i t'ho vaig dir tot, sense pla B." },
        { canta: "Que amb ell es llançaria de cap. Sense saber per què, però sense por.",
          nos: "Jo m'hi vaig llançar. Tu et vas quedar en xoc i em vas dir que ho havies de processar. És just: jo també ho hauria hagut de processar." },
        { canta: "Que li tremolen les mans, i que ella no és de les que tremolen.",
          nos: "A mi tampoc em tremolen mai. Aquell dia, una mica." },
      ],
      notes: "Per ella, ser «fearless» no és no tenir por: és tenir-ne i llançar-s'hi igualment. Aquell dia al cotxe jo en tenia, i molta. Ho tornaria a fer mil vegades.",
    },

    /* 3 · L'ESPERA -------------------------------------------- */
    {
      n: '3', side: 'A', era: 'folklore', dot: '#B8B8B0', fx: 'thread',
      title: '«Ja ens arribarà el moment»',
      when: 'Octubre de 2025',
      song: 'invisible string', artist: 'Taylor Swift', album: 'folklore, 2020',
      spotify: '6VsvKPJ4xjVNKpI8VVZ3SV',
      photos: [
        { src: 'photos/n9.jpg', cap: 'el fil', alt: 'Natàlia i Jaume abraçats a la muntanya' },
        { src: 'photos/n10.jpg', cap: "a l'altra punta, jo", alt: 'Natàlia i Jaume asseguts al bosc' },
      ],
      pairs: [
        { canta: "Que hi havia un fil invisible que els lligava des de molt abans de trobar-se.",
          nos: "Vas estar una setmana pensant-hi. Després vam quedar i em vas dir que no era el nostre moment. No era un no. Era un «encara no»." },
        { canta: "Que el temps és curiós: tot el que semblava una volta era, en realitat, el camí.",
          msg: { text: "Ja ens arribarà el moment, n'estic segura 😊", when: '24/10/25 · 21:31' },
          nos: "Ho vas escriure tu. Jo me'l vaig llegir unes quantes vegades. Bastantes." },
        { canta: "Que tots els camins equivocats la portaven on havia d'arribar.",
          nos: "Tu ja estiraves el fil. Jo només havia d'esperar a l'altra punta. Tenies [[R]]aó. Apunta-te-la, que ja en portes unes quantes." },
      ],
      notes: "Ve d'una llegenda: un fil que uneix dues persones destinades a trobar-se, per molt que triguin. M'agrada pensar que el nostre ja hi era quan ens creuàvem amb la colla, i que tu el vas saber veure abans que jo.",
    },

    /* 4 · 6 DE GENER (convidat: Manel) ------------------------ */
    {
      n: '4', side: 'A', era: 'manel', dot: '#4FB0A5',
      feat: 'Artista convidat',
      title: 'Sis de gener',
      when: '6 de gener de 2026',
      song: 'Al mar!', artist: 'Manel', album: 'Els millors professors europeus, 2008',
      spotify: '4KQPAGQNStZaWiewr83fwM',
      photos: [
        { src: 'photos/n14.jpg', cap: 'per fi', alt: 'Natàlia i Jaume a casa' },
        { src: 'photos/n11.jpg', cap: 'nosaltres', alt: 'Natàlia i Jaume en un restaurant' },
        { src: 'photos/n12.jpg', cap: 'i ja està', alt: 'Natàlia i Jaume en un restaurant' },
      ],
      pairs: [
        { canta: "Que ja ho han fet gairebé tot junts: sopars, ballar sota un fanal, viatges en cotxe, vespres vora el foc.",
          nos: "Nosaltres també ho havíem fet gairebé tot: sortir en colla, riure, parlar hores, fins i tot una declaració dins d'un cotxe. Tot, menys una cosa." },
        { canta: "Que només els en falta una: banyar-se junts al mar. I avui, per fi, hi van.",
          nos: "[[S]]is de gener de 2026. Mentre tothom obria regals, nosaltres ens vam donar permís per començar. No era estiu ni hi havia platja, però ens hi vam tirar igual." },
        { canta: "Ella prova l'aigua amb el peu. I s'hi fiquen.",
          nos: "D'aquell dia hi ha un missatge que diu «gràcies per fer-ho fàcil». Ho va ser. Ho segueix sent." },
      ],
      notes: "Hi canten una parella que ja ho ha compartit gairebé tot, i el dia que per fi fan allò que els faltava. Aquell sis de gener nosaltres vam fer el mateix: deixar de ser «gairebé» i començar a ser.",
    },

    /* 5 · EL PRIMER T'ESTIMO ---------------------------------- */
    {
      n: '5', side: 'A', era: 'lover', dot: '#F2A7C3', fx: 'lights',
      title: "El primer t'estimo",
      when: "4 d'abril de 2026",
      song: 'Lover', artist: 'Taylor Swift', album: 'Lover, 2019',
      video: { src: 'media/llums.mp4', poster: 'media/llums.jpg', cap: 'aquell vespre, sota totes les llums', alt: 'Vídeo de les llums de Nadal' },
      spotify: '1dGr1c8CrMLDpV6mPbImSI',
      photos: [
        { src: 'photos/n8.jpg', cap: 'les llums, fins al gener', alt: 'Natàlia i Jaume sota un túnel de llums blanques' },
        { src: 'photos/n13.jpg', cap: 'la casa és nostra', alt: 'Natàlia i Jaume sota llums de colors' },
        { src: 'photos/n5.jpg', cap: 'i les normes també', alt: 'Natàlia i Jaume sota llums verdes' },
      ],
      pairs: [
        { canta: "Que podrien deixar les llums de Nadal penjades fins al gener. La casa és seva, i les normes les posen ells.",
          nos: "Vam començar un sis de gener, amb les llums encara posades. Aquest Nadal hi hem tornat a passar per sota. Les fotos en són testimoni." },
        { canta: "Que el coneix de fa quatre dies i ja li sembla tota la vida.",
          msg: { text: "Carinyo ja sé que t'ho he dit moltíssimes vegades avui, però gràcies per cuidar-me tant. T'estimo ❤️", when: '04/04/26 · 21:17' },
          nos: "El primer per escrit va ser teu. Jo vaig contestar a les 21:37. Vint minuts. [[E]]ncara no sé què feia." },
        { canta: "Que fa tres estius que l'estima i que els vol tots. I que vol anar on vagi ell.",
          nos: "Nosaltres en portem un, d'estiu. Jo també els vull tots. I anar on vagis." },
        { canta: "I al final fa uns vots: estimar-lo, i ser exagerada i sincera tota la vida.",
          nos: "Els meus: fer-te riure, escoltar la Taylor amb tu i cantar-la, encara que sigui malament. El tercer ja el compleixo." },
      ],
      notes: "La va escriure ella sola, una nit, al piano, i el final són uns vots de casament. No parla de grans gestos: parla d'una casa, unes llums i voler quedar-s'hi. És com t'estimo jo: en les coses de cada dia.",
    },

    /* 6 · LA NIT DE L'ESPELMA --------------------------------- */
    {
      n: '6', side: 'A', era: 'lover', dot: '#F2A7C3', fx: 'candle',
      title: "La nit de l'espelma",
      when: 'Una de les primeres nits',
      song: 'Paper Rings', artist: 'Taylor Swift', album: 'Lover, 2019',
      spotify: '4y5bvROuBDPr5fuwXbIBZR',
      candle: { label: "Toca l'espelma", before: 'toca-la, va', after: 'exacte. així.' },
      photos: [
        { src: 'photos/o7.jpg', cap: 'cap espelma a la vista', alt: 'Natàlia i Jaume fent-se una foto a l’ascensor' },
        { src: 'photos/o6.jpg', cap: 'cares de no haver trencat res', alt: 'Natàlia i Jaume amb un ram de roses' },
      ],
      pairs: [
        { canta: "Que al principi es va fer la interessant, i després va córrer a llegir-se els llibres que li agraden a ell.",
          nos: "Jo m'he après les cançons de la teva cantant preferida. Cadascú fa el que pot." },
        { canta: "Records ximples: una piscina glaçada, una paret pintada entre tots dos, despertar-se al seu costat.",
          nos: "El nostre record ximple: una de les primeres nits, una espelma encesa i una idea que semblava molt bona. No ho era. L'espelma va acabar a terra, i la cera, per tot arreu." },
        { canta: "Que li agrada tot el que brilla, però que amb ell es casaria amb anells de paper.",
          nos: "[[M]]oral de la història: amb tu, fins i tot quan surt malament, surt bé." },
        { canta: "Que també vol la part complicada i desendreçada de la vida amb ell.",
          nos: "Jo també. Cera inclosa." },
      ],
      notes: "És una cançó sobre estar tan segur d'algú que tant és si no surt perfecte. Aquella nit no va sortir res com havia de sortir, i és un dels records que més m'estimo.",
    },

    /* 7 · EL PIS A BANYOLES ----------------------------------- */
    {
      n: '7', side: 'B', era: 'showgirl', dot: '#FF9A52',
      title: 'El pis a Banyoles',
      when: 'Algun dia, no gaire lluny',
      song: 'Wi$h Li$t', artist: 'Taylor Swift', album: 'The Life of a Showgirl, 2025',
      spotify: '2TEQvxxQabwLQMqWMg1qGu',
      photos: [
        { src: 'future/futur-balco.jpg', cap: 'el balcó, i dos llogaters nous', alt: "Nosaltres al balcó amb dos nens petits i l'estany de Banyoles al fons" },
        { src: 'future/futur-pis.jpg', cap: 'cafè per a dos, de moment', alt: "Un balcó amb vistes a l'estany de Banyoles" },
        { src: 'future/futur-sofa.jpg', cap: 'les llums, fins al gener (encara)', alt: 'Nosaltres al sofà amb tres nens, amb les llums de Nadal al fons' },
      ],
      pairs: [
        { canta: "Que tothom vol alguna cosa: iots, premis, sortir a les portades.",
          nos: "Nosaltres no hem volgut mai gaire soroll. Plans tranquils, i tu." },
        { canta: "Ella, en canvi, només vol una persona, uns fills que se li assemblin i que el món els deixi en pau.",
          nos: "Un [[P]]is a Banyoles. Un balcó. L'estany a prop per anar-hi a passejar. La meva llista és aquesta, amb tu a dalt de tot." },
        { canta: "I una entrada de casa amb una cistella de bàsquet.",
          nos: "Nosaltres hi posarem botes d'aigua, al rebedor. De totes les mides." },
      ],
      notes: "Mentre tothom demana coses grans, ella només vol una persona, una casa i que els deixin tranquils. Diu que és la seva preferida del disc. La meva també, perquè la meva llista és la mateixa: tu, i un lloc on tornar.",
    },

    /* 8 · ELS QUE VINGUIN (convidat: Damien Rice) ------------- */
    {
      n: '8', side: 'B', era: 'rice', dot: '#8DB27A',
      feat: 'Artista convidat',
      title: 'Els que vinguin',
      when: 'Tres. O dos. O un',
      song: "I Don't Want to Change You", artist: 'Damien Rice', album: 'My Favourite Faded Fantasy, 2014',
      spotify: '2WOpBtXX02RS4UCzBholDq',
      photos: [
        { src: 'future/futur-passeig.jpg', cap: "diumenge, volta a l'estany", alt: "Nosaltres passejant vora l'estany amb tres nens" },
        { src: 'future/futur-rebedor.jpg', cap: 'cinc parells de botes (o els que siguin)', alt: 'Un rebedor amb abrics i botes de totes les mides' },
      ],
      pairs: [
        { canta: "Que serà a prop sempre que ella vulgui, i que no vol canviar-la ni fer-li canviar d'idea.",
          nos: "Parlem sovint de quants fills tindrem. En voldríem tres. Però si són dos, dos. Si és un, un. I si no en ve cap, seguirem sent tu i jo, que ja és molt." },
        { canta: "Que s'acostarà o s'apartarà, segons el que ella necessiti.",
          nos: "Això d'esperar sense empènyer ja ho vam fer una vegada. I mira com va sortir." },
        { canta: "Que l'amor que no es viu amb llibertat s'acaba ofegant.",
          nos: "És el que més m'agrada de nosaltres: que agafem les coses com venen, sense forçar res. [[R]]es a canviar. Ni de tu, ni del que vingui." },
      ],
      notes: "És una cançó sobre estimar sense demanar res a canvi i sense voler canviar l'altre. Així vull que sigui el que ha de venir: sense plans tancats. Vinguin els que vinguin, jo et trio a tu.",
    },

    /* 9 · SEMPRE ---------------------------------------------- */
    {
      n: '9', side: 'B', era: 'reputation', dot: '#D8D8D8',
      title: 'Sempre',
      when: 'Cada u de gener',
      song: "New Year's Day", artist: 'Taylor Swift', album: 'reputation, 2017',
      spotify: '7F5oktn5YOsR9eR5YsFtqb',
      photos: [
        { src: 'future/futur-vells.jpg', cap: "el mateix banc, d'aquí molts anys", alt: "Nosaltres de grans, asseguts en un banc davant l'estany" },
        { src: 'future/futur-vells-familia.jpg', cap: 'i ells, ja grans', alt: "Nosaltres de grans amb tres fills adults, vora l'estany" },
      ],
      pairs: [
        { canta: "La festa s'ha acabat. Hi ha purpurina per terra, i cera d'espelma.",
          nos: "Cera d'espelma a terra. No sé de què em sona." },
        { canta: "Que vol les seves mitjanits, però que sobretot hi serà l'endemà, recollint ampolles amb ell.",
          nos: "Vull totes les festes amb tu. Però sobretot vull els dies u de gener: recollir, fer cafè, quedar-nos." },
        { canta: "Que no es converteixi mai en un desconegut de qui reconeixeria el riure a qualsevol lloc.",
          nos: "Aviat farà un any del nostre sis de gener. [[E]]n vull molts més. Tots." },
      ],
      notes: "És l'última d'un disc ple de soroll, i acaba amb un piano i prou. Diu que l'amor no és el petó de les dotze, sinó qui es queda l'endemà a recollir. Jo vull ser el que es queda. Cada any.",
    },
  ],

  /* ---- CARTA FINAL --------------------------------------- */
  final: {
    kicker: 'Notes del disc',
    photo: 'photos/o3.jpg',
    photoAlt: 'Natàlia i Jaume abraçats al capvespre',
    photoCap: 'tu i jo',
    video: { src: 'media/resum.mp4', poster: 'media/resum.jpg', cap: 'tot el disc, en mig minut', alt: 'Vídeo resum de la nostra història' },
    letter: [
      'Natàlia,',
      "Vaig començar a escoltar-la per entendre què hi veies. He acabat fent-te un disc.",
      "No et diré que m'he tornat swiftie (encara). Però ara entenc per què t'agrada: perquè parla de coses petites com si fossin enormes. I amb tu, les coses petites ho són.",
      "Un any. Uns amics que es miraven de lluny, un cotxe, una espera, un sis de gener. I tot el que encara tenim al vault.",
      'Gràcies per fer-ho fàcil.',
    ],
    love: "T'estimo",
    sign: 'Jaume',
    again: 'Torna a posar el disc ↺',
  },

  /* ---- MISSATGE AMAGAT ----------------------------------- */
  egg: {
    kicker: 'Hidden track',
    lead: "Als llibrets dels primers discos, ella hi amagava missatges: lletres en majúscula que, juntes, deien alguna cosa. Aquí n'hi ha una de daurada a cada cançó, de la 1 a la 9. Escriu què creus que diuen.",
    legend: 'Verd: la lletra és al seu lloc. Groc: hi és, però en un altre lloc. Gris: no hi és.',
    inputLabel: 'Escriu el missatge amagat',
    button: 'Prova-ho',
    right: "L'has trobat.",
    wrong: 'Encara no. Mira els colors i torna-hi.',
    short: 'Falten lletres.',
  },
  hidden: {
    kicker: 'Hidden track',
    title: 'Per sempre',
    body: [
      "L'has trobat. És clar que sí: ets tu qui em va ensenyar a buscar aquestes coses.",
      "Aquesta és la que ve després de l'última cançó, quan sembla que el disc ja s'ha acabat.",
      "Ara sona «It's Nice to Have a Friend». Va de dos amics que, amb els anys, acaben compartint casa i vida. M'ha semblat un bon final. O un bon principi.",
      "Et vull per sempre. I aquesta no l'he hagut d'estudiar.",
    ],
    spotify: '1SmiQ65iSAbPto6gPFlBYm',   // It's Nice to Have a Friend
    video: '',
  },
};
