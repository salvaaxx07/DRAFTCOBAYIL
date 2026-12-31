{
// ================= utilidades =================
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const low=s=>String(s||'').trim().toLowerCase();
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const fmtT=t=>t?new Date(t).toLocaleString('es-ES',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'';
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);

const POS=[['POR','Portero'],['DFC','Defensa'],['CARR','Carrilero'],['MCD','Pivote'],['MV','Mediocentro'],['DC','Delantero']];
const CODES=POS.map(p=>p[0]);
const GNAME={POR:'Porteros',DFC:'Defensas',CARR:'Carrileros',MCD:'Pivotes',MV:'Mediocentros',DC:'Delanteros',LIBRE:'Libre'};
const PNAME=Object.fromEntries(POS);
const PCOL={POR:'#e0731a',DFC:'#2f6fd8',CARR:'#0f8f86',MCD:'#7a3fc9',MV:'#1f7a3a',DC:'#c2185b'};
const chip=(c,sec)=>c?`<span class="pos c ${esc(c)}${sec?' sec':''}">${esc(c)}${sec?' (2a)':''}</span>`:'';
const TC=[['#ffd23f','#1a1214'],['#111111','#fff'],['#2f6fd8','#fff'],['#f6f8f2','#0b1f17'],['#8b46d6','#fff'],['#14a39a','#0b1f17'],['#f08a24','#0b1f17'],['#d9407f','#fff']];
// Rangos: salen del nivel, salvo que un admin ponga uno a mano (S.tiers). Cobaya Master es único y solo se da a mano
const DIVS=[[Infinity,'Cobaya Master','r3'],[1100,'Cobaya Plus','r2'],[1001,'Cobaya','r1'],[-1e9,'Cobayita','r0']];
const divOf=r=>DIVS.find(d=>r>=d[0]);
const tierOf=ea=>DIVS[3-S.tiers?.['k'+low(ea)]]||divOf(rankOf(ea)?.r??1000);
const FUR=[['#d98b3a','#fff'],['#2b2224','#fff'],['#f6efe7','#e0a15a'],['#8a5a3b','#f6efe7'],['#e9b26b','#fff'],['#5b4636','#f1d3a8']];
const furOf=s=>{let h=0;for(const c of String(s||''))h=(h*31+c.charCodeAt(0))>>>0;return FUR[h%FUR.length]};
// Cobaya con la camiseta del equipo (o de su posición) y el código en el pecho
const shirt=(txt,ci,label)=>{const [bg,fg]=ci==null?[PCOL[txt]||'#5e5053',txt==='POR'?'#1a1214':'#fff']:TC[ci%8];const [f,p]=furOf(String(label).split(',')[0]);const o='stroke="#1a1214" stroke-width="1.1"';
  return `<svg class="shirt" viewBox="0 0 40 40" role="img" aria-label="${esc(label)}"><path d="M5 40c0-8 6-13.5 15-13.5S35 32 35 40z" fill="${bg}" ${o}/><path d="M16 26.6l4 3.4 4-3.4" fill="none" stroke="#ffffffb3" stroke-width="1.2"/><ellipse cx="7.6" cy="12.2" rx="3.8" ry="2.7" transform="rotate(-30 7.6 12.2)" fill="${f}" ${o}/><ellipse cx="32.4" cy="12.2" rx="3.8" ry="2.7" transform="rotate(30 32.4 12.2)" fill="${f}" ${o}/><ellipse cx="7.9" cy="12.4" rx="1.9" ry="1.2" transform="rotate(-30 7.9 12.4)" fill="#e6a0aa"/><ellipse cx="32.1" cy="12.4" rx="1.9" ry="1.2" transform="rotate(30 32.1 12.4)" fill="#e6a0aa"/><ellipse cx="20" cy="17.6" rx="13.6" ry="10.2" fill="${f}" ${o}/><path d="M20 7.5c-1.9 2.6-2.8 5.4-2.8 8.6h5.6c0-3.2-.9-6-2.8-8.6z" fill="${p}"/><ellipse cx="20" cy="21.6" rx="6" ry="4.4" fill="${p}"/><circle cx="12.6" cy="16" r="2" fill="#1a1214"/><circle cx="27.4" cy="16" r="2" fill="#1a1214"/><circle cx="13.2" cy="15.4" r=".65" fill="#fff"/><circle cx="28" cy="15.4" r=".65" fill="#fff"/><path d="M18.6 19.2h2.8l-1.4 1.5z" fill="#e6788f" stroke="#1a1214" stroke-width=".5" stroke-linejoin="round"/><path d="M20 20.7v1.2M17.6 21.6q1.2 1.1 2.4.3q1.2.8 2.4-.3" fill="none" stroke="#1a1214" stroke-width=".7" stroke-linecap="round"/><rect x="19" y="22.1" width="2" height="2" rx=".4" fill="#fff" stroke="#1a1214" stroke-width=".5"/><path d="M13.5 21.2l-4 -.6M13.5 22.4l-3.8.6M26.5 21.2l4-.6M26.5 22.4l3.8.6" stroke="#1a121466" stroke-width=".5"/><text x="20" y="37.6" text-anchor="middle" font-family="'Big Shoulders Display',Impact,sans-serif" font-weight="900" font-size="${String(txt).length>3?7:8.5}" fill="${fg}">${esc(txt||'')}</text></svg>`};
const posSel=(cur,attrs)=>`<select ${attrs}>${POS.map(([c,n])=>`<option value="${c}"${c===cur?' selected':''}>${c}</option>`).join('')}</select>`;
const opts=(e,blank)=>e.innerHTML=(blank?'<option value="">Ninguna</option>':'<option value="">Elige posición</option>')+POS.map(([c,n])=>`<option value="${c}">${c} · ${n}</option>`).join('');
['p1','mP1'].forEach(i=>opts($(i)));['p2','mP2'].forEach(i=>opts($(i),1));

// ================= progreso por etapas =================
const steps={contenido:20,datos:35,'3d':15,animaciones:10,graficas:20};const doneSteps=new Set();
function progress(s){doneSteps.add(s);let v=0;doneSteps.forEach(k=>v+=steps[k]||0);v=Math.min(100,v);const p=$('prog');p.style.width=v+'%';p.setAttribute('aria-valuenow',v);if(v>=100||doneSteps.has('datos')&&doneSteps.size>=2)setTimeout(()=>p.dataset.done=1,900)}
progress('contenido');

// ================= estado =================
const DEF={open:false,phase:'signup',ed:'e1',edName:'Edición 1',when:'',twitch:'',discord:'',caps:[{name:'',club:'Equipo 1'},{name:'',club:'Equipo 2'}],rounds:Array(10).fill('LIBRE'),snake:true,secs:60,order:[],picks:[],turnAt:0};
let S=structuredClone(DEF),P={},M={},E={},SA={},VIS={},db=null,user=null,me=null,admin=false,demo=false,live=false,prevPicks=null;
let view3d=0,fPos='ALL',RANK=[],POSM={},CAPM={},rkTab='nivel',rkPos='POR',xiEd='';

// ================= turno =================
function turn(){const k=S.caps.length,n=S.picks.length,r=Math.floor(n/k);if(S.phase!=='draft'||r>=S.rounds.length)return null;let i=n%k;if(S.snake&&r%2)i=k-1-i;return{round:r,cap:S.order[i]??i,group:S.rounds[r]}}
const takenMap=()=>{const m={};S.picks.forEach(p=>m[p.pid]=p.cap);return m};
const capIdx=ea=>S.caps.findIndex(c=>low(c.name)&&low(c.name)===low(ea));
const elig=(p,t)=>!!t;
const plist=()=>Object.entries(P).map(([id,p])=>({id,...p})).sort((a,b)=>(a.at||0)-(b.at||0));
function roster(ci){const c=S.caps[ci]||{};const cp=Object.values(P).find(p=>low(p.ea)===low(c.name));const out=c.name?[{ea:c.name,pos:S.capPos?.[ci]||cp?.pos1||'MV',cap:true,ci}]:[];S.picks.forEach((p,i)=>{if(p.cap!==ci)return;const pl=P[p.pid];if(pl)out.push({ea:pl.ea,pos:p.pos||pl.pos1,round:p.round,i})});return out}
const club=ci=>S.caps[ci]?.club||'Equipo '+(ci+1);
const bans=()=>new Set(Object.values(SA).filter(s=>s.kind==='ban').map(s=>low(s.ea)));
const noshows=ea=>Object.values(SA).filter(s=>s.kind==='noshow'&&low(s.ea)===low(ea)).length;

// ================= cuadro =================
function winner(m,a,b){if(!m||m.ga==null)return null;return m.ga>m.gb?a:m.gb>m.ga?b:m.pen==='a'?a:m.pen==='b'?b:null}
function bracket(){
  const k=S.caps.length,stages=k>=8?['Cuartos','Semifinales','Final']:k>=4?['Semifinales','Final']:['Final'];
  let cur=[...Array(k).keys()];if(k>=4&&S.order.length===k)cur=[S.order[0],S.order[k-1],S.order[1],S.order[k-2],S.order[2],S.order[k-3],S.order[3],S.order[k-4]].slice(0,k);
  return stages.map(st=>{const ms=[],nx=[];for(let j=0;j<cur.length;j+=2){const a=cur[j],b=cur[j+1],id=`${S.ed}-${low(st).slice(0,4)}-${j/2}`,m=M[id];const w=a!=null&&b!=null?winner(m,a,b):null;ms.push({id,st,a,b,m,w});nx.push(w)}cur=nx;return{st,ms}});
}

// ================= ranking =================
function computeRank(){
  const R={},get=ea=>{const k=low(ea);return R[k]||(R[k]={ea,r:1000,pj:0,g:0,e:0,p:0,mvp:0,hist:[],tit:0,dr:0,ns:0,posc:{},caps:0,capTit:0})};
  edMaps();
  const evs=[...Object.values(M).filter(m=>m.ga!=null).map(m=>({t:m.at||0,m})),...Object.values(SA).filter(s=>s.kind!=='ban').map(s=>({t:s.at||0,s}))].sort((a,b)=>a.t-b.t);
  for(const v of evs){
    if(v.m){const m=v.m,A=(m.ra||[]).map(get),B=(m.rb||[]).map(get);if(!A.length||!B.length)continue;
      const avg=x=>x.reduce((s,p)=>s+p.r,0)/x.length,ra=avg(A),rb=avg(B),ea=1/(1+10**((rb-ra)/400)),sa=m.ga>m.gb?1:m.ga<m.gb?0:.5;
      for(const [T,s,e,sd] of [[A,sa,ea,'a'],[B,1-sa,1-ea,'b']])for(const p of T){const K=p.pj<5?36:24;let d=Math.round(K*(s-e));const mv=!!m.mvp&&low(m.mvp)===low(p.ea);if(mv){d+=4;p.mvp++}p.r+=d;p.pj++;s===1?p.g++:s===0?p.p++:p.e++;p.hist.push({t:m.at,d,r:p.r,ed:m.ed,s,mv,st:m.st,gf:sd==='a'?m.ga:m.gb,gc:sd==='a'?m.gb:m.ga,up:sd==='a'?rb-ra:ra-rb,pen:!!m.pen&&m.pen===sd,cap:!!CAPM[m.ed]?.has(low(p.ea)),l:`${m.ca} ${m.ga}-${m.gb} ${m.cb}`+(m.pen?' (pen.)':'')})}}
    else{const p=get(v.s.ea);p.r+=v.s.pts||0;if(v.s.kind==='noshow')p.ns++;p.hist.push({t:v.s.at,d:v.s.pts||0,r:p.r,l:v.s.kind==='noshow'?'Plantón':'Ajuste'+(v.s.why?': '+v.s.why:'')})}
  }
  Object.values(E).forEach(ed=>(ed.teams||[]).forEach((t,i)=>(t.roster||[]).forEach(x=>{const p=get(x.ea),c=low(t.cap)===low(x.ea);p.dr++;if(x.pos)p.posc[x.pos]=(p.posc[x.pos]||0)+1;if(c)p.caps++;if(ed.champ===i){p.tit++;if(c)p.capTit++}})));
  const b=bans();RANK=Object.values(R).filter(p=>!b.has(low(p.ea))).sort((a,b)=>b.r-a.r||b.pj-a.pj);
}

// Posiciones y capitanes de cada edición (las cerradas y la que está en juego)
function edMaps(){
  POSM={};CAPM={};
  const add=(id,teams)=>{const pm=POSM[id]={},cs=CAPM[id]=new Set();teams.forEach(t=>{if(t.cap)cs.add(low(t.cap));(t.roster||[]).forEach(x=>{if(x.pos)pm[low(x.ea)]=x.pos})})};
  Object.entries(E).forEach(([id,ed])=>add(id,ed.teams||[]));
  if(!E[S.ed])add(S.ed,S.caps.map((c,i)=>({cap:c.name,roster:roster(i)})));
}
const edName=id=>E[id]?.name||(id===S.ed?S.edName:'Edición antigua');
const signed=ea=>Object.values(P).find(x=>low(x.ea)===low(ea));
const rankOf=ea=>RANK.find(x=>low(x.ea)===low(ea));
const mainPos=p=>Object.entries(p.posc||{}).sort((a,b)=>b[1]-a[1])[0]?.[0]||signed(p.ea)?.pos1||'';
const divTag=ea=>{const d=tierOf(ea);return `<span class="dv ${d[2]}">${d[1]}</span>`};
// Los admins ven el rango como desplegable para ponerlo a mano
const divSel=ea=>{if(!admin)return divTag(ea);const m=S.tiers?.['k'+low(ea)],d=tierOf(ea);
  return `<select class="dv ${d[2]}" data-tier="${esc(ea)}" aria-label="Rango de ${esc(ea)}">${DIVS.map((x,i)=>`<option value="${3-i}"${x===d?' selected':''}>${x[1]}</option>`).reverse().join('')}${m!=null?'<option value="">Según su nivel</option>':''}</select>`};

// ================= medallas =================
const streak=h=>{let b=0,c=0;h.forEach(x=>{if(x.s==null)return;c=x.s===1||x.pen?c+1:0;b=Math.max(b,c)});return b};
const MEDALS=[
  ['🌰','Primera almendra','Juega tu primer partido',p=>p.pj>0],
  ['🥕','Hincar el diente','Gana un partido',p=>p.g>0],
  ['🔥','Rueda encendida','Gana tres seguidos',p=>streak(p.hist)>=3],
  ['🧤','Jaula cerrada','Gana sin encajar un gol',p=>p.hist.some(x=>x.s===1&&x.gc===0)],
  ['💥','Estampida','Gana por cuatro goles o más',p=>p.hist.some(x=>x.s===1&&x.gf-x.gc>=4)],
  ['🧊','Bigotes de hielo','Pasa una eliminatoria en penaltis',p=>p.hist.some(x=>x.pen)],
  ['🐗','Tumbagigantes','Gana a un equipo con 40 de nivel medio más',p=>p.hist.some(x=>x.s===1&&x.up>=40)],
  ['💅','La más guapa','Sé MVP de un partido',p=>p.mvp>0],
  ['🎤','Que la canten','Sé MVP cinco veces',p=>p.mvp>=5],
  ['📋','Brazalete','Sé capitán en un draft',p=>p.caps>0],
  ['🏆','Copa al hocico','Gana un draft',p=>p.tit>0],
  ['👑','Capitán campeón','Gana un draft llevando el brazalete',p=>p.capTit>0],
  ['🧪','Cobaya de laboratorio','Juega drafts en tres posiciones distintas',p=>Object.keys(p.posc||{}).length>=3],
  ['🎡','Vueltas a la rueda','Juega diez partidos',p=>p.pj>=10],
  ['🚀','Cobaya de élite','Llega a 1200 de nivel',p=>p.hist.some(x=>x.r>=1200)]
];
const medalsOf=p=>MEDALS.filter(m=>m[3](p));

// ================= once de la edición =================
const XI={POR:1,DFC:3,CARR:2,MCD:1,MV:2,DC:2};
const xiEds=()=>{const l={};Object.values(M).forEach(m=>{if(m.ga!=null)l[m.ed]=Math.max(l[m.ed]||0,m.at||0)});return Object.entries(l).sort((a,b)=>b[1]-a[1]).map(x=>x[0])};
function bestXI(id){
  const pts=RANK.map(p=>{const h=p.hist.filter(x=>x.ed===id&&x.s!=null);return{ea:p.ea,n:h.length,sc:h.reduce((s,x)=>s+x.d+(x.mv?8:0),0),pos:POSM[id]?.[low(p.ea)]||mainPos(p)}}).filter(x=>x.n&&x.pos).sort((a,b)=>b.sc-a.sc);
  return CODES.flatMap(c=>pts.filter(x=>x.pos===c).slice(0,XI[c]));
}
const PLINES='<svg class="tvl" viewBox="0 0 68 102" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#ffffffa6" stroke-width=".55"><rect x="2" y="2" width="64" height="98"/><line x1="2" y1="51" x2="66" y2="51"/><circle cx="34" cy="51" r="9.15"/><rect x="13.84" y="2" width="40.32" height="16.5"/><rect x="13.84" y="83.5" width="40.32" height="16.5"/></g></svg>';

// ================= pestañas del ranking =================
const RKT=[['nivel','Nivel'],['pos','Por posición'],['caps','Capitanes'],['vitrina','Vitrina'],['once','Once ideal'],['medallas','Medallas']];
function renderRkTabs(){
  $('rkTabs').innerHTML=RKT.map(([k,n])=>`<button type="button" data-rk="${k}" aria-pressed="${rkTab===k}">${n}</button>`).join('');
  $('rkMain').hidden=rkTab!=='nivel';const el=$('rkAlt');el.hidden=rkTab==='nivel';if(rkTab==='nivel')return;
  const nm=p=>`<button class="lnk" data-prof="${esc(p.ea)}">${esc(p.ea)}</button>`;
  const line=(p,i,val,sub)=>`<li>${shirt(mainPos(p),null,p.ea)}<span class="rn">${i+1}</span><span class="rx">${nm(p)}<small>${sub}</small></span><b>${val}</b></li>`;
  const none=x=>`<p class="lead">${x}</p>`;
  if(rkTab==='pos'){const l=RANK.filter(p=>p.pj&&mainPos(p)===rkPos);
    el.innerHTML=`<div class="tabs" role="group" aria-label="Posición">${CODES.map(c=>`<button type="button" data-rkpos="${c}" aria-pressed="${c===rkPos}">${GNAME[c]}</button>`).join('')}</div>`+(l.length?`<ol class="rkl">${l.map((p,i)=>line(p,i,p.r,`${divOf(p.r)[1]} · ${p.pj} ${p.pj===1?'partido':'partidos'}`)).join('')}</ol>`:none(`Ningún jugador de esta posición ha jugado todavía.`))}
  else if(rkTab==='caps'){const l=RANK.map(p=>{const h=p.hist.filter(x=>x.cap);return{p,n:h.length,g:h.filter(x=>x.s===1||x.pen).length}}).filter(x=>x.n||x.p.caps).sort((a,b)=>b.p.capTit-a.p.capTit||b.g-a.g||a.n-b.n);
    el.innerHTML=l.length?`<p class="note">Solo cuentan los partidos con el brazalete puesto. Ordena por copas y luego por victorias.</p><ol class="rkl">${l.map((x,i)=>line(x.p,i,`${x.p.capTit} 🏆`,`${x.g} ${x.g===1?'victoria':'victorias'} en ${x.n} ${x.n===1?'partido':'partidos'} de capitán`)).join('')}</ol>`:none('Aquí saldrán los capitanes cuando jueguen.')}
  else if(rkTab==='vitrina'){const l=RANK.filter(p=>p.tit||p.mvp).sort((a,b)=>b.tit-a.tit||b.mvp-a.mvp||b.r-a.r);
    el.innerHTML=l.length?`<ol class="rkl">${l.map((p,i)=>line(p,i,`${p.tit} 🏆`,`${p.mvp} MVP · ${p.dr} ${p.dr===1?'draft':'drafts'} · ${medalsOf(p).length} medallas`)).join('')}</ol>`:none('La vitrina está vacía: falta la primera copa.')}
  else if(rkTab==='once'){const eds=xiEds();if(!eds.length){el.innerHTML=none('El once ideal sale solo al jugarse los primeros partidos de una edición.');return}
    if(!eds.includes(xiEd))xiEd=eds[0];const xi=bestXI(xiEd);
    el.innerHTML=`<div class="xi"><div class="xit"><label for="xiSel">Edición</label><select id="xiSel">${eds.map(i=>`<option value="${esc(i)}"${i===xiEd?' selected':''}>${esc(edName(i))}</option>`).join('')}</select><p class="note">Los que más nivel sumaron en cada posición esa edición. Ser MVP da un empujón. Si falta alguien en una posición, el hueco se queda libre.</p><ol class="rkl">${xi.map(x=>`<li>${chip(x.pos)}<span class="rx">${nm(x)}</span><b>${x.sc>0?'+':''}${x.sc}</b></li>`).join('')}</ol></div><div class="tvpitch">${PLINES}${tvSpots(xi).map(x=>`<div class="tvp" style="left:${x.left}%;top:${x.top}%">${shirt(x.pos,null,x.ea)}<span>${esc(x.ea)}</span></div>`).join('')}</div></div>`}
  else{const act=RANK.filter(p=>p.pj||p.dr);
    el.innerHTML=`<p class="note">Se ganan solas jugando. Pulsa en un jugador del ranking para ver las suyas.</p><div class="meds">${MEDALS.map(m=>{const w=act.filter(m[3]);return `<div class="med${w.length?'':' off'}"><i aria-hidden="true">${m[0]}</i><b>${m[1]}</b><span>${m[2]}</span><small>${w.length?`${w.length} la ${w.length>1?'tienen':'tiene'}: ${w.slice(0,3).map(p=>esc(p.ea)).join(', ')}${w.length>3?'…':''}`:'Nadie la tiene todavía'}</small></div>`}).join('')}</div>`}
}

// ================= directo de Twitch dentro de la sala =================
const twChan=()=>/^https:\/\/(?:www\.|m\.)?twitch\.tv\/(\w{3,25})\/?(?:\?.*)?$/i.exec(S.twitch||'')?.[1]||'';
function renderTw(){const c=twChan(),b=$('twBox');b.hidden=!c;if(b.dataset.ch!==c){b.dataset.ch=c;$('twP').innerHTML='';$('twBtn').textContent='Ver el directo aquí'}}
$('twBtn').onclick=()=>{const on=$('twP').firstChild;$('twBtn').textContent=on?'Ver el directo aquí':'Cerrar el directo';$('twP').innerHTML=on?'':`<iframe src="https://player.twitch.tv/?channel=${encodeURIComponent(twChan())}&parent=${encodeURIComponent(location.hostname)}&muted=true" title="Directo de Twitch" allowfullscreen></iframe>`};

// ================= cromo descargable =================
async function makeCard(ea){
  const p=rankOf(ea)||{ea,r:1000,pj:0,g:0,e:0,p:0,mvp:0,tit:0,hist:[],posc:{}},sg=signed(ea),pos=sg?.pos1||mainPos(p)||'MV',d=tierOf(p.ea)[1];
  try{await Promise.all([document.fonts.load('900 60px "Big Shoulders Display"'),document.fonts.load('700 30px Archivo')])}catch{}
  const img=src=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=src});
  const svg=shirt(pos,null,p.ea).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" ');
  const [cob,esq]=await Promise.all([img('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)),img('escudo.webp')]);
  const W=900,H=1260,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),T='"Big Shoulders Display",Impact,sans-serif';
  const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#c9152f');bg.addColorStop(.55,'#7d0c1e');bg.addColorStop(1,'#1a1214');g.fillStyle=bg;g.fillRect(0,0,W,H);
  g.save();g.globalAlpha=.09;g.fillStyle='#fff';for(let x=-H;x<W;x+=150){g.beginPath();g.moveTo(x,H);g.lineTo(x+70,H);g.lineTo(x+70+H*.5,0);g.lineTo(x+H*.5,0);g.fill()}g.restore();
  g.strokeStyle='#ffd23f';g.lineWidth=14;g.strokeRect(27,27,W-54,H-54);
  g.fillStyle='#ffd23f';g.textAlign='left';g.font=`900 150px ${T}`;g.fillText(String(p.r),70,185);g.fillStyle='#fff';g.font=`900 64px ${T}`;g.fillText(pos,74,255);
  g.drawImage(esq,W-240,60,170,170*esq.height/esq.width);
  const gl=g.createRadialGradient(W/2,560,40,W/2,560,380);gl.addColorStop(0,'#ffd23f66');gl.addColorStop(1,'#ffd23f00');g.fillStyle=gl;g.fillRect(0,180,W,760);
  g.drawImage(cob,W/2-290,235,580,580);
  g.fillStyle='#140c0ee8';g.fillRect(34,800,W-68,H-834);g.fillStyle='#ffd23f';g.fillRect(34,800,W-68,8);
  g.textAlign='center';g.fillStyle='#fff';let fs=104;do{g.font=`900 ${fs}px ${T}`;fs-=4}while(g.measureText(p.ea).width>W-150&&fs>36);g.fillText(p.ea,W/2,915);
  g.fillStyle='#ffd23f';g.font='700 34px Archivo,sans-serif';g.fillText(`${d} · ${PNAME[pos]||pos}`,W/2,968);
  [[p.pj,'PARTIDOS'],[p.g,'VICTORIAS'],[p.mvp,'MVP'],[p.tit,'COPAS']].forEach(([v,l],i)=>{const x=W/2+(i-1.5)*195;g.fillStyle='#fff';g.font=`900 82px ${T}`;g.fillText(String(v),x,1075);g.fillStyle='#cdbfc1';g.font='700 23px Archivo,sans-serif';g.fillText(l,x,1112)});
  g.fillStyle='#ffd23f';g.font=`900 40px ${T}`;g.fillText(sg&&S.phase==='signup'?`¡DENTRO DE ${String(S.edName).toUpperCase()}!`:'DRAFT COBAYIL',W/2,1178);g.fillStyle='#cdbfc1';g.font='500 22px Archivo,sans-serif';g.fillText('draftcobayil.netlify.app',W/2,1210);
  return c
}
async function dlCard(ea,btn){const o=btn.textContent;btn.disabled=true;btn.textContent='Preparando…';
  try{const c=await makeCard(ea),b=await new Promise(r=>c.toBlob(r,'image/png')),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='cromo-'+ea.replace(/[^\w-]+/g,'_')+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);btn.textContent='Descargado'}catch(e){console.warn(e);btn.textContent='No se pudo crear'}
  setTimeout(()=>{btn.textContent=o;btn.disabled=false},2000)}

