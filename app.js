{
/* ====== FOTOS en orden cronológico: [archivo de la carpeta fotos/, ancho, alto] ====== */
const FOTOS=[
  ['01.webp',1200,900],
  ['02.webp',900,1200],
  ['03.webp',1200,900],
  ['04.webp',900,1200],
  ['05.webp',1200,900],
  ['06.webp',1200,900],
  ['07.webp',900,1200],
  ['08.webp',1200,900],
  ['09.webp',904,1200],
  ['10.webp',900,1200],
  ['11.webp',900,1200],
  ['12.webp',1200,900],
  ['13.webp',900,1200],
  ['14.webp',714,1200],
  ['15.webp',900,1200],
  ['16.webp',900,1200],
  ['17.webp',1200,900],
  ['18.webp',900,1200],
  ['19.webp',900,1200],
  ['20.webp',1200,900],
  ['21.webp',900,1200],
  ['22.webp',900,1200],
  ['23.webp',900,1200],
  ['24.webp',900,1200],
  ['25.webp',676,1200],
  ['26.webp',900,1200],
  ['27.webp',676,1200],
  ['28.webp',900,1200],
  ['29.webp',676,1200],
  ['30.webp',1200,900],
  ['31.webp',900,1200],
  ['32.webp',1200,900],
  ['33.webp',1200,900],
  ['34.webp',900,1200],
  ['35.webp',932,1200],
  ['36.webp',900,1200],
  ['37.webp',900,1200],
  ['38.webp',900,1200],
  ['39.webp',1200,900],
  ['40.webp',1200,900],
  ['41.webp',1200,900],
  ['42.webp',900,1200],
  ['43.webp',676,1200],
  ['44.webp',1200,900],
  ['45.webp',676,1200],
  ['46.webp',900,1200],
  ['47.webp',1200,900],
  ['48.webp',674,1200],
];
/* ====== CLAVE: día, mes y año, solo números ====== */
const CLAVE='30052026';
/* ====== CUPONES: [línea pequeña, texto] ====== */
const CUPONES=[
  ['Cupón válido por','Besitos, muchos besitos, abracitos y cariñitos'],
  ['Cupón válido por','Ver las luces en Chinácota'],
  ['30 de diciembre de 2026, nuestro 7.º mes como novios','Ir a Adrianos Restaurante'],
];
const LUCES_ARBOL=[[129, 1002], [200, 1021], [272, 1027], [343, 1038], [414, 1040], [486, 1033], [557, 1028], [628, 1024], [700, 1014], [771, 1007], [161, 921], [233, 936], [305, 943], [378, 957], [450, 939], [522, 937], [595, 936], [667, 935], [739, 933], [193, 842], [266, 863], [340, 865], [413, 862], [487, 863], [560, 870], [634, 862], [707, 847], [225, 772], [300, 783], [375, 774], [450, 785], [525, 789], [600, 770], [675, 776], [257, 681], [334, 695], [411, 700], [489, 706], [566, 700], [643, 687], [283, 597], [350, 622], [417, 615], [483, 614], [550, 623], [617, 608], [315, 519], [383, 535], [450, 548], [517, 541], [585, 518], [347, 446], [416, 456], [484, 460], [553, 436], [379, 365], [450, 364], [521, 362], [413, 289], [487, 291], [428, 207], [472, 194]];
/* respaldo para navegadores viejos (iPhone con iOS 12 en adelante) */
if(!Element.prototype.replaceChildren)Element.prototype.replaceChildren=function(...h){this.textContent='';this.append(...h)};
if(!Element.prototype.animate)Element.prototype.animate=()=>{};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calma=matchMedia('(prefers-reduced-motion: reduce)');
const grande=$('#grande');
if(!grande.showModal){grande.showModal=()=>grande.setAttribute('open','');grande.close=()=>grande.removeAttribute('open')}
const abierto=()=>grande.hasAttribute('open');
const COL=['#e8456b','#f2a13c','#2f9c95','#8a5cc4'];

/* título letra por letra */
let n=0;
for(const s of $$('h1>span'))s.replaceChildren(...s.textContent.split(' ').flatMap((w,k)=>{
  const p=document.createElement('span');p.style.whiteSpace='nowrap';
  for(const l of w){const b=document.createElement('b');b.textContent=l;b.dataset.i=n++;p.append(b)}
  return k?[' ',p]:[p]}));
$('h1').firstElementChild.parentNode.querySelectorAll('span').forEach(s=>s.ariaHidden='true');

/* luces del árbol */
$('#luces').innerHTML=LUCES_ARBOL.map(([x,y],i)=>{const c=['#ffe28a','#ff8fa6','#fff','#8fe6ee'][i%4];
  return `<g style="transition-delay:${(1180-y)*1.6|0}ms"><circle cx="${x}" cy="${y}" r="21" fill="${c}" opacity=".3" style="animation-delay:-${i*.37%2.6}s"/><circle cx="${x}" cy="${y}" r="7.5" fill="${c}"/></g>`}).join('');

/* tres carruseles de fotos colgadas de las luces */
const caja=$('#cuerdas'),porFila=Math.ceil(FOTOS.length/3),FILAS=[];let ancho=0;
const verCuerda=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('on');const f=FILAS.find(f=>f.div===e.target);f.visible=e.isIntersecting;f.div.classList.toggle('dormida',!f.visible)}),{threshold:.15});
[0,1,2].map(k=>FOTOS.slice(k*porFila,(k+1)*porFila)).filter(f=>f.length).forEach((fotos,k)=>{
  const div=document.createElement('div');div.className='cuerda';
  div.innerHTML='<div class="riel" tabindex="0" role="group" aria-label="Fotos, desliza hacia los lados"><div class="pista-fotos"><svg aria-hidden="true"></svg></div></div>'+['Anteriores','Siguientes'].map((t,i)=>`<button type="button" class="flecha ${i?'der':'izq'}" aria-label="${t}"><svg viewBox="0 0 24 24" width="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${i?'M9 5l7 7-7 7':'M15 5l-7 7 7 7'}"/></svg></button>`).join('');
  const riel=div.firstChild,pista=riel.firstChild;
  fotos.forEach(([src,w,h],j)=>{const i=k*porFila+j,b=document.createElement('button');b.type='button';b.className='polaroid';b.setAttribute('aria-label',`Ver foto ${i+1} en grande`);
    b.style.cssText=`--a:${w/h};--r:${[-3,2.4,-1.8,3,-2.4][i%5]}deg;--d:${Math.min(j,5)*.18}s`;
    const m=new Image();m.fetchPriority='low';m.src='mini/'+src;m.width=w;m.height=h;m.alt='';m.draggable=false;b.append(m);b.onclick=()=>ampliar(i);pista.append(b)});
  const F={div,riel,pista,dir:k%2?-1:1,x:0,pausa:0,visible:false};FILAS.push(F);
  const parar=(ms=3000)=>F.pausa=performance.now()+ms;
  for(const ev of['touchstart','touchmove','touchend','wheel','pointerdown','focusin'])riel.addEventListener(ev,()=>parar(),{passive:true});
  div.onpointermove=e=>{if(e.pointerType==='mouse')parar(900)};
  div.querySelectorAll('.flecha').forEach((b,i)=>b.onclick=()=>{parar();riel.scrollBy({left:(i?1:-1)*riel.clientWidth*.7,behavior:calma.matches?'auto':'smooth'})});
  caja.append(div)});
