// ESTAFA · pestaña Lotería. Cada SH del bloque = 1 boleto (×multiplicador para quien comenta o da endorse).
// Los números (0000–9999) se reparten al azar con una semilla fija, uno distinto por boleto.
// Usa D, M, es, pct, fmtR y MES de estafa.js. Configuración en data/loteria.js (window.LOTERIA).
(function(){
const L=window.LOTERIA,sec=document.getElementById('loteria');
if(!L||!sec){const a=document.querySelector('nav a[data-tab="loteria"]');if(a)a.remove();const t=document.getElementById('tab-loteria');if(t)t.remove();return}
const $=id=>document.getElementById(id);
const CC=L.moneda||'cc',money=v=>es(Math.round(v))+' '+CC,K=L.cifras||4,TOT=10**K;
const dt=s=>new Date(s+'T12:00:00');
const pad=n=>String(n).padStart(K,'0');
const LAST=D.days[D.days.length-1];
const st=LAST<L.desde?'proximo':LAST<=L.hasta?'curso':'terminado';
const bonus=new Set((L.bonus||[]).map(Number)),MUL=L.multiplicador||2,MINB=L.minimo_con_bonus||0;

// Boletos por piloto
const sh=new Map();M.forEach(m=>{const s=D.days[m.d];if(s>=L.desde&&s<=L.hasta)sh.set(m.p,(sh.get(m.p)||0)+1)});
const P=[];D.names.forEach((name,p)=>{const v=sh.get(p)||0,b=bonus.has(D.ids[p]);const n=b?Math.max(v*MUL,MINB):v;if(n>0)P.push({p,name,id:D.ids[p],sh:v,b,n,nums:[]})});
P.sort((a,b)=>a.id-b.id);
const N=P.reduce((s,x)=>s+x.n,0);

// Reparto de números: barajado de 0..TOT-1 con un generador fijo a partir de la semilla
function seedFn(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}
 return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return(h^=h>>>16)>>>0}}
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const owner=new Map();   // número -> piloto
if(N<=TOT){const rnd=mulberry(seedFn(L.semilla||'')());const nums=[...Array(TOT).keys()];
 for(let i=TOT-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[nums[i],nums[j]]=[nums[j],nums[i]]}
 let k=0;P.forEach(x=>{for(let i=0;i<x.n;i++){const v=nums[k++];x.nums.push(v);owner.set(v,x)}x.nums.sort((a,b)=>a-b)})}
const SHOWN=!!L.cerrada&&N<=TOT;
// Hasta que Josemi cierre la lista (después del último día del bloque) no se enseñan boletos ni números:
// la página solo anuncia la lotería, el bote y las normas.
const OPEN=!!L.cerrada;

// Bote y premios
const donado=(L.donaciones||[]).reduce((s,d)=>s+(+d.cc||0),0),BOTE=(L.bote_base||0)+donado;
const PR=(L.reparto||[]).map(([nombre,f],i)=>{const r=L.resultado&&L.resultado[i];const num=r==null||r===''?null:+String(r).replace(/\D/g,'').slice(-K);
 return{nombre,f,cc:BOTE*f,num,win:num==null||!SHOWN?null:owner.get(num)||false}});
const drawn=PR.some(x=>x.num!=null);

// Probabilidad de llevarse algún premio con n boletos (números distintos entre TOT)
const pAny=n=>1-PR.reduce((q,_,i)=>q*(1-n/(TOT-i)),1);

const MESL=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const dLong=s=>{const d=dt(s);return d.getDate()+' de '+MESL[d.getMonth()]};
const STL={proximo:'Próximamente',curso:OPEN?'Sumando boletos':'En juego',terminado:SHOWN?(drawn?'Sorteada':'Números repartidos'):'Bloque cerrado'};
const stc=drawn?'terminado':st==='curso'?'curso':st==='proximo'?'proximo':'terminado';

