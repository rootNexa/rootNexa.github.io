/* =========================================================
   rootNexa – Portfolio
   Hier oben stehen alle Dinge, die du ändern kannst.

   Die Seite kann zwei Sprachen: Englisch (en) und Deutsch (de).
   Darum hat fast jeder Text zwei Fassungen:
     { en: 'English text', de: 'Deutscher Text' }
   Ändere immer beide. Fehlt "de", zeigt die Seite den englischen Text.
   ========================================================= */

/* ---------- 1. EINSTELLUNGEN (hier ändern) ---------- */

const CONFIG = {
  // Dein GitHub-Profil.
  github: 'https://github.com/rootNexa',

  // E-Mail-Adresse für Projekt-Anfragen. Nur hier ändern.
  // Steht hier nichts, verschwinden das Formular und das E-Mail-Feld.
  // Achtung: In index.html steht die Adresse noch einmal im <noscript>-Teil.
  email: 'root@nexasystems.me',

  // Persoenlicher Discord-Name: absichtlich LEER (30.11.2026). Niemand soll dich
  // privat adden. Kontakt laeuft ueber E-Mail und den Nexa-Systems-Server.
  discord: '',

  // Einladungs-Link zum Discord-Server von Nexa Systems (https://discord.gg/...).
  // Solange hier nichts steht, wird das Feld "Discord server" nicht gezeigt.
  discordServer: 'https://discord.gg/nexasystems',

  // Adresse der Status-Seite und der Status-Daten.
  statusSeite: 'https://status.nexasystems.me',
  statusDaten: 'https://status.nexasystems.me/status.json',

  // Auf false stellen, wenn du den Live-Status nicht zeigen willst.
  statusZeigen: true,

  // Sprache für neue Besucher: 'en' oder 'de'.
  sprache: 'en'
};

/* ---------- 2. FESTE TEXTE DER SEITE (hier ändern) ---------- */

const TEXTE = {
  en: {
    title: 'rootNexa – Full-stack developer · Nexa Systems',
    description: 'rootNexa is a full-stack developer building Discord bots, web dashboards, internal tools and the servers they run on, under the Nexa Systems brand.',
    skip: 'Skip to content',
    brandAria: 'rootNexa – back to top',
    navAria: 'Main menu',
    langAria: 'Language',
    menu: 'Menu',
    navWhat: 'What I do',
    navWork: 'Work',
    navProjects: 'Projects',
    navStack: 'Stack',
    navStatus: 'Status',
    navContact: 'Contact',
    navStart: 'Start a project',
    heroStart: 'Start a project',
    startTitle: 'Start a project',
    startText: 'Tell me what you need. The form writes the e-mail for you.',
    formName: 'Your name',
    formType: 'What do you need?',
    formTime: 'Timeline',
    formOptional: '(optional)',
    formMessage: 'Your message',
    formSend: 'Open e-mail draft',
    formNote: 'This opens your e-mail app with the message filled in. You send it yourself.',
    formAgain: 'Open the draft again',
    formNameHint: 'Please enter your name.',
    formMessageHint: 'Please write a short message.',
    formOpened: 'Your e-mail app should open now. Nothing happened?',
    mailSubject: 'Project enquiry: {type} – {name}',
    mailName: 'Name',
    mailType: 'Project type',
    mailTime: 'Timeline',
    mailMessage: 'Message',
    mailFooter: 'Written with the enquiry form on the rootNexa portfolio.',
    mailLabel: 'E-mail',
    mailCopy: 'Copy address',
    mailWrite: 'Write an e-mail',
    directTitle: 'Prefer to write directly?',
    directNoApp: 'No mail app? Copy the address.',
    directPrivacy: 'This page sends and stores nothing. Your text stays in your browser until you send the e-mail.',
    contactMail: 'For project enquiries and questions.',
    copyFailMail: 'That did not work. Please select the address and copy it yourself.',
    heroClaim: 'Full-stack developer building bots, dashboards, internal tools and the servers they run on.',
    heroLead: 'I design, build and run my projects end to end. From the first line of code to the server they run on.',
    heroWork: 'View work',
    factsAria: 'At a glance',
    whatTitle: 'What I do',
    whatText: 'Six areas I work in. Every point comes from a real project on this page.',
    workTitle: 'Selected work',
    workText: 'Four projects in detail: the goal, what I built and how it runs.',
    goal: 'Goal',
    built: 'What I built',
    highlights: 'Highlights',
    stackLabel: 'Stack',
    projectsTitle: 'All projects',
    projectsText: 'Everything I have built so far. Pick a topic to filter.',
    filterAria: 'Filter projects by topic',
    filterOne: '1 project shown.',
    filterMany: '{n} projects shown.',
    openLink: 'open {name}',
    stackTitle: 'Stack',
    stackText: 'The tools I work with, and how I work with them.',
    howTitle: 'How I work',
    statusTitle: 'Live status',
    statusText: 'How my services are doing right now.',
    statusLabel: 'services are online',
    statusOk: 'All systems running',
    statusBad: 'Disruption',
    statusNone: 'No service is down.',
    statusDownOne: 'Currently down: 1 service',
    statusDownMany: 'Currently down: {n} services',
    statusTime: 'As of {t}',
    statusLink: 'Open the status page',
    contactTitle: 'Contact',
    contactText: 'Have a question or an idea? Get in touch.',
    contactGithub: 'My code lives here.',
    contactGithubBtn: 'Open profile',
    contactDiscord: 'Tickets, free previews and updates. No commands needed.',
    contactDiscordBtn: 'Join the server',
    copied: 'Copied!',
    copyFail: 'That did not work. Please select the name and copy it yourself.',
    footTop: 'Back to top'
  },
  de: {
    title: 'rootNexa – Full-Stack-Entwickler · Nexa Systems',
    description: 'rootNexa ist Full-Stack-Entwickler. Er baut Discord-Bots, Web-Dashboards, interne Tools und die Server dahinter, unter dem Namen Nexa Systems.',
    skip: 'Zum Inhalt springen',
    brandAria: 'rootNexa – zum Anfang',
    navAria: 'Hauptmenü',
    langAria: 'Sprache',
    menu: 'Menü',
    navWhat: 'Was ich kann',
    navWork: 'Arbeiten',
    navProjects: 'Projekte',
    navStack: 'Stack',
    navStatus: 'Status',
    navContact: 'Kontakt',
    navStart: 'Projekt anfragen',
    heroStart: 'Projekt anfragen',
    startTitle: 'Projekt anfragen',
    startText: 'Sag mir, was du brauchst. Das Formular schreibt die E-Mail für dich.',
    formName: 'Dein Name',
    formType: 'Was brauchst du?',
    formTime: 'Zeitrahmen',
    formOptional: '(freiwillig)',
    formMessage: 'Deine Nachricht',
    formSend: 'E-Mail-Entwurf öffnen',
    formNote: 'Das öffnet dein E-Mail-Programm. Die Nachricht ist schon eingetragen. Du schickst sie selbst ab.',
    formAgain: 'Entwurf noch einmal öffnen',
    formNameHint: 'Bitte trag deinen Namen ein.',
    formMessageHint: 'Bitte schreib eine kurze Nachricht.',
    formOpened: 'Dein E-Mail-Programm sollte sich jetzt öffnen. Nichts passiert?',
    mailSubject: 'Projekt-Anfrage: {type} – {name}',
    mailName: 'Name',
    mailType: 'Art des Projekts',
    mailTime: 'Zeitrahmen',
    mailMessage: 'Nachricht',
    mailFooter: 'Geschrieben mit dem Anfrage-Formular im Portfolio von rootNexa.',
    mailLabel: 'E-Mail',
    mailCopy: 'Adresse kopieren',
    mailWrite: 'E-Mail schreiben',
    directTitle: 'Lieber direkt schreiben?',
    directNoApp: 'Kein E-Mail-Programm? Kopiere die Adresse.',
    directPrivacy: 'Diese Seite sendet und speichert nichts. Dein Text bleibt in deinem Browser, bis du die E-Mail abschickst.',
    contactMail: 'Für Projekt-Anfragen und Fragen.',
    copyFailMail: 'Das hat nicht geklappt. Markiere die Adresse und kopiere sie selbst.',
    heroClaim: 'Full-Stack-Entwickler. Ich baue Bots, Dashboards, interne Tools und die Server dahinter.',
    heroLead: 'Ich plane, baue und betreibe meine Projekte selbst. Vom ersten Code bis zum Server.',
    heroWork: 'Arbeiten ansehen',
    factsAria: 'Auf einen Blick',
    whatTitle: 'Was ich kann',
    whatText: 'Sechs Bereiche, in denen ich arbeite. Jeder Punkt kommt aus einem echten Projekt auf dieser Seite.',
    workTitle: 'Ausgewählte Arbeiten',
    workText: 'Vier Projekte im Detail: das Ziel, was ich gebaut habe und wie es läuft.',
    goal: 'Ziel',
    built: 'Was ich gebaut habe',
    highlights: 'Das Wichtigste',
    stackLabel: 'Technik',
    projectsTitle: 'Alle Projekte',
    projectsText: 'Alles, was ich bisher gebaut habe. Wähle ein Thema aus.',
    filterAria: 'Projekte nach Thema filtern',
    filterOne: '1 Projekt wird gezeigt.',
    filterMany: '{n} Projekte werden gezeigt.',
    openLink: '{name} öffnen',
    stackTitle: 'Stack',
    stackText: 'Mit diesen Werkzeugen arbeite ich. Und so arbeite ich damit.',
    howTitle: 'So arbeite ich',
    statusTitle: 'Live-Status',
    statusText: 'So geht es meinen Diensten gerade.',
    statusLabel: 'Dienste sind online',
    statusOk: 'Alles läuft',
    statusBad: 'Störung',
    statusNone: 'Kein Dienst ist ausgefallen.',
    statusDownOne: 'Gerade ausgefallen: 1 Dienst',
    statusDownMany: 'Gerade ausgefallen: {n} Dienste',
    statusTime: 'Stand: {t} Uhr',
    statusLink: 'Zur Status-Seite',
    contactTitle: 'Kontakt',
    contactText: 'Du hast eine Frage oder eine Idee? Schreib mir.',
    contactGithub: 'Hier liegt mein Code.',
    contactGithubBtn: 'Profil öffnen',
    contactDiscord: 'Tickets, Gratis-Previews und Neuigkeiten. Ganz ohne Befehle.',
    contactDiscordBtn: 'Server beitreten',
    copied: 'Kopiert!',
    copyFail: 'Das hat nicht geklappt. Markiere den Namen und kopiere ihn selbst.',
    footTop: 'Nach oben'
  }
};