// ================= render =================
function render(){computeRank();renderTw();renderHero();renderTeams();renderTV();renderPlayers();renderBracket();renderRank();renderEds();if(admin)renderPanel();draw3d();tick()}
function renderHero(){
  const t=turn(),pill=$('stPill'),list=plist();let txt,on=false;
  if(S.phase==='draft'&&t){txt='Draft en directo';on=true}else if(S.phase!=='signup'){txt='Draft terminado · a jugar'}else if(S.open){txt='Inscripción abierta';on=true}else txt='Inscripción cerrada';
  pill.className='pill'+(on?' on':'');pill.lastElementChild.textContent=txt;
  if(t){const c=S.caps[t.cap]||{};$('bLab').textContent=`Ronda ${t.round+1} de ${S.rounds.length} · elección libre`;$('bTurn').innerHTML=`Elige <em>${esc(club(t.cap))}</em>`;$('bSub').textContent=c.name?'Capitán: '+c.name:''}
  else if(S.phase!=='signup'){$('bLab').textContent=S.edName||'Estado del draft';$('bTurn').textContent='Plantillas cerradas';$('bSub').textContent=`${S.picks.length} fichajes · cuadro en Partidos`}
  else{$('bLab').textContent=S.edName||'Estado del draft';$('bTurn').textContent='El draft aún no ha empezado';$('bSub').textContent=S.open?'Apúntate antes de que se cierre':'La inscripción se abre antes del draft'}
  const dn=t?t.round:(S.phase==='signup'?-1:S.rounds.length);
  $('bRounds').innerHTML=S.rounds.map((g,i)=>`<span class="${i<dn?'done':i===dn&&t?'cur':''}">R${i+1}</span>`).join('');
  $('bStats').innerHTML=CODES.map(g=>`<div><b>${list.filter(p=>p.pos1===g).length}</b><small>${GNAME[g]}</small></div>`).join('');
  const L=[];if(S.twitch)L.push(`<a href="${esc(S.twitch)}" target="_blank" rel="noopener noreferrer">Ver el directo ↗</a>`);if(S.discord)L.push(`<a href="${esc(S.discord)}" target="_blank" rel="noopener noreferrer">Grupo del club ↗</a>`);
  $('hLinks').innerHTML=L.join(' · ');$('fLinks').innerHTML=L.join(' · ');
  tick();
}
function whenDate(){const m=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(S.when||'');return m?new Date(+m[1],m[2]-1,+m[3],+m[4],+m[5]):null}
function tick(){
  const t=turn(),c=$('bClock');
  if(t&&S.turnAt){const left=Math.max(0,Math.ceil(S.secs-((S.pausedAt||Date.now())-S.turnAt)/1000));c.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;c.classList.toggle('hot',left<=10);for(const id of ['sClock','tvClock']){const sc=$(id);if(sc){sc.textContent=c.textContent;sc.classList.toggle('hot',left<=10)}}if(left===0&&!S.pausedAt&&admin&&$('autoPick').checked)autoPick()}else c.textContent='';
  const w=whenDate(),cd=$('cd');
  if(w&&S.phase==='signup'){const ms=w-Date.now(),day=w.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})+', '+w.toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'});
    let rest='';if(ms>0){const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),mi=Math.floor(ms%36e5/6e4);rest=` · faltan ${d?d+' d ':''}${h} h ${mi} min`}else rest=' · ¡ya toca!';
    cd.hidden=false;cd.textContent='Próximo draft: '+day+rest}else cd.hidden=true;
}
setInterval(tick,500);
// Dibujos: el orden es la prioridad de los huecos cuando la plantilla tiene menos de 11
const FORMS={
  '3-5-2':'POR DFC MV DC CARR CARR DFC MCD MV DC DFC',
  '3-4-3':'POR DFC MV DC CARR CARR DFC MCD DC DFC DC',
  '4-3-3':'POR DFC MV DC DFC MCD DC DFC MV DFC DC',
  '4-4-2':'POR DFC MV DC DFC CARR CARR DFC MV DC DFC',
  '4-2-3-1':'POR DFC MCD DC DFC MV CARR CARR DFC MCD DFC',
  '4-5-1':'POR DFC MV DC DFC CARR CARR MCD DFC MV DFC',
  '5-3-2':'POR DFC MV DC DFC DFC MCD DC DFC MV DFC'};