$('lnote').textContent=`${pad(0)}–${pad(TOT-1)} · sorteo: ${L.sorteo_nombre}, ${dLong(L.sorteo)}`;
$('lhead').innerHTML=`<div class="tstat"><span class="tbadge ${stc}">${STL[st]}</span><b>${L.nombre}</b><span>boletos: SH del ${fmtR(dt(L.desde),dt(L.hasta))}</span></div>`;
$('lboletos').hidden=!OPEN;
$('laviso').innerHTML=OPEN?'':`<div class="tcard out" style="margin-top:14px"><div class="big">Los boletos se publican al cerrar el bloque</div>
 <p>Cada SH que ganes del ${dLong(L.desde)} al ${dLong(L.hasta)} será un boleto (×${MUL} si comentas o das endorse al artículo). Cuando acabe el bloque, aquí podrás buscar tu nombre y ver tus boletos y tus números, <strong>antes del sorteo del ${dLong(L.sorteo)}</strong>.</p></div>`;
$('lkpis').innerHTML=[
 ['gold',money(BOTE),'Bote',donado?`${money(L.bote_base)} + ${money(donado)} de donaciones`:'fuera del presupuesto de ESTAFA · las donaciones lo suben'],
 OPEN?['',es(N),'Boletos',`${P.length} pilotos · ${pct(N/TOT,0)} de los ${es(TOT)} números`]:['',fmtR(dt(L.desde),dt(L.hasta)),'Boletos','cada SH de esos días es un boleto · se publican al cerrar'],
 ['',bonus.size?`×${MUL}`:'—',`Boletos ×${MUL}`,bonus.size?`${bonus.size} pilotos por comentar o dar endorse`:'comenta o da endorse al artículo'],
 ['',dLong(L.sorteo),'Sorteo',`${L.sorteo_nombre}: 1.º, 2.º y 3.º premio`]
].map(([c,v,l,s])=>`<div class="kpi ${c}"><span class="l">${l}</span><span class="v">${v}</span><span class="s">${s}</span></div>`).join('');

// Premios
$('lprem').innerHTML=`<table><thead><tr><th>Premio</th><th class="n">Bote</th><th>Número</th><th>Ganador</th></tr></thead><tbody>`+
 PR.map(x=>`<tr><td><b>${x.nombre}</b> <span class="flat">(${pct(x.f,0)})</span></td><td class="n gold"><b>${money(x.cc)}</b></td>
  <td>${x.num==null?`<span class="flat">las ${K} últimas cifras del ${x.nombre.toLowerCase()} del Niño</span>`:`<span class="lnum big">${pad(x.num)}</span>`}</td>
  <td>${x.num==null?'<span class="flat">—</span>':!SHOWN?'<span class="flat">cuando se repartan los números</span>':x.win?`<b class="up">${x.win.name}</b>`:`<span class="flat">Desierto: el dinero pasa a la caja de ESTAFA</span>`}</td></tr>`).join('')+`</tbody></table>`;

// Buscador
$('llist').innerHTML=D.names.map(n=>`<option value="${n.replace(/"/g,'&quot;')}">`).join('');
function card(v){const el=$('lcard');v=v.trim().toLowerCase();if(!v){el.innerHTML='';return}
 let p=D.names.findIndex(n=>n.toLowerCase()===v);
 if(p<0){const part=D.names.map((n,i)=>[n,i]).filter(([n])=>n.toLowerCase().includes(v));if(part.length===1)p=part[0][1];
  else{el.innerHTML=v.length>1?`<p class="lede" style="margin:8px 0 0">${part.length?part.length+' pilotos coinciden: sigue escribiendo o elige uno de la lista.':'Ningún piloto con SH tiene ese nombre.'}</p>`:'';return}}
 const x=P.find(r=>r.p===p),name=D.names[p],b=bonus.has(D.ids[p]);
 if(!x){el.innerHTML=`<div class="tcard no"><h3>${name}</h3><p>${st==='proximo'?'La lotería aún no ha empezado.':`Todavía no tiene boletos: no ha ganado ninguna SH del ${fmtR(dt(L.desde),dt(L.hasta))}${b?'':' (y no está en la lista de quienes comentan o dan endorse)'}.`}${st==='curso'?' ¡Cada SH que gane hasta el '+dLong(L.hasta)+' es un boleto!':''}</p></div>`;return}
 const won=PR.filter(r=>r.win&&r.win.p===p);
 el.innerHTML=`<div class="tcard ${won.length?'ok':'out'}"><div class="big">${won.length?`¡Premiado! ${won.map(r=>r.nombre+': '+money(r.cc)).join(' · ')}`:`${es(x.n)} ${x.n===1?'boleto':'boletos'}`}</div><h3>${name}</h3>
  <p>${x.sh} SH en el bloque${x.b?` × ${MUL} por comentar o dar endorse${x.n>x.sh*MUL?` (mínimo ${MINB})`:''}`:''} = <strong>${es(x.n)} ${x.n===1?'boleto':'boletos'}</strong>, el ${pct(x.n/N,1)} del total. Probabilidad de llevarse algún premio: <strong>${pct(pAny(x.n),1)}</strong>.</p>
  ${SHOWN?`<p>Sus números:</p><div class="lnums">${x.nums.map(n=>`<span class="lnum${PR.some(r=>r.num===n)?' hit':''}">${pad(n)}</span>`).join('')}</div>`:`<p class="lede" style="margin:4px 0 0">Los números se reparten al azar cuando cierre el bloque (${dLong(L.hasta)}) y se publican aquí antes del sorteo.</p>`}</div>`}
