/* relais-direct.js · une console GitHub Pages en direct sur les téléphones des joueurs
   ------------------------------------------------------------------------------------
   Console du MJ  → chiffre (AES-GCM 256) → trois relais publics MQTT → téléphones, qui déchiffrent.
   Les clés ne voyagent que dans les QR. Aucun compte, aucune installation, aucune bibliothèque.

   1. Partout, avant tout le reste :
        DIRECT.nom = 'shadowrun';                       // un nom différent par console
   2. Côté MJ :
        const table = DIRECT.table(['ines', 'jo']);     // clés créées une fois, gardées dans ce navigateur
        table.ouvrir(b => …);                           // b = { total, prets, ajour } pour le témoin
        table.envoyer(etatPublic, { ines: {…} });       // à chaque changement ; groupe les envois rapprochés
        table.lien('#runners')                          // adresse à mettre en QR, sans personnage
        table.lien('#runners', 'ines')                  // adresse du QR personnel
        barre.append(DIRECT.bouton(table, envoyer));    // ou ce bouton tout fait, à la place de ouvrir()
   3. Côté téléphone :
        const recu = DIRECT.telephone({ table: etat => …, dossier: (d, id) => …, liaison: b => … });
        DIRECT.repondre({ … });                         // facultatif : une réponse au MJ, reçue par table.ecouter(o => …)
        // renvoie null si ce navigateur n'a jamais scanné de QR ; rejoue d'abord le dernier état reçu
*/
(function () {
  const RELAIS = ['wss://mqtt.eclipseprojects.io/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];
  const te = new TextEncoder(), td = new TextDecoder();
  const b64 = u => { let s = ''; u.forEach(x => s += String.fromCharCode(x)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const cle = () => b64(crypto.getRandomValues(new Uint8Array(16)));
  const hache = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', te.encode(s)));
  // une clé donne une adresse (que le relais voit) et un chiffre (qu'il ne voit pas)
  const memo = {};
  const deriver = k => memo[k] || (memo[k] = (async () => ({ sujet: (window.DIRECT.nom || 'table') + '/' + b64((await hache('sujet|' + k)).slice(0, 18)), aes: await crypto.subtle.importKey('raw', await hache('chiffre|' + k), 'AES-GCM', false, ['encrypt', 'decrypt']) }))());
  async function chiffrer(k, o) { const d = await deriver(k), iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, d.aes, te.encode(JSON.stringify(o)))), u = new Uint8Array(12 + c.length); u.set(iv); u.set(c, 12); return u; }
  async function dechiffrer(k, u) { const d = await deriver(k); return JSON.parse(td.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.slice(0, 12) }, d.aes, u.slice(12)))); }

  const chaine = s => { const b = te.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  function trame(tete, corps, charge) {
    let n = corps.length + (charge ? charge.length : 0); const l = []; do { let x = n % 128; n = Math.floor(n / 128); if (n) x |= 128; l.push(x); } while (n);
    const u = new Uint8Array(1 + l.length + corps.length + (charge ? charge.length : 0)); u[0] = tete; u.set(l, 1); u.set(corps, 1 + l.length); if (charge) u.set(charge, 1 + l.length + corps.length); return u;
  }
  function Lien(url, S) {
    const L = { url, pret: false, recus: {}, attente: {} }; let ws, tampon, num = 0, ping, garde, essai = 0, reprise, vu = 0;
    const env = u => { if (ws && ws.readyState === 1) ws.send(u); };
    L.publier = (sujet, u, v) => { if (!L.pret) return; num = num % 65000 + 1; L.attente[num] = [sujet, v]; env(trame(0x33, [...chaine(sujet), num >> 8, num & 255], u)); };
    L.fermer = () => { L.mort = true; clearTimeout(reprise); fin(); };
    L.reveiller = () => { if (L.mort) return; if (!L.pret || Date.now() - vu > 45000) { clearTimeout(reprise); essai = 0; fin(); ouvrir(); } else env(new Uint8Array([0xC0, 0])); };
    const fin = () => { clearInterval(ping); clearTimeout(garde); const w = ws; ws = null; if (L.pret) { L.pret = false; S.etat(); } if (w) { w.onopen = w.onmessage = w.onclose = w.onerror = null; try { w.close(); } catch (e) {} } };
    const perdu = () => { fin(); if (!L.mort) { essai++; clearTimeout(reprise); reprise = setTimeout(ouvrir, Math.min(60000, 1500 * 2 ** Math.min(essai, 6)) * (.7 + Math.random() * .6)); } };
    function ouvrir() {
      if (L.mort) return; tampon = new Uint8Array(0); L.attente = {};
      try { ws = new WebSocket(url, 'mqtt'); } catch (e) { return perdu(); }
      ws.binaryType = 'arraybuffer'; ws.onclose = ws.onerror = perdu; garde = setTimeout(perdu, 12000);
      ws.onopen = () => env(trame(0x10, [...chaine('MQTT'), 4, 2, 0, 60, ...chaine('td' + b64(crypto.getRandomValues(new Uint8Array(12))).replace(/[-_]/g, 'x'))]));
      ws.onmessage = ev => {
        vu = Date.now(); const n = new Uint8Array(ev.data), t = new Uint8Array(tampon.length + n.length); t.set(tampon); t.set(n, tampon.length); tampon = t;
        for (;;) {
          let i = 1, l = 0, m = 1, x; if (tampon.length < 2) return;
          do { if (i >= tampon.length) return; x = tampon[i++]; l += (x & 127) * m; m *= 128; } while (x & 128);
          if (tampon.length < i + l) return; const p = tampon.slice(i, i + l), h = tampon[0]; tampon = tampon.slice(i + l); lire(h, p);
        }
      };
    }
    function lire(h, p) {
      const t = h >> 4;
      if (t === 2) { if (p[1]) return perdu(); clearTimeout(garde); essai = 0; L.pret = true; L.recus = {}; ping = setInterval(() => { if (Date.now() - vu > 70000) perdu(); else env(new Uint8Array([0xC0, 0])); }, 25000); if (S.sujets.length) env(trame(0x82, [0, 1, ...S.sujets.flatMap(s => [...chaine(s), 1])])); S.pret(L); S.etat(); }
      else if (t === 4) { const id = p[0] << 8 | p[1], a = L.attente[id]; if (a) { L.recus[a[0]] = a[1]; delete L.attente[id]; S.etat(); } }
      else if (t === 3) { const n = p[0] << 8 | p[1], s = td.decode(p.slice(2, 2 + n)); let k = 2 + n; if (h >> 1 & 3) { env(new Uint8Array([0x40, 2, p[k], p[k + 1]])); k += 2; } if (p.length > k) S.recu(s, p.slice(k)); }
    }
    ouvrir(); return L;
  }
  const adresses = () => { try { const x = JSON.parse(localStorage.getItem('direct-relais') || 'null'); if (Array.isArray(x) && x.length) return x; } catch (e) {} return RELAIS; };
  const reveils = new Set(); const reveiller = () => { if (!document.hidden) reveils.forEach(f => f()); };
  document.addEventListener('visibilitychange', reveiller); window.addEventListener('online', reveiller); window.addEventListener('pageshow', reveiller);

  /* Côté MJ : envoyer(cle, objet) garde la dernière version de chaque sujet et la redonne à tout relais qui se (re)connecte. */
  function emettre(etat) {
    const der = {}; let v = 0, liens = [];
    const S = { sujets: [], etat: () => etat(bilan()), recu() {}, pret: L => Object.entries(der).forEach(([s, d]) => L.publier(s, d.u, d.v)) };
    const bilan = () => ({ total: liens.length, prets: liens.filter(l => l.pret).length, ajour: liens.filter(l => l.pret && Object.entries(der).every(([s, d]) => (l.recus[s] || 0) >= d.v)).length });
    liens = adresses().map(u => Lien(u, S)); const r = () => liens.forEach(l => l.reveiller()); reveils.add(r);
    const envoi = async (k, u) => { const { sujet } = await deriver(k), d = { u, v: ++v }; der[sujet] = d; liens.forEach(l => l.publier(sujet, d.u, d.v)); S.etat(); };
    return { envoyer: async (k, o) => envoi(k, await chiffrer(k, o)), effacer: k => envoi(k, new Uint8Array(0)), bilan, fermer: () => { reveils.delete(r); liens.forEach(l => l.fermer()); } };
  }
  /* Côté téléphone : suivre([cles], (cle, objet) => …) */
  async function suivre(cles, recu, etat) {
    const par = {}; for (const k of cles) par[(await deriver(k)).sujet] = k;
    let liens = []; const S = { sujets: Object.keys(par), etat: () => etat({ total: liens.length, prets: liens.filter(l => l.pret).length }), pret() {}, recu: async (s, u) => { const k = par[s]; if (!k) return; let o; try { o = await dechiffrer(k, u); } catch (e) { return; } recu(k, o); } };
    liens = adresses().map(u => Lien(u, S)); const r = () => liens.forEach(l => l.reveiller()); reveils.add(r);
    return () => { reveils.delete(r); liens.forEach(l => l.fermer()); };
  }
  /* ---- prêt à l'emploi : clés, liens des QR, mémoire du téléphone ---- */
  const lire = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const poser = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const nom = s => (window.DIRECT.nom || 'table') + '-direct' + s;

  function table(ids) {
    let C = lire(nom('-mj')) || { t: cle(), a: {} }, em = null, oreille = null, finOreille = null, prevu = null, minuterie = 0; const der = {};
    const garnir = () => { ids.forEach(id => { if (!C.a[id]) C.a[id] = cle(); }); poser(nom('-mj'), C); }; garnir();
    const pousser = (k, o) => { const s = JSON.stringify(o); if (der[k] === s) return; der[k] = s; em.envoyer(k, { n: Date.now(), o }).catch(() => { delete der[k]; }); };
    const partir = () => { if (!em || !prevu) return; const [etat, dos] = prevu; pousser(C.t, etat); Object.entries(dos || {}).forEach(([id, d]) => { if (C.a[id]) pousser(C.a[id], d); }); };
    const tendre = () => { if (!em || !oreille) return; if (finOreille) finOreille.then(f => f()); let der = 0; finOreille = suivre([C.t + '|reponses'], (k, m) => { if (m && m.o && m.n > der) { der = m.n; oreille(m.o); } }, () => {}); };
    const T = {
      get ouverte() { return !!em; },
      ajouter(l) { if (l.some(id => !C.a[id])) { ids = l; garnir(); } },
      ouvrir(temoin) { if (!em) { em = emettre(temoin || (() => {})); partir(); tendre(); } },
      ecouter(f) { oreille = f; tendre(); },   // réponses des joueurs, envoyées par DIRECT.repondre()
      fermer() { if (em) em.fermer(); em = null; if (finOreille) finOreille.then(f => f()); finOreille = null; Object.keys(der).forEach(k => delete der[k]); },
      envoyer(etat, dossiers) { prevu = JSON.parse(JSON.stringify([etat, dossiers || {}])); clearTimeout(minuterie); minuterie = setTimeout(partir, 350); },
      lien(ancre, id) { return location.href.split('#')[0] + (ancre || '#') + '&direct=' + C.t + (id ? '.' + C.a[id] + '.' + id : ''); },
      async nouvellesCles() { if (em) { await Promise.all([C.t, ...Object.values(C.a)].map(k => em.effacer(k))); } C = { t: cle(), a: {} }; Object.keys(der).forEach(k => delete der[k]); garnir(); partir(); tendre(); }
    };
    return T;
  }
  // à l'ouverture de la page : la clé est rangée, puis retirée de l'adresse pour ne pas gêner la lecture de l'ancre par la console
  function clesDuTelephone() {
    const m = location.hash.match(/&direct=([\w-]{22})(?:\.([\w-]{22})\.([\w-]+))?$/), av = lire(nom('-tel')); if (!m) return av;
    const c = m[2] ? { t: m[1], a: m[2], id: m[3] } : { ...(av && av.t === m[1] ? av : {}), t: m[1] };
    if (!av || av.t !== c.t || av.a !== c.a) ['-etat', '-dossier'].forEach(s => { try { localStorage.removeItem(nom(s)); } catch (e) {} });
    poser(nom('-tel'), c); history.replaceState(null, '', location.pathname + location.search + location.hash.slice(0, m.index)); return c;
  }
  function telephone(f) {
    const c = clesDuTelephone(); if (!c) return null;
    const rendre = (s, m) => s === '-etat' ? f.table && f.table(m.o, m.n) : f.dossier && f.dossier(m.o, c.id, m.n);
    const vu = {};   // dernière version affichée par CETTE page : plusieurs onglets du téléphone partagent la même mémoire
    ['-etat', '-dossier'].forEach(s => { const m = lire(nom(s)); if (m) { vu[s] = m.n; rendre(s, m); } });
    suivre([c.t, c.a].filter(Boolean), (k, m) => {
      if (!m || !m.n) return; const s = k === c.t ? '-etat' : '-dossier', av = lire(nom(s)); if (vu[s] >= m.n) return; // copie d'un autre relais, ou plus ancienne
      vu[s] = m.n; if (!av || av.n < m.n) poser(nom(s), m); rendre(s, m);
    }, f.liaison || (() => {}));
    return c;
  }
  // un joueur répond au MJ (un choix proposé à la table, par exemple) : seule la dernière réponse est gardée
  let voix = null;
  function repondre(o) { const c = lire(nom('-tel')); if (!c) return false; if (!voix) voix = emettre(() => {}); voix.envoyer(c.t + '|reponses', { n: Date.now(), o }); return true; }
  // bouton du MJ : ouvre ou coupe le direct, s'en souvient, et sert de témoin ; envoyer() est appelé à l'ouverture
  function bouton(T, envoyer, ouvert) {
    const b = document.createElement('button'); b.type = 'button'; let arme = 0, vu = null;
    const dire = s => { b.textContent = s; };
    const peindre = x => { vu = x; if (T.ouverte && !arme) dire(x && x.prets ? '● Téléphones en direct · ' + x.prets + ' relais sur ' + x.total : '○ Connexion aux relais…'); };
    const ouvrir = () => { T.ouvrir(peindre); peindre(null); envoyer(); poser(nom('-ouvert'), 1); };
    b.title = 'Un seul scan par joueur, puis les téléphones suivent la partie. Les données partent chiffrées par des relais publics gratuits.';
    b.onclick = () => {
      if (!T.ouverte) { ouvrir(); if (ouvert) ouvert(); return; }
      if (!arme) { arme = setTimeout(() => { arme = 0; peindre(vu); }, 4000); dire('Couper le direct ?'); return; }
      clearTimeout(arme); arme = 0; T.fermer(); poser(nom('-ouvert'), 0); dire('Ouvrir le direct');
    };
    dire('Ouvrir le direct'); if (lire(nom('-ouvert'))) ouvrir(); return b;
  }
  window.DIRECT = { nom: 'table', table, bouton, repondre, telephone, clesDuTelephone, possible: () => !!(window.crypto && crypto.subtle && window.WebSocket) };
  window.RELAIS = { possible: () => !!(window.crypto && crypto.subtle && window.WebSocket), cle, emettre, suivre };
})();