const formOf=ci=>FORMS[S.forms?.[ci]]?S.forms[ci]:'3-5-2';
const slotsOf=ci=>[...FORMS[formOf(ci)].split(' '),'MCD','DFC','MV','DC','MCD'].slice(0,S.rounds.length+1);
// Reparte la plantilla en los huecos del dibujo: primero lo que haya colocado el admin, luego por orden
function placed(ci){
  const ro=roster(ci),sl=slotsOf(ci),lu=S.lu?.[ci]||{},out=[],used=new Set();
  for(const c of CODES){
    const n=sl.filter(x=>x===c).length,mine=ro.filter(x=>x.pos===c),row=Array(Math.max(n,mine.length)).fill(null);
    row.forEach((_,k)=>{const x=mine.find(p=>low(p.ea)===low(lu[c+k])&&!used.has(p));if(x){row[k]=x;used.add(x)}});
    mine.forEach(x=>{if(!used.has(x)){row[row.indexOf(null)]=x;used.add(x)}});
    row.forEach((x,k)=>out.push(x?{...x,k:c+k}:{pos:c,slot:1,k:c+k}));
  }
  return tvSpots(out)}
// Mueve a un jugador a otro sitio del campo; si está ocupado, se intercambian
function moveTo(ci,from,to){
  const all=placed(ci),A=all.find(x=>x.k===from&&!x.slot),B=all.find(x=>x.k===to);if(!A||!B||from===to)return;
  const lu={};all.forEach(x=>{if(!x.slot)lu[x.k]=x.ea});lu[to]=A.ea;if(B.slot)delete lu[from];else lu[from]=B.ea;
  const picks=S.picks.map(p=>({...p})),capPos=Array.from({length:S.caps.length},(_,i)=>S.capPos?.[i]||'');
  const set=(x,pos)=>{if(x.cap)capPos[ci]=pos;else picks[x.i].pos=pos};set(A,B.pos);if(!B.slot)set(B,A.pos);
  saveState({picks,capPos,lu:{...S.lu,[ci]:lu}})}
// Arrastrar con ratón o dedo, o tocar a uno y luego el destino
let drag=null,selK=null;
$('teams').addEventListener('pointerdown',e=>{
  const m=e.target.closest('.tvp,.slot'),pt=m?.closest('.tvpitch');if(!admin||!pt||e.button)return;
  const ci=+pt.dataset.ci;if(m.classList.contains('slot')){if(selK?.ci===ci){const f=selK.k;selK=null;moveTo(ci,f,m.dataset.k)}return}
  e.preventDefault();drag={m,pt,ci,k:m.dataset.k,x:e.clientX,y:e.clientY,on:false,id:e.pointerId}});
addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;if(!drag.on&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
  drag.on=true;drag.m.classList.add('drag');const b=drag.pt.getBoundingClientRect(),X=e.clientX-b.left,Y=e.clientY-b.top;drag.m.style.left=X+'px';drag.m.style.top=Y+'px';
  let best=null,bd=b.width*.14;drag.pt.querySelectorAll('[data-k]').forEach(n=>{n.classList.remove('tgt');if(n===drag.m)return;const d=Math.hypot(parseFloat(n.style.left)/100*b.width-X,parseFloat(n.style.top)/100*b.height-Y);if(d<bd){bd=d;best=n}});
  best?.classList.add('tgt');drag.to=best?.dataset.k});
const endDrag=(e,ok)=>{if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;
  if(d.on){selK=null;if(ok&&d.to)moveTo(d.ci,d.k,d.to);renderTeams();return}
  if(!ok)return;if(selK&&selK.ci===d.ci&&selK.k!==d.k){const f=selK.k;selK=null;moveTo(d.ci,f,d.k)}else selK=selK?.ci===d.ci&&selK.k===d.k?null:{ci:d.ci,k:d.k};renderTeams()};