$('lq').addEventListener('input',e=>card(e.target.value));

// Tabla de boletos
let all=false;
function table(){const R=[...P].sort((a,b)=>b.n-a.n||a.name.localeCompare(b.name)),show=all?R:R.slice(0,40);
 $('lbody').innerHTML=show.map(x=>`<tr><td class="pl">${x.name}</td><td class="n">${x.sh}</td><td>${x.b?`<span class="up">×${MUL}</span>`:'<span class="flat">—</span>'}</td><td class="n"><b>${es(x.n)}</b></td><td class="n">${pct(x.n/N,1)}</td><td class="n">${pct(pAny(x.n),1)}</td>${SHOWN?`<td style="white-space:normal;font-size:12px">${x.nums.length>12?x.nums.slice(0,12).map(pad).join(' ')+' …':x.nums.map(pad).join(' ')}</td>`:''}</tr>`).join('')||
  `<tr><td colspan="7" style="color:var(--muted)">${st==='proximo'?'La lotería empieza el '+dLong(L.desde)+'.':'Todavía nadie tiene boletos.'}</td></tr>`;
 $('lhead2').innerHTML=`<tr><th>Piloto</th><th class="n">SH</th><th>Bonus</th><th class="n">Boletos</th><th class="n">% del total</th><th class="n">Prob. de premio</th>${SHOWN?'<th>Números</th>':''}</tr>`;
 const m=$('lmore');m.hidden=show.length>=R.length;m.textContent=`Ver los ${R.length} pilotos`}
$('lmore').addEventListener('click',()=>{all=true;table()});
table();

// Normas
$('lrules').innerHTML=`<ul>
 <li><strong>Boletos:</strong> cada SH ganada del ${dLong(L.desde)} al ${dLong(L.hasta)} es un boleto. No hay que comprar nada ni apuntarse.</li>
 <li><strong>×${MUL} por comentar o dar endorse</strong> al artículo de la lotería: todos tus boletos valen doble${MINB?` (y como mínimo tienes ${MINB})`:''}.</li>
 <li><strong>Números:</strong> de ${pad(0)} a ${pad(TOT-1)}, uno distinto por boleto, repartidos al azar al cerrar el bloque. Se publican aquí antes del sorteo y ya no cambian.</li>
 <li><strong>Sorteo:</strong> el de la ${L.sorteo_nombre} del ${dLong(L.sorteo)}. Gana el boleto cuyo número coincide con las ${K} últimas cifras del 1.º, 2.º y 3.º premio.</li>
 <li><strong>Bote:</strong> ${money(L.bote_base)} puestos aparte del presupuesto de ESTAFA, repartidos ${PR.map(x=>pct(x.f,0)).join(' / ')}. <strong>Si hay donaciones, el premio sube.</strong></li>
 <li><strong>Premios desiertos:</strong> si un número no lo tiene ningún boleto, lo siento: ese dinero pasa a la caja de ESTAFA para los próximos torneos.</li>
 ${N>TOT?`<li class="down"><strong>Aviso:</strong> hay más boletos (${es(N)}) que números posibles (${es(TOT)}). Hace falta una cifra más.</li>`:''}</ul>`;
})();
