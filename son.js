/* Parasite EVE · le son : ambiances des scènes et génériques. Rien ici ne part chez les Agents, tout sort de l’ordinateur du MJ.
   Ordre de recherche : fichier chargé par le MJ, musique/<numéro>.mp3, musique/<nom d’origine>.mp3, puis ambiance voisine. */
(()=>{'use strict';
const PISTES={'Neo Noir':'518_Neo_Noir','Ghost in the Machine':'535_Ghost_in_the_Machine','Docks Noir':'494_Docks_Noir','Mega City Slums':'330_Mega_City_Slums','Cyberpunk Bar':'181_Cyberpunk_Bar','Den of Iniquity':'372_Den_of_Iniquity','Steel Foundry':'403_Steel_Foundry','Boiler Room':'479_Boiler_Room','Mainframe':'417_Mainframe','Whispering Caverns':'400_Whispering_Caverns','Bleakwater Docks':'292_Bleakwater_Docks'};
/* Pistes trop récentes pour la bibliothèque libre d’où viennent nos fichiers : une ambiance voisine joue à leur place tant que l’originale n’est pas là. */
const VOISINE={'Neo Noir':[30,'Los Vangeles 3030'],'Ghost in the Machine':[283,'Pattern Recognition'],'Docks Noir':[75,'Docks District'],'Mega City Slums':[179,'Cyberpunk City'],'Den of Iniquity':[211,'Thieves’ Guild'],'Steel Foundry':[52,'Warehouse 13'],'Boiler Room':[106,'Lunar Outpost'],'Mainframe':[1,'The Inner Core'],'Whispering Caverns':[170,'The Underdark']};
const USAGE={'Neo Noir':'la ville la nuit, une enquête','Ghost in the Machine':'EVE parle, la Matrice','Docks Noir':'les docks, un rendez-vous','Mega City Slums':'les bas-fonds','Cyberpunk Bar':'un bar','Den of Iniquity':'un club, des affaires louches','Steel Foundry':'une usine','Boiler Room':'une chaufferie, des machines','Mainframe':'une salle de serveurs','Whispering Caverns':'les Profondeurs','Bleakwater Docks':'un port désert'};
const GEN={pe:{n:'Parasite Eve',quand:'ouverture',yt:'racmy7Y9P4M'},ob:{n:'Obey',quand:'fin de session',yt:'AolstL1_MhE'}};
const ARTEFACT=!window.__LOCAL&&!!(window.claude&&window.claude.use);          // sur claude.ai, ni YouTube ni site extérieur : fichiers du MJ
const lire=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}},garder=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const P=Object.assign({vol:.5,auto:false},lire('eve-musique',{}));let AMB=null,CHANT=null,F={},avis='',derniere='';
const h=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ---------- fichiers du MJ, gardés dans ce navigateur ---------- */
const base=()=>new Promise((o,n)=>{const r=indexedDB.open('eve-musique',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>o(r.result);r.onerror=n;});
const magasin=async(f,mode)=>{const b=await base();return new Promise((o,n)=>{const r=f(b.transaction('f',mode||'readonly').objectStore('f'));r.onsuccess=()=>o(r.result);r.onerror=n;});};
(async()=>{try{for(const k of await magasin(s=>s.getAllKeys()))F[k]=await magasin(s=>s.get(k));peindre();}catch(e){}})();
/* ---------- fondus et ambiances ---------- */
const fondu=(a,cible,ms,fin)=>{clearInterval(a.fx);const d=a.volume,t0=Date.now();a.fx=setInterval(()=>{const k=Math.min(1,(Date.now()-t0)/ms);a.volume=Math.max(0,Math.min(1,d+(cible-d)*k));if(k===1){clearInterval(a.fx);fin&&fin();}},60);};
function sources(n){const p=PISTES[n],v=VOISINE[n],s=[];if(F['a:'+n])s.push([URL.createObjectURL(F['a:'+n])]);if(p){const k=parseInt(p,10);if(!v||!ARTEFACT)s.push(['./musique/'+k+'.mp3'],['./musique/'+p+'.mp3']);}if(v)s.push(['./musique/'+v[0]+'.mp3',v[1]]);return s;}
function jouer(n){
 if(AMB&&AMB.n===n)return arreter();avis='';derniere=n;couper(1000);const vieux=AMB;AMB=null;if(vieux)fondu(vieux.a,0,2500,()=>{vieux.a.pause();vieux.a.removeAttribute('src');});
 const a=new Audio(),S=sources(n);a.loop=true;a.volume=0;AMB={n,a};let i=-1;
 const essai=()=>{if(!AMB||AMB.a!==a)return;if(++i>=S.length){AMB=null;avis='« '+n+' » ne répond pas ici. Ouvrez-la sur Tabletop Audio, ou chargez votre fichier dans Supervision, « Pendant la partie ».';return peindre();}
  const k=i;a.src=S[i][0];AMB.v=S[i][1];a.play().then(()=>{peindre();fondu(a,P.vol,3000);},e=>{if(k!==i||!AMB||AMB.a!==a)return;if(e.name==='NotAllowedError'){AMB=null;avis='Le navigateur attend un clic : relancez l’ambiance.';peindre();}else if(e.name!=='AbortError')essai();});};
 essai();peindre();}
function arreter(ms){if(AMB){const s=AMB;AMB=null;fondu(s.a,0,ms||2000,()=>s.a.pause());}peindre();}
function volume(v){P.vol=v;garder('eve-musique',P);if(AMB){clearInterval(AMB.a.fx);AMB.a.volume=v;}if(CHANT)CHANT.vol(v);}
/* ---------- génériques : fichier du MJ, sinon YouTube ---------- */
function chanter(k){
 if(CHANT&&CHANT.k===k)return couper();avis='';arreter(800);couper(0);const G=GEN[k];
 if(F['g:'+k]){const u=URL.createObjectURL(F['g:'+k]),a=new Audio(u);a.volume=0;CHANT={k,vol:v=>{clearInterval(a.fx);a.volume=v;},fin:ms=>fondu(a,0,ms,()=>{a.pause();URL.revokeObjectURL(u);})};a.play().then(()=>fondu(a,P.vol,700),()=>{CHANT=null;avis='Ce fichier ne se lit pas.';peindre();});a.onended=()=>{CHANT=null;peindre();};return peindre();}
 if(ARTEFACT){avis='Sur claude.ai, YouTube ne peut pas s’ouvrir dans la console. Chargez votre fichier une fois, ou utilisez la version GitHub.';return peindre();}
 const b=boite();b.hidden=false;b.innerHTML=`<div class="sonpoi"><span>Générique · ${G.n}</span><button class="xclose" data-soncoupe aria-label="Couper le générique et fermer (Échap)" title="Couper et fermer (Échap)">✕</button></div><iframe title="${G.n}, Bring Me The Horizon, YouTube" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/${G.yt}?autoplay=1&enablejsapi=1&rel=0&playsinline=1${/^http/.test(location.protocol)?'&origin='+encodeURIComponent(location.origin):''}"></iframe>`;placer();
 const f=b.querySelector('iframe'),dit=m=>f.contentWindow&&f.contentWindow.postMessage(JSON.stringify(m),'*'),vol=v=>dit({event:'command',func:'setVolume',args:[Math.round(v*100)]});
 f.onload=()=>{dit({event:'listening',id:1});setTimeout(()=>vol(P.vol),800);};
 CHANT={k,vol,fin:ms=>{let n=10;const fini=()=>{b.innerHTML='';b.hidden=true;};if(!ms)return fini();const t=setInterval(()=>{vol(P.vol*--n/10);if(n<=0){clearInterval(t);if(!CHANT)fini();}},Math.max(20,ms/10));}};peindre();}
function couper(ms){if(CHANT){const c=CHANT;CHANT=null;c.fin(ms===undefined?3000:ms);}peindre();}
addEventListener('message',e=>{if(!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin))return;try{const d=JSON.parse(e.data);if(d.event==='onError'){const k=CHANT&&CHANT.k;couper(0);avis='YouTube refuse de jouer ce morceau ici. Chargez votre fichier, ou ouvrez-le sur YouTube.';peindre();}else if(d.event==='infoDelivery'&&d.info&&d.info.playerState===0)couper(0);}catch(x){}});
/* ---------- fenêtre du générique, à déplacer par son bandeau ---------- */
function boite(){let b=document.getElementById('sonyt');if(!b){b=document.createElement('div');b.id='sonyt';b.hidden=true;document.body.appendChild(b);let d=null;
 b.addEventListener('pointerdown',e=>{if(!e.target.closest('.sonpoi')||e.target.closest('button'))return;const q=b.getBoundingClientRect();d=[e.clientX-q.left,e.clientY-q.top];b.setPointerCapture(e.pointerId);b.classList.add('glisse');e.preventDefault();});
 b.addEventListener('pointermove',e=>{if(d)placer(e.clientX-d[0],e.clientY-d[1]);});
 for(const k of['pointerup','pointercancel'])b.addEventListener(k,()=>{if(d){d=null;b.classList.remove('glisse');garder('eve-musique',P);}});}return b;}