/* ---------- 3. ZAHLEN-LEISTE UNTER DEM START (hier ändern) ----------
   Nur echte Zahlen eintragen.
   wert: 'PROJEKTE' zählt die Liste PROJEKTE von selbst. */

const ZAHLEN = [
  // Zahl von status.nexasystems.me (Stand 30.11.2026). Wenn du Dienste dazunimmst, hier anpassen.
  { wert: '26', text: { en: 'services watched by my own monitoring', de: 'Dienste in meiner eigenen Überwachung' } },
  { wert: 'PROJEKTE', text: { en: 'projects on this page', de: 'Projekte auf dieser Seite' } },
  { wert: '60 s', text: { en: 'between two checks of every service', de: 'zwischen zwei Prüfungen jedes Dienstes' } },
  { wert: '90', text: { en: 'days of status history', de: 'Tage Status-Verlauf' } }
];

/* ---------- 4. WAS ICH KANN (hier ändern) ----------
   icon: web | bot | daten | block | spiel | server */

const KOENNEN = [
  {
    icon: 'web',
    titel: { en: 'Web apps & dashboards', de: 'Web-Apps & Dashboards' },
    punkte: [
      { en: 'Web dashboards with sign-in through Discord (OAuth2).', de: 'Web-Dashboards mit Anmeldung über Discord (OAuth2).' },
      { en: 'Forms with review, statistics and a searchable audit log.', de: 'Formulare mit Prüfung, Statistiken und ein durchsuchbares Audit-Log.' },
      { en: 'A browser learning game with user accounts.', de: 'Ein Lernspiel im Browser mit Benutzer-Konten.' }
    ],
    tags: ['TypeScript', 'Vite', 'Fastify', 'SQLite']
  },
  {
    icon: 'daten',
    titel: { en: 'Internal tools for teams', de: 'Interne Tools für Teams' },
    punkte: [
      { en: 'An MDT/CAD in production: a dispatch board with records and reports.', de: 'Ein MDT/CAD im Einsatz: eine Leitstelle mit Akten und Berichten.' },
      { en: 'Staff directory, ranks, shift tracking, forms and exams.', de: 'Mitarbeiter-Liste, Ränge, Schicht-Zeiten, Formulare und Prüfungen.' },
      { en: 'The same building blocks fit companies, support teams and communities.', de: 'Dieselben Bausteine passen für Firmen, Support-Teams und Communities.' }
    ],
    tags: ['TypeScript', 'React', 'Fastify', 'SQLite']
  },
  {
    icon: 'bot',
    titel: { en: 'Discord bots & automation', de: 'Discord-Bots & Automatisierung' },
    punkte: [
      { en: 'Several bots that run from one shared codebase.', de: 'Mehrere Bots, die aus einer gemeinsamen Code-Basis laufen.' },
      { en: 'Ticket systems with forms, moderation and an audit log with full-text search.', de: 'Ticket-Systeme mit Formularen, Moderation und ein Audit-Log mit Volltext-Suche.' },
      { en: 'Desktop helpers: a Rich Presence app and a Stream Dock plugin.', de: 'Helfer für den PC: eine Rich-Presence-App und ein Stream-Dock-Plugin.' }
    ],
    tags: ['TypeScript', 'Node.js', 'Discord API']
  },
  {
    icon: 'daten',
    titel: { en: 'Backend, APIs & databases', de: 'Backend, APIs & Datenbanken' },
    punkte: [
      { en: 'HTTP services with Fastify on Node.js.', de: 'HTTP-Dienste mit Fastify auf Node.js.' },
      { en: 'Data storage in SQLite, including full-text search.', de: 'Daten in SQLite, auch mit Volltext-Suche.' },
      { en: 'Sign-in through Discord OAuth2.', de: 'Anmeldung über Discord OAuth2.' }
    ],
    tags: ['Node.js', 'Fastify', 'SQLite', 'OAuth2']
  },
  {
    icon: 'server',
    titel: { en: 'Infrastructure & operations', de: 'Server & Betrieb' },
    punkte: [
      { en: 'Self-hosted on Debian Linux: Caddy as reverse proxy, apps as systemd services.', de: 'Selbst gehostet auf Debian Linux: Caddy als Reverse-Proxy, Apps als systemd-Dienste.' },
      { en: 'One-command deployment and my own monitoring with a public status page.', de: 'Deployment mit einem Befehl. Dazu eigene Überwachung mit öffentlicher Status-Seite.' },
      { en: 'Backups and security hardening for the services I run.', de: 'Backups und Absicherung für die Dienste, die ich betreibe.' }
    ],
    tags: ['Debian', 'Caddy', 'systemd', 'Python', 'Git']
  },
  {
    icon: 'block',
    titel: { en: 'Game servers & game development', de: 'Spiel-Server & Spiele-Entwicklung' },
    punkte: [
      { en: 'Four Minecraft servers on Paper and Fabric, with custom plugins and a mod with economy, shop and admin panel.', de: 'Vier Minecraft-Server auf Paper und Fabric. Mit eigenen Plugins und einer Mod mit Wirtschaft, Shop und Admin-Panel.' },
      { en: 'Self-installing modpack, resource pack and live web maps.', de: 'Ein Modpack, das sich selbst installiert. Dazu Ressourcen-Paket und Live-Karten.' },
      { en: 'LCRP: a roleplay game for Roblox in Luau, currently in development.', de: 'LCRP: ein Roleplay-Spiel für Roblox in Luau. Es ist noch in Entwicklung.' }
    ],
    tags: ['Java', 'Paper', 'Fabric', 'Luau']
  }
];

