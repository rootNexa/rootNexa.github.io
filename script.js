/* =========================================================
   rootNexa – Portfolio
   Hier oben stehen alle Dinge, die du ändern kannst.
   ========================================================= */

/* ---------- 1. EINSTELLUNGEN (hier ändern) ---------- */

const CONFIG = {
  // Dein GitHub-Profil.
  github: 'https://github.com/rootNexa',

  // Dein Discord-Name. Solange hier nichts steht, wird das Discord-Feld
  // im Bereich "Kontakt" nicht gezeigt.
  discord: 'bomba_now',

  // Adresse der Status-Seite und der Status-Daten.
  statusSeite: 'https://status.nexasystems.me',
  statusDaten: 'https://status.nexasystems.me/status.json',

  // Auf false stellen, wenn du den Live-Status nicht zeigen willst.
  statusZeigen: true
};

/* ---------- 2. PROJEKTE (hier ändern) ----------
   Ein Projekt hat:
   name   = Name
   thema  = web | minecraft | spiele | tools  (für die Filter-Knöpfe)
   text   = ein oder zwei kurze Sätze
   tags   = Technik
   links  = Liste mit Links (darf leer sein)
   hinweis = kleines Schild, zum Beispiel "In Entwicklung" (darf fehlen)
*/

const PROJEKTE = [
  {
    name: 'Nexa Systems',
    thema: 'web',
    text: 'Discord-Bots mit Web-Dashboard und Audit-Log. Dazu ein MDT/CAD: ein Leitstellen- und Akten-System für Roleplay-Communities.',
    tags: ['TypeScript', 'Node.js', 'Fastify', 'Vite', 'SQLite'],
    links: [
      { text: 'Dashboard', url: 'https://dashboard.nexasystems.me' },
      { text: 'MDT/CAD', url: 'https://mdt.nexasystems.me' }
    ]
  },
  {
    name: 'Nexa Nations',
    thema: 'minecraft',
    text: 'Minecraft-Server auf einer echten Erdkarte im Maßstab 1:500. Gründe dein eigenes Land. Mods brauchst du nicht.',
    tags: ['Paper', 'Java', 'Eigene Plugins'],
    links: [{ text: 'mc.nexasystems.me', url: 'https://mc.nexasystems.me' }]
  },
  {
    name: 'Nexa SMP',
    thema: 'minecraft',
    text: 'Ein Survival-Server. Er läuft mit jedem Client.',
    tags: ['Minecraft', 'Survival'],
    links: [{ text: 'smp.nexasystems.me', url: 'https://smp.nexasystems.me' }]
  },
  {
    name: 'MCM',
    thema: 'minecraft',
    text: 'Survival-Server mit Mods auf Fabric. Eine eigene Mod bringt Geld, Shop und Panel. Das Modpack installiert sich von selbst.',
    tags: ['Fabric', 'Java', 'Eigene Mod'],
    links: [{ text: 'mcm.nexasystems.me', url: 'https://mcm.nexasystems.me' }]
  },
  {
    name: 'Nexa OneLife',
    thema: 'minecraft',
    text: 'Ein Hardcore-Server mit Lobby und eigenem Plugin.',
    tags: ['Paper', 'Java', 'Eigenes Plugin'],
    links: []
  },
  {
    name: 'Nexa Client',
    thema: 'tools',
    text: 'Ein eigenes Client-Paket für Fabric. Dazu gibt es einen eigenen Launcher.',
    tags: ['Fabric', 'Electron'],
    links: [{ text: 'client.nexasystems.me', url: 'https://client.nexasystems.me' }]
  },
  {
    name: 'Code-Akademie',
    thema: 'spiele',
    text: 'Ein Lernspiel. Es bringt dir Programmieren bei. Du spielst mit einem eigenen Konto.',
    tags: ['Lernspiel', 'Konten'],
    links: [{ text: 'akademie.nexasystems.me', url: 'https://akademie.nexasystems.me' }]
  },
  {
    name: 'LCRP',
    thema: 'spiele',
    text: 'Ein Roleplay-Spiel auf Roblox.',
    tags: ['Roblox', 'Luau'],
    links: [],
    hinweis: 'In Entwicklung'
  },
  {
    name: 'Nexa Status',
    thema: 'web',
    text: 'Die Status-Seite für alle Dienste. Ein Checker in Python prüft jeden Dienst einmal pro Minute.',
    tags: ['Python'],
    links: [{ text: 'status.nexasystems.me', url: 'https://status.nexasystems.me' }]
  },
  {
    name: 'Nexa Control',
    thema: 'tools',
    text: 'Ein Plugin für Stream-Dock-Geräte. Es steuert Discord und Spotify, wechselt Fenster und zeigt eine Info-Tafel.',
    tags: ['Node.js', 'Stream Dock'],
    links: []
  }
];

/* Namen der Themen für die Filter-Knöpfe. */
const THEMEN = {
  alle: 'Alle',
  web: 'Web & Bots',
  minecraft: 'Minecraft',
  spiele: 'Spiele',
  tools: 'Tools'
};

