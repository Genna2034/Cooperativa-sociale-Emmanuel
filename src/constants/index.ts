export const CONTACT_INFO = {
  phone: '+39 081 7877064',
  email: 'cooperativa.emmanuel@outlook.it',
};

export const STATS = [
  {
    id: 1,
    value: '185',
    label: 'Persone assistite',
  },
  {
    id: 2,
    value: 'Accreditata',
    label: 'Regione Campania per servizi ADI',
  },
  {
    id: 3,
    value: '15+',
    label: 'Anni di esperienza nel settore sociosanitario',
  },
  {
    id: 4,
    value: '100%',
    label: 'Presente nel cuore di Napoli e attiva in tutta la regione',
  },
  {
    id: 5,
    value: 'ISO 9001',
    label: 'Certificazione di qualità ottenuta',
  },
];

export const ADI_SERVICES = [
  'Visite mediche domiciliari specialistiche',
  'Assistenza infermieristica professionale',
  'Fisioterapia domiciliare',
  'Fornitura di ausili sanitari',
  'Supporto psicologico per paziente e famiglia',
  'Educazione sanitaria al caregiver',
  'Somministrazione farmaci',
];

// Assistenza privata (a pagamento): nascosta per il momento.
// Metti true per mostrare di nuovo card, riquadri e FAQ dedicati.
export const SHOW_PRIVATE_SERVICES = false;

export const EXTRA_SERVICES = [
  'Assistenza alla persona (igiene, pasti, deambulazione)',
  'Compagnia e sorveglianza domiciliare',
  'Supporto per commissioni quotidiane',
  'Supporto psicologico e counseling familiare',
  'Piani personalizzati per ogni esigenza familiare',
];

// Servizi educativi e scolastici - AGGIORNATI
export const EDUCATIONAL_SERVICES = [
  'Servizi educativi e specialistici scolastici',
  'Servizi pre e post scuola',
  'Tutoraggio educativo e doposcuola',
  'Supporto didattico personalizzato',
  'Supporto psicologico per studenti e famiglie',
  'Formazione extrascolastica per prevenire la dispersione',
  'Laboratori creativi, didattici e sportivi',
  'Attività di animazione culturale e del tempo libero',
  'Campi gioco e campi educativi',
  'Supporto scolastico per studenti stranieri',
  'Assistenza linguistica per studenti stranieri',
  'Gestione di spazi per bambini e ludoteche',
  'Comunità educative e case famiglia',
  'Gestione di nidi e micronidi',
  'Partecipazione a procedure per gestione asili nido'
];

// Informazioni sull'accreditamento
export const ACCREDITATION_INFO = {
  regioneCampania: {
    year: '',
    authority: 'Regione Campania - Settore Sanità',
    services: 'Assistenza Domiciliare Integrata (ADI)',
    link: 'https://aslnapoli1centro.portaleamministrazionetrasparente.it/archivio28_provvedimenti-amministrativi_0_288592_725_1.html'
  },
  aslNapoli: {
    year: '',
    authority: 'ASL Napoli 1 Centro',
    services: 'Servizi sanitari domiciliari',
    link: 'https://aslnapoli1centro.portaleamministrazionetrasparente.it/archivio28_provvedimenti-amministrativi_0_288592_725_1.html'
  },
  iso: {
    year: '2020',
    standard: 'ISO 9001',
    scope: 'Sistema di gestione qualità per servizi socio-sanitari'
  }
};

// Principi cooperativi
export const COOPERATIVE_PRINCIPLES = [
  {
    title: 'Mutualità',
    description: 'Sostegno reciproco tra i soci per il raggiungimento degli obiettivi comuni'
  },
  {
    title: 'Solidarietà',
    description: 'Impegno verso chi ha più bisogno nella comunità'
  },
  {
    title: 'Democraticità',
    description: 'Partecipazione democratica di tutti i soci alle decisioni'
  },
  {
    title: 'Impegno',
    description: 'Dedizione costante verso la missione sociale'
  },
  {
    title: 'Equilibrio delle responsabilità',
    description: 'Distribuzione equa di doveri e responsabilità'
  },
  {
    title: 'Spirito comunitario',
    description: 'Senso di appartenenza e collaborazione'
  },
  {
    title: 'Legame con il territorio',
    description: 'Radicamento e servizio alla comunità locale'
  },
  {
    title: 'Rapporto equilibrato con lo Stato',
    description: 'Collaborazione costruttiva con le istituzioni pubbliche'
  }
];