function colgar(){if(caja.clientWidth===ancho)return;const antes=ancho;ancho=caja.clientWidth;
  FILAS.forEach((F,k)=>{const W=F.pista.offsetWidth,ps=[...F.pista.querySelectorAll('.polaroid')].map(p=>p.offsetLeft+p.offsetWidth/2);
    const X=[-30,...ps,W+30],Y=12;let d=`M${X[0]} ${Y}`,b='',c=k;
    for(let i=1;i<X.length;i++){const a=X[i-1],z=X[i],L=z-a,s=Math.min(30,L*.12);d+=`Q${(a+z)/2} ${Y+2*s} ${z} ${Y}`;
      const n=Math.max(1,Math.round(L/46));for(let q=0;q<n;q++){const t=(q+.5)/n,x=a+t*L,y=Y+4*s*t*(1-t);
        b+=`<g class="bombilla" style="--c:${COL[c++%4]}"><circle class="h" cx="${x}" cy="${y+15}" r="19" fill="var(--c)" style="transition-delay:${c%14*90}ms"/><rect x="${x-4}" y="${y-1}" width="8" height="8" rx="2" fill="#4b2f6e"/><path class="f" style="transition-delay:${c%14*90}ms" d="M${x-3} ${y+7}h6q9 11 -3 21q-12 -10 -3 -21Z"/></g>`}}
    const v=F.pista.firstChild;v.setAttribute('width',W);v.innerHTML=`<path d="${d}" fill="none" stroke="#4b2f6e" stroke-width="2.5"/>${b}`;
    if(!antes&&k%2){F.riel.scrollLeft=1e6}F.x=F.riel.scrollLeft;verCuerda.observe(F.div)})}