addEventListener('pointerup',e=>endDrag(e,true));addEventListener('pointercancel',e=>endDrag(e,false));
const openTL=new Set();
document.addEventListener('toggle',e=>{const k=e.target.dataset?.tl;if(k!=null&&e.target.isConnected)e.target.open?openTL.add(+k):openTL.delete(+k)},true);
function renderTeams(){
  if(drag?.on)return;
  const t=turn(),per=S.rounds.length;
  $('teams').innerHTML=S.caps.map((c,ci)=>{
    const ro=roster(ci),N=per+1,form=slotsOf(ci),need=k=>form.filter(x=>x===k).length,has=k=>ro.filter(x=>x.pos===k).length;
    const lastI=S.picks.length-1,fresh=S.picks[lastI]&&Date.now()-(S.picks[lastI].at||0)<8000,now=t&&t.cap===ci;
    let holes=admin?99:Math.max(0,N-ro.length);
    const pitch=placed(ci).map(x=>x.slot?(holes-->0?`<div class="slot" data-k="${x.k}" style="left:${x.left}%;top:${x.top}%" aria-hidden="true">${x.pos}</div>`:''):`<div class="tvp${x.cap?' cap':''}${fresh&&x.i===lastI?' new':''}${selK?.ci===ci&&selK.k===x.k?' sel':''}" data-k="${x.k}" style="left:${x.left}%;top:${x.top}%">${shirt(x.pos,ci,`${x.ea}, ${PNAME[x.pos]||x.pos}`)}<span>${x.cap?'<i>C</i>':''}${esc(x.ea)}<em class="${tierOf(x.ea)[2]}">${tierOf(x.ea)[1]}</em></span></div>`).join('');
    const li=x=>`<li>${admin?'':`<span class="ps">${esc(x.pos)}</span>`}<span><button type="button" class="lnk" data-prof="${esc(x.ea)}">${esc(x.ea)}</button>${x.cap?' <span class="tag">capitán</span>':''} ${divTag(x.ea)}</span>${admin?posSel(x.pos,x.cap?`data-cpos="${ci}" aria-label="Posición de ${esc(x.ea)}"`:`data-ppos="${x.i}" aria-label="Posición de ${esc(x.ea)}"`):''}</li>`;
    return `<div class="pt1${now?' now':''}" style="--tc:${TC[ci%8][0]}"><div class="ph"><h3>${esc(club(ci))}</h3>${now?'<span class="elig">Eligiendo</span>':''}<span class="cp">${ro.length} de ${N}</span></div><div class="line" aria-label="Jugadores por posición">${CODES.filter(k=>need(k)||has(k)).map(k=>`<span class="${has(k)>=need(k)?'ok':''}">${k} ${has(k)}${need(k)?'/'+need(k):''}</span>`).join('')}</div><div class="cp">${c.name?`Capitán: <b>${esc(c.name)}</b>${S.order.length?` · elige ${S.order.indexOf(ci)+1}º`:''}`:'Sin capitán todavía'}</div><div class="frm">${admin?`<label for="fm${ci}">Dibujo</label><select id="fm${ci}" data-form="${ci}">${Object.keys(FORMS).map(f=>`<option${f===formOf(ci)?' selected':''}>${f}</option>`).join('')}</select><span class="note">${selK?.ci===ci?'Ahora toca el sitio al que va.':'Arrastra las cobayas para moverlas.'}</span>`:`<span>Dibujo <b>${formOf(ci)}</b></span>`}</div><div class="tvpitch${admin?' ed':''}" data-ci="${ci}">${PLINES}${pitch}</div>${ro.length?`<details data-tl="${ci}"${openTL.has(ci)?' open':''}><summary>${admin?'Lista y cambiar posiciones':'Ver la lista'}</summary><ol>${ro.map(li).join('')}</ol></details>`:''}</div>`;
  }).join('');
  renderLive(t);
  if(view3d>=S.caps.length)view3d=0;
  $('tTabs').innerHTML=S.caps.map((c,i)=>`<button type="button" data-v3="${i}" aria-pressed="${i===view3d}">${esc(club(i))}</button>`).join('');
  const r=roster(view3d);$('xiTitle').textContent='Alineación de '+club(view3d);
  $('xiList').innerHTML=r.map(x=>`<li>${esc(x.ea)} ${chip(x.pos)}${x.cap?' <span class="tag">capitán</span>':''}</li>`).join('')||'<li class="note">Todavía sin jugadores.</li>';
}
function renderLive(t){
  const el=$('live');if(!el)return;const tot=S.caps.length*S.rounds.length,n=S.picks.length,pc=tot?Math.round(n/tot*100):0;
  if(S.phase==='draft'&&t){const c=S.caps[t.cap]||{},lp=S.picks[n-1],lpl=lp&&P[lp.pid];
    el.className='live on';
    el.innerHTML=`<div class="lv1"><span class="onair">En directo</span><span class="lr">Ronda ${t.round+1} de ${S.rounds.length} · fichaje ${n+1} de ${tot}</span></div>
    <div class="lv2"><div class="lt">${shirt(roster(t.cap)[0]?.pos||'MV',t.cap,`${c.name||club(t.cap)}, capitán`)}<div><small>Le toca a</small><b>${esc(club(t.cap))}</b>${c.name?`<span>Capitán: ${esc(c.name)}</span>`:''}</div></div><div class="lc"><small>${S.pausedAt?'En pausa':'Tiempo'}</small><b id="sClock">–</b></div></div>
    <div class="lbar"><i style="width:${pc}%"></i></div>
    ${lpl?`<div class="lp"><small>Último fichaje</small>${shirt(lp.pos||lpl.pos1,lp.cap,`${lpl.ea}, ${PNAME[lp.pos||lpl.pos1]||''}`)}<b>${esc(lpl.ea)}</b><span>→ ${esc(club(lp.cap))}</span></div>`:'<div class="lp"><small>Último fichaje</small><span>Todavía nadie: ¡empieza el primero!</span></div>'}`}
  else if(S.phase==='signup'){const w=whenDate();el.className='live';
    el.innerHTML=`<div class="lv1"><span class="onair off">Antes del draft</span><span class="lr">${plist().length} apuntados</span></div><div class="lv2"><div class="lt"><div><small>${w?'Próximo draft':'Aún sin fecha'}</small><b>${w?esc(w.toLocaleString('es-ES',{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})):'El organizador avisará'}</b><span>${S.open?'La inscripción está abierta':'La inscripción está cerrada'}</span></div></div>${S.open?'<a class="btn" href="#apuntarse">Apuntarme</a>':''}</div>`}
  else{el.className='live done';
    el.innerHTML=`<div class="lv1"><span class="onair off">Draft terminado</span><span class="lr">${n} fichajes</span></div><div class="lv2"><div class="lt"><div><small>${esc(S.edName||'Edición')}</small><b>Plantillas cerradas 🏆</b><span>Ahora toca jugar: mira el cuadro.</span></div></div><a class="btn" href="#partidos">Ver partidos</a></div><div class="lbar"><i style="width:100%"></i></div>`}
}
// ================= modo directo: los once en el campo =================
const TVROW={DC:14,MV:33,CARR:45,MCD:55,DFC:73,POR:89};
function tvSpots(ro){
  const by={};ro.forEach(x=>{const k=x.pos in TVROW?x.pos:'MV';(by[k]=by[k]||[]).push(x)});
  const out=[];
  for(const [k,arr] of Object.entries(by)){const n=arr.length;
    arr.forEach((x,i)=>{let left;
      if(k==='CARR'&&n<=2)left=n===1?13:(i?87:13);
      else{const gap=n>1?Math.min(24,(k==='CARR'?76:66)/(n-1)):0;left=50+(i-(n-1)/2)*gap}
      const stag=k==='POR'||n<4?0:n===4?(i%3?0:-5):(i%2?0:-6);
      out.push({...x,left,top:TVROW[k]+stag})})}
  return out}
