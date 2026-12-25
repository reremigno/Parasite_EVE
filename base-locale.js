/* Parasite EVE · copie autonome (GitHub Pages ou dossier local).
   Remplace la base partagée de claude.ai par une base dans ce navigateur :
   la console du MJ et la fenêtre du vidéoprojecteur, ouvertes sur le même ordinateur, restent synchronisées. */
(function(){
 window.__LOCAL=true;
 const CLE='parasite-eve-base', canal=('BroadcastChannel' in window)?new BroadcastChannel('parasite-eve'):null;
 let D=null; const L={};
 const lire=()=>{try{return JSON.parse(localStorage.getItem(CLE)||'null');}catch(e){return null;}};
 const ecrire=()=>{try{localStorage.setItem(CLE,JSON.stringify(D));}catch(e){console.warn('Sauvegarde locale impossible',e);}};
 const cp=o=>o===undefined?undefined:JSON.parse(JSON.stringify(o));
 // données embarquées (data/donnees.js) : la console s'ouvre aussi d'un double-clic, sans serveur ni connexion
 const DON=window.EVE_DONNEES||{}, fetch0=window.fetch?window.fetch.bind(window):null;
 const cle=u=>{try{const p=new URL(u,location.href).pathname;const m=p.match(/(data\/[^/]+\.json|seed\/[^/]+\.json)$/);return m?'./'+m[1]:null;}catch(e){return null;}};
 window.fetch=(u,o)=>{const k=typeof u==='string'?cle(u):null;if(k&&DON[k]!==undefined)return Promise.resolve(new Response(JSON.stringify(DON[k]),{status:200,headers:{'Content-Type':'application/json'}}));return fetch0?fetch0(u,o):Promise.reject(new Error('hors ligne'));};
 window.__EVE_BASE_OK=()=>complete(D);
 // la campagne est toujours complète : si le navigateur n'a rien (ou une base incomplète), on repart des données embarquées
 const complete=d=>!!(d&&d['mj/meta']&&d['mj/ch1']&&d['mj/visages']);
 const pret=(async()=>{D=lire();
  if(!complete(D)){let B=DON['./data/base.json'];
   if(!B&&fetch0){try{B=await (await fetch0('./data/base.json',{cache:'no-store'})).json();}catch(e){}}
   if(B){D=Object.assign(cp(B),D||{});ecrire();}
   else D=D||{};}
  else{// nouvelle version : ajouter les documents et les fiches qui manquent (chapitres suivants), sans toucher à la partie en cours
   const B=DON['./data/base.json'];if(B){let n=0;Object.keys(B).forEach(k=>{if(D[k]===undefined){D[k]=cp(B[k]);n++;}});
    ['mj/visages','mj/puissances','mj/lieux','mj/images'].forEach(k=>{const a=(D[k]||{}).items,b=(B[k]||{}).items;if(a&&b)Object.keys(b).forEach(i=>{if(a[i]===undefined){a[i]=cp(b[i]);n++;}});});
    // mises à jour ponctuelles, appliquées une seule fois (portraits refaits, nouvelles éditions des livres)
    const MAJ={'kumo-1225':()=>{const a=((D['mj/visages']||{}).items||{}).kumo,b=((B['mj/visages']||{}).items||{}).kumo;if(a&&b)a.image=b.image;},
      'portraits-1215':()=>{const a=(D['mj/visages']||{}).items,b=(B['mj/visages']||{}).items;
      if(a&&b)['bohr','helga','suture','hiroshi','gino','doyle','grigori'].forEach(i=>{if(a[i]&&b[i]&&b[i].image)a[i].image=b[i].image;});
      ['mj/ch1','mj/ch2'].forEach(k=>{if(D[k]&&B[k]&&B[k].pdf)D[k].pdf=B[k].pdf;});},
      'doyle-1215':()=>{const a=(D['mj/visages']||{}).items,b=(B['mj/visages']||{}).items;if(a&&b&&a.doyle&&b.doyle)a.doyle.image=b.doyle.image;
      if(D['mj/ch2']&&B['mj/ch2'])D['mj/ch2'].pdf=B['mj/ch2'].pdf;},
      'couleurs-1215c':()=>{['mj/ch1','mj/ch2'].forEach(k=>{if(D[k]&&B[k]&&B[k].pdf)D[k].pdf=B[k].pdf;});},
      'titre-ch2':()=>{if(D['mj/ch2']&&B['mj/ch2']){D['mj/ch2'].titre=B['mj/ch2'].titre;D['mj/ch2'].pdf=B['mj/ch2'].pdf;}
        const e=D['public/etat'];if(e&&e.chapitre==='ch2')e.chapitreTitre='Chapitre II · '+B['mj/ch2'].titre;},
      'couverture-ch2b':()=>{const a=(D['mj/images']||{}).items,b=(B['mj/images']||{}).items,k='scenes/ch2-couverture';
        if(a&&b&&a[k]&&b[k]){a[k].url=b[k].url;a[k].legende=b[k].legende;}if(D['mj/ch2']&&B['mj/ch2'])D['mj/ch2'].pdf=B['mj/ch2'].pdf;},
      'phase-3':()=>{const a=(D['mj/lieux']||{}).items;if(a&&a.pearl)a.pearl.chs=['ch1','ch2','ch3'];},
      'lieux-par-livre':()=>{const a=(D['mj/lieux']||{}).items;if(!a)return;['lovelace','pearl'].forEach(k=>{if(a[k])a[k].chs=['ch1','ch2'];});['arcologie-evo','mont-rainier'].forEach(k=>{if(a[k])a[k].ch='tous';});},
      'images-1216':()=>{const L=(D['mj/lieux']||{}).items,BL=(B['mj/lieux']||{}).items,I=(D['mj/images']||{}).items,BI=(B['mj/images']||{}).items,V=(D['mj/visages']||{}).items,BV=(B['mj/visages']||{}).items;
        if(L&&BL)['soy-joy','clinique'].forEach(k=>{if(L[k]&&BL[k])L[k].image=BL[k].image;});
        if(I&&BI)['lieux/soy-joy','lieux/clinique-suture'].forEach(k=>{if(I[k]&&BI[k])I[k].url=BI[k].url;});
        if(V&&BV&&V.suture&&BV.suture)V.suture.image=BV.suture.image;
        if(D['mj/ch1']&&B['mj/ch1'])D['mj/ch1'].pdf=B['mj/ch1'].pdf;},
      'marche-1216':()=>{const L=(D['mj/lieux']||{}).items,BL=(B['mj/lieux']||{}).items,I=(D['mj/images']||{}).items,BI=(B['mj/images']||{}).items;
        if(L&&BL&&L.marche&&BL.marche)L.marche.image=BL.marche.image;const k='lieux/marche-des-cendres';if(I&&BI&&I[k]&&BI[k])I[k].url=BI[k].url;
        if(D['mj/ch1']&&B['mj/ch1'])D['mj/ch1'].pdf=B['mj/ch1'].pdf;},
      'arcologie-1216b':()=>{const L=(D['mj/lieux']||{}).items,BL=(B['mj/lieux']||{}).items,I=(D['mj/images']||{}).items,BI=(B['mj/images']||{}).items,k='lieux/arcologie-evo';
        if(L&&BL&&L['arcologie-evo']&&BL['arcologie-evo'])L['arcologie-evo'].image=BL['arcologie-evo'].image;if(I&&BI&&I[k]&&BI[k])I[k].url=BI[k].url;
        if(D['mj/ch1']&&B['mj/ch1'])D['mj/ch1'].pdf=B['mj/ch1'].pdf;},
      'ines-givre-1216':()=>{if(D['equipe/ines']&&B['equipe/ines'])D['equipe/ines'].image=B['equipe/ines'].image;},
      'equipe-1216b':()=>{['ines','sasha','kofi','malik'].forEach(i=>{const a=D['equipe/'+i],b=B['equipe/'+i];if(a&&b){a.image=b.image;a.atout=b.atout;}});},
      'sasha-1216c':()=>{const a=D['equipe/sasha'],b=B['equipe/sasha'];if(a&&b)a.image=b.image;},
      'livre2-1224':()=>{if(D['mj/ch2']&&B['mj/ch2'])D['mj/ch2'].pdf=B['mj/ch2'].pdf;},
      'images-1225':()=>{[["mj/ch4-s1", "images"], ["mj/ch5-s5", "dev"], ["mj/ch5-s6", "alire"], ["mj/ch5-s7", "images"], ["mj/ch6-s3", "alire"], ["mj/ch6-s5", "alire"], ["mj/ch6-s5", "images"], ["mj/ch6-s7", "alire"], ["mj/ch6-s7", "dev"], ["mj/ch6-s7", "images"], ["mj/ch6-s7", "secrets"], ["mj/ch6-s8", "alire"], ["mj/ch6-s8", "images"], ["mj/ch6-s9", "alire"], ["mj/ch6-s9", "images"], ["mj/ch6-epilogue", "alire"]].forEach(([k,f])=>{if(D[k]&&B[k])D[k][f]=B[k][f];});['mj/ch4','mj/ch5','mj/ch6'].forEach(k=>{if(D[k]&&B[k])D[k].pdf=B[k].pdf;});const I=D['mj/images'],J=B['mj/images'];if(I&&I.items&&J)Object.keys(J.items).forEach(i=>{if(!I.items[i]&&/^scenes\/ch[456]/.test(i))I.items[i]=J.items[i];});const v=(D['mj/visages']||{}).items,w=(B['mj/visages']||{}).items;if(v&&w)['noor','aliocha','krug'].forEach(i=>{if(v[i]&&w[i])['fiche','legende','image'].forEach(f=>v[i][f]=w[i][f]);});},
      'charlie-1225':()=>{[["mj/ch6-s3", "alire"], ["mj/ch6-s4", "alire"], ["mj/ch6-s5", "alire"], ["mj/ch6-s5", "dev"], ["mj/ch6-s5", "transmissions"], ["mj/ch6-s5", "visages"], ["mj/ch6-s7", "dev"], ["mj/ch6-s8", "dev"], ["mj/ch6-s9", "dev"], ["mj/ch6-epilogue", "alire"], ["mj/ch6-epilogue", "dev"], ["mj/ch6-correctifs", "version"], ["mj/ch5-prologue", "dev"]].forEach(([k,f])=>{if(D[k]&&B[k])D[k][f]=B[k][f];});['mj/ch5','mj/ch6'].forEach(k=>{if(D[k]&&B[k])D[k].pdf=B[k].pdf;});[['mj/visages','noor'],['mj/images','scenes/ch6-charlie']].forEach(([k,i])=>{if(D[k]&&D[k].items&&!D[k].items[i])D[k].items[i]=B[k].items[i];});},
      'doyle-1224':()=>{Object.keys(D).forEach(k=>{const s=JSON.stringify(D[k]);if(s&&s.includes('Marcus Doyle'))D[k]=JSON.parse(s.split('Marcus Doyle').join('Declan Doyle'));});if(D['mj/ch2']&&B['mj/ch2'])D['mj/ch2'].pdf=B['mj/ch2'].pdf;},
      'relecture-1224':()=>{["mj/ch5-s2", "mj/ch5-s3", "mj/ch5-s5", "mj/ch5-s9", "mj/ch6", "mj/ch6-correctifs", "mj/ch6-prologue", "mj/ch6-s1", "mj/ch6-s4", "mj/ch6-s5", "mj/ch6-s6", "mj/ch6-s7", "mj/ch6-s8", "mj/ch6-s9"].forEach(k=>{if(D[k]&&B[k]){if(B[k].dev)D[k].dev=B[k].dev;if(B[k].conseils)D[k].conseils=B[k].conseils;}});['mj/ch2','mj/ch3','mj/ch5','mj/ch6'].forEach(k=>{if(D[k]&&B[k])D[k].pdf=B[k].pdf;});const v=(D['mj/visages']||{}).items,w=(B['mj/visages']||{}).items;if(v&&w&&v.tick&&w.tick)v.tick.fiche=w.tick.fiche;},
      'phase-6':()=>{const it=k=>[(D[k]||{}).items||{},(B[k]||{}).items||{}];let [d,b]=it('mj/lieux');['pearl','atelier','underground','marche','sepulture'].forEach(k=>{if(d[k]&&b[k])d[k].chs=b[k].chs;});[d,b]=it('mj/visages');['tessaly','thorne'].forEach(k=>{if(d[k]&&b[k])d[k].fiche=b[k].fiche;});},
      'phase-5':()=>{const it=k=>[(D[k]||{}).items||{},(B[k]||{}).items||{}];let [d,b]=it('mj/lieux');['pearl','atelier','sepulture','underground','fort-lewis'].forEach(k=>{if(d[k]&&b[k])d[k].chs=b[k].chs;});if(d['fort-lewis']&&b['fort-lewis'])d['fort-lewis'].lore=b['fort-lewis'].lore;[d,b]=it('mj/puissances');['ares','vory'].forEach(k=>{if(d[k]&&b[k])d[k].lore=b[k].lore;});},
      'phase-4':()=>{const L=(D['mj/lieux']||{}).items,I=(D['mj/images']||{}).items,BI=(B['mj/images']||{}).items;if(L&&L.pearl)L.pearl.chs=B["mj/lieux"].items.pearl.chs;if(L&&L['domaine-tanaka'])L['domaine-tanaka'].chs=['ch2','ch4'];const k='lieux/arcologie-jour';if(I&&BI&&I[k]&&BI[k])I[k].legende=BI[k].legende;if(D['mj/ch3']&&B['mj/ch3'])D['mj/ch3'].pdf=B['mj/ch3'].pdf;},
      'livre3-1224':()=>{if(D['mj/ch3']&&B['mj/ch3'])D['mj/ch3'].pdf=B['mj/ch3'].pdf;}};
    const fait=D['mj/_maj']=D['mj/_maj']||{items:{}};
    Object.keys(MAJ).forEach(k=>{if(!fait.items[k]){MAJ[k]();fait.items[k]=1;n++;}});
    if(n)ecrire();}}})();
 const prevenir=(p,loin)=>{Object.keys(L).forEach(k=>{if(k===p||p.startsWith(k+'/'))L[k].forEach(f=>f());});if(!loin&&canal)canal.postMessage(p);if(!loin&&window.ENVOYER_DIRECT)ENVOYER_DIRECT();};
 if(canal)canal.onmessage=e=>{D=lire()||D;prevenir(e.data,true);};
 window.addEventListener('storage',e=>{if(e.key===CLE){D=lire()||D;Object.values(L).forEach(a=>a.forEach(f=>f()));}});
 const snap=p=>({id:p.split('/').pop(),exists:D[p]!==undefined,data:()=>cp(D[p]),metadata:{fromCache:false}});
 const ecoute=(p,f)=>{(L[p]=L[p]||[]).push(f);pret.then(()=>setTimeout(f,0));return()=>{L[p]=L[p].filter(x=>x!==f);};};
 const doc=p=>({
  get:async()=>{await pret;if(p.startsWith('acces/')&&window.DOSSIER_ARRIVE)await DOSSIER_ARRIVE();return snap(p);},
  set:async d=>{await pret;D[p]=cp(d);ecrire();setTimeout(()=>prevenir(p),0);},
  update:async d=>{await pret;D[p]=Object.assign(D[p]||{},cp(d));ecrire();setTimeout(()=>prevenir(p),0);},
  delete:async()=>{await pret;delete D[p];ecrire();setTimeout(()=>prevenir(p),0);},
  onSnapshot:(cb,err)=>ecoute(p,()=>cb(snap(p)))});
 const coll=(c,tri)=>({
  doc:id=>doc(c+'/'+id),
  orderBy:ch=>coll(c,ch),
  get:async()=>{await pret;return liste(c,tri);},
  onSnapshot:(cb,err)=>ecoute(c,()=>cb(liste(c,tri)))});
 const liste=(c,tri)=>{let ks=Object.keys(D).filter(k=>k.startsWith(c+'/')&&k.split('/').length===c.split('/').length+1);
  let docs=ks.map(k=>({id:k.slice(c.length+1),data:()=>cp(D[k])}));
  if(tri)docs.sort((a,b)=>String((a.data()||{})[tri]).localeCompare(String((b.data()||{})[tri]),'fr',{numeric:true}));
  return {docs,size:docs.length,empty:!docs.length};};
 const db={doc,collection:c=>coll(c)};
 const user={isOwner:async()=>true};
 // ---- direct (relais-direct.js) : la console du MJ envoie ce qui est public et le secret de chaque Agent, les téléphones suivent
 if(window.DIRECT&&DIRECT.possible()){
  DIRECT.nom='parasite-eve';
  const PUBLIC=k=>/^(public|carnet|equipe)\//.test(k), tous=()=>Object.values(L).forEach(a=>a.forEach(f=>f()));
  const cote=/^#(runners|fiche|maj)/.test(location.hash)||/(fiche|sr5-\w+|sr6-\w+|anarchy-\w+)\.html$/.test(location.pathname);
  let arrive;const attente=new Promise(ok=>{arrive=ok;setTimeout(ok,8000);});
  if(cote){
   window.DIRECT_JOUEUR=!!DIRECT.telephone({
    liaison:b=>{window.LIAISON=b;window.dispatchEvent(new Event('liaison'));},
    table:o=>pret.then(()=>{window.TABLE_RECUE=true;window.dispatchEvent(new Event('liaison'));Object.keys(D).filter(PUBLIC).forEach(k=>delete D[k]);Object.assign(D,o);tous();}),
    dossier:d=>pret.then(()=>{D['acces/'+d.cle+'/f/secret']={agent:d.agent,secret:d.secret};arrive();tous();})});
   if(DIRECT_JOUEUR)window.DOSSIER_ARRIVE=()=>attente;
   // sans le direct : le secret d’origine de chaque Agent, ouvert par la clé de son QR personnel
   else pret.then(()=>Object.entries((D['mj/equipe']||{}).items||{}).forEach(([id,m])=>{if(m&&m.cle)D['acces/'+m.cle+'/f/secret']={agent:id,secret:m.secret};}));
  }else pret.then(()=>{
   const ids=()=>Object.keys(D).filter(k=>/^equipe\//.test(k)).map(k=>k.slice(7));
   window.TABLE=DIRECT.table(ids());
   window.ENVOYER_DIRECT=()=>{
    const o=Object.fromEntries(Object.entries(D).filter(([k])=>PUBLIC(k))),M=(D['mj/equipe']||{}).items||{},I=ids();TABLE.ajouter(I);
    o['public/etat']={...o['public/etat'],etapes:window.EVE_ETAPES?EVE_ETAPES.lire():''};
    TABLE.envoyer(o,Object.fromEntries(I.filter(id=>M[id]).map(id=>[id,{agent:id,cle:M[id].cle,secret:M[id].secret}])));};
   const poser=()=>{const q=document.getElementById('bqr');if(!q)return;const b=DIRECT.bouton(TABLE,ENVOYER_DIRECT,()=>{window.dispatchEvent(new Event('hashchange'));q.click();if(window.REPROJETER)REPROJETER();});b.className='btn mx';b.id='bdirect';q.after(b);};
   document.readyState==='loading'?document.addEventListener('DOMContentLoaded',poser):poser();});
 }
 window.claude={use:async n=>n==='db'?db:n==='user'?user:null};
 window.reinitialiserBaseLocale=()=>{localStorage.removeItem(CLE);location.reload();};
})();