colgar();if(window.ResizeObserver)new ResizeObserver(colgar).observe(caja);else addEventListener('resize',colgar);
let tPrev=0;
function pasear(t){const dt=Math.min(50,t-tPrev);tPrev=t;
  for(const F of FILAS){if(!F.visible||t<F.pausa||calma.matches||abierto()){F.x=F.riel.scrollLeft;continue}
    const max=F.riel.scrollWidth-F.riel.clientWidth;F.x+=F.dir*dt*.034;if(F.x>=max){F.x=max;F.dir=-1}if(F.x<=0){F.x=0;F.dir=1}F.riel.scrollLeft=F.x}
  requestAnimationFrame(pasear)}
requestAnimationFrame(pasear);

/* foto en grande: se pasa de una a otra deslizando */
const album=$('#album');
album.append(...FOTOS.map(([src,w,h],i)=>{const d=document.createElement('div');const m=new Image();m.width=w;m.height=h;m.alt=`Foto ${i+1} de ${FOTOS.length}`;m.dataset.src='fotos/'+src;m.style.setProperty('--a',w/h);d.append(m);return d}));
const ir=(i,s)=>album.scrollTo({left:i*album.clientWidth,behavior:s&&!calma.matches?'smooth':'instant'});
const actual=()=>Math.round(album.scrollLeft/album.clientWidth);
/* solo se cargan la foto abierta y sus vecinas: cuida la memoria de los celulares viejos */
const traer=()=>{const a=actual();[...album.children].forEach((d,i)=>{const m=d.firstChild,l=Math.abs(i-a);if(l<2&&!m.src)m.src=m.dataset.src;else if(l>5&&m.src)m.removeAttribute('src')})};
album.addEventListener('scroll',()=>{if(abierto())traer()},{passive:true});
function ampliar(i){grande.showModal();ir(i);traer()}
const paso=d=>ir((actual()+d+FOTOS.length)%FOTOS.length,true);
$('#ant').onclick=()=>paso(-1);$('#sig').onclick=()=>paso(1);$('#cerrar').onclick=()=>grande.close();
grande.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();paso(e.key==='ArrowLeft'?-1:1)}};
album.onclick=e=>{if(e.target.tagName!=='IMG')grande.close()};

/* aparecer al bajar */
const ver=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');ver.unobserve(e.target)}}),{threshold:.2});
$$('.ver').forEach(e=>ver.observe(e));

/* parallax del inicio */
let pide=0;
addEventListener('scroll',()=>{if(pide||calma.matches)return;pide=requestAnimationFrame(()=>{pide=0;if(scrollY<innerHeight*1.2)$$('[data-p]').forEach(e=>e.style.transform=`translateY(${scrollY*e.dataset.p}px)`)})},{passive:true});

/* carta */
let w=0;
for(const p of $$('#texto-carta p'))p.replaceChildren(...p.textContent.trim().split(/\s+/).flatMap(t=>{const s=document.createElement('span');s.className='palabra';s.style.cssText='display:inline-block;--i:'+w++;s.textContent=t;
  /* el corazón rosado no existe en celulares viejos: se dibuja */
  if(t.includes('🩷'))s.innerHTML=t.replace('🩷','<svg class="rosa" viewBox="0 0 40 36" role="img" aria-label="corazón"><path d="M20 35C-8 16 3-6 20 8C37-6 48 16 20 35Z" fill="#ff7fae"/></svg>');return[s,' ']}));