function renderTV(){
  const g=$('tvGrid');if(!g||!$('directo').classList.contains('on'))return;
  const t=turn(),n=S.caps.length,lastI=S.picks.length-1,fresh=S.picks[lastI]&&Date.now()-(S.picks[lastI].at||0)<8000;
  g.style.setProperty('--n',n>4?4:n);g.dataset.rows=n>4?2:1;
  $('tvTurn').innerHTML=S.phase==='draft'&&t?`<span class="onair">En directo</span><span>Ronda ${t.round+1}/${S.rounds.length}</span><b>Le toca a <em>${esc(club(t.cap))}</em></b>`:S.phase==='done'?'<span class="onair off">Draft terminado</span><b>Plantillas cerradas 🏆</b>':'<span class="onair off">Antes del draft</span><b>El draft aún no ha empezado</b>';
  $('tvClockBox').hidden=!(S.phase==='draft'&&t);$('tvClockBox').firstElementChild.textContent=S.pausedAt?'En pausa':'Tiempo';
  g.innerHTML=S.caps.map((c,ci)=>{const ro=roster(ci),per=S.rounds.length+1;
    const ps=placed(ci).filter(x=>!x.slot).map(x=>`<div class="tvp${x.cap?' cap':''}${fresh&&x.i===lastI?' new':''}" style="left:${x.left}%;top:${x.top}%">${shirt(x.pos,ci,`${x.ea}, ${PNAME[x.pos]||x.pos}`)}<span>${x.cap?'<i>C</i>':''}${esc(x.ea)}<em class="${tierOf(x.ea)[2]}">${tierOf(x.ea)[1]}</em></span></div>`).join('');
    return `<div class="tvteam${t&&t.cap===ci&&S.phase==='draft'?' now':''}" style="--tc:${TC[ci%8][0]}"><div class="tvh"><span class="sw"></span><b>${esc(club(ci))}</b><small>${ro.length}/${per}</small></div><div class="tvpitch"><svg class="tvl" viewBox="0 0 68 102" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#ffffffa6" stroke-width=".55"><rect x="2" y="2" width="64" height="98"/><line x1="2" y1="51" x2="66" y2="51"/><circle cx="34" cy="51" r="9.15"/><rect x="13.84" y="2" width="40.32" height="16.5"/><rect x="13.84" y="83.5" width="40.32" height="16.5"/><rect x="24.84" y="2" width="18.32" height="5.5"/><rect x="24.84" y="94.5" width="18.32" height="5.5"/></g><circle cx="34" cy="51" r=".8" fill="#ffffffa6"/></svg>${ps||'<p class="tvnone">Sin jugadores todavía</p>'}</div></div>`}).join('');
}
$('tvFull')?.addEventListener('click',()=>{const d=document;if(d.fullscreenElement)d.exitFullscreen?.();else d.documentElement.requestFullscreen?.().catch(()=>{})});
document.addEventListener('fullscreenchange',()=>{const b=$('tvFull');if(b)b.textContent=document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa'});

function renderPlayers(){
  const t=turn(),tk=takenMap(),list=plist(),q=low($('fq').value),free=$('fFree').checked;
  $('apTitle').textContent=`Jugadores apuntados (${list.length})`;
  $('fPos').innerHTML=['ALL',...CODES].map(g=>`<button type="button" data-fp="${g}" aria-pressed="${fPos===g}">${g==='ALL'?'Todos':GNAME[g]}</button>`).join('');
  const row=(p,sec)=>{const ti=tk[p.id],ci=capIdx(p.ea),isT=ti!=null,isC=ci>=0,e=!isT&&!isC&&elig(p,t);
      const who=isT?club(ti):isC?'Capitán de '+club(ci):'';
      const right=admin&&e?`<button class="btn sm" data-pick="${esc(p.id)}" aria-label="Elegir a ${esc(p.ea)}">Elegir</button>`:`<span class="tag">${esc(who)}</span>`;
      const sp=sec?p.pos2:p.pos1;
      return `<div class="pl${isT||isC?' taken':''}">${shirt(sp,isT?ti:isC?ci:null,`${p.ea}, ${PNAME[sp]||sp}${sec?' como segunda posición':''}`)}<span class="n"><b><button type="button" class="lnk" data-prof="${esc(p.ea)}">${esc(p.ea)}</button></b>${chip(p.pos1)}${chip(p.pos2,1)}<small>${divSel(p.ea)} ${esc(p.plat||'')}</small></span>${right}</div>`};
  $('groups').innerHTML=CODES.filter(g=>fPos==='ALL'||fPos===g).map(g=>{
    const okq=p=>(!q||low(p.ea).includes(q))&&(!free||!(p.id in tk)&&capIdx(p.ea)<0);
    const all=list.filter(p=>p.pos1===g),sec=list.filter(p=>p.pos2===g&&p.pos1!==g),libres=all.filter(p=>!(p.id in tk)&&capIdx(p.ea)<0).length;
    const rows=all.filter(okq).map(p=>row(p,0)).join('')+sec.filter(okq).map(p=>row(p,1)).join('');
    return `<div class="gcol"><h3><span><span class="sw" style="display:inline-block;margin-right:8px;vertical-align:2px;background:${PCOL[g]}"></span>${GNAME[g]}</span> <small>${libres} libres de ${all.length}${sec.length?` · +${sec.length} de 2a`:''}</small></h3>${rows||'<p class="note">Nadie por aquí.</p>'}</div>`;
  }).join('');
  // libres en la Sala: el elegido desaparece de aquí y pasa a su equipo
  const lib=list.filter(p=>!(p.id in tk)&&capIdx(p.ea)<0);
  $('slT').textContent=`Jugadores libres (${lib.length})`;
  $('slP').textContent=!list.length?'Todavía no hay nadie apuntado.':t&&admin?`Pulsa “Elegir” para dárselo a ${club(t.cap)}.`:'Cuando un capitán elige a alguien, desaparece de aquí y pasa a su equipo.';
  $('slN').textContent=list.length?`${lib.length} libres · ${list.filter(p=>capIdx(p.ea)>=0).length} capitanes · ${S.picks.length} ya elegidos`:'';
  const fr=(p,sec)=>`<li><button type="button" class="lnk" data-prof="${esc(p.ea)}">${esc(p.ea)}</button>${divTag(p.ea)}${sec?'<span class="s2" title="Segunda posición">2a</span>':''}${admin&&t?`<button class="btn" data-pick="${esc(p.id)}" aria-label="Elegir a ${esc(p.ea)}">Elegir</button>`:''}</li>`;
  $('slG').innerHTML=CODES.map(g=>{const a=lib.filter(p=>p.pos1===g),b=lib.filter(p=>p.pos2===g&&p.pos1!==g);
    return `<div class="fcol" style="--c:${PCOL[g]}"><h3>${GNAME[g]} <b>${a.length+b.length}</b></h3>${a.length+b.length?`<ul>${a.map(p=>fr(p,0)).join('')}${b.map(p=>fr(p,1)).join('')}</ul>`:`<p>${list.length?'No queda nadie':'Nadie todavía'}</p>`}</div>`}).join('');
  // mi inscripción
  const mine=me&&P[me];$('bOut').hidden=!mine;$('bSign').textContent=mine?'Guardar cambios':'Apuntarme';$('bCard').hidden=!mine;
  if(mine&&!document.activeElement?.closest('#fSign')&&!$('fSign').dataset.touched){$('ea').value=mine.ea;$('p1').value=mine.pos1;$('p2').value=mine.pos2||'';$('plat').value=mine.plat||'PS5';$('age').checked=true}
  const can=S.open&&S.phase==='signup'&&!!whenDate();$('signClosed').hidden=can;$('signBox').hidden=!can;$('bSign').disabled=!can;$('bOut').disabled=!can;
  const m=$('mSign');if(!m.dataset.keep){m.className='msg';m.textContent=can?'':S.phase==='signup'?'La inscripción está cerrada. Se abre unos días antes del draft.':'El draft ya ha empezado: la inscripción está cerrada.'}
}
function renderBracket(){
  const done=S.phase!=='signup'&&!turn();
  if(!done&&S.phase==='signup'&&!S.picks.length){$('bracket').innerHTML='<p class="lead">Aún no hay cuadro: se monta cuando termine el draft.</p>';$('champ').innerHTML='';return}
  const B=bracket();
  $('bracket').innerHTML=B.map(col=>`<div><h3>${esc(col.st)}</h3>${col.ms.map(x=>{
    const side=(ti,g,isW)=>ti==null?`<div class="tm tbd"><span>Por decidir</span><b></b></div>`:`<div class="tm${isW?' win':''}"><span><span class="sw" style="display:inline-block;vertical-align:-2px;margin-right:6px;background:${TC[ti%8][0]}"></span>${esc(club(ti))}</span><b>${g??''}</b></div>`;
    const m=x.m,ok=x.a!=null&&x.b!=null;
    const ex=m&&m.ga!=null?[m.pen?`Pasa ${esc(club(m.pen==='a'?x.a:x.b))} en penaltis`:'',m.mvp?`MVP: ${esc(m.mvp)}`:''].filter(Boolean).join(' · '):'';
    return `<div class="mt">${side(x.a,m?.ga,x.w!=null&&x.w===x.a)}${side(x.b,m?.gb,x.w!=null&&x.w===x.b)}${ex?`<div class="ex">${ex}</div>`:''}${admin&&ok&&done?`<button class="btn x" style="margin-top:8px;color:var(--chalk)" data-match="${esc(x.id)}" data-a="${x.a}" data-b="${x.b}" data-st="${esc(x.st)}">${m?'Corregir':'Meter resultado'}</button>`:''}</div>`}).join('')}</div>`).join('');
  const fin=B[B.length-1].ms[0];
  $('champ').innerHTML=fin.w!=null?`<div class="champ"><img src="escudo.webp" alt="" width="56" height="61"><div><small>Campeón de ${esc(S.edName)}</small><b>${esc(club(fin.w))}</b></div></div>`:'';
  $('pLead').textContent=done?'Toca jugar. Los marcadores los mete el organizador y el ranking se actualiza solo.':'El cuadro aparece cuando termina el draft.';
}
function renderRank(){
  renderRkTabs();const q=low($('rq').value);
  $('podium').innerHTML=RANK.slice(0,3).map((p,i)=>`<div><span>${i+1}º</span><b>${esc(p.ea)}</b><span>${p.r} · ${tierOf(p.ea)[1]}</span></div>`).join('')||'';
  const rows=RANK.map((p,i)=>({p,i})).filter(x=>!q||low(x.p.ea).includes(q));
  $('tRank').innerHTML=rows.map(({p,i})=>{const d=tierOf(p.ea);return `<tr><td>${i+1}</td><td><button class="lnk" data-prof="${esc(p.ea)}">${esc(p.ea)}</button></td><td class="num">${p.r}</td><td><span class="dv ${d[2]}">${d[1]}</span></td><td class="num">${p.pj}</td><td>${p.g}-${p.e}-${p.p}</td><td class="num">${p.mvp}</td></tr>`}).join('')||'<tr><td colspan="7" class="note">El ranking empieza con el primer partido.</td></tr>';
  const cnt=DIVS.map(d=>[d[1],RANK.filter(p=>tierOf(p.ea)===d).length]).reverse();
  $('divList').innerHTML=cnt.map(([n,c])=>`<li>${n}: ${c}</li>`).join('');
  drawDivChart(cnt);
}
function renderEds(){
  const list=Object.entries(E).sort((a,b)=>(b[1].at||0)-(a[1].at||0));
  $('eds').innerHTML=list.map(([id,ed])=>`<details class="ed"><summary>${esc(ed.name)} <span>${fmtT(ed.at)} · Campeón: ${ed.champ!=null&&ed.teams?.[ed.champ]?esc(ed.teams[ed.champ].club):'sin final'}</span></summary><div class="teams" style="margin:6px 0 16px">${(ed.teams||[]).map((t,i)=>`<div class="team"><header><span class="sw" style="background:${TC[i%8][0]}"></span><h3>${esc(t.club)}</h3></header><ol>${(t.roster||[]).map(x=>`<li><span class="ps">${esc(x.pos||'')}</span><span>${esc(x.ea)}</span></li>`).join('')}</ol></div>`).join('')}</div>${admin?`<button class="btn g sm" style="margin-bottom:14px" data-deled="${esc(id)}">Borrar del historial</button>`:''}</details>`).join('')||'<p class="lead">Todavía no se ha cerrado ninguna edición.</p>';
}
function renderPanel(){
  const list=plist();
  $('bOpen').textContent=S.open?'Cerrar inscripción':'Abrir inscripción';$('bOpen').disabled=S.phase!=='signup'||(!S.open&&!whenDate());
  $('lstTitle').textContent=`Apuntados (${list.length})`;
  const w=whenDate(),ph=S.phase==='draft'?['Draft en marcha','live']:S.phase==='done'?['Plantillas cerradas','done']:S.open?['Inscripción abierta','on']:['Inscripción cerrada','off'];
  $('pStat').innerHTML=`<div class="${ph[1]}"><small>Estado</small><b>${ph[0]}</b></div><div><small>Apuntados</small><b>${list.length}</b></div><div><small>Próximo draft</small><b>${w?esc(w.toLocaleString('es-ES',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})):'Sin fecha'}</b></div><div><small>Formato</small><b>${S.caps.length} equipos · ${S.rounds.length} fichajes</b></div>`;
  $('tPlayers').innerHTML=list.map(p=>`<tr><td><span class="pn">${shirt(p.pos1,null,`${p.ea}, ${PNAME[p.pos1]||''}`)}${esc(p.ea)}</span></td><td>${posSel(p.pos1,`data-e1="${esc(p.id)}" aria-label="Posición principal de ${esc(p.ea)}"`)}</td><td><select data-e2="${esc(p.id)}" aria-label="Segunda posición de ${esc(p.ea)}"><option value="">—</option>${POS.map(([c])=>`<option${c===p.pos2?' selected':''}>${c}</option>`).join('')}</select></td><td>${fmtT(p.at)}</td><td><button class="btn x" data-del="${esc(p.id)}" aria-label="Quitar a ${esc(p.ea)}">Quitar</button></td></tr>`).join('')||'<tr><td colspan="5" class="note">Nadie apuntado.</td></tr>';
  const inBox=(id)=>document.activeElement&&$(id).contains(document.activeElement);
  if(!inBox('panel')||!document.activeElement.closest('.box')?.contains($('nCaps'))){$('nCaps').value=S.caps.length;$('nPicks').value=S.rounds.length;$('secs').value=S.secs;$('snake').checked=S.snake;drawCaps(S.caps)}
  if(!document.activeElement?.closest('.box')?.contains($('edName'))){$('edName').value=S.edName||'';const [d,h]=(S.when||'T').split('T');$('whenD').value=d||'';$('whenT').value=h||'';$('twitch').value=S.twitch||'';$('discord').value=S.discord||''}
  const lock=S.phase!=='signup';['nCaps','nPicks','secs','snake','bSave','bStart'].forEach(i=>$(i).disabled=lock);
  $('bUndo').disabled=!S.picks.length;$('bRand').disabled=lock;$('bPause').disabled=!turn();$('bPause').textContent=S.pausedAt?'Reanudar reloj':'Pausar reloj';
  if(!document.activeElement?.closest('#fSub')){const tk=takenMap(),fr=list.filter(p=>!(p.id in tk)&&capIdx(p.ea)<0);
    $('cbOut').innerHTML='<option value="">Sale…</option>'+S.picks.map((k,i)=>`<option value="${i}">${esc(P[k.pid]?.ea||'(borrado)')} · ${esc(club(k.cap))}</option>`).join('');
    $('cbIn').innerHTML='<option value="">Entra…</option>'+fr.map(p=>`<option value="${esc(p.id)}">${esc(p.ea)} · ${esc(p.pos1)}${p.pos2?'/'+esc(p.pos2):''}</option>`).join('')}
  const names=new Set([...list.map(p=>p.ea),...RANK.map(p=>p.ea)]);$('allEa').innerHTML=[...names].map(n=>`<option value="${esc(n)}">`).join('');
  $('tSan').innerHTML=Object.entries(SA).sort((a,b)=>(b[1].at||0)-(a[1].at||0)).map(([id,s])=>`<tr><td>${esc(s.ea)}</td><td>${s.kind==='ban'?'Baneo':s.kind==='noshow'?'Plantón':'Ajuste'}</td><td class="num">${s.kind==='ban'?'':s.pts}</td><td>${esc(s.why||'')}</td><td><button class="btn x" data-delsan="${esc(id)}" aria-label="Deshacer sanción de ${esc(s.ea)}">Deshacer</button></td></tr>`).join('')||'<tr><td colspan="5" class="note">Sin sanciones.</td></tr>';
  renderStats();
}
function drawCaps(caps){const n=+$('nCaps').value,names=plist().map(p=>p.ea);$('capRows').innerHTML=Array.from({length:n},(_,i)=>{const c=caps[i]||{},nm=c.name||'',extra=nm&&!names.some(x=>low(x)===low(nm))?[nm]:[];return `<div class="capr"><select id="cN${i}" aria-label="Capitán ${i+1}"><option value="">Capitán ${i+1}: elige inscrito</option>${[...extra,...names].map(x=>`<option${low(x)===low(nm)?' selected':''}>${esc(x)}</option>`).join('')}</select><input id="cC${i}" maxlength="30" placeholder="Nombre del club" value="${esc(c.club||'Equipo '+(i+1))}" aria-label="Club ${i+1}"></div>`}).join('')}

// ================= validación =================
function fieldErr(id,msg){const e=$(id),x=$(id+'E')||$(e?.getAttribute('aria-describedby'));if(e)e.setAttribute('aria-invalid',msg?'true':'false');if(x)x.textContent=msg||'';return !msg}
const EA_RE=/^[\p{L}\p{N}_\-. ]{3,24}$/u;
const httpsOk=v=>{if(!v)return true;try{const u=new URL(v);return u.protocol==='https:'&&!!u.hostname.includes('.')}catch{return false}};
function say(id,txt,bad){const m=$(id);m.textContent=txt;m.className='msg'+(bad?' bad':'');m.dataset.keep=1;clearTimeout(m._t);m._t=setTimeout(()=>{delete m.dataset.keep;m.textContent='';renderPlayers()},6000)}
function ask(t,p){return new Promise(r=>{const d=$('dAsk');$('dAskT').textContent=t;$('dAskP').textContent=p;d.showModal();$('askOk').onclick=()=>{d.close();r(true)};$('askNo').onclick=()=>{d.close();r(false)};d.oncancel=()=>r(false)})}

// ================= escritura =================
let chain=Promise.resolve();
function saveState(next){const prev=S;S={...S,...next};render();if(demo)return Promise.resolve(true);
  return chain=chain.then(()=>db.doc('state/main').set(S)).then(()=>true).catch(e=>{S=prev;render();say('mCfg','No se pudo guardar: '+(e?.message||e),1);return false})}
async function put(col,id,data){if(demo){const o={players:P,matches:M,eds:E,sanc:SA}[col];if(data)o[id]=data;else delete o[id];render();return}
  const ref=db.doc(col+'/'+id);data?await ref.set(data):await ref.delete()}

// ================= eventos =================
$('fSign').addEventListener('input',()=>$('fSign').dataset.touched=1);
$('fSign').addEventListener('submit',async e=>{
  e.preventDefault();
  const ea=$('ea').value.trim(),p1=$('p1').value,p2=$('p2').value,plat=$('plat').value;
  const others=Object.entries(P).filter(([id])=>id!==me);
  let ok=true;
  ok&=fieldErr('ea',!ea?'Escribe tu ID de EA.':!EA_RE.test(ea)?'Entre 3 y 24 caracteres: letras, números, espacios, _ - o .':others.some(([,p])=>low(p.ea)===low(ea))?'Ese ID ya está apuntado.':bans().has(low(ea))?'Este ID no puede apuntarse.':noshows(ea)>=3?'Tres plantones: habla con el organizador.':'');
  ok&=fieldErr('p1',p1?'':'Elige tu posición principal.');
  ok&=fieldErr('p2',p2&&p2===p1?'Tiene que ser distinta de la principal.':'');
  ok&=fieldErr('age',$('age').checked?'':'Tienes que tener 14 años o más.');
  if(!ok)return;
  if(!(S.open&&S.phase==='signup'&&whenDate()))return say('mSign','Ahora no hay ningún draft abierto.',1);
  if(!me&&!demo)return say('mSign','Aún no hay conexión con la base de datos. Recarga la página e inténtalo otra vez.',1);
  const id=me||(me='demo-me');
  try{await put('players',id,{ea,pos1:p1,pos2:p2,plat,at:P[id]?.at||Date.now()});delete $('fSign').dataset.touched;say('mSign','¡Dentro! Ya estás en la lista.')}
  catch{say('mSign','No se pudo guardar. Comprueba que el draft sigue abierto y vuelve a intentarlo.',1)}
});
$('bOut').onclick=async()=>{if(!me||!await ask('¿Borrarte del draft?','Saldrás de la lista de apuntados.'))return;try{await put('players',me,null);$('fSign').reset();delete $('fSign').dataset.touched;say('mSign','Te has borrado.')}catch{say('mSign','No se pudo borrar.',1)}};
$('fq').oninput=renderPlayers;$('fFree').onchange=()=>{store.set('cd-free',$('fFree').checked?'1':'');renderPlayers()};$('rq').oninput=renderRank;
document.addEventListener('click',async e=>{
  const g=s=>e.target.closest(s);let x;
  if(x=g('[data-open]')){$(x.dataset.open).showModal();return}
  if(x=g('[data-close]')){x.closest('dialog').close();return}
  if(x=g('[data-fp]')){fPos=x.dataset.fp;renderPlayers();return}
  if(x=g('[data-v3]')){view3d=+x.dataset.v3;renderTeams();draw3d();return}
  if(x=g('[data-prof]')){openProf(x.dataset.prof);return}
  if(x=g('[data-rk]')){rkTab=x.dataset.rk;renderRank();return}
  if(x=g('[data-rkpos]')){rkPos=x.dataset.rkpos;renderRank();return}
  if(x=g('[data-card]')){dlCard(x.dataset.card,x);return}
  if(x=g('[data-pick]')){doPick(x.dataset.pick);return}
  if(x=g('[data-match]')){openMatch(x.dataset.match,+x.dataset.a,+x.dataset.b,x.dataset.st);return}
  if(x=g('[data-del]')){const id=x.dataset.del,p=P[id];if(S.picks.some(k=>k.pid===id))return say('mMan','Ya está elegido: deshaz el pick primero.',1);if(!await ask('¿Quitar jugador?',`${p?.ea||''} saldrá de la lista.`))return;try{await put('players',id,null)}catch{say('mMan','No se pudo quitar.',1)}return}
  if(x=g('[data-delsan]')){if(!await ask('¿Deshacer sanción?','Se recalcula el nivel como si no hubiera pasado.'))return;try{await put('sanc',x.dataset.delsan,null)}catch{say('mSan','No se pudo deshacer.',1)}return}
  if(x=g('[data-deled]')){if(!await ask('¿Borrar edición del historial?','Los partidos se quedan en el ranking.'))return;try{await put('eds',x.dataset.deled,null)}catch{}return}
});
document.addEventListener('change',async e=>{
  const x=e.target;if(x.id==='xiSel'){xiEd=x.value;renderRank();return}if(!admin)return;
  if(x.dataset.tier!=null){const ts={...S.tiers},k='k'+low(x.dataset.tier);if(x.value==='3')for(const o in ts)if(ts[o]===3)delete ts[o];if(x.value==='')delete ts[k];else ts[k]=+x.value;const o=$('dProf').open&&x.closest('#dProf');saveState({tiers:ts});if(o)$('profBody').querySelector('[data-tier]').outerHTML=divSel(x.dataset.tier);return}
  if(x.dataset.form!=null){selK=null;saveState({forms:{...S.forms,[x.dataset.form]:x.value}});return}
  if(x.dataset.ppos!=null){const i=+x.dataset.ppos;const picks=S.picks.map((p,k)=>k===i?{...p,pos:x.value}:p);saveState({picks})}
  else if(x.dataset.cpos!=null){const ci=+x.dataset.cpos,cp=[...(S.capPos||[])];cp[ci]=x.value;saveState({capPos:cp})}
  else if(x.dataset.e1||x.dataset.e2!=null){const id=x.dataset.e1||x.dataset.e2,p=P[id];if(!p)return;const n={...p};if(x.dataset.e1)n.pos1=x.value;else n.pos2=x.value;if(n.pos2===n.pos1)n.pos2='';try{await put('players',id,n)}catch{say('mMan','No se pudo cambiar.',1)}}
});
function doPick(pid){const t=turn();if(!t||S.picks.some(p=>p.pid===pid))return;const pl=P[pid]||{},pos=pl.pos1;const picks=[...S.picks,{pid,cap:t.cap,round:t.round,pos,at:Date.now()}];saveState({picks,pausedAt:0,turnAt:Date.now(),phase:picks.length>=S.caps.length*S.rounds.length?'done':'draft'});if(demo)announce()}
let autoBusy=0;function autoPick(){if(autoBusy>Date.now())return;autoBusy=Date.now()+4000;const t=turn(),tk=takenMap();const c=plist().filter(p=>!(p.id in tk)&&capIdx(p.ea)<0);const e=c.filter(p=>elig(p,t));const pool=e.length?e:c;if(pool.length)doPick(pool[Math.floor(Math.random()*pool.length)].id)}

// panel
$('fSub').addEventListener('submit',async e=>{e.preventDefault();const i=$('cbOut').value,pid=$('cbIn').value;if(i===''||!pid)return say('mSub','Elige quién sale y quién entra.',1);
  const k=S.picks[+i],inn=P[pid];if(!k||!inn||S.picks.some(x=>x.pid===pid))return say('mSub','Ese jugador ya no está libre.',1);
  if(!await ask('¿Hacer el cambio?',`Entra ${inn.ea} por ${P[k.pid]?.ea||'el jugador borrado'} en ${club(k.cap)}. Los partidos ya jugados no cambian.`))return;
  document.activeElement?.blur();if(await saveState({picks:S.picks.map((x,j)=>j===+i?{...x,pid}:x)}))say('mSub','Cambio hecho.')});
$('bRand').onclick=()=>{const n=+$('nCaps').value,l=plist().map(p=>p.ea);if(l.length<n)return say('mCfg',`Hacen falta al menos ${n} apuntados.`,1);
  for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]]}
  drawCaps(Array.from({length:n},(_,i)=>({name:l[i],club:$('cC'+i)?.value||''})));try{saveState(readCfg()).then(k=>k&&say('mCfg','Capitanes sorteados: '+l.slice(0,n).join(', ')))}catch{}};