// Informazioni team dirigenziale (RIMOSSA FEDERICA BORRIELLO)
export const TEAM_INFO = {
  luigiBorriello: {
    name: 'Luigi Borriello',
    role: 'Presidente e Fondatore',
    qualifications: 'Imprenditore Sociale',
    experience: '15+ anni nel settore socio-sanitario',
    specialties: ['Leadership aziendale', 'Gestione servizi socio-sanitari', 'Relazioni istituzionali']
  },
  gennaroBorriello: {
    name: 'Dott. Gennaro Borriello',
    role: 'Socio e Coordinatore Sanitario',
    qualifications: 'Coordinatore infermieristico',
    experience: 'Specializzato in coordinamento e management servizi socio-sanitari',
    specialties: ['Coordinamento sanitario', 'Management ADI', 'Supervisione clinica', 'Formazione personale']
  },
  umbertoBorriello: {
    name: 'Dott. Umberto Borriello',
    role: 'Socio e Responsabile Amministrativo',
    qualifications: 'Laureato in Economia',
    experience: 'Specializzazione in gestione organizzazioni sanitarie',
    specialties: ['Controllo di gestione', 'Pianificazione economica', 'Amministrazione sanitaria']
  },
  immaAngelone: {
    name: 'Dott.ssa Imma Angelone',
    role: 'Coordinatrice Servizi Educativi e Assistenziali',
    qualifications: 'Laureata in Scienze dell\'Educazione',
    experience: 'Moglie del presidente, coordina tutti i servizi educativi e assistenziali',
    specialties: ['Coordinamento servizi educativi', 'Progettazione educativa', 'Supporto familiare', 'Gestione équipe educative']
  }
};

// Attività della cooperativa secondo la Legge 381/91 - AGGIORNATE
export const COOPERATIVE_ACTIVITIES = [
  {
    category: 'Servizi Residenziali e Domiciliari',
    activities: [
      'Gestione di servizi residenziali, semiresidenziali e domiciliari',
      'Case alloggio e comunità',
      'Centri sociali',
      'Assistenza domiciliare integrata con servizi sanitari o socio-assistenziali'
    ]
  },
  {
    category: 'Servizi Educativi e Scolastici',
    activities: [
      'Servizi educativi e specialistici scolastici',
      'Servizi pre e post scuola',
      'Tutoraggio educativo e doposcuola',
      'Supporto didattico personalizzato',
      'Formazione extrascolastica per prevenire la dispersione',
      'Supporto scolastico per studenti stranieri',
      'Assistenza linguistica per studenti stranieri',
      'Gestione di nidi e micronidi',
      'Partecipazione a procedure per gestione asili nido'
    ]
  },
  {
    category: 'Servizi Terapeutici e Riabilitativi',
    activities: [
      'Progetti terapeutico-riabilitativi',
      'Telesoccorso e pronto intervento sociale',
      'Mediazione familiare',
      'Centri antiviolenza',
      'Supporto psicologico specializzato'
    ]
  },
  {
    category: 'Servizi per Minori e Famiglie',
    activities: [
      'Gestione di spazi per bambini e ludoteche',
      'Comunità educative e case famiglia',
      'Laboratori creativi, didattici e sportivi',
      'Attività di animazione culturale e del tempo libero',
      'Campi gioco e campi educativi'
    ]
  },
  {
    category: 'Servizi di Integrazione Sociale',
    activities: [
      'Gestione sportelli informa-giovani/donne',
      'Sportelli per extracomunitari',
      'Centri di accoglienza per profughi e rifugiati',
      'Servizi per l\'inserimento o reinserimento lavorativo',
      'Servizi di agricoltura sociale'
    ]
  },
  {
    category: 'Gestione Beni e Formazione',
    activities: [
      'Gestione e valorizzazione di beni confiscati alla criminalità organizzata',
      'Gestione di beni pubblici/privati inutilizzati',
      'Gestione di scuole e servizi di istruzione',
      'Formazione professionale'
    ]
  }
];

// Riferimenti biblici e spirituali
export const BIBLICAL_REFERENCES = {
  mainVerse: {
    text: "Ama il tuo prossimo come te stesso",
    reference: "Matteo 22:39",
    context: "Questo comandamento biblico è il fondamento della nostra missione di servizio verso chi ha più bisogno"
  },
  additionalVerses: [
    {
      text: "Chi accoglie uno di questi piccoli nel mio nome, accoglie me",
      reference: "Matteo 18:5",
      context: "Guida il nostro approccio nell'assistenza ai più fragili"
    },
    {
      text: "Tutto quello che avete fatto a uno solo di questi miei fratelli più piccoli, l'avete fatto a me",
      reference: "Matteo 25:40",
      context: "Ispira ogni nostro gesto di cura e assistenza"
    }
  ]
};

// SEO Keywords per indicizzazione - AGGIORNATE
export const SEO_KEYWORDS = [
  'cooperativa sociale emmanuel',
  'emmanuel napoli regione campania',
  'assistenza domiciliare napoli',
  'ADI campania autorizzata',
  'assistenza anziani napoli',
  'cooperativa emmanuel accreditamento',
  'assistenza domiciliare integrata',
  'fisioterapia domiciliare napoli',
  'infermiere a domicilio napoli',
  'assistenza disabilità campania',
  'supporto psicologico domiciliare napoli',
  'luigi borriello emmanuel presidente',
  'gennaro borriello infermiere coordinatore',
  'umberto borriello economia amministrativo',
  'imma angelone educazione coordinatrice',
  'cooperativa sociale napoli',
  'assistenza sanitaria domiciliare',
  'servizi socio sanitari napoli',
  'certificazione iso 9001 assistenza',
  'ASL napoli 1 centro autorizzazione',
  'assistenza scolastica napoli',
  'servizi educativi cooperativa',
  'doposcuola napoli',
  'tutoraggio educativo',
  'gestione nidi napoli',
  'gestione micronidi campania',
  'asili nido cooperativa sociale',
  'legge 381/91 cooperativa sociale'
];