/* ---------- 5. AUSGEWÄHLTE ARBEITEN (hier ändern) ---------- */

const ARBEITEN = [
  {
    name: 'Nexa Systems',
    art: { en: 'Team platform', de: 'Team-Plattform' },
    ziel: {
      en: 'Give a team its bots, staff tools and records in one system instead of many separate ones. It was built for a roleplay community. The same structure fits any organised team.',
      de: 'Ein Team bekommt Bots, Team-Werkzeuge und Akten in einem System. Nicht in vielen einzelnen. Gebaut wurde es für eine Roleplay-Community. Der Aufbau passt für jedes organisierte Team.'
    },
    gebaut: {
      en: 'One codebase that runs several Discord bots, a web dashboard and an MDT/CAD. That is a dispatch and records system.',
      de: 'Eine Code-Basis für mehrere Discord-Bots, ein Web-Dashboard und ein MDT/CAD. Das ist ein Leitstellen- und Akten-System.'
    },
    punkte: [
      { en: 'Sign-in with Discord (OAuth2)', de: 'Anmeldung mit Discord (OAuth2)' },
      { en: 'Audit log with full-text search and archive', de: 'Audit-Log mit Volltext-Suche und Archiv' },
      { en: 'Duty and shift tracking, forms and exams', de: 'Dienst- und Schicht-Zeiten, Formulare und Prüfungen' },
      { en: 'Self-hosted on Debian behind Caddy as a systemd service, deployed with one command', de: 'Selbst gehostet auf Debian hinter Caddy als systemd-Dienst. Deployment mit einem Befehl' }
    ],
    tags: ['TypeScript', 'Node.js', 'Fastify', 'Vite', 'SQLite', 'Debian', 'Caddy', 'systemd'],
    links: [
      { text: 'Dashboard', url: 'https://dashboard.nexasystems.me' },
      { text: 'MDT/CAD', url: 'https://mdt.nexasystems.me' }
    ]
  },
  {
    name: 'Nexa Nations',
    art: { en: 'Minecraft server', de: 'Minecraft-Server' },
    ziel: {
      en: 'A survival world on real geography that anyone can join with a normal client.',
      de: 'Eine Survival-Welt auf echter Geografie. Jeder kann mit einem normalen Client mitspielen.'
    },
    gebaut: {
      en: 'A Paper server on a real-Earth map at scale 1:500. Players found their own nations.',
      de: 'Ein Paper-Server auf einer echten Erdkarte im Maßstab 1:500. Spieler gründen eigene Länder.'
    },
    punkte: [
      { en: 'Custom Java plugins on Paper', de: 'Eigene Java-Plugins auf Paper' },
      { en: 'Natural hazards instead of monsters', de: 'Natur-Gefahren statt Monster' },
      { en: 'Web map and resource pack', de: 'Web-Karte und Ressourcen-Paket' },
      { en: 'No client mods needed', de: 'Keine Mods beim Spieler nötig' }
    ],
    tags: ['Java', 'Paper'],
    links: [{ text: 'mc.nexasystems.me', url: 'https://mc.nexasystems.me' }]
  },
  {
    name: { en: 'Minecraft network', de: 'Minecraft-Netzwerk' },
    art: { en: 'Four game servers', de: 'Vier Spiel-Server' },
    ziel: {
      en: 'Offer different ways to play: on a real-Earth map, plain survival, modded and hardcore.',
      de: 'Verschiedene Arten zu spielen: auf einer Erdkarte, normales Survival, mit Mods und Hardcore.'
    },
    gebaut: {
      en: 'Four servers: Nexa Nations, Nexa SMP, MCM and Nexa OneLife. They come with their own websites and live maps.',
      de: 'Vier Server: Nexa Nations, Nexa SMP, MCM und Nexa OneLife. Dazu gibt es eigene Webseiten und Live-Karten.'
    },
    punkte: [
      { en: 'MCM: modded Fabric server with a custom mod for economy, shop and admin panel', de: 'MCM: Fabric-Server mit Mods. Eine eigene Mod bringt Wirtschaft, Shop und Admin-Panel' },
      { en: 'A modpack that installs itself', de: 'Ein Modpack, das sich selbst installiert' },
      { en: 'Nexa OneLife: hardcore server with lobby and custom plugin', de: 'Nexa OneLife: Hardcore-Server mit Lobby und eigenem Plugin' },
      { en: 'Nexa SMP: survival for any client', de: 'Nexa SMP: Survival für jeden Client' }
    ],
    tags: ['Java', 'Paper', 'Fabric'],
    links: [
      { text: 'smp.nexasystems.me', url: 'https://smp.nexasystems.me' },
      { text: 'mcm.nexasystems.me', url: 'https://mcm.nexasystems.me' }
    ]
  },
  {
    name: 'Nexa Status',
    art: { en: 'Monitoring', de: 'Überwachung' },
    ziel: {
      en: 'Know within a minute when a service fails, and show the state of every service openly.',
      de: 'Innerhalb einer Minute wissen, wenn ein Dienst ausfällt. Und den Zustand aller Dienste offen zeigen.'
    },
    gebaut: {
      en: 'A public status page. A checker written in Python feeds it with fresh data.',
      de: 'Eine öffentliche Status-Seite. Ein Checker in Python liefert die Daten.'
    },
    punkte: [
      { en: 'Tests every service once a minute', de: 'Prüft jeden Dienst einmal pro Minute' },
      { en: 'Keeps 90 days of history and incidents', de: 'Speichert 90 Tage Verlauf und Störungen' },
      { en: 'Shows uptime per service', de: 'Zeigt die Verfügbarkeit pro Dienst' }
    ],
    tags: ['Python'],
    links: [{ text: 'status.nexasystems.me', url: 'https://status.nexasystems.me' }]
  }
];

/* ---------- 6. ALLE PROJEKTE (hier ändern) ----------
   Ein Projekt hat:
   name    = Name
   thema   = web | minecraft | spiele | tools  (für die Filter-Knöpfe)
   text    = ein oder zwei kurze Sätze, in beiden Sprachen
   tags    = Technik
   links   = Liste mit Links (darf leer sein)
   hinweis = kleines Schild, zum Beispiel "In development" (darf fehlen)
*/