$('#sobre').onclick=e=>{const b=e.currentTarget;if(b.getAttribute('aria-expanded')==='true')return;b.setAttribute('aria-expanded','true');$('.pista').textContent='Escrita con todo mi corazón';
  setTimeout(()=>{b.style.display='none';$('#hoja').classList.add('abierta');$('#carta .texto').scrollIntoView({behavior:calma.matches?'auto':'smooth'})},calma.matches?0:1350)};

/* cupones */
$('.boletas').append(...CUPONES.map(([p,t],i)=>{const b=document.createElement('button');b.type='button';b.className='cupon ver';b.setAttribute('aria-pressed','false');b.style.cssText=`--r:${[-2,1.5,-1][i%3]}deg;--c:${['#c5203c','#1d6b48','#c47a1c'][i%3]}`;
  b.innerHTML='<span><small></small><strong></strong></span><i><svg viewBox="0 0 40 36" width="38" aria-hidden="true"><path d="M20 35C-8 16 3-6 20 8C37-6 48 16 20 35Z" fill="#fff"/></svg></i><b>¡Canjeado!</b>';
  b.querySelector('small').textContent=p;b.querySelector('strong').textContent=t;b.onclick=()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');ver.observe(b);return b}));

/* corazones de los ositos */
$('#ositos').onclick=e=>{for(let i=0;i<14;i++){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 40 36');s.setAttribute('class','amor');
  s.style.cssText=`--s:${18+Math.random()*26}px;--x:${(Math.random()-.5)*340}px;--y:${-120-Math.random()*260}px;--g:${(Math.random()-.5)*90}deg;animation-delay:${Math.random()*.3}s`;
  s.innerHTML=`<path d="M20 35C-8 16 3-6 20 8C37-6 48 16 20 35Z" fill="${['#ff6b88','#fff','#ffd166'][i%3]}"/>`;s.onanimationend=()=>s.remove();$('#ositos').append(s)}};

/* nieve */
const cv=$('#nieve'),cx=cv.getContext('2d');let copos=[],An,Al,ant=0;
function lienzo(){const d=Math.min(devicePixelRatio||1,2);An=innerWidth;Al=innerHeight;cv.width=An*d;cv.height=Al*d;cx.setTransform(d,0,0,d,0,0);
  const k=Math.min(130,An*Al/7000|0);while(copos.length<k)copos.push({x:Math.random(),y:Math.random()*Al,r:1+Math.random()*2.8,f:Math.random()*6});copos.length=k}
function nevar(t){const dt=Math.min(50,t-ant);ant=t;cx.clearRect(0,0,An,Al);cx.fillStyle='#fff';
  for(const c of copos){c.y+=c.r*dt*.017;if(c.y>Al+5){c.y=-5;c.x=Math.random()}cx.globalAlpha=.35+c.r*.16;cx.beginPath();cx.arc(c.x*An+Math.sin(t/1400+c.f)*14,c.y,c.r,0,7);cx.fill()}
  if(!calma.matches)requestAnimationFrame(nevar)}
lienzo();addEventListener('resize',lienzo);requestAnimationFrame(nevar);if(calma.addEventListener)calma.addEventListener('change',()=>{if(!calma.matches)requestAnimationFrame(nevar)});

/* música: "Noche de paz" (dominio público) en cajita musical, sin archivos */
const f=m=>440*2**((m-69)/12);
const V1=[[67,1.5],[69,.5],[67,1],[64,3]],V3=[[69,2],[69,1],[72,1.5],[71,.5],[69,1],[67,1.5],[69,.5],[67,1],[64,3]];
const MEL=[...V1,...V1,[74,2],[74,1],[71,3],[72,2],[72,1],[67,3],...V3,...V3,[74,2],[74,1],[77,1.5],[74,.5],[71,1],[72,3],[76,3],[72,1.5],[67,.5],[64,1],[67,1.5],[65,.5],[62,1],[60,6]];
const AC={C:[48,55,64],G:[43,55,62],F:[41,57,60]},ARM='CCCCGGCCFFCCFFCCGGCCCGCC';
let ac,vol,reloj,pos=0,cuando=0;const NEG=.72,NOTAS=[];
{let t=0;for(const[m,d]of MEL){NOTAS.push([t,m+12,.2,2.2]);t+=d}[...ARM].forEach((a,i)=>AC[a].forEach((m,j)=>NOTAS.push([i*3+j,m+12,.07,1.8])));NOTAS.sort((a,b)=>a[0]-b[0])}
function tin(t,m,g,d){for(const[k,v,q]of[[1,1,1],[3,.22,.45],[5.4,.07,.2]]){const o=ac.createOscillator(),a=ac.createGain();o.frequency.value=f(m)*k;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g*v,t+.006);a.gain.exponentialRampToValueAtTime(.0001,t+d*q);o.connect(a);a.connect(vol);o.start(t);o.stop(t+d*q+.05)}}
function programar(){while(cuando+NOTAS[pos][0]*NEG<ac.currentTime+1){const[t,m,g,d]=NOTAS[pos];const c=cuando+t*NEG;if(c>=ac.currentTime-.05)tin(Math.max(c,ac.currentTime),m,g,d);if(++pos===NOTAS.length){pos=0;cuando+=75*NEG}}}
function sonar(si){try{
  if(si&&!ac){ac=new(window.AudioContext||webkitAudioContext)();vol=ac.createGain();vol.gain.value=.55;vol.connect(ac.destination);const eco=ac.createDelay(1),r=ac.createGain();eco.delayTime.value=.29;r.gain.value=.24;vol.connect(eco);eco.connect(r);r.connect(eco);r.connect(ac.destination);cuando=ac.currentTime+.6}
  if(!ac)return;clearInterval(reloj);if(si){ac.resume();programar();reloj=setInterval(programar,250)}else ac.suspend();
  $('#musica').setAttribute('aria-pressed',si)}catch{}}
$('#musica').onclick=()=>sonar($('#musica').getAttribute('aria-pressed')!=='true');
let sonaba=false;document.addEventListener('visibilitychange',()=>{if(document.hidden){sonaba=$('#musica').getAttribute('aria-pressed')==='true';if(sonaba)sonar(false)}else if(sonaba)sonar(true)});

/* video de YouTube: si la disquera bloquea uno, prueba el siguiente; si bloquea todos, deja un botón para abrirla en YouTube.
   La cajita musical se calla mientras suena y luego vuelve */
{const v=$('#video'),ids=v.dataset.ids.split(' '),fr=document.createElement('iframe'),tapa=document.createElement('div');let k=0,callada=false,puesto=false,reloj2,tocado=false;
const enlace=()=>$('#enyoutube').href='https://www.youtube.com/watch?v='+ids[0];enlace();
tapa.className='tapa';tapa.hidden=true;
fr.id='yt';fr.title='Video con la letra de neo roneo, de rusowsky y LATIN MAFIA';fr.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';fr.allowFullscreen=true;fr.referrerPolicy='strict-origin-when-cross-origin';
const volver=()=>{if(callada){callada=false;sonar(true)}};
const estado=e=>{const suena=$('#musica').getAttribute('aria-pressed')==='true';
  if(e===1||e===5)tapa.hidden=true;
  if((e===1||e===3)&&suena){callada=true;sonar(false)}else if(e===2||e===0)volver()};
const rendirse=()=>{clearTimeout(reloj2);volver();fr.remove();tapa.hidden=true;$('#enyoutube').hidden=true;
  const l=document.createElement('a');l.className='poster';l.href=$('#enyoutube').href;l.target='_blank';l.rel='noopener';
  l.innerHTML='<svg viewBox="0 0 40 36" width="54" aria-hidden="true"><path d="M20 35C-8 16 3-6 20 8C37-6 48 16 20 35Z" fill="#c5203c"/><path d="M16 11.5v11l9-5.5Z" fill="#fff"/></svg><strong>neo roneo</strong><span>rusowsky y LATIN MAFIA</span><b>Tócala para escucharla</b>';v.append(l)};
const falla=e=>{tocado=tocado||document.activeElement===fr;if(++k>=ids.length)return rendirse();
  tapa.textContent='Buscando nuestra canción…';tapa.hidden=false;clearTimeout(reloj2);reloj2=setTimeout(()=>tapa.hidden=true,6000);
  e.target[tocado?'loadVideoById':'cueVideoById'](ids[k])};
const poner=()=>{if(puesto)return;puesto=true;fr.src=`https://www.youtube.com/embed/${ids[0]}?enablejsapi=1&playsinline=1&rel=0&origin=${encodeURIComponent(location.origin)}`;v.append(fr,tapa);
  window.onYouTubeIframeAPIReady=()=>new YT.Player(fr,{events:{onStateChange:e=>estado(e.data),onError:falla}});
  const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.append(s)};
const cerca=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){cerca.disconnect();poner()}},{rootMargin:'900px 0px'});cerca.observe(v)}