function placer(x,y){const b=boite();if(x==null){if(!P.place)return;[x,y]=P.place;}x=Math.max(4,Math.min(x,innerWidth-b.offsetWidth-4));y=Math.max(4,Math.min(y,innerHeight-b.offsetHeight-4));Object.assign(b.style,{left:x+'px',top:y+'px',right:'auto',bottom:'auto'});P.place=[x,y];}
addEventListener('resize',()=>{const b=document.getElementById('sonyt');if(b&&!b.hidden)placer();});
/* ---------- boutons ---------- */
const note=(a,sous)=>{if(!a||!a.titre)return '';const on=AMB&&AMB.n===a.titre;return `<button class="btn sonb${on?' on':''}" data-sonamb="${h(a.titre)}" aria-pressed="${!!on}">♪ ${on?'Arrêter':h(a.titre)}<small>${on?h(AMB.v||a.titre):sous||'ambiance de la scène'}</small></button>`;};
const gen=k=>{const on=CHANT&&CHANT.k===k;return `<button class="btn sonb${on?' on':''}" data-songen="${k}" aria-pressed="${!!on}">♪ ${on?'Couper':GEN[k].n}<small>${on?'fondu en douceur':'générique, '+GEN[k].quand}</small></button>`;};
const charger=(k,t)=>`<label class="btn petit">${F[k]?'Changer de fichier':t}<input type="file" accept="audio/*" data-sonfic="${h(k)}" hidden></label>${F[k]?`<button class="lienmini" data-sonote="${h(k)}">retirer</button>`:''}`;
let scene=null;
function panneau(a){scene=a;const el=document.getElementById('sonpan');if(el){const ouv=el.querySelector('details'),o=ouv&&ouv.open,foc=document.activeElement&&document.activeElement.id==='sonvol';
 el.innerHTML=`<div class="rt">AMBIANCE</div><div class="sonl">${a?note(a):'<span>Pas d’ambiance pour cette scène.</span>'}${a&&a.url?`<a href="${h(a.url)}" target="_blank" rel="noopener">page de la piste ↗</a>`:''}</div>
 <label class="sonv"><span>Volume</span><input id="sonvol" type="range" min="0" max="1" step=".02" value="${P.vol}"></label>
 <label class="sonc"><input type="checkbox" id="sonauto"${P.auto?' checked':''}> L’ambiance suit la scène choisie</label>${avis?`<p class="sonav" role="status">${h(avis)}</p>`:''}
 <details${o?' open':''}><summary>Toutes les ambiances</summary><p class="aide">Deux pistes sont les originales ; les neuf autres sont des ambiances voisines. Pour mettre les originales, téléchargez-les sur Tabletop Audio et chargez-les ensemble, sans les renommer.</p><label class="btn petit sonlot">Charger plusieurs pistes<input type="file" accept="audio/*" multiple data-sonlot hidden></label>${Object.keys(PISTES).map(n=>`<div class="sonr">${note({titre:n},USAGE[n])}${charger('a:'+n,'Mon fichier')}${VOISINE[n]&&!F['a:'+n]?`<small class="sonvo">joue « ${VOISINE[n][1]} » en attendant l’originale</small>`:''}</div>`).join('')}</details>
 <div class="rt" style="margin-top:14px">GÉNÉRIQUES</div>${Object.keys(GEN).map(k=>`<div class="sonl">${gen(k)}${charger('g:'+k,'Charger mon fichier')}<a href="https://www.youtube.com/watch?v=${GEN[k].yt}" target="_blank" rel="noopener">YouTube ↗</a></div>`).join('')}
 <p class="aide">« Parasite Eve » pendant que les joueurs s’installent, juste avant le récit d’ouverture. « Obey » au générique de fin. ${ARTEFACT?'Ici, chargez vos deux fichiers une fois : ils restent dans ce navigateur.':'Le clip s’ouvre dans une petite fenêtre à déplacer par son bandeau. Votre propre fichier évite la publicité ; il reste dans ce navigateur.'}</p>
 <p class="aide">Ambiances de <a href="https://tabletopaudio.com/" target="_blank" rel="noopener">Tabletop Audio</a>, licence <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/deed.fr" target="_blank" rel="noopener">CC BY-NC-ND 4.0</a>, sans modification autre que le format. Le son sort de cet ordinateur, jamais des téléphones.</p>`;if(foc)document.getElementById('sonvol').focus();}
 const m=document.getElementById('sonmini');if(m)m.innerHTML=(a||AMB||CHANT)?(CHANT?gen(CHANT.k):AMB?note({titre:AMB.n}):note(a)):'';}