const PROJEKTE = [
  {
    name: 'Nexa Systems',
    thema: 'web',
    text: {
      en: 'Discord bots with a web dashboard and audit log. Plus an MDT/CAD: a dispatch and records system for teams.',
      de: 'Discord-Bots mit Web-Dashboard und Audit-Log. Dazu ein MDT/CAD: ein Leitstellen- und Akten-System für Teams.'
    },
    tags: ['TypeScript', 'Node.js', 'Fastify', 'Vite', 'SQLite'],
    links: [
      { text: 'Dashboard', url: 'https://dashboard.nexasystems.me' },
      { text: 'MDT/CAD', url: 'https://mdt.nexasystems.me' }
    ]
  },
  {
    name: 'Nexa Nations',
    thema: 'minecraft',
    text: {
      en: 'Minecraft server on a real-Earth map at scale 1:500. Found your own nation. No mods needed.',
      de: 'Minecraft-Server auf einer echten Erdkarte im Maßstab 1:500. Gründe dein eigenes Land. Mods brauchst du nicht.'
    },
    tags: ['Paper', 'Java', { en: 'Custom plugins', de: 'Eigene Plugins' }],
    links: [{ text: 'mc.nexasystems.me', url: 'https://mc.nexasystems.me' }]
  },
  {
    name: 'Nexa SMP',
    thema: 'minecraft',
    text: {
      en: 'A survival server. It works with any client.',
      de: 'Ein Survival-Server. Er läuft mit jedem Client.'
    },
    tags: ['Minecraft', 'Survival'],
    links: [{ text: 'smp.nexasystems.me', url: 'https://smp.nexasystems.me' }]
  },
  {
    name: 'MCM',
    thema: 'minecraft',
    text: {
      en: 'Modded survival server on Fabric. A custom mod adds economy, shop and admin panel. The modpack installs itself.',
      de: 'Survival-Server mit Mods auf Fabric. Eine eigene Mod bringt Geld, Shop und Panel. Das Modpack installiert sich von selbst.'
    },
    tags: ['Fabric', 'Java', { en: 'Custom mod', de: 'Eigene Mod' }],
    links: [{ text: 'mcm.nexasystems.me', url: 'https://mcm.nexasystems.me' }]
  },
  {
    name: 'Nexa OneLife',
    thema: 'minecraft',
    text: {
      en: 'A hardcore server with a lobby and a custom plugin.',
      de: 'Ein Hardcore-Server mit Lobby und eigenem Plugin.'
    },
    tags: ['Paper', 'Java', { en: 'Custom plugin', de: 'Eigenes Plugin' }],
    links: []
  },
  {
    name: 'Nexa Status',
    thema: 'web',
    text: {
      en: 'The status page for all services. A Python checker tests every service once a minute.',
      de: 'Die Status-Seite für alle Dienste. Ein Checker in Python prüft jeden Dienst einmal pro Minute.'
    },
    tags: ['Python'],
    links: [{ text: 'status.nexasystems.me', url: 'https://status.nexasystems.me' }]
  },
  {
    name: 'Nexa Client',
    thema: 'tools',
    text: {
      en: 'A custom client pack for Fabric, with its own launcher built on Electron.',
      de: 'Ein eigenes Client-Paket für Fabric. Dazu gibt es einen eigenen Launcher auf Basis von Electron.'
    },
    tags: ['Fabric', 'Electron'],
    links: [{ text: 'client.nexasystems.me', url: 'https://client.nexasystems.me' }]
  },
  {
    name: 'Nexa Control',
    thema: 'tools',
    text: {
      en: 'A plugin for Stream Dock devices. It controls Discord and Spotify, switches windows and shows an info display.',
      de: 'Ein Plugin für Stream-Dock-Geräte. Es steuert Discord und Spotify, wechselt Fenster und zeigt eine Info-Tafel.'
    },
    tags: ['Node.js', 'Stream Dock'],
    links: []
  },
  {
    name: 'Nexa Profile',
    thema: 'tools',
    text: {
      en: 'A Discord Rich Presence app with a local API and a tray icon.',
      de: 'Eine App für Discord Rich Presence. Mit lokaler API und Tray-Symbol.'
    },
    tags: ['Node.js', 'Discord RPC'],
    links: []
  },
  {
    name: 'Code-Akademie',
    thema: 'spiele',
    text: {
      en: 'A learning game in the browser. It teaches programming. You play with your own account.',
      de: 'Ein Lernspiel im Browser. Es bringt dir Programmieren bei. Du spielst mit einem eigenen Konto.'
    },
    tags: [{ en: 'Learning game', de: 'Lernspiel' }, { en: 'Accounts', de: 'Konten' }],
    links: [{ text: 'akademie.nexasystems.me', url: 'https://akademie.nexasystems.me' }]
  },
  {
    name: 'LCRP',
    thema: 'spiele',
    text: {
      en: 'A roleplay game on Roblox.',
      de: 'Ein Roleplay-Spiel auf Roblox.'
    },
    tags: ['Roblox', 'Luau'],
    links: [],
    hinweis: { en: 'In development', de: 'In Entwicklung' }
  }
];

/* Namen der Themen für die Filter-Knöpfe. */
const THEMEN = {
  alle: { en: 'All', de: 'Alle' },
  web: { en: 'Web & bots', de: 'Web & Bots' },
  minecraft: { en: 'Minecraft', de: 'Minecraft' },
  spiele: { en: 'Games', de: 'Spiele' },
  tools: { en: 'Tools', de: 'Tools' }
};

/* ---------- 7. STACK UND ARBEITSWEISE (hier ändern) ---------- */

const STACK = [
  { titel: { en: 'Languages', de: 'Sprachen' }, tags: ['TypeScript', 'JavaScript', 'Java', 'Luau', 'Python'] },
  { titel: { en: 'Web & apps', de: 'Web & Apps' }, tags: ['Node.js', 'Fastify', 'Vite', 'SQLite', 'Electron'] },
  { titel: { en: 'Games', de: 'Spiele' }, tags: ['Paper', 'Fabric', 'Roblox'] },
  { titel: { en: 'Server & operations', de: 'Server & Betrieb' }, tags: ['Linux (Debian)', 'Caddy', 'systemd', 'Git'] }
];

const ARBEITSWEISE = [
  {
    titel: { en: 'End to end', de: 'Von Anfang bis Ende' },
    text: { en: 'I take a project from the first idea to a running service. Code, server and website come from one place.', de: 'Ich bringe ein Projekt von der Idee bis zum laufenden Dienst. Code, Server und Webseite kommen aus einer Hand.' }
  },
  {
    titel: { en: 'I run what I build', de: 'Ich betreibe, was ich baue' },
    text: { en: 'I host my services myself. A checker tests them every minute and reports to a public status page.', de: 'Ich hoste meine Dienste selbst. Ein Checker prüft sie jede Minute und meldet an eine öffentliche Status-Seite.' }
  },
  {
    titel: { en: 'Automated', de: 'Automatisch' },
    text: { en: 'Setup and deployment are scripted. A release is one command, and a modpack installs itself.', de: 'Einrichtung und Deployment laufen über Skripte. Ein Release ist ein Befehl. Ein Modpack installiert sich selbst.' }
  },
  {
    titel: { en: 'Clear for everyone', de: 'Klar für alle' },
    text: { en: 'Every project comes with a guide in plain words, so people without a technical background can use it.', de: 'Zu jedem Projekt gibt es eine Anleitung in einfachen Worten. So können es auch Menschen ohne Technik-Wissen nutzen.' }
  }
];

/* ---------- 8. ANFRAGE-FORMULAR (hier ändern) ----------
   arten  = Auswahl bei "Was brauchst du?"
   zeiten = Auswahl bei "Zeitrahmen". Der erste Eintrag heißt "keine Angabe". */

