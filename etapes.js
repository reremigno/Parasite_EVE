/* Parasite EVE · avancement du matériel des Agents au fil de la phase I.
   Le MJ coche les étapes franchies dans la console. Les fiches les lisent :
   - dans claude.ai, dans la base (public/etat.etapes), en direct ;
   - partout (copie GitHub comprise), par le QR de mise à jour du MJ (#maj-<codes>), gardé sur le téléphone. */
(function(){
 const ETAPES=[
  {c:'s',scene:'s4',lieu:'Clinique de Suture',quoi:'Chrome réactivé',court:'Suture'},
  {c:'k',scene:'s5',lieu:'Atelier de Crank',quoi:'Commlinks et drones récupérés',court:'Crank'},
  {c:'v',scene:'s6',lieu:'Marché des Cendres',quoi:'Armes et équipement achetés auprès des Vory',court:'Marché des Cendres'},
  {c:'b',scene:'s8',lieu:'Boutique de Bohr',quoi:'Focus et grimoire rendus',court:'Bohr'}];
 // ce que chaque étape débloque, reconnu au nom de l'objet sur les fiches
 const RX=[[/Marché des Cendres/,'v'],[/drones?\b/i,'k'],[/[Cc]ommlink/,'k'],[/Focus|Médaillon de jade|[Gg]rimoire/,'b'],
  [/Smartlink|[Bb]ras (droit )?cyber|[Yy]eux cyber|Phéromones|Cyberdeck|Datajack|Mémoire assistée|Interface de contrôle|Oreilles cyber|[Pp]rise de commande/,'s']];
 const etapeDe=txt=>{for(const [r,c] of RX)if(r.test(txt))return c;return '';};
 // matériel de départ pour la fiche Protocole EVE (les fiches A4 lisent leurs propres lignes)
 const MAT={
  jo:['Smartlink','Bras droit cybernétique','Yeux cybernétiques (vision thermique)','Commlink','Pistolet lourd (Marché des Cendres)'],
  ines:['Esprit lié : Givre','Phéromones synthétiques','Yeux cybernétiques (micro-expressions)','Commlink','Pistolet léger (Marché des Cendres)'],
  kofi:['Cyberdeck interne EVO','Datajack','Mémoire assistée','Commlink','Pistolet léger (Marché des Cendres)'],
  mei:['Magie (sorts connus)','Focus de sort en argent','Médaillon de jade','Grimoire chiffré','Commlink','Pistolet léger (Marché des Cendres)'],
  sasha:['Interface de contrôle rigger','Oreilles cybernétiques','Trois drones','Commlink','Pistolet-mitrailleur (Marché des Cendres)'],
  malik:['Pouvoirs d’adepte','Commlink']};
 const norm=v=>ETAPES.map(e=>e.c).filter(c=>String(v||'').includes(c)).join('');
 const lire=()=>{try{return norm(localStorage.getItem('eve-etapes'));}catch(e){return '';}};
 const ecrire=v=>{try{localStorage.setItem('eve-etapes',norm(v));}catch(e){}};
 const info=c=>ETAPES.find(e=>e.c===c);

 // petit bandeau d'annonce
 function annonce(txt){
  let n=document.getElementById('eve-annonce');
  if(!n){n=document.createElement('div');n.id='eve-annonce';n.setAttribute('role','status');
   n.style.cssText='position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:99;max-width:92vw;background:#0c1418;color:#7dffb0;border:1px solid #7dffb0;box-shadow:0 0 18px rgba(125,255,176,.35);font:600 15px/1.35 "Barlow Condensed",Oswald,sans-serif;letter-spacing:.03em;padding:10px 52px 10px 16px;transition:opacity .6s';
   n.addEventListener('click',ev=>{if(ev.target.closest('[data-annx]'))fermer();});
   document.body.appendChild(n);}
  n.innerHTML=txt+'<button type="button" data-annx aria-label="Fermer (Échap)" title="Fermer (Échap)" style="position:absolute;top:0;right:0;width:44px;height:100%;min-height:40px;background:none;border:0;color:inherit;font-size:18px;cursor:pointer">✕</button>';n.hidden=false;n.style.opacity='1';n.style.pointerEvents='auto';clearTimeout(n._t);n._t=setTimeout(fermer,6000);
 }
 function fermer(){const n=document.getElementById('eve-annonce');if(!n)return;clearTimeout(n._t);n.style.opacity='0';n.style.pointerEvents='none';}
 document.addEventListener('keydown',e=>{const n=document.getElementById('eve-annonce');if(e.key==='Escape'&&n&&n.style.opacity==='1'&&!document.querySelector('dialog[open]'))fermer();});
 function annoncerNouveau(avant,apres){
  const nv=ETAPES.filter(e=>apres.includes(e.c)&&!avant.includes(e.c));
  if(nv.length)annonce('◆ Mise à jour EVO-ID&nbsp;: '+nv.map(e=>e.quoi.toLowerCase()+' ('+e.court+')').join(' · '));
 }

 // suivre l'avancement : appelle cb(codes) maintenant, puis à chaque changement
 function suivre(cb){
  let cur=lire();
  const m=(location.hash||'').match(/^#maj-([a-z]*)$/);
  const vu=v=>{try{localStorage.setItem('eve-vu',v);}catch(e){}};
  if(m){const v=norm(m[1]);ecrire(v);cur=v;}
  else{let avant=null;try{avant=localStorage.getItem('eve-vu');}catch(e){}if(avant!=null)setTimeout(()=>annoncerNouveau(norm(avant),cur),300);vu(cur);}
  cb(cur);
  const maj=v=>{v=norm(v);if(v===cur)return;annoncerNouveau(cur,v);cur=v;ecrire(v);if(!m)vu(v);cb(v);};
  window.addEventListener('storage',ev=>{if(ev.key==='eve-etapes')maj(ev.newValue);});
  if(window.claude&&window.claude.use){
   window.claude.use('db').then(db=>{if(!db)return;
    const lu=d=>{const x=d&&d.exists?d.data():null;if(x&&typeof x.etapes==='string')maj(x.etapes);};
    const ref=db.doc('public/etat');
    if(typeof ref.onSnapshot==='function'){try{ref.onSnapshot(lu,()=>{});return;}catch(e){}}
    const tir=()=>ref.get().then(lu).catch(()=>{});tir();setInterval(tir,20000);}).catch(()=>{});
  }
 }

 // fiches A4 (Anarchy, SR5, SR6) : grise les lignes de matériel pas encore débloquées
 function appliquerA4(racine,codes){
  if(!document.getElementById('eve-etq-style')){const st=document.createElement('style');st.id='eve-etq-style';
   st.textContent='.eve-off{opacity:.5}.eve-off>span:first-child{text-decoration:line-through}.eve-etq{display:inline-block;margin-left:6px;padding:0 5px;font:700 10.5px/1.5 "Barlow Condensed",sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#fff;background:#8a1c14;text-decoration:none;vertical-align:1px}';
   document.head.appendChild(st);}
  racine.querySelectorAll('div').forEach(d=>{
   const s=d.querySelector(':scope>span');if(!s||d.textContent.length>220)return;
   const c=d.dataset.etape!=null?d.dataset.etape:(d.dataset.etape=etapeDe(s.textContent));if(!c)return;
   if(d.dataset.orig==null)d.dataset.orig=d.innerHTML;
   const off=!codes.includes(c);
   d.innerHTML=off?d.dataset.orig:d.dataset.orig.replace(/confisqués?/g,m=>m.replace('confisqué','récupéré')).replace('À racheter chez Crank','Récupérés chez Crank');
   d.classList.toggle('eve-off',off);
   const sp=d.querySelector(':scope>span');
   if(off&&sp){const i=document.createElement('i');i.className='eve-etq';i.textContent=c==='v'?'à acheter':(c==='s'?'inactif':'confisqué')+' · '+info(c).court;sp.appendChild(i);}
  });
 }

 window.EVE_ETAPES={ETAPES,MAT,etapeDe,lire,ecrire,norm,info,suivre,appliquerA4,annonce};
})();