/* pantalla de carga: espera las ilustraciones y dura al menos unos segundos */
document.body.classList.add('quieto');history.scrollRestoration='manual';scrollTo(0,0);
if(!calma.matches)$$('h1 b').forEach(b=>b.style.opacity=0);
const piezas=['guirnalda','iconos','pueblo','arbol','esquina','ositos'].map(x=>'img/'+x+'.webp').concat([0,1,porFila,2*porFila].filter(i=>FOTOS[i]).map(i=>'mini/'+FOTOS[i][0]));
let listas=0;piezas.forEach(s=>{const m=new Image();m.onload=m.onerror=()=>listas++;m.src=s});
const FRASES=['Colgando las luces…','Horneando galletas…','Envolviendo tu regalo…','Escribiendo tu carta…'],ini=performance.now();let pct=0;
function cargar(){const s=performance.now()-ini;const meta=Math.min(s/5200,s>15000?1:.15+.85*listas/piezas.length)*100;pct=Math.max(pct,Math.min(100,meta));
  $('.barra i').style.width=pct+'%';$('.barra').setAttribute('aria-valuenow',pct|0);
  const fr=FRASES[Math.min(3,pct/25|0)];if($('#estado').textContent!==fr)$('#estado').textContent=fr;
  if(pct<100)return setTimeout(cargar,60);$('#carga').classList.add('lista');$('#clave').hidden=false}
