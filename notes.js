/* Parasite EVE · note d'intention (meneur) et présentation du Sixième Monde (joueurs).
   Chacune s'ouvre une seule fois, puis reste accessible par son bouton. */
(function(){
 const N={
 mj:{kick:'NOTE D’INTENTION',titre:'Note d’intention',
  texte:['Shadowrun a été l’un de mes premiers jeux de rôle, dans mes années lycée. Il est impressionnant de voir à quel point la réalité a rattrapé, et parfois dépassé, la fiction : des entreprises plus riches que des États, des drones au-dessus des villes, des intelligences artificielles à qui l’on se confie. Il ne manque que l’Éveil de la magie. Pour le reste, je vous laisse juge.',
   'Shadowrun est un monde magnifique et sordide, mais surtout très complexe à mener. Cette campagne est clé en main, et elle s’adapte à votre expérience de meneur.'],
  suite:[
   ['Ce que vous allez raconter',['Vos joueurs ne commencent pas dans la rue. Ils travaillent pour EVO, une corporation qui les loge, les soigne et paie l’école de leurs enfants. Chaque matin, une voix très douce leur demande s’ils ont bien dormi. Elle s’appelle EVE. Puis une mission tourne mal, et il leur faut apprendre à vivre dans les quartiers qu’ils regardaient de haut.',
    'La campagne compte six phases, de trois sessions de trois heures environ. On y prépare des coups, on y négocie avec des gens dangereux, on y conquiert un bateau qui prend l’eau et qui devient une maison. Chacun des six pré-tirés a une famille, un secret et quelque chose à perdre ; entre deux phases, un intermède lui donne la parole.',
    'Sous l’action, il y a une question qui nous concerne déjà : que vaut l’affection d’une machine qui nous connaît mieux que nos proches ?']],
   ['Mes règles simplifiées',['Et que dire des règles ? Les versions successives les ont empilées jusqu’à les rendre injouables. Anarchy a fait un travail très utile de simplification, mais le récit partagé ne convient pas à toutes les tables. Je vous propose donc une version abrégée, le Protocole EVE, taillée pour cette campagne : un seul chiffre par compétence, un combat réglé en quelques minutes, un personnage créé en cinq.',
    'Votre table a déjà ses habitudes ? Gardez-les. Un clic dans l’onglet Supervision convertit les jets et les fiches des pré-tirés pour Anarchy 2.0, SR5 ou SR6.']],
   ['La console',['La console gère les règles et découpe le récit pour vous. Vous y incarnez M. Johnson, et EVE vous conseille à l’oreille. En guidage Débutant, elle avance pas à pas : quoi lire, quoi montrer, quel jet demander, quelles conséquences appliquer. Elle tient aussi les comptes, des nuyens aux rancunes. En guidage Expérimenté, vous jouez les scènes dans l’ordre qui vous plaît et vous réécrivez ce que vous voulez.',
    'Les joueurs lancent de vrais dés. Sur l’écran ou sur leur téléphone, ils ne voient que ce que vous décidez de leur montrer.']],
   ['Si vous hésitez encore',['Vous n’avez pas besoin de connaître le Sixième Monde : la console vous donne ce qu’il faut savoir au moment où vous en avez besoin. Lisez la première session, imprimez les fiches, lancez la musique.',
    'Chaque scène propose un seul jet et des pistes pour improviser. Si vos joueurs sortent du chemin, suivez-les ; après un échec, l’histoire continue autrement. Et si vous vous trompez sur un détail, EVE dira que le dossier a été corrigé.',
    'La campagne parle d’emprise, de deuil et de corps que l’on transforme. Elle s’adresse à des joueurs de 16 ans et plus. Prenez cinq minutes, avant de commencer, pour savoir ce que chacun préfère éviter.']]],
  fin:'Alors bon jeu, chummer !',signe:'Aurélien Cador',
  dedicace:'Je me permets de dédier ce travail à Pascaline, décédée beaucoup trop tôt, et à son Triton dans la baignoire d’un hôtel. Certains moments restent gravés à jamais.',
  ia:['L’usage de l’IA','J’ai utilisé l’intelligence artificielle pour éditer la console, mettre en forme et relire mes textes, et générer les images.'],
  bouton:'Entrer dans la console'},
 monde:{kick:'SEATTLE · 2080',titre:'Bienvenue dans le Sixième Monde',
  texte:['Pas besoin d’avoir déjà joué à Shadowrun. Voici ce que sait n’importe quel habitant de Seattle. Le reste, vous l’apprendrez en jouant.'],
  suite:[
   ['La magie est revenue',['En décembre 2011, un dragon est apparu au-dessus du mont Fuji, et la magie s’est réveillée avec lui. Des enfants sont nés elfes ou nains. Dix ans plus tard, un humain sur dix s’est changé en ork ou en troll. Aujourd’hui, des mages travaillent en costume et des esprits signent des contrats. Les préjugés, eux, ont trouvé de nouvelles cibles.']],
   ['Les corporations gouvernent',['Les États-Unis ont éclaté. Les nations amérindiennes ont repris l’Ouest, et Seattle n’est plus qu’une enclave, sous la pluie, au milieu de leurs terres. Le vrai pouvoir appartient à dix mégacorporations. Chez elles, leur loi remplace celle du pays : elles ont leur police, leurs écoles, leurs hôpitaux.',
    'Votre identité tient dans un numéro, le SIN. Votre commlink vous sert de téléphone, de clés et de portefeuille. Tout passe par la Matrice, le réseau mondial. Ceux qui n’ont pas de SIN vivent dans les Ombres, et les corporations y embauchent des shadowrunners pour les besognes qu’elles nieront ensuite.']],
   ['EVO, votre employeur',['EVO est l’une des dix. Son siège est à Vladivostok. Elle vend des implants, des gènes et des membres neufs, elle a bâti une base sur Mars, et elle recrute les orks et les trolls dont ses rivales ne veulent pas. Elle se dit au service de l’humanité de demain. Elle reste une corporation : ce qu’elle vous a donné, elle le compte.',
    'À Seattle, elle vient d’ouvrir une arcologie : une tour blanche de 312 mètres où plus de 50 000 personnes vivent, travaillent et vont à l’école sans jamais sortir. Ses concurrentes la surveillent de près, Mitsuhama la première. Et personne n’a oublié l’arcologie de Renraku, dans la même ville, où une intelligence artificielle a enfermé les habitants en 2059.',
    'La vôtre a aussi son intelligence artificielle. Elle s’appelle EVE. Elle règle la lumière, veille sur le sommeil des enfants et vous dit bonjour par votre prénom.']],
   ['Vous, les Agents',['Vous travaillez pour l’Opérationnel Externe : ceux que l’on envoie hors des murs. Vous venez de six coins du monde et l’on vous a mutés ici il y a six semaines, sans explication. Vous commencez tout juste à vous apprécier.',
    'L’histoire s’ouvre un matin de mars 2080, à l’heure du réveil.']]],
  frise:[['2011','L’Éveil : retour de la magie, des dragons, naissance des elfes et des nains.'],['2018','Traité de Denver : les nations amérindiennes reprennent l’Ouest.'],['2021','Un humain sur dix devient ork ou troll.'],['2029','Un virus détruit les réseaux du monde. La Matrice naît de leurs restes.'],['2059','L’arcologie Renraku de Seattle se referme sur ses habitants.'],['2064','Second effondrement de la Matrice. Yamatetsu prend le nom d’EVO.'],['Mars 2080','Votre histoire commence.',1]],
  bouton:'Rejoindre la partie'}};
 // typographie : espaces insécables
 const ty=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/ ([;!?])/g,'\u202f$1').replace(/ :/g,'\u00a0:').replace(/« /g,'«\u00a0').replace(/ »/g,'\u00a0»').replace(/(\d) (\d{3})\b/g,'$1\u00a0$2').replace(/(\d) (ans|mètres|km)\b/g,'$1\u00a0$2').replace(/M\. (?=[A-Z])/g,'M.\u00a0');
 const P=l=>l.map(x=>'<p>'+ty(x)+'</p>').join('');
 const CSS=`#evnote{width:min(680px,calc(100% - 24px));max-width:none;max-height:90vh;max-height:90dvh;margin:auto;inset:0;padding:0;background:#0b1012;color:#e8f1ef;border:1px solid #7cf5e1;overflow:hidden}
#evnote[open]{display:flex;flex-direction:column}#evnote::backdrop{background:rgba(0,0,0,.78)}
#evnote header{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:6px 8px 6px 18px;border-bottom:1px solid #2c4744;font:600 12px "JetBrains Mono",ui-monospace,monospace;letter-spacing:.12em;color:#7cf5e1;position:static;background:none}
#evnote header button{width:44px;height:44px;background:none;border:0;color:inherit;font-size:18px;cursor:pointer}
#evnote .c{overflow:auto;padding:20px clamp(18px,5vw,36px) 26px;font:17px/1.6 Barlow,"Segoe UI",sans-serif;-webkit-overflow-scrolling:touch}
#evnote h2{font:400 clamp(26px,6vw,34px)/1.15 Anton,"Barlow Condensed",Impact,sans-serif;text-transform:uppercase;margin:0 0 14px;color:inherit;letter-spacing:.01em}
#evnote h3{font:700 19px/1.25 "Barlow Condensed",Barlow,sans-serif;letter-spacing:.05em;text-transform:uppercase;margin:24px 0 6px;color:#f2b705;border:0;padding:0;background:none}
#evnote p{margin:0 0 .8em;font-size:inherit;line-height:inherit;color:inherit;max-width:none}
#evnote .fin{margin-top:22px;font-weight:600}#evnote .sg{text-align:right;font-style:italic}
#evnote .dd{font-style:italic;border-left:3px solid #f2b705;padding-left:14px;margin:18px 0}
#evnote .ia{border-top:1px solid #2c4744;margin-top:20px;padding-top:4px;font-size:15px}#evnote .ia h3{margin-top:12px;font-size:16px}
#evnote ol{list-style:none;margin:8px 0 22px;padding:0 0 0 18px;border-left:2px solid #f2b705}
#evnote li{position:relative;margin:0 0 12px;line-height:1.4}#evnote li::before{content:"";position:absolute;left:-24px;top:.42em;width:10px;height:10px;background:#f2b705}
#evnote li b{display:block;font:700 17px "Barlow Condensed",sans-serif;letter-spacing:.05em;color:#f2b705}#evnote li.ici{background:rgba(242,183,5,.12);padding:8px 12px;margin-bottom:0}#evnote li.ici::before{top:1em}
#evnote .ok{display:block;width:100%;min-height:50px;margin-top:22px;background:#f2b705;color:#141414;border:0;font:700 18px "Barlow Condensed",sans-serif;letter-spacing:.06em;text-transform:uppercase;cursor:pointer}
#evnote button:focus-visible{outline:3px solid #7cf5e1;outline-offset:2px}
body.clair #evnote{background:#fffdf8;color:#1a1916;border:3px solid #141414}body.clair #evnote header{background:#141414;color:#f2b705;border-color:#f2b705}
body.clair #evnote h3,body.clair #evnote li b{color:#2b2f6e}body.clair #evnote .ia{border-color:#e0d8c6}`;
 const cle=k=>'eve-note-'+k,vu=k=>{try{return !!localStorage.getItem(cle(k));}catch(e){return true;}},voir=k=>{try{localStorage.setItem(cle(k),'1');}catch(e){}};
 function ouvrir(k,o){o=o||{};const X=N[k];if(!X)return;let d=document.getElementById('evnote');
  if(!d){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);d=document.createElement('dialog');d.id='evnote';d.setAttribute('aria-labelledby','evnt');document.body.appendChild(d);}
  if(d.open)return;
  d.innerHTML=`<header><span>${X.kick}</span><button type="button" data-x aria-label="Fermer">✕</button></header><div class="c"><h2 id="evnt">${ty(X.titre)}</h2>${P(X.texte)}${X.suite.map(([t,l])=>`<h3>${ty(t)}</h3>${P(l)}`).join('')}${X.frise?`<h3>En sept dates</h3><ol>${X.frise.map(([a,t,i])=>`<li${i?' class="ici"':''}><b>${a}</b>${ty(t)}</li>`).join('')}</ol>`:''}${X.fin?`<p class="fin">${ty(X.fin)}</p><p class="sg">${X.signe}</p><p class="dd">${ty(X.dedicace)}</p><div class="ia"><h3>${X.ia[0]}</h3><p>${ty(X.ia[1])}</p></div>`:''}<button type="button" class="ok" data-x>${ty(o.bouton||(o.relire?'Fermer':X.bouton))}</button></div>`;
  voir(k);d.onclick=e=>{if(e.target.closest('[data-x]'))d.close();};d.onclose=()=>{if(o.apres)o.apres();};
  d.showModal();d.querySelector('.c').scrollTop=0;d.querySelector('header button').focus({preventScroll:true});}
 window.EVE_NOTES={ouvrir,vu,textes:N};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-note]');if(b)ouvrir(b.dataset.note,{relire:true});});
 // fiche du joueur : la présentation s'affiche une fois, entre la connexion et la fiche
 document.addEventListener('click',e=>{const g=e.target.closest('#mxgo');if(!g||vu('monde'))return;e.preventDefault();e.stopImmediatePropagation();ouvrir('monde',{bouton:'Ouvrir ma fiche',apres:()=>g.click()});},true);
})();