const ANFRAGE = {
  arten: [
    { en: 'Discord bot or automation', de: 'Discord-Bot oder Automatisierung' },
    { en: 'Web dashboard or web app', de: 'Web-Dashboard oder Web-App' },
    { en: 'Internal tool (staff, shifts, dispatch, support desk)', de: 'Internes Tool (Mitarbeiter, Schichten, Leitstelle, Support)' },
    { en: 'Website or landing page', de: 'Website oder Landingpage' },
    { en: 'Hosting and monitoring', de: 'Hosting und Überwachung' },
    { en: 'Game server or game scripting', de: 'Spiel-Server oder Spiele-Skripte' },
    { en: 'Desktop tool or integration', de: 'PC-Werkzeug oder Anbindung' },
    { en: 'Something else', de: 'Etwas anderes' }
  ],
  zeiten: [
    { en: 'Not specified', de: 'Keine Angabe' },
    { en: 'Flexible', de: 'Flexibel' },
    { en: 'Within a month', de: 'Innerhalb eines Monats' },
    { en: 'As soon as possible', de: 'So schnell wie möglich' }
  ]
};

/* =========================================================
   Ab hier musst du nichts mehr ändern.
   ========================================================= */

(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var SPEICHER = 'nexa-lang';
  var LANG = 'en';
  var ERSTER_AUFBAU = true;
  var filterKey = 'alle';
  var letzterStatus = null;
  var waechter = null;
  var markeY = null;

  /* Alte deutsche Sprung-Marken zeigen auf die neuen Abschnitte. */
  var ALTE_MARKEN = { inhalt: 'main', projekte: 'projects', kontakt: 'contact', anfrage: 'start' };

  /* Zeichnungen für die Karten "Was ich kann". */
  var ICONS = {
    web: 'M4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11A1.5 1.5 0 0 1 4.5 5zM3 9.5h18M8 13.5h8M8 16h5',
    bot: 'M12 3v3M7 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM9 11v2M15 11v2M9.5 15.5h5M2.5 11v3M21.5 11v3',
    daten: 'M5 6c0-1.66 3.13-3 7-3s7 1.34 7 3-3.13 3-7 3-7-1.34-7-3zM5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6',
    block: 'M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM4 7.5l8 4.5 8-4.5M12 12v9',
    spiel: 'M7 8h10a4 4 0 0 1 4 4v1.5a3.5 3.5 0 0 1-6.2 2.2L14 15h-4l-.8.7A3.5 3.5 0 0 1 3 13.5V12a4 4 0 0 1 4-4zM8 10.5v3M6.5 12h3M15.5 11.5h.01M17.5 13h.01',
    server: 'M5 4h14a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM5 14h14a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM7.5 7h.01M7.5 17h.01M11 7h6M11 17h6'
  };

  function $(id) { return document.getElementById(id); }

  /* Holt den Text in der aktuellen Sprache. */
  function t(wert) {
    if (wert === null || wert === undefined) return '';
    if (typeof wert === 'string') return wert;
    return wert[LANG] || wert.en || '';
  }

  /* Holt einen festen Text der Seite. {n} und andere Platzhalter werden ersetzt. */
  function ui(key, ersatz) {
    var s = (TEXTE[LANG] && TEXTE[LANG][key]) || TEXTE.en[key] || '';
    if (ersatz) {
      /* Mit Funktion ersetzen: so bleiben Zeichen wie $ im Namen unverändert. */
      Object.keys(ersatz).forEach(function (k) { s = s.replace('{' + k + '}', function () { return String(ersatz[k]); }); });
    }
    return s;
  }

  /* Baut ein HTML-Element. Text wird immer sicher als Text gesetzt. */
  function el(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }

  /* Baut eine kleine Zeichnung aus einem Pfad. */
  function zeichnung(pfad, dicke) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', pfad);
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke', 'currentColor');
    p.setAttribute('stroke-width', dicke || '1.8');
    p.setAttribute('stroke-linecap', 'round');
    p.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(p);
    return svg;
  }

  function pfeil() { return zeichnung('M7 17 17 7M9 7h8v8', '2.2'); }

  function zweiStellen(n) { return n < 10 ? '0' + n : String(n); }

  function leeren(e) { while (e.firstChild) e.removeChild(e.firstChild); }

  /* Neue Teile blenden beim ersten Aufbau weich ein. Später sind sie sofort da. */
  function revealKlasse(klasse) {
    return klasse + (ERSTER_AUFBAU ? ' reveal' : ' reveal is-in');
  }

  function tagListe(tags) {
    var ul = el('ul', 'tags');
    ul.setAttribute('aria-label', ui('stackLabel'));
    tags.forEach(function (x) { ul.appendChild(el('li', 'tag', t(x))); });
    return ul;
  }

  function linkListe(links, name) {
    var box = el('div', 'card-links');
    links.forEach(function (l) {
      var a = el('a', 'card-link');
      a.href = l.url;
      a.rel = 'noopener';
      a.appendChild(el('span', '', t(l.text)));
      a.appendChild(el('span', 'sr-only', ' – ' + ui('openLink', { name: name })));
      a.appendChild(pfeil());
      box.appendChild(a);
    });
    return box;
  }

  /* ---------- Sprache ---------- */

  function spracheLesen() {
    var q = null, s = null;
    try { q = new URLSearchParams(window.location.search).get('lang'); } catch (e) { q = null; }
    if (q === 'de' || q === 'en') return q;
    try { s = window.localStorage.getItem(SPEICHER); } catch (e) { s = null; }
    if (s === 'de' || s === 'en') return s;
    return CONFIG.sprache === 'de' ? 'de' : 'en';
  }

  function spracheWaehlen(neu) {
    if (neu !== 'de' && neu !== 'en') return;
    LANG = neu;
    try { window.localStorage.setItem(SPEICHER, neu); } catch (e) { /* geht auch ohne Speicher */ }
    /* ?lang= aus der Adresse nehmen. Sonst gewinnt beim Neu-Laden wieder die Adresse. */
    try {
      var url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        window.history.replaceState(null, '', url.toString());
      }
    } catch (e) { /* nicht schlimm */ }
    allesZeigen();
  }

  function spracheKnoepfe() {
    var knoepfe = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < knoepfe.length; i++) {
      (function (b) {
        b.addEventListener('click', function () { spracheWaehlen(b.getAttribute('data-lang')); });
      })(knoepfe[i]);
    }
  }

  /* Setzt alle festen Texte der Seite in der aktuellen Sprache. */
  function texteSetzen() {
    var d = document.documentElement;
    d.lang = LANG;
    document.title = ui('title');
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', ui('description'));

    var teile = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < teile.length; i++) {
      var text = ui(teile[i].getAttribute('data-i18n'));
      if (text) teile[i].textContent = text;
    }
    var namen = document.querySelectorAll('[data-i18n-aria]');
    for (var j = 0; j < namen.length; j++) {
      var name = ui(namen[j].getAttribute('data-i18n-aria'));
      if (name) namen[j].setAttribute('aria-label', name);
    }
    var knoepfe = document.querySelectorAll('.lang-btn');
    for (var k = 0; k < knoepfe.length; k++) {
      knoepfe[k].setAttribute('aria-pressed', knoepfe[k].getAttribute('data-lang') === LANG ? 'true' : 'false');
    }
    ['kopier-info', 'mail-kopier-info', 'kontakt-mail-info'].forEach(function (id) {
      var info = $(id);
      if (info) info.textContent = '';
    });
  }

  /* ---------- Links aus den Einstellungen setzen ---------- */

  function linksSetzen() {
    var ziele = { github: CONFIG.github, status: CONFIG.statusSeite };
    var alle = document.querySelectorAll('[data-link]');
    for (var i = 0; i < alle.length; i++) {
      var url = ziele[alle[i].getAttribute('data-link')];
      if (url) alle[i].setAttribute('href', url);
    }
    // Discord-Server: nur zeigen, wenn ein Einladungs-Link eingetragen ist (nur https://discord.gg/… oder discord.com/invite/…)
    var einladung = String(CONFIG.discordServer || '').trim();
    var gueltig = /^https:\/\/(discord\.gg|discord\.com\/invite)\/[A-Za-z0-9-]+$/.test(einladung);
    var feld = $('discord-feld');
    if (feld) feld.hidden = !gueltig;
    var beitreten = $('discord-link');
    if (beitreten && gueltig) beitreten.setAttribute('href', einladung);
    var jahr = $('jahr');
    if (jahr) jahr.textContent = String(new Date().getFullYear());

    /* E-Mail-Adresse eintragen. Ohne Adresse alle Teile dazu ausblenden. */
    var mail = mailAdresse();
    var texte = document.querySelectorAll('[data-mail-text]');
    for (var t1 = 0; t1 < texte.length; t1++) texte[t1].textContent = mail;
    var mailLinks = document.querySelectorAll('[data-mail-link]');
    for (var t2 = 0; t2 < mailLinks.length; t2++) mailLinks[t2].setAttribute('href', 'mailto:' + mail);
    var nurMail = document.querySelectorAll('[data-mail-only]');
    for (var t3 = 0; t3 < nurMail.length; t3++) nurMail[t3].hidden = !mail;
  }

  function mailAdresse() { return String(CONFIG.email || '').trim(); }

  /* ---------- Zahlen-Leiste ---------- */

  function zahlenBauen() {
    var liste = $('facts');
    if (!liste) return;
    leeren(liste);
    ZAHLEN.forEach(function (z) {
      var li = el('li', 'fact');
      var wert = z.wert === 'PROJEKTE' ? String(PROJEKTE.length) : z.wert;
      li.appendChild(el('span', 'fact-wert', wert));
      li.appendChild(el('span', 'fact-text', t(z.text)));
      liste.appendChild(li);
    });
  }

  /* ---------- Was ich kann ---------- */

  function koennenBauen() {
    var liste = $('caps');
    if (!liste) return;
    leeren(liste);
    KOENNEN.forEach(function (k) {
      var li = el('li', revealKlasse('cap'));
      var kopf = el('div', 'cap-head');
      var ico = el('span', 'cap-ico');
      ico.appendChild(zeichnung(ICONS[k.icon] || ICONS.web));
      kopf.appendChild(ico);
      kopf.appendChild(el('h3', '', t(k.titel)));
      li.appendChild(kopf);

      var punkte = el('ul', 'points');
      k.punkte.forEach(function (p) { punkte.appendChild(el('li', '', t(p))); });
      li.appendChild(punkte);
      li.appendChild(tagListe(k.tags));
      liste.appendChild(li);
    });
  }

  /* ---------- Ausgewählte Arbeiten ---------- */

  function arbeitenBauen() {
    var box = $('cases');
    if (!box) return;
    leeren(box);
    ARBEITEN.forEach(function (a, i) {
      var name = t(a.name);
      var art = el('article', revealKlasse('case'));

      var kopf = el('header', 'case-head');
      var meta = el('p', 'case-meta');
      meta.appendChild(el('span', 'case-num', zweiStellen(i + 1)));
      meta.appendChild(el('span', 'case-art', t(a.art)));
      kopf.appendChild(meta);
      kopf.appendChild(el('h3', '', name));
      art.appendChild(kopf);

      var body = el('div', 'case-body');
      var links = el('div', 'case-col');
      links.appendChild(el('h4', '', ui('goal')));
      links.appendChild(el('p', '', t(a.ziel)));
      links.appendChild(el('h4', '', ui('built')));
      links.appendChild(el('p', '', t(a.gebaut)));
      body.appendChild(links);

      var rechts = el('div', 'case-col');
      rechts.appendChild(el('h4', '', ui('highlights')));
      var punkte = el('ul', 'checks');
      a.punkte.forEach(function (p) { punkte.appendChild(el('li', '', t(p))); });
      rechts.appendChild(punkte);
      body.appendChild(rechts);
      art.appendChild(body);

      var fuss = el('footer', 'case-foot');
      fuss.appendChild(tagListe(a.tags));
      if (a.links && a.links.length) fuss.appendChild(linkListe(a.links, name));
      art.appendChild(fuss);

      box.appendChild(art);
    });
  }

  /* ---------- Alle Projekte ---------- */

  function karteBauen(p, nummer) {
    var li = el('li', revealKlasse('card'));
    li.setAttribute('data-thema', p.thema || '');

    var top = el('div', 'card-top');
    top.appendChild(el('span', 'card-num', zweiStellen(nummer)));
    top.appendChild(el('span', 'card-cat', t(THEMEN[p.thema])));
    li.appendChild(top);

    li.appendChild(el('h3', '', t(p.name)));
    if (p.hinweis) li.appendChild(el('span', 'card-badge', t(p.hinweis)));
    li.appendChild(el('p', 'card-text', t(p.text)));

    if (p.tags && p.tags.length) li.appendChild(tagListe(p.tags));
    if (p.links && p.links.length) li.appendChild(linkListe(p.links, t(p.name)));
    return li;
  }

  function projekteBauen() {
    var liste = $('cards');
    if (!liste) return;
    leeren(liste);
    PROJEKTE.forEach(function (p, i) { liste.appendChild(karteBauen(p, i + 1)); });
  }

  function filterBauen() {
    var box = $('filter');
    if (!box) return;
    leeren(box);

    var genutzt = {};
    PROJEKTE.forEach(function (p) { genutzt[p.thema] = true; });
    if (filterKey !== 'alle' && !genutzt[filterKey]) filterKey = 'alle';

    Object.keys(THEMEN).forEach(function (key) {
      if (key !== 'alle' && !genutzt[key]) return;
      var b = el('button', 'chip', t(THEMEN[key]));
      b.type = 'button';
      b.setAttribute('data-key', key);
      b.addEventListener('click', function () { filterWaehlen(key, true); });
      box.appendChild(b);
    });
    filterWaehlen(filterKey, false);
  }

  function filterWaehlen(key, ansagen) {
    filterKey = key;
    var knoepfe = document.querySelectorAll('#filter .chip');
    for (var k = 0; k < knoepfe.length; k++) {
      knoepfe[k].setAttribute('aria-pressed', knoepfe[k].getAttribute('data-key') === key ? 'true' : 'false');
    }
    var liste = $('cards');
    if (!liste) return;
    var karten = liste.children;
    var sichtbar = 0;
    for (var i = 0; i < karten.length; i++) {
      var passt = key === 'alle' || karten[i].getAttribute('data-thema') === key;
      karten[i].hidden = !passt;
      if (passt) {
        sichtbar++;
        if (ansagen) karten[i].classList.add('is-in');
      }
    }
    var info = $('filter-info');
    if (info && ansagen) {
      info.textContent = sichtbar === 1 ? ui('filterOne') : ui('filterMany', { n: sichtbar });
    }
  }

  /* ---------- Stack und Arbeitsweise ---------- */

  function stackBauen() {
    var box = $('stack-liste');
    if (!box) return;
    leeren(box);
    STACK.forEach(function (g) {
      var gruppe = el('div', revealKlasse('stack-group'));
      gruppe.appendChild(el('h3', '', t(g.titel)));
      var tags = el('ul', 'tags');
      g.tags.forEach(function (x) { tags.appendChild(el('li', 'tag', t(x))); });
      gruppe.appendChild(tags);
      box.appendChild(gruppe);
    });
  }

  function arbeitsweiseBauen() {
    var liste = $('how');
    if (!liste) return;
    leeren(liste);
    ARBEITSWEISE.forEach(function (a, i) {
      var li = el('li', revealKlasse('how-item'));
      li.appendChild(el('span', 'how-num', zweiStellen(i + 1)));
      li.appendChild(el('h4', '', t(a.titel)));
      li.appendChild(el('p', '', t(a.text)));
      liste.appendChild(li);
    });
  }

  /* ---------- Discord-Namen kopieren ---------- */

  function kopierenAlt(text) {
    var feld = document.createElement('textarea');
    feld.value = text;
    feld.setAttribute('readonly', '');
    feld.style.position = 'fixed';
    feld.style.top = '-1000px';
    document.body.appendChild(feld);
    feld.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(feld);
    return ok;
  }

  /* Macht aus einem Knopf einen Kopier-Knopf. holen() liefert den Text. */
  function kopierKnopf(knopfId, infoId, holen, fehlerKey) {
    var knopf = $(knopfId);
    var info = $(infoId);
    if (!knopf) return;
    var uhr = null;

    function melden(ok) {
      if (!info) return;
      info.textContent = ok ? ui('copied') : ui(fehlerKey);
      info.classList.toggle('is-bad', !ok);
      clearTimeout(uhr);
      uhr = setTimeout(function () { info.textContent = ''; }, 4000);
    }

    knopf.addEventListener('click', function () {
      var text = holen();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () { melden(true); },
          function () { melden(kopierenAlt(text)); }
        );
      } else {
        melden(kopierenAlt(text));
      }
    });
  }

  function kopierenBauen() {
    kopierKnopf('mail-kopieren', 'mail-kopier-info', mailAdresse, 'copyFailMail');
    kopierKnopf('kontakt-mail-kopieren', 'kontakt-mail-info', mailAdresse, 'copyFailMail');
  }

  /* ---------- Anfrage-Formular ----------
     Es gibt keinen Server. Das Formular baut nur einen mailto:-Link
     und öffnet damit das E-Mail-Programm des Besuchers. */

  /* Füllt die beiden Auswahl-Felder in der aktuellen Sprache. Die Wahl bleibt erhalten. */
  function anfrageTexte() {
    auswahlFuellen($('anfrage-art'), ANFRAGE.arten);
    auswahlFuellen($('anfrage-zeit'), ANFRAGE.zeiten);
    hinweisSetzen($('anfrage-name'), '');
    hinweisSetzen($('anfrage-text'), '');
    anfrageMeldung('', '');
  }

  function auswahlFuellen(feld, liste) {
    if (!feld) return;
    var alt = feld.selectedIndex > 0 ? feld.selectedIndex : 0;
    leeren(feld);
    liste.forEach(function (eintrag, i) {
      var o = el('option', '', t(eintrag));
      o.value = String(i);
      feld.appendChild(o);
    });
    feld.selectedIndex = alt < liste.length ? alt : 0;
  }

  /* Zeigt einen Hinweis unter einem Feld. Leerer Text nimmt ihn wieder weg. */
  function hinweisSetzen(feld, text) {
    if (!feld) return;
    var hinweis = $(feld.id + '-hint');
    if (hinweis) hinweis.textContent = text;
    if (text) feld.setAttribute('aria-invalid', 'true');
    else feld.removeAttribute('aria-invalid');
  }

  function anfrageMeldung(text, url) {
    var info = $('anfrage-info-text');
    var link = $('anfrage-link');
    var zeile = $('anfrage-info');
    if (info) info.textContent = text;
    if (zeile) zeile.classList.toggle('is-on', !!text);
    if (link) {
      link.hidden = !url;
      if (url) link.setAttribute('href', url);
      else link.removeAttribute('href');
    }
  }

  /* Macht aus einer Eingabe eine saubere Zeile (keine Zeilen-Umbrüche, keine doppelten Leerzeichen). */
  function eineZeile(text) {
    return String(text || '').replace(/[\u0000-\u001F\u007F]+/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /* Baut den mailto:-Link aus den Angaben. */
  function mailtoBauen(angaben) {
    var betreff = ui('mailSubject', { type: angaben.art, name: angaben.name });
    var zeilen = [
      ui('mailName') + ': ' + angaben.name,
      ui('mailType') + ': ' + angaben.art
    ];
    if (angaben.zeit) zeilen.push(ui('mailTime') + ': ' + angaben.zeit);
    zeilen.push('', ui('mailMessage') + ':', angaben.text, '', '--', ui('mailFooter'));
    /* E-Mail braucht CRLF als Zeilen-Ende. */
    var text = zeilen.join('\n').replace(/\r\n?/g, '\n').replace(/\n/g, '\r\n');
    return 'mailto:' + mailAdresse() +
      '?subject=' + encodeURIComponent(betreff) +
      '&body=' + encodeURIComponent(text);
  }

  function anfrageBauen() {
    var form = $('anfrage');
    if (!form) return;
    var name = $('anfrage-name');
    var art = $('anfrage-art');
    var zeit = $('anfrage-zeit');
    var text = $('anfrage-text');

    [name, text].forEach(function (feld) {
      if (!feld) return;
      feld.addEventListener('input', function () {
        if (feld.value.trim()) hinweisSetzen(feld, '');
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var n = eineZeile(name.value);
      var m = String(text.value || '').replace(/\r\n?/g, '\n').trim();

      hinweisSetzen(name, n ? '' : ui('formNameHint'));
      hinweisSetzen(text, m ? '' : ui('formMessageHint'));
      if (!n || !m) {
        anfrageMeldung('', '');
        (n ? text : name).focus();
        return;
      }

      var url = mailtoBauen({
        name: n,
        art: t(ANFRAGE.arten[art.selectedIndex] || ANFRAGE.arten[0]),
        zeit: zeit.selectedIndex > 0 ? t(ANFRAGE.zeiten[zeit.selectedIndex]) : '',
        text: m
      });
      anfrageMeldung(ui('formOpened'), url);
      /* Den Link "anklicken". So öffnet der Browser das E-Mail-Programm. */
      var link = $('anfrage-link');
      if (link) link.click();
      else window.location.href = url;
    });
  }

  /* ---------- Live-Status ----------
     Klappt die Abfrage nicht, bleibt der ganze Abschnitt versteckt.
     Besucher sehen dann keinen Fehler. */

  function statusLaden() {
    var sektion = $('status');
    if (!sektion || !CONFIG.statusZeigen || !window.fetch) return;

    var stopp = window.AbortController ? new AbortController() : null;
    var uhr = setTimeout(function () { if (stopp) stopp.abort(); }, 8000);
    var optionen = { cache: 'no-store', credentials: 'omit' };
    if (stopp) optionen.signal = stopp.signal;

    fetch(CONFIG.statusDaten, optionen)
      .then(function (antwort) {
        if (!antwort.ok) throw new Error('status');
        return antwort.json();
      })
      .then(function (daten) {
        clearTimeout(uhr);
        letzterStatus = statusAuswerten(daten);
        statusZeigen(true);
        /* Der neue Abschnitt schiebt alles darunter nach unten.
           Wer per Sprung-Marke kam und noch nicht gescrollt hat, landet wieder richtig. */
        if (letzterStatus && markeY !== null && Math.abs(window.pageYOffset - markeY) < 4) zurMarke();
      })
      .catch(function () {
        clearTimeout(uhr);
        /* Mit Absicht leer: Abschnitt bleibt versteckt. */
      });
  }

  /* Zählt die Dienste. Gibt null zurück, wenn die Daten nicht passen. */
  function statusAuswerten(daten) {
    if (!daten || !Array.isArray(daten.groups)) return null;

    var gesamt = 0;
    var online = 0;
    var aus = [];
    daten.groups.forEach(function (g) {
      if (!g || !Array.isArray(g.items)) return;
      g.items.forEach(function (d) {
        if (!d) return;
        gesamt++;
        if (d.ok === true) online++;
        else if (typeof d.name === 'string' && d.name) aus.push(d.name);
      });
    });
    if (gesamt === 0) return null;

    /* Falls keine Namen gefunden wurden, die Liste "down" nehmen. */
    if (aus.length === 0 && online < gesamt && Array.isArray(daten.down)) {
      daten.down.forEach(function (n) { if (typeof n === 'string' && n) aus.push(n); });
    }
    return { gesamt: gesamt, online: online, aus: aus, stand: zeitLesen(daten.updated) };
  }

  function statusZeigen(mitBalken) {
    var sektion = $('status');
    var s = letzterStatus;
    if (!sektion || !s) return;

    var allesGut = s.online === s.gesamt;

    $('status-up').textContent = String(s.online);
    $('status-total').textContent = String(s.gesamt);
    $('status-wort').textContent = allesGut ? ui('statusOk') : ui('statusBad');
    $('status-pill').classList.toggle('is-down', !allesGut);

    var titel = $('status-liste-titel');
    var liste = $('status-liste');
    leeren(liste);
    if (allesGut) {
      titel.textContent = ui('statusNone');
    } else {
      var fehlen = s.gesamt - s.online;
      titel.textContent = fehlen === 1 ? ui('statusDownOne') : ui('statusDownMany', { n: fehlen });
      s.aus.slice(0, 12).forEach(function (n) {
        liste.appendChild(el('li', '', n.length > 40 ? n.slice(0, 39) + '…' : n));
      });
    }

    $('status-zeit').textContent = s.stand ? ui('statusTime', { t: s.stand }) : '';

    /* Abschnitt und Menü-Punkt zeigen. Danach die Abschnitte neu zählen. */
    sektion.hidden = false;
    var nav = document.querySelector('[data-status-nav]');
    if (nav) nav.hidden = false;
    nummerieren();

    if (!mitBalken) return;
    /* Balken erst nach dem Einblenden füllen, damit er sich bewegt. */
    var balken = $('status-bar');
    var breite = Math.round((s.online / s.gesamt) * 100) + '%';
    setTimeout(function () { balken.style.width = breite; }, 80);
  }

  /* Liest die Zeit aus den Status-Daten (Sekunden, Millisekunden oder Text). */
  function zeitLesen(wert) {
    var d = null;
    if (typeof wert === 'number' && isFinite(wert)) {
      d = new Date(wert < 1e12 ? wert * 1000 : wert);
    } else if (typeof wert === 'string' && wert) {
      d = new Date(wert);
    }
    if (!d || isNaN(d.getTime())) return '';
    return zweiStellen(d.getHours()) + ':' + zweiStellen(d.getMinutes());
  }

  /* ---------- Abschnitte durchzählen (01, 02, 03 ...) ---------- */

  function nummerieren() {
    var nums = document.querySelectorAll('main section.sec:not([hidden]) .sec-num');
    for (var i = 0; i < nums.length; i++) nums[i].textContent = zweiStellen(i + 1);
  }

  /* ---------- Einblenden beim Scrollen ---------- */

  function einblenden() {
    var teile = document.querySelectorAll('.reveal:not(.is-in)');
    var ruhig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (ruhig || !('IntersectionObserver' in window)) {
      for (var i = 0; i < teile.length; i++) teile[i].classList.add('is-in');
      return;
    }

    if (!waechter) {
      waechter = new IntersectionObserver(function (eintraege) {
        eintraege.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            waechter.unobserve(e.target);
          }
        });
      }, { rootMargin: '0px', threshold: 0.05 });
    }
    for (var j = 0; j < teile.length; j++) waechter.observe(teile[j]);
  }

  /* ---------- Menü ---------- */

  /* Kleines Menü auf dem Handy: auf und zu. */
  function menueBauen() {
    var knopf = $('menu-btn');
    var nav = $('nav');
    if (!knopf || !nav) return;

    function setzen(offen) {
      knopf.setAttribute('aria-expanded', offen ? 'true' : 'false');
      nav.classList.toggle('is-open', offen);
    }
    knopf.addEventListener('click', function () {
      setzen(knopf.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('a')) setzen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && knopf.getAttribute('aria-expanded') === 'true') {
        setzen(false);
        knopf.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (knopf.getAttribute('aria-expanded') !== 'true') return;
      if (e.target && e.target.closest && !e.target.closest('.top')) setzen(false);
    });
  }

  /* Aktuellen Abschnitt im Menü markieren. */
  function menueMarkieren() {
    if (!('IntersectionObserver' in window)) return;
    var links = {};
    var alle = document.querySelectorAll('.nav a[href^="#"]');
    for (var i = 0; i < alle.length; i++) links[alle[i].getAttribute('href').slice(1)] = alle[i];

    var w = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        var link = links[e.target.id];
        if (!link) return;
        if (e.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); });
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    Object.keys(links).forEach(function (id) {
      var s = $(id);
      if (s) w.observe(s);
    });
  }

  /* Nach dem Aufbau noch einmal zur Sprung-Marke aus der Adresse gehen.
     Der Inhalt darüber ist erst jetzt da. Alte deutsche Marken gehen auch. */
  function zurMarke() {
    var marke = '';
    try { marke = decodeURIComponent(window.location.hash.slice(1)); } catch (e) { marke = ''; }
    if (!marke) return;
    var ziel = $(ALTE_MARKEN[marke] || marke);
    if (!ziel || ziel.hidden) return;
    var alt = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    ziel.scrollIntoView();
    document.documentElement.style.scrollBehavior = alt;
    markeY = window.pageYOffset;
  }

  /* ---------- Alles in der aktuellen Sprache zeigen ---------- */

  function allesZeigen() {
    /* Jeder Teil läuft für sich. Ein Fehler stoppt nicht den Rest. */
    [texteSetzen, linksSetzen, zahlenBauen, koennenBauen, arbeitenBauen, projekteBauen, filterBauen,
      stackBauen, arbeitsweiseBauen, anfrageTexte, function () { statusZeigen(false); }, nummerieren, einblenden]
      .forEach(function (teil) {
        try { teil(); } catch (e) { /* still weiter */ }
      });
    document.documentElement.classList.remove('lang-wait');
  }

  /* ---------- Start ---------- */

  function start() {
    /* Erst jetzt weiches Einblenden erlauben. Fällt diese Datei aus, bleibt alles sichtbar. */
    document.documentElement.classList.add('js', 'anim');

    LANG = spracheLesen();
    allesZeigen();
    ERSTER_AUFBAU = false;

    [spracheKnoepfe, kopierenBauen, anfrageBauen, menueBauen, menueMarkieren, zurMarke, statusLaden]
      .forEach(function (teil) {
        try { teil(); } catch (e) { /* still weiter */ }
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