/* la console redessine ses onglets : on repeint seulement les boutons déjà posés */
function peindre(){panneau(scene);document.querySelectorAll('.pilmus[data-sonp]').forEach(p=>{const v=p.dataset.sonp;p.innerHTML=(GEN[v]?gen(v):note({titre:v}))+(avis&&(v===derniere||GEN[v])?` <small role="status">${h(avis)}</small>`:'');});}
document.addEventListener('click',e=>{const q=s=>e.target.closest&&e.target.closest(s);let b;if((b=q('[data-sonamb]')))jouer(b.dataset.sonamb);else if((b=q('[data-songen]')))chanter(b.dataset.songen);else if(q('[data-soncoupe]'))couper(900);else if((b=q('[data-sonote]'))){const k=b.dataset.sonote;magasin(s=>s.delete(k),'readwrite').catch(()=>{});delete F[k];peindre();}});
document.addEventListener('input',e=>{if(e.target.id==='sonvol')volume(+e.target.value);});
const nu=x=>x.toLowerCase().replace(/[^a-z]/g,'');
function lot(L){const ok=[],non=[];for(const f of L){const n=Object.keys(PISTES).find(n=>nu(f.name).includes(nu(n))||new RegExp('^'+parseInt(PISTES[n],10)+'(\\D|$)').test(f.name));if(!n){non.push(f.name);continue;}F['a:'+n]=f;ok.push(n);magasin(s=>s.put(f,'a:'+n),'readwrite').catch(()=>{avis='Ce navigateur ne garde pas les fichiers : il faudra les recharger la prochaine fois.';peindre();});}
 avis=ok.length+' piste'+(ok.length>1?'s':'')+' en place.'+(non.length?' Non reconnu : '+non.join(', ')+'.':'');peindre();}
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&'sonlot' in t.dataset&&t.files.length)return lot([...t.files]);if(t.id==='sonauto'){P.auto=t.checked;garder('eve-musique',P);}if(t.dataset&&t.dataset.sonfic&&t.files[0]){const k=t.dataset.sonfic,f=t.files[0];F[k]=f;avis='';magasin(s=>s.put(f,k),'readwrite').catch(()=>{avis='Ce navigateur ne garde pas le fichier : il faudra le recharger la prochaine fois.';peindre();});peindre();}});
window.SON={panneau,note,gen,suivre:a=>{if(P.auto&&a&&a.titre&&(!AMB||AMB.n!==a.titre)&&!CHANT)jouer(a.titre);},etat:()=>({amb:AMB&&AMB.n,v:AMB&&AMB.v,t:AMB&&AMB.a.currentTime,src:AMB&&AMB.a.currentSrc,chant:CHANT&&CHANT.k,avis})};
})();
