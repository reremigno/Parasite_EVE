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
 const pret=(async()=>{D=lire();if(!D){const r=await fetch('./data/base.json');D=await r.json();ecrire();}})();
 const prevenir=(p,loin)=>{Object.keys(L).forEach(k=>{if(k===p||p.startsWith(k+'/'))L[k].forEach(f=>f());});if(!loin&&canal)canal.postMessage(p);};
 if(canal)canal.onmessage=e=>{D=lire()||D;prevenir(e.data,true);};
 window.addEventListener('storage',e=>{if(e.key===CLE){D=lire()||D;Object.values(L).forEach(a=>a.forEach(f=>f()));}});
 const snap=p=>({id:p.split('/').pop(),exists:D[p]!==undefined,data:()=>cp(D[p]),metadata:{fromCache:false}});
 const ecoute=(p,f)=>{(L[p]=L[p]||[]).push(f);pret.then(()=>setTimeout(f,0));return()=>{L[p]=L[p].filter(x=>x!==f);};};
 const doc=p=>({
  get:async()=>{await pret;return snap(p);},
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
 window.claude={use:async n=>n==='db'?db:n==='user'?user:null};
 window.reinitialiserBaseLocale=()=>{localStorage.removeItem(CLE);location.reload();};
})();