cargar();
/* clave: los guiones se ponen solos */
const fecha=$('#fecha'),aviso=$('#aviso');let malos=0;
fecha.oninput=e=>{const borra=(e.inputType||'').startsWith('delete');const n=fecha.value.replace(/\D/g,'').slice(0,8);
  let v=n.slice(0,2);if(n.length>2||(n.length===2&&!borra))v+='-'+n.slice(2,4);if(n.length>4||(n.length===4&&!borra))v+='-'+n.slice(4);
  fecha.value=v;aviso.textContent='Solo números, los guiones se ponen solitos';$('#clave').classList.toggle('completa',n.length===8)};
$('#clave').onsubmit=e=>{e.preventDefault();const n=fecha.value.replace(/\D/g,'');
  if(n!==CLAVE&&n!==CLAVE.slice(0,4)+CLAVE.slice(6)){malos++;aviso.textContent=n.length<6?'Te falta un pedacito: día, mes y año':malos<2?'Esa no es, mi vida. Intenta otra vez':'Pista: es el día en que nos hicimos novios. Día, mes y año';
    if(!calma.matches)fecha.animate([{transform:'none'},{transform:'translateX(-9px)'},{transform:'translateX(9px)'},{transform:'translateX(-6px)'},{transform:'none'}],{duration:380});fecha.focus();return}
  fecha.blur();sonar(true);$('#carga').classList.add('fuera');document.body.classList.remove('quieto');
  setTimeout(()=>{$('#carga').remove();},1300);
  setTimeout(()=>{$('#luces').classList.add('on');if(!calma.matches)$$('h1 b').forEach(b=>{b.style.opacity='';b.animate([{opacity:0,transform:'translateY(26px) rotate(12deg)'},{opacity:1,transform:'none'}],{duration:650,delay:b.dataset.i*65,easing:'cubic-bezier(.2,1.4,.5,1)',fill:'backwards'})})},700)};
}
