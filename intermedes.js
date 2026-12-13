/* Parasite EVE · intermèdes « Entre deux runs » : textes et lecture sur la fiche du joueur. */
window.EVE_INTER={
"intermedes": [
{
"id": "i1",
"titre": "Entre deux runs",
"sous": "Intermède 1 · avril-mai 2080",
"intro": "Six semaines ont passé depuis le Pearl. Les Ombres de Tacoma vous ont absorbés comme la pluie absorbe le sang : sans bruit, sans trace. Chacun de vous a vécu ces semaines à sa façon. Voici la vôtre.",
"saynetes": {
"jo": {
"titre": "La voix de Tala",
"recit": [
"Le commlink cousu dans votre gilet vibre un mardi, à trois heures du matin. Il n’a pas sonné depuis votre réveil dans la clinique, et depuis, vous n’avez plus osé lui envoyer un seul nuyen. Vous pensiez que Tala vous croyait mort, comme tout le monde.",
"« Ils sont venus au stand, Jo. » Sa voix est basse, pour ne pas réveiller quelqu’un. « Des Rusty Nails. Un grand, avec un bras jaune. Ils disent que je leur dois deux mille pour la protection. Je ne leur dois rien. »",
"Vous savez qui a un bras jaune. Vous savez aussi que vous êtes officiellement mort, qu’EVO a payé l’école de Winona et d’Elan jusqu’en juin, et qu’après juin, il n’y a plus rien. Tala se tait. Elle ne demande jamais. Elle attend."
],
"choix": [
{
"c": "A",
"label": "Envoyer l’argent, sans vous montrer",
"suite": [
"Vous virez deux mille nuyens par trois créditubes jetables, depuis trois quartiers différents. Tala paie. Ratchet repart avec son sourire et sa ferraille.",
"Le mois suivant, il revient. Vous le saviez. On ne nourrit pas un chien errant une seule fois."
],
"effets": [
{
"t": "ny",
"v": -2000
}
]
},
{
"c": "B",
"label": "Descendre à Puyallup et la voir, malgré le risque",
"suite": [
"Vous traversez les Barrens à pied, capuche baissée. Tala ouvre la porte et ne dit rien pendant une longue minute. Puis elle vous fait entrer, vous sert un café brûlé et vous regarde comme on regarde un fantôme qui aurait grossi.",
"Vous ne réglez rien ce soir-là. Mais vous repartez avec une clé, un lit de camp dans l’arrière-boutique et une adresse où EVO ne vient jamais. Quelque part, derrière vos yeux, une lumière discrète a tout enregistré."
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "tala"
}
]
},
{
"c": "C",
"label": "Demander à Grizz de couvrir Tala, quel qu’en soit le prix",
"suite": [
"Grizz vous écoute sans vous interrompre, assis sur un fût d’huile. Quand vous avez fini, il crache par terre.",
"« Un père qui demande pour sa femme, ça se respecte. » Il fait un geste vers Ratchet, qui baisse les yeux. « Elle ne paie plus. Toi, tu me dois un service. Un jour, je te le demanderai, et tu ne demanderas pas pourquoi. »"
],
"effets": [
{
"t": "rel",
"id": "grizz",
"d": 1
},
{
"t": "rel",
"id": "ratchet",
"d": -1
}
]
}
]
},
"ines": {
"titre": "La carte noire",
"recit": [
"La carte de Mitsuhama dort dans votre étui à stylos depuis Montréal. Un rectangle noir, sans nom, un seul numéro. Vous ne l’avez jamais appelé. Ce matin, c’est lui qui vous appelle.",
"« Madame Valadier. » Une voix de femme, polie, amusée. « On vous dit morte dans un accident d’hélicoptère. Moi, je ne crois pas aux accidents. Je m’appelle Ishida. Je cherche des gens qui n’existent plus. Ils sont très bien payés pour continuer à ne pas exister. »",
"Givre s’enroule autour de votre nuque, si froid que vos doigts blanchissent sur le commlink. Il n’aime pas cette voix. Vous, vous l’aimez un peu trop."
],
"choix": [
{
"c": "A",
"label": "Remettre la carte à Kumo, pour qu’il vous en doive une",
"suite": [
"Kumo retourne la carte entre deux doigts, longtemps. « Ishida-san. Je connais ce numéro. » Il la glisse dans sa poche intérieure sans un mot de plus.",
"Le lendemain, une bouteille de saké de quarante ans vous attend au Pearl. Pas de message. Chez les Sato, c’est un message."
],
"effets": [
{
"t": "rel",
"id": "kumo",
"d": 1
}
]
},
{
"c": "B",
"label": "Jouer le jeu et lui vendre de fausses pistes",
"suite": [
"Vous la rencontrez dans un salon de thé d’International District. Vous lui racontez une histoire parfaite : des survivants partis vers le Sud, des noms qui ne mènent nulle part. Elle vous paie en créditube certifié, sans compter.",
"En partant, elle vous serre la main. « À bientôt, Inès. » Givre ne vous adresse plus la parole de la journée. Le soir même, Kumo sait où vous avez pris le thé, et avec qui."
],
"effets": [
{
"t": "ny",
"v": 3000
},
{
"t": "contact",
"op": "+",
"id": "ishida"
},
{
"t": "rel",
"id": "kumo",
"d": -1
}
]
},
{
"c": "C",
"label": "Tout raconter à Johnson, sans rien garder",
"suite": [
"Johnson écoute votre récit les yeux fermés. Quand vous posez la carte sur la table, il la brûle à la flamme de son briquet.",
"« Merci de me l’avoir dit. » C’est tout. Mais le soir même, il vous confie la clé d’un coffre au Pearl. Vous n’aviez jamais vu Johnson faire confiance à quelqu’un."
],
"effets": [
{
"t": "rel",
"id": "chang",
"d": 1
}
]
}
]
},
"kofi": {
"titre": "Le nœud fantôme",
"recit": [
"Le fragment est toujours là : quelques kilo-octets de dialogue entre EVE et une itération qui suppliait qu’on ne l’efface pas, caché dans un nœud privé sur un serveur public. Vous ne l’avez jamais relu. Cette nuit, quelqu’un l’a ouvert.",
"Le journal d’accès indique un pseudo : HANA_404. Une gamine, d’après son code, brillant et brouillon à la fois. Elle a laissé un message dans le nœud : « C’est qui, IRIS ? Et pourquoi elle a peur ? »",
"Lace, de son côté, vous a fait savoir qu’un acheteur paierait cher « tout ce qui concerne les IA d’EVO ». Le fragment vaut une petite fortune. Il vaut peut-être aussi votre vie."
],
"choix": [
{
"c": "A",
"label": "Tout effacer, le nœud comme le message",
"suite": [
"Vous payez un nettoyeur de données pour brûler le nœud, ses copies et ses journaux. Cinq cents nuyens, le prix de l’oubli.",
"Pendant des semaines, vous vérifiez chaque nuit que rien n’a survécu. Rien n’a survécu. Vous dormez encore moins."
],
"effets": [
{
"t": "ny",
"v": -500
}
]
},
{
"c": "B",
"label": "Vendre le fragment par l’intermédiaire de Lace",
"suite": [
"Lace ne pose aucune question. Elle prend sa commission, vous tend le reste et sourit comme une femme qui vient d’apprendre quelque chose sur vous.",
"Cinq mille nuyens. Vous ne saurez jamais qui a acheté la peur d’IRIS. Mais quelque part, quelqu’un l’écoute maintenant en boucle."
],
"effets": [
{
"t": "ny",
"v": 5000
},
{
"t": "rel",
"id": "lace",
"d": 1
}
]
},
{
"c": "C",
"label": "Répondre à HANA_404 et la rencontrer",
"suite": [
"Elle a dix-sept ans, un deck rafistolé au chatterton et les yeux de quelqu’un qui n’a pas dormi depuis trois jours. Comme vous, à son âge. Vous lui apprenez à couvrir ses traces. Elle vous apprend que sa meilleure amie s’appelle Yuki, et qu’elle a des ennuis.",
"En partant, elle vous laisse son vrai numéro. « Si un jour t’as besoin de quelqu’un qui connaît Tacoma par en dessous. »"
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "hana"
}
]
}
]
},
"malik": {
"titre": "La fosse de Puyallup",
"recit": [
"Les combats ont lieu le samedi, dans un ancien bassin de rétention, sous les Barrens. Vous n’y êtes allé que pour regarder. On vous a reconnu quand même : un troll qui ne porte pas de chrome, ça se remarque.",
"L’organisateur vous propose deux mille cinq cents nuyens pour un combat. Face à vous, un gamin troll de quinze ans, éveillé lui aussi, qu’on a acheté le mois dernier. Il a vos mains, votre colère, et personne pour le sauver.",
"Au bord de la fosse, Grizz compte les paris. Il vous fait un signe de tête. Le gamin, lui, ne vous regarde pas. Il regarde le sol, comme vous le regardiez à son âge."
],
"choix": [
{
"c": "A",
"label": "Combattre, gagner vite et proprement",
"suite": [
"Le combat dure onze secondes. Vous frappez une fois, exactement là où il faut, pour qu’il tombe sans se relever trop tard. La foule hurle de déception, puis d’admiration.",
"Grizz vous paie lui-même, en liquide. « Reviens quand tu veux, Silence. » Le gamin, lui, a déjà été revendu."
],
"effets": [
{
"t": "ny",
"v": 2500
},
{
"t": "rel",
"id": "grizz",
"d": 1
}
]
},
{
"c": "B",
"label": "Refuser, et aller méditer auprès du Vieux Chaman",
"suite": [
"Vous repartez sans un mot. Le Vieux Chaman vous attend à la sortie du tunnel, comme s’il savait. Il s’assoit à côté de vous, sous la pluie, pendant toute la nuit.",
"Au matin, il dit seulement : « Ta colère n’est pas ton ennemie. Elle attend qu’on lui donne un nom. » Depuis, vos méditations de 05:30 ne sont plus silencieuses."
],
"effets": [
{
"t": "rel",
"id": "chaman",
"d": 1
}
]
},
{
"c": "C",
"label": "Racheter le contrat du gamin",
"suite": [
"Trois mille nuyens, c’est le prix d’un enfant à Puyallup. Vous les posez sur la table de l’organisateur. Grizz vous regarde longtemps, sans rien dire. Vous venez de lui coûter sa meilleure affiche.",
"Le gamin s’appelle Obi. Il ne vous remercie pas. Il ne sait pas encore comment on fait. Vous non plus, vous ne saviez pas, à son âge."
],
"effets": [
{
"t": "ny",
"v": -3000
},
{
"t": "rel",
"id": "grizz",
"d": -1
}
]
}
]
},
"mei": {
"titre": "Le bourdonnement",
"recit": [
"Vous avez installé deux ruches sur le toit du Pearl, sans demander la permission à personne. Les abeilles se portent bien. C’est vous qui allez mal.",
"Le bourdonnement est revenu. Celui des laboratoires de l’arcologie, que vous croyiez avoir laissé derrière vous. Vous l’entendez maintenant dans l’astral, au-dessus de Puyallup, certaines nuits. Ces nuits-là, vos abeilles se massent contre la paroi nord des ruches, toutes tournées dans la même direction.",
"Votre carnet compte quarante-deux pages d’observations. Des mesures, des dates, des cartes. Rien qui s’explique. Il faudrait le montrer à quelqu’un. Mais à qui peut-on dire qu’on entend chanter une ville ?"
],
"choix": [
{
"c": "A",
"label": "Garder le secret et renforcer vos protections",
"suite": [
"Vous achetez de quoi tracer un cercle de protection permanent autour des ruches et de votre lit. Mille cinq cents nuyens d’encre d’argent et de sel consacré.",
"Le bourdonnement ne franchit plus le cercle. Il tourne autour, patiemment. Vous continuez à remplir le carnet, seule."
],
"effets": [
{
"t": "ny",
"v": -1500
}
]
},
{
"c": "B",
"label": "Montrer le carnet à Bohr",
"suite": [
"Bohr lit vos quarante-deux pages sans lever les yeux. Puis il ferme le carnet, très doucement, comme on ferme une porte derrière un enfant qui dort.",
"« Vous avez raison d’avoir peur. » Il vous rend le carnet et y glisse une carte de visite. « Notez tout. Et revenez me voir chaque mois. Je veux savoir quand le bruit changera. »"
],
"effets": [
{
"t": "rel",
"id": "bohr",
"d": 1
}
]
},
{
"c": "C",
"label": "Demander au Vieux Chaman d’écouter avec vous",
"suite": [
"Il monte sur le toit du Pearl une nuit de lune noire, pieds nus, et s’assoit entre les ruches. Il écoute longtemps. Puis il sourit, et ce sourire vous glace plus que le bruit.",
"« Ce ne sont pas des abeilles qui chantent, petite sœur. Mais elles, elles ont compris avant nous. » Il vient désormais chaque mois. Il n’explique rien de plus."
],
"effets": [
{
"t": "rel",
"id": "chaman",
"d": 1
}
]
}
]
},
"sasha": {
"titre": "Baba Vera",
"recit": [
"Helga vous attend au pied de votre moto, à la sortie du Marché des Cendres, les bras croisés. « Ta grand-mère demande de tes nouvelles. Elle croit que tu pilotes pour une corpo en Sibérie. Elle n’a pas tort, n’est-ce pas ? »",
"La Vory a un colis à faire passer au-dessus du Sound, de nuit, sous les radars de Lone Star. Un vol de vingt minutes. Quatre mille nuyens. Helga ne dit pas ce qu’il y a dans le colis. « Ta famille nous doit encore le voyage depuis Vladivostok. Quelqu’un doit payer. » Elle n’a pas besoin de dire ce qu’il arrivera si vous refusez.",
"Au-dessus du marché, une fenêtre éclairée. Baba Vera a toujours laissé une lampe allumée pour vous, même quand vous étiez de l’autre côté du monde."
],
"choix": [
{
"c": "A",
"label": "Faire le vol, sans poser de question",
"suite": [
"Vingt-deux minutes, feux éteints, à trois mètres au-dessus des vagues. Vous déposez le colis sur un ponton de Vashon. Il est lourd et il ne bouge pas. Vous préférez ne pas y penser.",
"Helga vous paie elle-même, et vous tapote la joue comme à une enfant. « Tu es une Orlova. Ça se voit quand tu voles. »"
],
"effets": [
{
"t": "ny",
"v": 4000
},
{
"t": "rel",
"id": "helga",
"d": 1
}
]
},
{
"c": "B",
"label": "Refuser, et monter voir Baba Vera",
"suite": [
"Vous montez l’escalier sans regarder Helga. Baba Vera vous ouvre en tablier, vous gifle une fois, très fort, puis vous serre contre elle pendant une éternité. Elle sent le chou et la poudre de riz.",
"Elle ne posera jamais de questions. Mais désormais, sa porte est ouverte, et dans ce quartier, une vieille femme sait tout. En bas, Helga a déjà disparu."
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "vera"
},
{
"t": "rel",
"id": "helga",
"d": -1
}
]
},
{
"c": "C",
"label": "Racheter la dette de la famille Orlova",
"suite": [
"Vous posez trois mille nuyens sur le capot de la moto. « Pour ce que ma famille doit. Je ne vole pas pour vous. » Helga compte les billets, puis rit, sans méchanceté.",
"« Une Orlova qui paie au lieu de voler. Ta grand-mère va en mourir de honte. » Ce soir-là, pour la première fois depuis vingt ans, Baba Vera ferme sa fenêtre sans avoir peur."
],
"effets": [
{
"t": "ny",
"v": -3000
},
{
"t": "contact",
"op": "+",
"id": "vera"
}
]
}
]
}
}
}
],
"nouveaux": {
"tala": {
"image": "./img/media/tala.webp",
"nom": "Tala Tallbear",
"meta": "Humaine · Salish",
"role": "Ex-femme de Jo · tient un stand de réparation à Puyallup",
"fiche": [
"Tala tient un stand de réparation de commlinks dans les Barrens de Puyallup. Elle a élevé Winona et Elan presque seule, et ne demande jamais rien.",
"Elle offre un refuge : un lit de camp dans l’arrière-boutique, une adresse où EVO ne vient pas, et les rumeurs du marché des Barrens."
],
"legende": "Tala, dans son stand de Puyallup. Elle répare tout, sauf ce qui est cassé entre elle et Jo."
},
"ishida": {
"image": "./img/media/ishida.webp",
"nom": "Mlle Ishida",
"meta": "Humaine · Mitsuhama",
"role": "Chasseuse de têtes de Mitsuhama Computer Technologies",
"fiche": [
"Ishida recrute pour Mitsuhama des gens qui n’existent plus. Polie, patiente, toujours amusée, elle paie bien et se souvient de tout.",
"C’est un contact dangereux : elle sait qu’Inès est vivante. Elle peut ouvrir des portes chez MCT, ou les refermer sur les Agents."
],
"legende": "Ishida, dans un salon de thé d’International District. Elle ne croit pas aux accidents."
},
"hana": {
"image": "./img/media/hana.webp",
"nom": "Hana « 404 »",
"meta": "Humaine · decker",
"role": "Decker de 17 ans, amie de Yuki Tanaka",
"fiche": [
"Hana a dix-sept ans, un deck rafistolé et un talent brut pour la Matrice de Tacoma. Elle est la meilleure amie de Yuki Tanaka.",
"Au chapitre 2, elle sait où se cache Yuki : si Kofi l’a déjà rencontrée, la piste s’ouvre plus vite."
],
"legende": "Hana « 404 », decker des bas quartiers. Elle connaît Tacoma par en dessous."
},
"vera": {
"image": "./img/media/vera.webp",
"nom": "Baba Vera Orlova",
"meta": "Humaine · Vory",
"role": "Grand-mère de Sasha · Marché des Cendres",
"fiche": [
"Vera Orlova vit au-dessus du Marché des Cendres depuis trente ans. Toute la famille travaille pour la Vory, sauf Sasha.",
"Elle sait tout ce qui se passe dans le quartier, et ne pose jamais de questions à sa petite-fille."
],
"legende": "Baba Vera, à sa fenêtre au-dessus du Marché des Cendres. La lampe reste allumée."
}
}
};
(function(){
 const I=window.EVE_INTER, esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const ny=v=>(v>0?'+':'−')+Math.abs(v).toLocaleString('fr-FR').replace(/\s/g,' ')+' ¥';
 I.effetTexte=(e,nom)=>e.t==='ny'?ny(e.v):e.t==='contact'?(e.op==='+'?'Contact gagné : ':'Contact perdu : ')+nom(e.id):'Relation '+nom(e.id)+' '+(e.d>0?'+':'−')+Math.abs(e.d);
 const NOMS={grizz:'Grizz',ratchet:'Ratchet',kumo:'Kumo',chang:'M. Johnson',lace:'Lace',chaman:'le Vieux Chaman',bohr:'Bohr',helga:'Helga',crank:'Crank',suture:'Suture',nadia:'Nadia'};
 const nomDe=id=>(I.nouveaux[id]||{}).nom||NOMS[id]||id;
 const cle=(i,pj)=>'eve-inter-'+i+'-'+pj;
 const lire=(k)=>{try{return localStorage.getItem(k)||'';}catch(e){return '';}};
 const ecrire=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
 const CSS=`.evint{max-width:760px;margin:0 auto;padding:18px 16px 30px;color:#dfe9e6;font:16px/1.6 "Source Serif 4",Georgia,serif}
.evint h2{font:700 22px/1.2 "Oswald","Barlow Condensed",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#7cf5e1;margin:0 0 4px}
.evint .k{font:600 11px ui-monospace,monospace;letter-spacing:.18em;text-transform:uppercase;color:#8aa29e;margin-bottom:12px}
.evint .intro{font-style:italic;color:#b9cbc7;border-left:3px solid #7cf5e1;padding-left:12px;margin:0 0 1.2em}
.evint .recit p{margin:0 0 .8em}.evint .ch{display:grid;gap:10px;margin-top:16px}
.evint .ch button{text-align:left;padding:12px 14px;min-height:48px;background:#0d1416;color:#eafffb;border:1px solid #2c4744;font:600 16px/1.35 "Barlow Condensed","Barlow",sans-serif;cursor:pointer}
.evint .ch button b{color:#d4ff3f;font-family:ui-monospace,monospace;margin-right:8px}
.evint .ch button:hover,.evint .ch button:focus-visible{border-color:#d4ff3f;outline:none}
.evint .suite{margin-top:16px;padding:14px 16px;border:1px solid #d4ff3f;background:rgba(212,255,63,.05)}.evint .suite p{margin:0 0 .8em}
.evint .annonce{font:700 15px ui-monospace,monospace;color:#d4ff3f;letter-spacing:.08em;margin-top:10px}
.evint .eff{font:13px ui-monospace,monospace;color:#9fe9e2;margin-top:6px}
.evint .attente{color:#8aa29e;font-style:italic}
.evnotes{max-width:760px;margin:0 auto;padding:0 16px 30px}.evnotes label{display:block;font:600 11px ui-monospace,monospace;letter-spacing:.18em;text-transform:uppercase;color:#7cf5e1;margin:18px 0 6px}
.evnotes textarea{width:100%;min-height:180px;box-sizing:border-box;background:#0a0e10;color:#eafffb;border:1px solid #2c4744;padding:10px;font:15px/1.5 "Source Serif 4",Georgia,serif}`;
 I.style=()=>{if(document.getElementById('evint-css'))return;const s=document.createElement('style');s.id='evint-css';s.textContent=CSS;document.head.appendChild(s);};
 // intermède actif : base partagée si présente (signal du MJ), sinon le premier intermède
 // textes modifiés par le MJ dans la console (public/intermedes) : ils remplacent ceux du fichier
 I.appliquer=o=>{const it=o&&o.items;if(!it)return;I.intermedes.forEach(X=>{const v=it[X.id];if(!v)return;Object.keys(v).forEach(k=>{if(k==='saynetes')Object.assign(X.saynetes,v.saynetes||{});else X[k]=v[k];});});};
 I.actif=async(cb)=>{const defaut=I.intermedes[0].id;let db=null;
  try{db=window.claude&&window.claude.use?await window.claude.use('db'):null;}catch(e){}
  if(db){try{const q=await db.doc('public/intermedes').get();if(q.exists)I.appliquer(q.data());}catch(e){}}
  if(!db||window.__LOCAL){cb(defaut,true);return;}
  try{
   db.doc('public/etat').onSnapshot(s=>{const e=s.exists?s.data():{};cb(e.intermede||'',false);},()=>cb(defaut,true));}catch(e){cb(defaut,true);}};
 I.monter=(el,pj)=>{I.style();el.classList.add('evint');
  const peindre=(iid,horsLigne)=>{const X=I.intermedes.find(x=>x.id===iid),S=X&&X.saynetes[pj];
   if(!X||!S){el.innerHTML=`<h2>Intermède</h2><p class="attente">Aucun intermède en cours. Quand Johnson ouvrira le prochain, votre histoire apparaîtra ici.</p>`;return;}
   const choisi=lire(cle(iid,pj)),C=S.choix.find(c=>c.c===choisi);
   let h=`<div class="k">${esc(X.sous)}</div><h2>${esc(S.titre)}</h2><p class="intro">${esc(X.intro)}</p><div class="recit">${S.recit.map(p=>`<p>${esc(p)}</p>`).join('')}</div>`;
   if(C){h+=`<div class="suite"><div class="k" style="margin-bottom:6px">Votre choix · ${esc(C.c)}</div>${C.suite.map(p=>`<p>${esc(p)}</p>`).join('')}<div class="annonce">Annoncez à Johnson : choix ${esc(C.c)}</div><div class="eff">${C.effets.map(e=>esc(I.effetTexte(e,nomDe))).join(' · ')}</div></div>`;}
   else h+=`<div class="ch" role="group" aria-label="Votre choix">${S.choix.map(c=>`<button data-evc="${esc(c.c)}"><b>${esc(c.c)}</b>${esc(c.label)}</button>`).join('')}</div><p class="attente" style="margin-top:10px">Choisissez seul, sans en parler aux autres. Votre choix est définitif.</p>`;
   el.innerHTML=h;
   el.querySelectorAll('[data-evc]').forEach(b=>b.onclick=()=>{const c=b.dataset.evc;if(!confirm('Choix '+c+' : c’est définitif. Confirmer ?'))return;ecrire(cle(iid,pj),c);peindre(iid,horsLigne);el.scrollIntoView({behavior:'smooth',block:'start'});});};
  I.actif(peindre);};
 I.notes=(el,pj)=>{I.style();el.classList.add('evnotes');const k='eve-notes-'+pj;
  el.innerHTML=`<label for="evnotes-${esc(pj)}">Notes personnelles</label><textarea id="evnotes-${esc(pj)}" placeholder="Ce que vous voulez retenir : noms, dettes, promesses, soupçons… Ces notes restent sur ce téléphone."></textarea>`;
  const ta=el.querySelector('textarea');ta.value=lire(k);ta.addEventListener('input',()=>ecrire(k,ta.value));};
 I.nomDe=nomDe;
})();