$('bCard').onclick=()=>{const m=me&&P[me];if(m)dlCard(m.ea,$('bCard'))};
$('bWa').onclick=()=>open('https://wa.me/?text='+encodeURIComponent(avisoTxt()),'_blank','noopener');
$('bInfo').onclick=()=>{
  const d=$('whenD').value,h=$('whenT').value;let we='';
  if(!!d!==!!h)we='Pon día y hora, o deja los dos vacíos.';else if(d){const w=new Date(d+'T'+h);if(isNaN(w))we='Fecha u hora no válidas.';else if(w<Date.now())we='Esa fecha y hora ya han pasado.'}
  ['whenD','whenT'].forEach(i=>$(i).setAttribute('aria-invalid',we?'true':'false'));$('whenE').textContent=we;
  let ok=!we;
  ok&=fieldErr('twitch',httpsOk($('twitch').value.trim())?'':'Tiene que ser un enlace que empiece por https://');
  ok&=fieldErr('discord',httpsOk($('discord').value.trim())?'':'Tiene que ser un enlace que empiece por https://');
  if(!ok)return;
  saveState({edName:$('edName').value.trim().slice(0,40)||'Edición',when:d&&h?d+'T'+h:'',twitch:$('twitch').value.trim(),discord:$('discord').value.trim()}).then(k=>k&&say('mInfo','Datos guardados.'));
};
$('bOpen').onclick=()=>{if(!S.open&&!whenDate())return say('mInfo','Primero guarda el día y la hora del draft.',1);saveState({open:!S.open})};
function avisoTxt(){const w=whenDate();return `⚡ DRAFT COBAYIL · ${S.edName}\nInscripción ${S.open?'ABIERTA':'cerrada'}${w?'\nDraft: '+w.toLocaleString('es-ES',{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}):''}\nApúntate aquí: https://draftcobayil.netlify.app/#apuntarse${S.twitch?'\nDirecto: '+S.twitch:''}`}
$('bCopyAviso').onclick=async()=>{const txt=avisoTxt();try{await navigator.clipboard.writeText(txt);say('mInfo','Aviso copiado.')}catch{say('mInfo','No se pudo copiar.',1)}};
$('fMan').addEventListener('submit',async e=>{
  e.preventDefault();const ea=$('mEa').value.trim(),p1=$('mP1').value,p2=$('mP2').value;
  const err=!EA_RE.test(ea)?'ID de EA no válido (3-24 caracteres).':Object.values(P).some(p=>low(p.ea)===low(ea))?'Ese ID ya está en la lista.':!p1?'Falta la posición principal.':'';
  if(err)return say('mMan',err,1);
  try{await put('players',uid('m-'),{ea,pos1:p1,pos2:p2===p1?'':p2,plat:'',at:Date.now(),manual:true});$('fMan').reset();say('mMan','Añadido.')}catch{say('mMan','No se pudo añadir.',1)}
});
$('fSan').addEventListener('submit',async e=>{
  e.preventDefault();const ea=$('sEa').value.trim(),k=$('sKind').value,pts=k==='noshow'?-40:k==='ban'?0:Math.round(+$('sPts').value);
  if(!EA_RE.test(ea))return say('mSan','Escribe un ID de EA válido.',1);
  if(k==='ajuste'&&(!pts||Math.abs(pts)>300))return say('mSan','El ajuste va de −300 a 300 y no puede ser 0.',1);
  try{await put('sanc',uid('s-'),{ea,kind:k,pts,why:$('sWhy').value.trim().slice(0,80),at:Date.now()});$('fSan').reset();say('mSan',k==='ban'?'Baneado: ya no sale en el ranking.':'Aplicado.')}catch{say('mSan','No se pudo aplicar.',1)}
});
$('nCaps').onchange=()=>{const cur=Array.from({length:8},(_,i)=>({name:$('cN'+i)?.value??S.caps[i]?.name??'',club:$('cC'+i)?.value||S.caps[i]?.club||''}));drawCaps(cur)};
function readCfg(){
  const n=+$('nCaps').value,caps=Array.from({length:n},(_,i)=>({name:$('cN'+i).value.trim().slice(0,24),club:$('cC'+i).value.trim().slice(0,30)||'Equipo '+(i+1)}));
  const np=$('nPicks').value.trim();
  if(!fieldErr('nPicks',!/^\d{1,2}$/.test(np)||+np<1||+np>15?'Pon un número de 1 a 15.':''))throw 0;
  const rounds=Array(+np).fill('LIBRE');
  const dup=caps.map(c=>low(c.name)).filter(Boolean).find((c,i,a)=>a.indexOf(c)!==i);if(dup){say('mCfg','Hay un capitán repetido.',1);throw 0}
  return{caps,rounds,secs:Math.min(600,Math.max(10,Math.round(+$('secs').value)||60)),snake:$('snake').checked};
}
$('bSave').onclick=()=>{try{saveState(readCfg()).then(k=>k&&say('mCfg','Equipos guardados.'))}catch{}};
$('bStart').onclick=async()=>{
  let c;try{c=readCfg()}catch{return}
  if(c.caps.some(k=>!k.name))return say('mCfg','Elige a todos los capitanes de la lista de inscritos.',1);
  const need=c.caps.length*c.rounds.length,have=Object.values(P).filter(p=>!c.caps.some(k=>low(k.name)===low(p.ea))).length;
  if(!await ask('¿Sortear y empezar?',`Se cierra la inscripción y se sortea el orden. Hacen falta ${need} jugadores y hay ${have}.`))return;
  const order=[...c.caps.keys()];for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
  saveState({...c,capPos:[],lu:{},open:false,phase:'draft',order,picks:[],pausedAt:0,turnAt:Date.now()});location.hash='sala';
};
$('bClockReset').onclick=()=>saveState({turnAt:Date.now(),pausedAt:0});
$('bPause').onclick=()=>saveState(S.pausedAt?{turnAt:S.turnAt+Date.now()-S.pausedAt,pausedAt:0}:{pausedAt:Date.now()});
$('bUndo').onclick=()=>saveState({picks:S.picks.slice(0,-1),phase:'draft',turnAt:Date.now(),pausedAt:0});
$('bCopyRes').onclick=async()=>{const txt=`⚡ DRAFT COBAYIL · ${S.edName}\n\n`+S.caps.map((c,ci)=>`${club(ci)}\n`+roster(ci).map(x=>`  ${x.pos} · ${x.ea}${x.cap?' (C)':''}`).join('\n')).join('\n\n');try{await navigator.clipboard.writeText(txt);say('mRes','Plantillas copiadas.')}catch{say('mRes','No se pudo copiar.',1)}};
$('bNew').onclick=async()=>{
  if(!await ask('¿Cerrar la edición?','Se guarda en el historial con su campeón, se vacía la lista de apuntados y empieza una edición nueva. Capitanes y rondas se mantienen.'))return;
  const B=bracket(),fin=B[B.length-1].ms[0];
  const ed={name:S.edName,at:Date.now(),teams:S.caps.map((c,i)=>({club:club(i),cap:c.name,roster:roster(i).map(x=>({ea:x.ea,pos:x.pos}))})),champ:fin.w};
  try{if(S.picks.length)await put('eds',S.ed,ed);for(const id of Object.keys(P))await put('players',id,null)}catch{return say('mRes','No se pudo cerrar la edición.',1)}
  const n=(+(/\d+/.exec(S.edName)||[0])[0]||0)+1;
  saveState({open:false,phase:'signup',ed:uid('e'),edName:'Edición '+n,order:[],picks:[],capPos:[],lu:{},turnAt:0,pausedAt:0,when:''}).then(k=>k&&say('mRes','Edición guardada en el historial.'));
};