/* ---------- 3. TECH-STACK (hier ändern) ---------- */

const STACK = [
  { titel: 'Sprachen', tags: ['TypeScript', 'JavaScript', 'Java', 'Luau', 'Python'] },
  { titel: 'Web & Apps', tags: ['Node.js', 'Fastify', 'Vite', 'SQLite', 'Electron'] },
  { titel: 'Spiele', tags: ['Paper', 'Fabric', 'Roblox'] },
  { titel: 'Server & Betrieb', tags: ['Linux (Debian)', 'Caddy', 'systemd', 'Git'] }
];

/* =========================================================
   Ab hier musst du nichts mehr ändern.
   ========================================================= */

(function () {
  'use strict';

  /* Merkt sich: JavaScript läuft. Erst dann blendet das CSS Teile weich ein. */
  document.documentElement.classList.add('js');

  var SVG_NS = 'http://www.w3.org/2000/svg';

  function $(id) { return document.getElementById(id); }

  /* Baut ein HTML-Element. Text wird immer sicher als Text gesetzt. */
  function el(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }

  /* Kleiner Pfeil für Links nach außen. */
  function pfeil() {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', 'M7 17 17 7M9 7h8v8');
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke', 'currentColor');
    p.setAttribute('stroke-width', '2.2');
    p.setAttribute('stroke-linecap', 'round');
    p.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(p);
    return svg;
  }

  function zweiStellen(n) { return n < 10 ? '0' + n : String(n); }

  /* ---------- Links aus den Einstellungen setzen ---------- */

  function linksSetzen() {
    var ziele = { github: CONFIG.github, status: CONFIG.statusSeite };
    var alle = document.querySelectorAll('[data-link]');
    for (var i = 0; i < alle.length; i++) {
      var url = ziele[alle[i].getAttribute('data-link')];
      if (url) alle[i].setAttribute('href', url);
    }
    var name = $('discord-name');
    if (name) name.textContent = CONFIG.discord;
    // Ohne Discord-Namen das ganze Feld ausblenden
    var feld = $('discord-feld');
    if (feld) feld.hidden = !String(CONFIG.discord || '').trim();
    var jahr = $('jahr');
    if (jahr) jahr.textContent = String(new Date().getFullYear());
  }

  /* ---------- Projekt-Karten ---------- */

  function karteBauen(p, nummer) {
    var li = el('li', 'card reveal');
    li.setAttribute('data-thema', p.thema || '');

    var top = el('div', 'card-top');
    top.appendChild(el('span', 'card-num', zweiStellen(nummer)));
    top.appendChild(el('span', 'card-cat', THEMEN[p.thema] || ''));
    li.appendChild(top);

    li.appendChild(el('h3', '', p.name));
    if (p.hinweis) li.appendChild(el('span', 'card-badge', p.hinweis));
    li.appendChild(el('p', 'card-text', p.text));

    if (p.tags && p.tags.length) {
      var tags = el('ul', 'tags');
      tags.setAttribute('aria-label', 'Technik');
      p.tags.forEach(function (t) { tags.appendChild(el('li', 'tag', t)); });
      li.appendChild(tags);
    }

    if (p.links && p.links.length) {
      var box = el('div', 'card-links');
      p.links.forEach(function (l) {
        var a = el('a', 'card-link');
        a.href = l.url;
        a.rel = 'noopener';
        a.appendChild(el('span', '', l.text));
        a.appendChild(el('span', 'sr-only', ' – ' + p.name + ' öffnen'));
        a.appendChild(pfeil());
        box.appendChild(a);
      });
      li.appendChild(box);
    }
    return li;
  }

  function projekteBauen() {
    var liste = $('cards');
    if (!liste) return;
    PROJEKTE.forEach(function (p, i) { liste.appendChild(karteBauen(p, i + 1)); });
  }

  function filterBauen() {
    var box = $('filter');
    var liste = $('cards');
    var info = $('filter-info');
    if (!box || !liste) return;

    var genutzt = {};
    PROJEKTE.forEach(function (p) { genutzt[p.thema] = true; });

    var knoepfe = [];
    Object.keys(THEMEN).forEach(function (key) {
      if (key !== 'alle' && !genutzt[key]) return;
      var b = el('button', 'chip', THEMEN[key]);
      b.type = 'button';
      b.setAttribute('aria-pressed', key === 'alle' ? 'true' : 'false');
      b.addEventListener('click', function () { waehlen(key); });
      knoepfe.push({ key: key, knopf: b });
      box.appendChild(b);
    });

    function waehlen(key) {
      knoepfe.forEach(function (k) {
        k.knopf.setAttribute('aria-pressed', k.key === key ? 'true' : 'false');
      });
      var karten = liste.children;
      var sichtbar = 0;
      for (var i = 0; i < karten.length; i++) {
        var passt = key === 'alle' || karten[i].getAttribute('data-thema') === key;
        karten[i].hidden = !passt;
        if (passt) {
          sichtbar++;
          karten[i].classList.add('is-in');
        }
      }
      if (info) {
        info.textContent = sichtbar === 1 ? '1 Projekt wird gezeigt.' : sichtbar + ' Projekte werden gezeigt.';
      }
    }
  }

  /* ---------- Tech-Stack ---------- */

  function stackBauen() {
    var box = $('stack-liste');
    if (!box) return;
    STACK.forEach(function (g) {
      var gruppe = el('div', 'stack-group reveal');
      gruppe.appendChild(el('h3', '', g.titel));
      var tags = el('ul', 'tags');
      g.tags.forEach(function (t) { tags.appendChild(el('li', 'tag', t)); });
      gruppe.appendChild(tags);
      box.appendChild(gruppe);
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

  function kopierenBauen() {
    var knopf = $('discord-kopieren');
    var info = $('kopier-info');
    if (!knopf) return;
    var uhr = null;

    function melden(ok) {
      if (!info) return;
      info.textContent = ok ? 'Kopiert!' : 'Das hat nicht geklappt. Markiere den Namen und kopiere ihn selbst.';
      clearTimeout(uhr);
      uhr = setTimeout(function () { info.textContent = ''; }, 4000);
    }

    knopf.addEventListener('click', function () {
      var text = CONFIG.discord;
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
        statusZeigen(sektion, daten);
      })
      .catch(function () {
        clearTimeout(uhr);
        /* Mit Absicht leer: Abschnitt bleibt versteckt. */
      });
  }

  function statusZeigen(sektion, daten) {
    if (!daten || !Array.isArray(daten.groups)) return;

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
    if (gesamt === 0) return;

    /* Falls keine Namen gefunden wurden, die Liste "down" nehmen. */
    if (aus.length === 0 && online < gesamt && Array.isArray(daten.down)) {
      daten.down.forEach(function (n) { if (typeof n === 'string' && n) aus.push(n); });
    }

    var allesGut = online === gesamt;

    $('status-up').textContent = String(online);
    $('status-total').textContent = String(gesamt);
    $('status-wort').textContent = allesGut ? 'Alles läuft' : 'Störung';
    $('status-pill').classList.toggle('is-down', !allesGut);

    var titel = $('status-liste-titel');
    var liste = $('status-liste');
    liste.textContent = '';
    if (allesGut) {
      titel.textContent = 'Kein Dienst ist ausgefallen.';
    } else {
      titel.textContent = aus.length === 1 ? 'Gerade ausgefallen: 1 Dienst' : 'Gerade ausgefallen: ' + (gesamt - online) + ' Dienste';
      aus.slice(0, 12).forEach(function (n) {
        liste.appendChild(el('li', '', n.length > 40 ? n.slice(0, 39) + '…' : n));
      });
    }

    var zeit = $('status-zeit');
    var stand = zeitLesen(daten.updated);
    zeit.textContent = stand ? 'Stand: ' + stand + ' Uhr' : '';

    /* Abschnitt und Menü-Punkt zeigen. Kontakt bekommt dann die Nummer 04. */
    sektion.hidden = false;
    var nav = document.querySelector('[data-status-nav]');
    if (nav) nav.hidden = false;
    var num = document.querySelector('[data-num-kontakt]');
    if (num) num.textContent = '04';

    /* Balken erst nach dem Einblenden füllen, damit er sich bewegt. */
    var balken = $('status-bar');
    var breite = Math.round((online / gesamt) * 100) + '%';
    if (window.requestAnimationFrame) {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { balken.style.width = breite; });
      });
    } else {
      balken.style.width = breite;
    }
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

  /* ---------- Einblenden beim Scrollen ---------- */

  function einblenden() {
    var teile = document.querySelectorAll('.reveal');
    var ruhig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (ruhig || !('IntersectionObserver' in window)) {
      for (var i = 0; i < teile.length; i++) teile[i].classList.add('is-in');
      return;
    }

    var waechter = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          waechter.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px', threshold: 0.05 });

    for (var j = 0; j < teile.length; j++) waechter.observe(teile[j]);
  }

  /* ---------- Menü: aktuellen Abschnitt markieren ---------- */

  function menueMarkieren() {
    if (!('IntersectionObserver' in window)) return;
    var links = {};
    var alle = document.querySelectorAll('.nav a[href^="#"]');
    for (var i = 0; i < alle.length; i++) links[alle[i].getAttribute('href').slice(1)] = alle[i];

    var waechter = new IntersectionObserver(function (eintraege) {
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
      if (s) waechter.observe(s);
    });
  }

  /* ---------- Start ---------- */

  function start() {
    /* Jeder Teil läuft für sich. Ein Fehler stoppt nicht den Rest. */
    [linksSetzen, projekteBauen, filterBauen, stackBauen, kopierenBauen, einblenden, menueMarkieren, statusLaden]
      .forEach(function (teil) {
        try { teil(); } catch (e) { /* still weiter */ }
      });

    /* Sicherheit: Falls das Einblenden nicht lief, alles zeigen. */
    setTimeout(function () {
      if (!('IntersectionObserver' in window)) {
        var teile = document.querySelectorAll('.reveal');
        for (var i = 0; i < teile.length; i++) teile[i].classList.add('is-in');
      }
    }, 0);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