// partido
let curMatch=null;
function openMatch(id,a,b,st){
  curMatch={id,a,b,st};const m=M[id]||{};
  $('dMatchT').textContent=st+': resultado';$('gAL').textContent=club(a);$('gBL').textContent=club(b);
  $('gA').value=m.ga??'';$('gB').value=m.gb??'';fieldErr('gA','');fieldErr('gB','');$('gE').textContent='';
  $('pen').innerHTML=`<option value="">No hubo penaltis</option><option value="a">${esc(club(a))}</option><option value="b">${esc(club(b))}</option>`;$('pen').value=m.pen||'';
  const ros=[...roster(a),...roster(b)];$('mvp').innerHTML='<option value="">Sin MVP</option>'+ros.map(x=>`<option>${esc(x.ea)}</option>`).join('');$('mvp').value=m.mvp||'';
  $('bDelMatch').hidden=!M[id];$('dMatch').showModal();
}
$('fMatch').addEventListener('submit',async e=>{
  e.preventDefault();const {id,a,b,st}=curMatch,ga=$('gA').value.trim(),gb=$('gB').value.trim(),pen=$('pen').value;
  const okN=v=>/^\d{1,2}$/.test(v)&&+v<=30;let err='';
  if(!okN(ga)||!okN(gb))err='Los goles van de 0 a 30.';else if(+ga===+gb&&!pen)err='Hay empate: elige quién pasa en penaltis.';else if(+ga!==+gb&&pen)err='Sin empate no hay penaltis: deja “No hubo penaltis”.';
  fieldErr('gA',err&&!okN(ga)?' ':'');fieldErr('gB',err&&!okN(gb)?' ':'');$('gE').textContent=err;if(err)return;
  try{await put('matches',id,{ed:S.ed,st,ta:a,tb:b,ca:club(a),cb:club(b),ga:+ga,gb:+gb,pen,mvp:$('mvp').value,ra:roster(a).map(x=>x.ea),rb:roster(b).map(x=>x.ea),at:M[id]?.at||Date.now()});$('dMatch').close()}catch{$('gE').textContent='No se pudo guardar.'}
});
$('bDelMatch').onclick=async()=>{if(!curMatch)return;try{await put('matches',curMatch.id,null);$('dMatch').close()}catch{}};

// perfil
function openProf(ea){
  const rk=rankOf(ea),pl=signed(ea);if(!rk&&!pl)return;const p=rk||{ea:pl.ea,r:1000,pj:0,g:0,e:0,p:0,mvp:0,tit:0,dr:0,ns:0,hist:[],posc:{}},pos=RANK.indexOf(p)+1,md=medalsOf(p);
  const h=p.hist,W=460,H=90;let path='';if(h.length){const rs=[1000,...h.map(x=>x.r)],mn=Math.min(...rs)-10,mx=Math.max(...rs)+10;path=rs.map((r,i)=>`${i?'L':'M'}${(i/(rs.length-1||1)*W).toFixed(1)} ${(H-(r-mn)/(mx-mn)*H).toFixed(1)}`).join(' ')}
  $('profBody').innerHTML=`<div class="prof">${shirt(pl?.pos1||mainPos(p),null,`${p.ea}${pl?', '+(PNAME[pl.pos1]||pl.pos1):''}`)}<div><h2 id="dProfT" style="margin:0;overflow-wrap:anywhere">${esc(p.ea)}</h2>${divSel(p.ea)} <span class="note">${pos?pos+'º del ranking':'Sin partidos todavía'}${pl?` · ${esc(pl.pos1)}${pl.pos2?'/'+esc(pl.pos2):''}`:''}</span></div></div>
  <div class="kpi"><div><b>${p.r}</b><small>Nivel</small></div><div><b>${p.g}-${p.e}-${p.p}</b><small>G-E-P en ${p.pj}</small></div><div><b>${p.tit}</b><small>Títulos · ${p.dr} ${p.dr===1?'draft':'drafts'}</small></div></div>
  ${path?`<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Evolución del nivel de ${esc(p.ea)}: de 1000 a ${p.r}"><path d="${path}" fill="none" stroke="var(--hl)" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>`:''}
  <h3>Medallas (${md.length} de ${MEDALS.length})</h3><div class="mds">${md.map(m=>`<span title="${m[2]}">${m[0]} ${m[1]}</span>`).join('')||'<span class="note">Ninguna todavía.</span>'}</div>
  <h3>Últimos movimientos</h3><ul style="padding-left:18px;margin:0">${h.slice(-6).reverse().map(x=>`<li>${esc(x.l)} · <b style="color:${x.d>=0?'var(--hl)':'var(--red)'}">${x.d>=0?'+':''}${x.d}</b></li>`).join('')||'<li class="note">Sin partidos todavía.</li>'}</ul>
  <p class="note">MVP ${p.mvp} ${p.mvp===1?'vez':'veces'}${p.ns?` · ${p.ns} plantón${p.ns>1?'es':''}`:''}.</p><button type="button" class="btn" data-card="${esc(p.ea)}">Descargar cromo</button>`;
  $('dProf').showModal();
}

// ================= ruta y 404 =================
const ROUTES=['draft','sala','directo','normas','partidos','ranking','historial','panel'];
let ready=false;
function route(){
  let h=decodeURIComponent(location.hash.slice(1))||'draft',anchor=null;
  if(h==='pizarra'||h==='libres'){anchor=h;h='sala'}
  if(h==='inicio')h='draft';
  if(h==='apuntados'||h==='apuntarse'){anchor=h;h='draft'}
  const shown=h==='draft'?['inicio','apuntarse','apuntados']:h==='panel'&&!admin?['gate']:[h];
  const bad=!ROUTES.includes(h);
  $('nf').hidden=!bad;$('main').hidden=bad;
  document.querySelectorAll('main>[data-v]').forEach(v=>v.classList.toggle('on',!bad&&shown.includes(v.id)));
  document.querySelectorAll('nav a').forEach(a=>{if(a.getAttribute('href')==='#'+h&&!bad)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  if(anchor)requestAnimationFrame(()=>$(anchor).scrollIntoView());else scrollTo({top:0,behavior:'instant'});
  document.body.classList.toggle('tv-on',h==='directo'&&!bad);if(h==='directo')renderTV();
}
addEventListener('hashchange',route);route();

// ================= cookies =================
if(!store.get('cd-ok'))$('ck').hidden=false;
$('ckOk').onclick=()=>{store.set('cd-ok','1');$('ck').hidden=true};
if(store.get('cd-free'))$('fFree').checked=true;

// ================= carga perezosa de librerías =================
const libs={};function load(src){return libs[src]||(libs[src]=new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=ko;document.body.appendChild(s)}))}
const L3='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',LG='https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js',LC='https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js';
function near(el,fn){const io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){io.disconnect();fn()}},{rootMargin:'400px'});io.observe(el)}
near($('pizarra'),()=>load(L3).then(()=>{progress('3d');init3d()}).catch(()=>{$('stWait').textContent='No se pudo cargar la pizarra 3D. La alineación está en la lista.'}));
near($('ranking'),()=>load(LC).then(()=>{progress('graficas');renderRank();if(admin)renderStats()}).catch(()=>{}));
near($('panel'),()=>load(LC).then(()=>{if(admin)renderStats()}).catch(()=>{}));
if(!RM)setTimeout(()=>load(LG).then(()=>progress('animaciones')).catch(()=>{}),2500);else progress('animaciones');

// ================= anuncio del pick =================
function announce(){const p=S.picks[S.picks.length-1];if(!p)return;const pl=P[p.pid];$('cantB').textContent=pl?.ea||'Fichaje';$('cantC').textContent='→ '+club(p.cap);const el=$('cant');
  if(RM){return}
  if(window.gsap){gsap.killTweensOf(el.firstElementChild);gsap.set(el,{visibility:'visible'});gsap.timeline({onComplete:()=>gsap.set(el,{visibility:'hidden'})}).fromTo(el.firstElementChild,{scale:.5,rotate:-6,opacity:0},{scale:1,rotate:0,opacity:1,duration:.5,ease:'back.out(2)'}).to(el.firstElementChild,{opacity:0,y:-30,duration:.4,delay:1.6})}
  else{el.classList.remove('css');void el.offsetWidth;el.classList.add('css')}}

// ================= gráficas =================
let chD,chV;
function chartColors(){const dark=getComputedStyle(document.body).backgroundColor.match(/\d+/g).slice(0,3).reduce((a,b)=>a+ +b,0)<380;return{bar:dark?'#ffd23f':'#b5122b',ink:dark?'#f4eeee':'#1d1416',grid:dark?'#ffffff22':'#00000018'}}
function drawDivChart(cnt){if(!window.Chart)return;const c=chartColors(),data={labels:cnt.map(x=>x[0]),datasets:[{data:cnt.map(x=>x[1]),backgroundColor:c.bar,borderRadius:6}]};
  if(chD){chD.data=data;chD.update();return}
  chD=new Chart($('chDiv'),{type:'bar',data,options:{maintainAspectRatio:false,animation:RM?false:{duration:500},plugins:{legend:{display:false}},scales:{x:{ticks:{color:c.ink},grid:{display:false}},y:{beginAtZero:true,ticks:{color:c.ink,precision:0},grid:{color:c.grid}}}}})}
let VALL={};
function renderStats(){
  const docs=Object.values(VALL),days=[];for(let i=13;i>=0;i--){const d=new Date(Date.now()-i*864e5);days.push(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`)}
  const uniq=days.map(d=>docs.filter(x=>x.days?.[d]).length),views=days.map(d=>docs.reduce((s,x)=>s+(x.days?.[d]||0),0));
  const sec={};docs.forEach(x=>Object.entries(x.sec||{}).forEach(([k,v])=>sec[k]=(sec[k]||0)+v));
  $('kpi').innerHTML=`<div><b>${uniq[13]}</b><small>Personas hoy</small></div><div><b>${views.reduce((a,b)=>a+b,0)}</b><small>Visitas en 14 días</small></div><div><b>${docs.length}</b><small>Personas distintas en total</small></div>`;
  $('tSec').innerHTML=Object.entries(sec).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<tr><td>${esc(k)}</td><td class="num">${v}</td></tr>`).join('')||'<tr><td colspan="2" class="note">Sin datos todavía.</td></tr>';
  if(!window.Chart)return;const c=chartColors(),data={labels:days.map(d=>d.slice(8)+'/'+d.slice(5,7)),datasets:[{label:'Personas',data:uniq,backgroundColor:c.bar,borderRadius:4}]};
  if(chV){chV.data=data;chV.update();return}
  chV=new Chart($('chVis'),{type:'bar',data,options:{maintainAspectRatio:false,animation:false,plugins:{legend:{display:false}},scales:{x:{ticks:{color:c.ink},grid:{display:false}},y:{beginAtZero:true,ticks:{color:c.ink,precision:0},grid:{color:c.grid}}}}})}

// ================= pizarra 3D =================
let T3=null;
function init3d(){
  const THREE=window.THREE,cv=$('cv'),stage=$('stage');
  const r=new THREE.WebGLRenderer({canvas:cv,antialias:true});r.setPixelRatio(Math.min(2,devicePixelRatio));
  const scene=new THREE.Scene();scene.background=new THREE.Color('#1a1214');
  const cam=new THREE.PerspectiveCamera(45,1,1,500);
  scene.add(new THREE.HemisphereLight(0xffffff,0x224433,.9));const sun=new THREE.DirectionalLight(0xffffff,.7);sun.position.set(30,80,20);scene.add(sun);
  const tc=document.createElement('canvas');tc.width=512;tc.height=768;const g=tc.getContext('2d');
  for(let i=0;i<12;i++){g.fillStyle=i%2?'#11593b':'#0f4e34';g.fillRect(0,i*64,512,64)}
  g.strokeStyle='#f6f8f2cc';g.lineWidth=5;g.strokeRect(16,16,480,736);g.beginPath();g.moveTo(16,384);g.lineTo(496,384);g.stroke();g.beginPath();g.arc(256,384,62,0,7);g.stroke();
  g.strokeRect(126,16,260,110);g.strokeRect(126,642,260,110);g.strokeRect(196,16,120,40);g.strokeRect(196,712,120,40);
  const tex=new THREE.CanvasTexture(tc);
  const pitch=new THREE.Mesh(new THREE.PlaneGeometry(68,102),new THREE.MeshLambertMaterial({map:tex}));pitch.rotation.x=-Math.PI/2;
  const world=new THREE.Group();world.add(pitch);scene.add(world);
  const team=new THREE.Group();world.add(team);
  let rotY=0,tilt=.85,drag=null,dist=105;
  const place=()=>{cam.position.set(0,Math.sin(tilt)*dist,Math.cos(tilt)*dist);cam.lookAt(0,0,0);world.rotation.y=rotY};
  const size=()=>{const w=stage.clientWidth,h=stage.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  new ResizeObserver(size).observe(stage);size();
  stage.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,r:rotY,t:tilt};stage.setPointerCapture(e.pointerId);stage.style.cursor='grabbing'});
  stage.addEventListener('pointermove',e=>{if(!drag)return;rotY=drag.r+(e.clientX-drag.x)*.01;tilt=Math.max(.35,Math.min(1.45,drag.t+(e.clientY-drag.y)*.006));place()});
  const up=()=>{drag=null;stage.style.cursor=''};stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
  stage.addEventListener('wheel',e=>{e.preventDefault();dist=Math.max(60,Math.min(160,dist+e.deltaY*.08));place()},{passive:false});
  let vis=true;new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(stage);
  const loop=()=>{requestAnimationFrame(loop);if(!vis)return;if(!drag&&!RM)rotY+=.0015;place();r.render(scene,cam)};
  T3={THREE,team};$('stWait').remove();loop();draw3d();
}
function label3d(THREE,text,sub){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.fillStyle='#0b1f17dd';g.beginPath();g.roundRect?g.roundRect(8,14,496,100,24):g.rect(8,14,496,100);g.fill();g.fillStyle='#ffd23f';g.font='600 30px Archivo, sans-serif';g.textAlign='center';g.fillText(sub,256,52);g.fillStyle='#f6f8f2';g.font='900 46px "Big Shoulders Display", Impact, sans-serif';g.fillText(text.length>18?text.slice(0,17)+'…':text,256,100);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false}));s.scale.set(16,4,1);return s}
function draw3d(){
  if(!T3)return;const {THREE,team}=T3;while(team.children.length){const o=team.children.pop();o.traverse?.(x=>{x.geometry?.dispose();x.material?.map?.dispose();x.material?.dispose()})}
  const ro=roster(view3d),[bg]=TC[view3d%8];
  placed(view3d).filter(x=>!x.slot).forEach(x=>{const bx=(x.left-50)*.68,bz=(50-x.top)*1.02;
    const gp=new THREE.Group();gp.position.set(bx,0,-bz);
    const body=new THREE.Mesh(new THREE.CylinderGeometry(1.8,2.2,5,20),new THREE.MeshLambertMaterial({color:bg}));body.position.y=2.5;
    const head=new THREE.Mesh(new THREE.SphereGeometry(1.4,16,12),new THREE.MeshLambertMaterial({color:0xe0b48c}));head.position.y=6.3;
    const base=new THREE.Mesh(new THREE.CircleGeometry(3,24),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.3}));base.rotation.x=-Math.PI/2;base.position.y=.05;
    const lb=label3d(THREE,x.ea,`${x.cap?'C · ':''}${PNAME[x.pos]||x.pos}`);lb.position.y=10.5;
    gp.add(base,body,head,lb);team.add(gp)});
  $('cv').setAttribute('aria-label',`Pizarra 3D de ${club(view3d)}: ${ro.length?ro.map(x=>x.ea+' de '+x.pos).join(', '):'sin jugadores todavía'}. La misma alineación está en la lista de al lado.`);
}

// ================= analítica =================
const secSeen=new Set();let vChain=Promise.resolve(),vTimer;
function trackVisit(){
  if(!me||demo)return;
  vChain=vChain.then(async()=>{const sn=await db.doc('visits/'+me).get();const d=sn.exists?sn.data():{};VIS={days:{...(d.days||{})},sec:{...(d.sec||{})}};const t=today();VIS.days[t]=(VIS.days[t]||0)+1;const keys=Object.keys(VIS.days).sort();keys.slice(0,Math.max(0,keys.length-60)).forEach(k=>delete VIS.days[k]);await db.doc('visits/'+me).set(VIS)}).catch(()=>{});
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting&&!secSeen.has(x.target.id)){secSeen.add(x.target.id);VIS.sec=VIS.sec||{};VIS.sec[x.target.id]=(VIS.sec[x.target.id]||0)+1;clearTimeout(vTimer);vTimer=setTimeout(()=>{vChain=vChain.then(()=>db.doc('visits/'+me).set(VIS)).catch(()=>{})},3000)}}),{threshold:.35});
  ['inicio','sala','apuntados','apuntarse','normas','partidos','ranking','historial'].forEach(i=>io.observe($(i)));
}

// ================= modo prueba =================
function startDemo(){
  if(live)return;demo=true;admin=true;$('demo').hidden=false;document.querySelectorAll('.adm').forEach(e=>e.hidden=false);
  const s=[['ElPibeDelDC','DC','MV'],['MuroDeBerlin','DFC',''],['ManosDeTrapo','POR',''],['Carrilero_9','CARR','DFC'],['ZidaneDeBarrio','MV','MCD'],['Pivote4','MCD','DFC'],['RayoLateral','CARR',''],['ElCalvo10','MV',''],['Cabezazo','DC',''],['Pulpo1','POR',''],['Tanque_DFC','DFC','MCD'],['LateralBala','CARR','MV'],['Ariete77','DC',''],['Escoba','MCD',''],['Central_Gris','DFC',''],['Volante8','MV','MCD'],['Muralla','DFC','CARR'],['Portero_Gato','POR',''],['CapitanAzul','MV','DC'],['CapitanRojo','MCD',''],['ElGafas','DFC',''],['Rulo','DC','']];
  s.forEach(([ea,a,b],i)=>P['d'+i]={ea,pos1:a,pos2:b,plat:['PS5','Xbox Series','PC'][i%3],at:Date.now()-(20-i)*60000});
  const t0=Date.now()-30*864e5;
  M['old-1']={ed:'e0',st:'Final',ca:'Atlético Sofá',cb:'Real Mando',ga:3,gb:2,pen:'',mvp:'ElPibeDelDC',ra:['ElPibeDelDC','Pulpo1','MuroDeBerlin','ZidaneDeBarrio','RayoLateral'],rb:['Cabezazo','ManosDeTrapo','Tanque_DFC','ElCalvo10','ExtremoTurbo'],at:t0};
  M['old-2']={ed:'e0b',st:'Final',ca:'Los Del Lag',cb:'Deportivo Drift',ga:1,gb:1,pen:'b',mvp:'Pivote4',ra:['Cabezazo','Pulpo1','Carrilero_9','ElCalvo10'],rb:['Pivote4','ManosDeTrapo','MuroDeBerlin','ExtremoTurbo'],at:t0+7*864e5};
  const dp=ea=>({ea,pos:s.find(x=>x[0]===ea)?.[1]||'DC'}),de=(name,m,champ)=>({name,at:m.at,champ,teams:[{club:m.ca,cap:m.ra[0],roster:m.ra.map(dp)},{club:m.cb,cap:m.rb[0],roster:m.rb.map(dp)}]});
  E['e0']=de('Edición 0',M['old-1'],0);E['e0b']=de('Edición 0 bis',M['old-2'],1);
  VALL={a:{days:{[today()]:3},sec:{inicio:3,sala:2,ranking:1}},b:{days:{[today()]:1},sec:{inicio:1,normas:1}}};
  const w=new Date(Date.now()+3*864e5);w.setHours(22,0,0,0);
  S={...S,open:true,edName:'Edición 1',when:`${w.getFullYear()}-${String(w.getMonth()+1).padStart(2,'0')}-${String(w.getDate()).padStart(2,'0')}T22:00`,caps:[{name:'CapitanAzul',club:'Atlético Sofá'},{name:'CapitanRojo',club:'Real Mando'},{name:'ElGafas',club:'Los Del Lag'},{name:'Rulo',club:'Deportivo Drift'}],rounds:Array(6).fill('LIBRE'),secs:45};
  progress('datos');render();ready=true;route();
}

// ================= arranque =================
const FBC=window.FB_CONFIG;const useFB=!window.claude?.use&&!!FBC?.apiKey;
const SDK='https://www.gstatic.com/firebasejs/10.14.1/firebase-';
const loadJs=src=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>ko(new Error('No carga '+src));document.head.appendChild(s)});
let fbAuth=null;
function dbDown(msg){const b=$('demo');b.textContent=msg;b.hidden=false;progress('datos');ready=true;route();orgBox();if(!fbAuth)$('gateP').textContent='Ahora no hay conexión con la base de datos. Recarga la página.'}
// Conecta con Firebase: visitantes anónimos; el organizador entra con Google y se reconoce por la colección "admins".
async function connectFB(){
  await loadJs(SDK+'app-compat.js');await Promise.all([loadJs(SDK+'auth-compat.js'),loadJs(SDK+'firestore-compat.js')]);
  const app=firebase.initializeApp(FBC);fbAuth=app.auth();
  const fdb=app.firestore();fdb.settings({ignoreUndefinedProperties:true});
  if(FBC.emulator){fbAuth.useEmulator('http://127.0.0.1:9099');fdb.useEmulator('127.0.0.1',8085)}
  let u=await new Promise(r=>{const off=fbAuth.onAuthStateChanged(x=>{off();r(x)})});
  if(!u)u=(await fbAuth.signInAnonymously()).user;
  const usr={id:async()=>u.uid,isOwner:async()=>{if(u.isAnonymous)return false;try{return(await fdb.doc('admins/'+u.uid).get()).exists}catch{return false}},google:!u.isAnonymous,uid:u.uid,email:u.email};
  return{db:fdb,user:usr}
}
function orgBox(){
  const b=$('bOrg');if(!b)return;const gp=$('gateP'),gb=$('bGate');
  if(!useFB){b.parentElement.hidden=true;if(ready)gp.textContent='Esta parte es solo para los admins del draft.';return}
  const g=user?.google;b.textContent=g?'Salir del modo admin':'Entrar como admin';
  const n=$('orgInfo');n.hidden=!(g&&!admin);
  if(g&&!admin)n.innerHTML=`Has entrado con ${esc(user.email||'Google')}, pero esta cuenta no es admin. Tu código: <code>${esc(user.uid)}</code>. Para activarla, crea en Firestore un documento con ese código en la colección <b>admins</b>.`;
  if(ready&&!admin){gb.hidden=false;gb.textContent=g?'Cambiar de cuenta':'Entrar con Google';if(g)gp.innerHTML=n.innerHTML;else gp.textContent='Entra con la cuenta de Google que tiene permiso de admin.'}
}
$('bGate').onclick=()=>$('bOrg').click();
$('bOrg')?.addEventListener('click',async()=>{
  if(!fbAuth)return;
  try{if(user?.google){await fbAuth.signOut()}else{await fbAuth.signInWithPopup(new firebase.auth.GoogleAuthProvider())}location.reload()}
  catch(e){if(e?.code!=='auth/popup-closed-by-user')alert('No se pudo entrar: '+(e?.message||e))}
});
render();orgBox();
const fb=useFB?null:setTimeout(startDemo,10000);
(async()=>{
  try{
    if(useFB){({db,user}=await connectFB())}
    else{db=await window.claude?.use?.('db');if(!db){clearTimeout(fb);return startDemo()}user=await window.claude.use('user')}
    admin=(await user?.isOwner?.())??false;
    try{me=await user?.id()}catch{}
    if(admin)document.querySelectorAll('.adm').forEach(e=>e.hidden=false);ready=true;route();orgBox();
    const need=new Set(['state','players']);const got=s=>{need.delete(s);if(!need.size&&!live){live=true;clearTimeout(fb);progress('datos');trackVisit()}};
    const sub=(col,setter)=>db.collection(col).onSnapshot(sn=>{const o={};sn.docs.forEach(d=>o[d.id]=d.data());setter(o);got(col);render()},e=>{console.warn(col,e);got(col)});
    db.doc('state/main').onSnapshot(sn=>{if(sn.exists)S={...DEF,...sn.data()};const n=S.picks.length;if(prevPicks!=null&&n>prevPicks&&live)announce();prevPicks=n;got('state');render()},e=>{console.warn(e);got('state')});
    sub('players',o=>P=o);sub('matches',o=>M=o);sub('eds',o=>E=o);sub('sanc',o=>SA=o);
    if(admin)sub('visits',o=>{VALL=o});
  }catch(e){console.warn(e);clearTimeout(fb);if(useFB)dbDown('No se pudo conectar con la base de datos. Revisa tu conexión y recarga la página.');else startDemo()}
})();
}
