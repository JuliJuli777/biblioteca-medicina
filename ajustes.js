/* Ajustes de apariencia compartidos por todas las páginas de la biblioteca.
   Se guardan en este navegador (localStorage, clave "ajustes"). */
(function(){
var KEY='ajustes';
var DEF={tema:'auto',fondo:'cielo',acento:'azul',letra:'sistema',tam:100,ancho:'normal',nombre:'',img:''};
function get(){try{return Object.assign({},DEF,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){return Object.assign({},DEF)}}
function set(a){try{localStorage.setItem(KEY,JSON.stringify(a));return true}catch(e){return false}}

var CLARO='--bg:#faf9f5;--surface-2:#ffffff;--bg-neutral:#f1efe8;--border:rgba(0,0,0,.1);--border-strong:rgba(0,0,0,.22);--text-primary:#1f1e1d;--text-secondary:#5f5e5a;--text-muted:#888780;--text-danger:#a32d2d;--text-success:#3b6d11;--text-warning:#854f0b;--bg-success:#eaf3de;--bg-warning:#faeeda;--bg-danger:#fcebeb;--border-success:#97c459;--bg-tint-violet:#eeedfe;--text-tint-violet:#3c3489;--bg-tint-aqua:#e1f5ee;--text-tint-aqua:#085041;--bg-tint-magenta:#fbeaf0;--text-tint-magenta:#72243e;--bg-tint-orange:#faece7;--text-tint-orange:#712b13;--bg-tint-yellow:#faeeda;--text-tint-yellow:#633806;color-scheme:light;';
var OSCURO='--bg:#1a1a19;--surface-2:#242423;--bg-neutral:#2c2c2a;--border:rgba(255,255,255,.1);--border-strong:rgba(255,255,255,.25);--text-primary:#eeede8;--text-secondary:#b4b2a9;--text-muted:#888780;--text-danger:#f09595;--text-success:#97c459;--text-warning:#fac775;--bg-success:#27500a;--bg-warning:#633806;--bg-danger:#501313;--border-success:#639922;--bg-tint-violet:#3c3489;--text-tint-violet:#cecbf6;--bg-tint-aqua:#085041;--text-tint-aqua:#9fe1cb;--bg-tint-magenta:#72243e;--text-tint-magenta:#f4c0d1;--bg-tint-orange:#712b13;--text-tint-orange:#f5c4b3;--bg-tint-yellow:#633806;--text-tint-yellow:#fac775;color-scheme:dark;';

/* acentos: [texto claro, borde/relleno claro, fondo claro, texto oscuro, borde oscuro, fondo oscuro, muestra] */
var ACENTOS={
 azul:['#185fa5','#378add','#e6f1fb','#b5d4f4','#85b7eb','#0c447c','#378add'],
 verde:['#2f6b1a','#5a9e2f','#eaf3de','#b8dd98','#8cc463','#27500a','#5a9e2f'],
 violeta:['#4a3fa8','#7f77dd','#eeedfe','#cecbf6','#a8a2ee','#3c3489','#7f77dd'],
 rosado:['#9b2c5a','#d4537e','#fbeaf0','#f4c0d1','#ec8fb0','#72243e','#d4537e'],
 naranjo:['#9a4310','#e07a2f','#faece7','#f5c4b3','#f0a274','#712b13','#e07a2f'],
 turquesa:['#0b6b58','#1d9e75','#e1f5ee','#9fe1cb','#5dcaa5','#085041','#1d9e75']
};
/* fondos: [nombre, css claro, css oscuro, ¿es plano?] */
var FONDOS={
 crema:['Crema','#faf9f5','#1a1a19',1],
 blanco:['Blanco','#ffffff','#121212',1],
 gris:['Gris suave','#eef0f3','#202225',1],
 cielo:['Cielo','linear-gradient(160deg,#e8f1fb 0%,#f7f3ff 55%,#fdf6ee 100%)','linear-gradient(160deg,#0f1b2b 0%,#1b1730 55%,#221a12 100%)',0],
 menta:['Menta','linear-gradient(160deg,#e3f5ec 0%,#f3f9e8 60%,#fbfaf2 100%)','linear-gradient(160deg,#0d2219 0%,#17200f 60%,#1a1a14 100%)',0],
 atardecer:['Atardecer','linear-gradient(160deg,#fde8e4 0%,#fbe9f2 50%,#ece9fd 100%)','linear-gradient(160deg,#2a1512 0%,#28131f 50%,#17152e 100%)',0],
 cuaderno:['Cuaderno','#fbfaf6 repeating-linear-gradient(0deg,transparent 0 27px,rgba(55,138,221,.13) 27px 28px)','#1a1a19 repeating-linear-gradient(0deg,transparent 0 27px,rgba(133,183,235,.10) 27px 28px)',0],
 cuadricula:['Cuadriculado','#fbfaf6 url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724%27 height=%2724%27%3E%3Cpath d=%27M24 0H0V24%27 fill=%27none%27 stroke=%27rgba(0,0,0,.07)%27/%3E%3C/svg%3E")','#1a1a19 url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724%27 height=%2724%27%3E%3Cpath d=%27M24 0H0V24%27 fill=%27none%27 stroke=%27rgba(255,255,255,.06)%27/%3E%3C/svg%3E")',0],
 puntos:['Puntos','#faf9f5 radial-gradient(rgba(0,0,0,.12) 1px,transparent 1.4px) 0 0/18px 18px','#1a1a19 radial-gradient(rgba(255,255,255,.10) 1px,transparent 1.4px) 0 0/18px 18px',0],
 foto:['Mi foto','','',0]
};
var LETRAS={
 sistema:['Sistema','system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',''],
 legible:['Muy legible','"Atkinson Hyperlegible",system-ui,sans-serif','Atkinson+Hyperlegible:wght@400;700'],
 redonda:['Redondeada','"Nunito",system-ui,sans-serif','Nunito:wght@400;500;700'],
 serif:['Con serifa','"Source Serif 4",Georgia,serif','Source+Serif+4:opsz,wght@8..60,400;8..60,600'],
 mono:['Tipo máquina','"IBM Plex Mono",ui-monospace,monospace','IBM+Plex+Mono:wght@400;500']
};
var ANCHOS={angosto:'640px',normal:'',ancho:'1080px'};

function oscuroActivo(a){return a.tema==='oscuro'||(a.tema==='auto'&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)}


/* Un color del arcoíris para cada especialidad: se usa en el inicio y dentro de cada página. */
var HUES={cardiologia:355,infecciosas:20,reumatologia:35,traumatologia:48,gastroenterologia:62,saludpublica:100,cirugia:88,geriatria:120,nefrologia:140,diabetes:158,'medicina-interna':172,endocrinologia:186,respiratorias:198,otorrinolaringologia:212,oftalmologia:225,neurologia:245,psiquiatria:265,dermatologia:285,urologia:305,ginecologia:320,pediatria:335,hematologia:350};
function paginaActual(){var m=(location.pathname.split('/').pop()||'').replace(/\.html$/,'');return m}
window.AJ_HUE=function(pg){return HUES[pg]};
function aplicar(a){
 var html=document.documentElement;html.setAttribute('data-tema',a.tema);
 var dark=oscuroActivo(a);
 var ac=ACENTOS[a.acento]||ACENTOS.azul;
 var acc=dark?'--text-accent:'+ac[3]+';--border-accent:'+ac[4]+';--fill-accent:'+ac[4]+';--bg-accent:'+ac[5]+';':'--text-accent:'+ac[0]+';--border-accent:'+ac[1]+';--fill-accent:'+ac[1]+';--bg-accent:'+ac[2]+';';
 var css='';
 if(a.tema==='claro')css+='html[data-tema]{'+CLARO+'}';
 if(a.tema==='oscuro')css+='html[data-tema]{'+OSCURO+'}';
 var hue=HUES[paginaActual()];
 if(hue!==undefined){acc=dark?'--text-accent:hsl('+hue+',80%,85%);--border-accent:hsl('+hue+',65%,65%);--fill-accent:hsl('+hue+',65%,62%);--bg-accent:hsl('+hue+',50%,24%);':'--text-accent:hsl('+hue+',65%,28%);--border-accent:hsl('+hue+',70%,48%);--fill-accent:hsl('+hue+',70%,48%);--bg-accent:hsl('+hue+',80%,93%);';
  css+='main>h1,body>main h1:first-of-type{background:linear-gradient(90deg,hsl('+hue+',72%,'+(dark?'68%':'42%')+'),hsl('+(hue+45)+',72%,'+(dark?'72%':'48%')+'));-webkit-background-clip:text;background-clip:text;color:transparent}body>main{border-top:6px solid hsl('+hue+',70%,'+(dark?'60%':'50%')+')}';}
 css+='html[data-tema]{'+acc+'}';
 var f=FONDOS[a.fondo]||FONDOS.crema,bgv;
 if(a.fondo==='foto'&&a.img){bgv=(dark?'linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.45)),':'linear-gradient(rgba(255,255,255,.25),rgba(255,255,255,.25)),')+'url('+a.img+') center/cover';}
 else bgv=dark?f[2]:f[1];
 if(a.fondo!=='foto'&&f[3]){css+='html[data-tema]{--bg:'+bgv+'}';}
 else if(bgv){
  css+='html{background:'+bgv+' !important;background-attachment:fixed !important;min-height:100%}body{background:transparent !important}';
  css+='body>main{background:color-mix(in srgb,var(--bg) '+(a.fondo==='foto'?'90%':'80%')+',transparent);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-radius:18px;margin-top:16px!important;margin-bottom:24px!important;box-shadow:0 1px 3px rgba(0,0,0,.06)}';
 }
 var L=LETRAS[a.letra]||LETRAS.sistema;
 if(L[2]&&!document.getElementById('aj-font-'+a.letra)){var l=document.createElement('link');l.rel='stylesheet';l.id='aj-font-'+a.letra;l.href='https://fonts.googleapis.com/css2?family='+L[2]+'&display=swap';document.head.appendChild(l)}
 if(a.letra!=='sistema')css+='body,button,input,select,textarea,svg text{font-family:'+L[1]+' !important}';
 var z=Math.max(80,Math.min(140,+a.tam||100));
 if(z!==100)css+='body>main{zoom:'+(z/100)+'}';
 if(ANCHOS[a.ancho])css+='body>main{max-width:'+ANCHOS[a.ancho]+' !important}';
 var st=document.getElementById('aj-css');if(!st){st=document.createElement('style');st.id='aj-css';(document.head||html).appendChild(st)}
 st.textContent=css;
 var m=document.querySelector('meta[name="theme-color"]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head.appendChild(m)}
 m.content=dark?'#1a1a19':'#faf9f5';
 try{document.dispatchEvent(new CustomEvent('ajustes',{detail:a}))}catch(e){}
}

var A=get();aplicar(A);
if(window.matchMedia)try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(A.tema==='auto')aplicar(A)})}catch(e){}

/* recordar la última ficha visitada (para "Continuar donde quedaste") */
function recordar(){
 var h=decodeURIComponent(location.hash.slice(1)).split('/')[0];
 if(!/^\d+\.\d+\.\d+\.\d+$/.test(h))return;
 setTimeout(function(){
  var t=document.querySelector('main h1');var nombre=t?t.textContent.trim():h;
  var pag=(document.title||'').split('·')[0].trim();
  var it={u:location.pathname.split('/').pop()+'#'+h,f:nombre,p:pag,c:h,ts:Date.now()};
  try{var r=JSON.parse(localStorage.getItem('recientes'))||[];r=r.filter(function(x){return x.c!==h});r.unshift(it);localStorage.setItem('recientes',JSON.stringify(r.slice(0,8)))}catch(e){}
 },250);
}
window.addEventListener('hashchange',recordar);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',recordar);else recordar();

/* ---------- panel ---------- */
var PCSS='#aj-btn{position:fixed;left:16px;bottom:16px;z-index:30;width:44px;height:44px;border-radius:50%;border:.5px solid var(--border-strong);background:var(--surface-2);color:var(--text-primary);font-size:20px;line-height:1;padding:0;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.12)}'+
'#aj-pan{position:fixed;left:16px;bottom:70px;z-index:31;width:min(360px,calc(100vw - 32px));max-height:min(78vh,640px);overflow:auto;background:var(--surface-2);color:var(--text-primary);border:.5px solid var(--border-strong);border-radius:16px;padding:16px 16px 12px;box-shadow:0 12px 40px rgba(0,0,0,.22);font:14px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;display:none;zoom:1}'+
'#aj-pan.on{display:block}#aj-pan h3{margin:0 0 2px;font-size:16px;font-weight:600}#aj-pan .sub{color:var(--text-secondary);font-size:12px;margin:0 0 10px}'+
'#aj-pan .g{margin:12px 0 0}#aj-pan .lb{font-size:12px;font-weight:600;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.04em;margin-bottom:6px}'+
'#aj-pan .row{display:flex;flex-wrap:wrap;gap:6px}#aj-pan .op{font:inherit;font-size:13px;border:.5px solid var(--border-strong);background:var(--bg-neutral);color:var(--text-primary);border-radius:999px;padding:5px 11px;cursor:pointer}'+
'#aj-pan .op.sel{border:1.5px solid var(--border-accent);background:var(--bg-accent);color:var(--text-accent);font-weight:600}'+
'#aj-pan .sw{width:46px;height:34px;border-radius:9px;border:.5px solid var(--border-strong);cursor:pointer;padding:0}#aj-pan .sw.sel{outline:2.5px solid var(--border-accent);outline-offset:2px}'+
'#aj-pan .dot{width:28px;height:28px;border-radius:50%;border:2px solid var(--surface-2);cursor:pointer;padding:0;box-shadow:0 0 0 .5px var(--border-strong)}#aj-pan .dot.sel{box-shadow:0 0 0 2.5px var(--text-primary)}'+
'#aj-pan input[type=range]{width:100%;accent-color:var(--fill-accent)}#aj-pan input[type=text]{width:100%;font:inherit;padding:7px 10px;border-radius:9px;border:.5px solid var(--border-strong);background:var(--bg);color:var(--text-primary)}'+
'#aj-pan .pie{display:flex;justify-content:space-between;align-items:center;margin-top:14px;padding-top:10px;border-top:.5px solid var(--border)}#aj-pan .pie button{font:inherit;font-size:13px;background:none;border:none;color:var(--text-accent);cursor:pointer;padding:4px}'+
'#aj-pan .x{position:absolute;right:10px;top:8px;background:none;border:none;font-size:20px;color:var(--text-secondary);cursor:pointer}#aj-pan .msg{font-size:12px;color:var(--text-danger);margin-top:6px}'+
'@media print{#aj-btn,#aj-pan{display:none!important}}';

function el(t,p,h){var e=document.createElement(t);if(p)for(var k in p)e[k]=p[k];if(h!=null)e.innerHTML=h;return e}
function construir(){
 if(document.getElementById('aj-btn'))return;
 var s=el('style');s.textContent=PCSS;document.head.appendChild(s);
 var b=el('button',{id:'aj-btn',title:'Personalizar la página',type:'button'},'⚙️');b.setAttribute('aria-label','Personalizar la página');
 var p=el('div',{id:'aj-pan'});p.setAttribute('role','dialog');p.setAttribute('aria-label','Personalizar');
 document.body.appendChild(b);document.body.appendChild(p);
 b.onclick=function(){p.classList.toggle('on');if(p.classList.contains('on'))pintar()};
 document.addEventListener('keydown',function(e){if(e.key==='Escape')p.classList.remove('on')});
 document.addEventListener('click',function(e){if(p.classList.contains('on')&&!p.contains(e.target)&&e.target!==b)p.classList.remove('on')});
 function cambia(k,v){A[k]=v;if(!set(A)&&k==='img'){A.img='';A.fondo='crema';set(A);alert('La foto es muy pesada para guardarla. Prueba con otra más liviana.')}aplicar(A);pintar()}
 function grupo(lb,html){return '<div class="g"><div class="lb">'+lb+'</div>'+html+'</div>'}
 function pintar(){
  var dark=oscuroActivo(A),h='<button class="x" type="button" aria-label="Cerrar">×</button><h3>Personaliza tu biblioteca</h3><p class="sub">Se guarda en este navegador y se aplica a todas las páginas.</p>';
  h+=grupo('Tema','<div class="row">'+[['auto','Automático'],['claro','☀️ Claro'],['oscuro','🌙 Oscuro']].map(function(o){return '<button type="button" class="op'+(A.tema===o[0]?' sel':'')+'" data-k="tema" data-v="'+o[0]+'">'+o[1]+'</button>'}).join('')+'</div>');
  h+=grupo('Fondo','<div class="row">'+Object.keys(FONDOS).map(function(k){var f=FONDOS[k];var bg=k==='foto'?(A.img?'url('+A.img+') center/cover':'var(--bg-neutral)'):(dark?f[2]:f[1]);return '<button type="button" class="sw'+(A.fondo===k?' sel':'')+'" data-k="fondo" data-v="'+k+'" title="'+f[0]+'" aria-label="'+f[0]+'" style="background:'+bg.replace(/"/g,'&quot;')+'">'+(k==='foto'&&!A.img?'📷':'')+'</button>'}).join('')+'</div><input type="file" accept="image/*" id="aj-file" hidden>'+(A.fondo==='foto'?'<div class="row" style="margin-top:6px"><button type="button" class="op" id="aj-sub">📷 '+(A.img?'Cambiar foto':'Subir una foto')+'</button></div>':''));
  h+=grupo('Color de acento','<div class="row">'+Object.keys(ACENTOS).map(function(k){return '<button type="button" class="dot'+(A.acento===k?' sel':'')+'" data-k="acento" data-v="'+k+'" title="'+k+'" aria-label="'+k+'" style="background:'+ACENTOS[k][6]+'"></button>'}).join('')+'</div>');
  h+=grupo('Tipo de letra','<div class="row">'+Object.keys(LETRAS).map(function(k){return '<button type="button" class="op'+(A.letra===k?' sel':'')+'" data-k="letra" data-v="'+k+'" style="font-family:'+LETRAS[k][1].replace(/"/g,'&quot;')+'">'+LETRAS[k][0]+'</button>'}).join('')+'</div>');
  h+=grupo('Tamaño del texto: <span id="aj-tv">'+A.tam+'%</span>','<input type="range" min="80" max="140" step="5" value="'+A.tam+'" id="aj-tam">');
  h+=grupo('Ancho de lectura','<div class="row">'+[['angosto','Angosto'],['normal','Normal'],['ancho','Ancho']].map(function(o){return '<button type="button" class="op'+(A.ancho===o[0]?' sel':'')+'" data-k="ancho" data-v="'+o[0]+'">'+o[1]+'</button>'}).join('')+'</div>');
  h+=grupo('Tu nombre (para el saludo)','<input type="text" id="aj-nom" maxlength="30" placeholder="Ej. Julián" value="'+(A.nombre||'').replace(/"/g,'&quot;')+'">');
  h+='<div class="pie"><button type="button" id="aj-reset">Volver a lo original</button><span style="font-size:12px;color:var(--text-muted)">Esc para cerrar</span></div>';
  p.innerHTML=h;
  p.querySelector('.x').onclick=function(){p.classList.remove('on')};
  p.querySelectorAll('[data-k]').forEach(function(x){x.onclick=function(e){e.stopPropagation();var k=x.dataset.k,v=x.dataset.v;if(k==='fondo'&&v==='foto'&&!A.img){p.querySelector('#aj-file').click();return}cambia(k,v)}});
  var fi=p.querySelector('#aj-file');fi.onchange=function(){if(fi.files[0])foto(fi.files[0])};
  var sb=p.querySelector('#aj-sub');if(sb)sb.onclick=function(e){e.stopPropagation();fi.click()};
  var r=p.querySelector('#aj-tam');r.oninput=function(){A.tam=+r.value;p.querySelector('#aj-tv').textContent=r.value+'%';aplicar(A)};r.onchange=function(){set(A)};
  var n=p.querySelector('#aj-nom');n.oninput=function(){A.nombre=n.value.trim();set(A);try{document.dispatchEvent(new CustomEvent('ajustes',{detail:A}))}catch(e){}};
  try{document.dispatchEvent(new CustomEvent('aj-panel',{detail:p}))}catch(e){}
  p.querySelector('#aj-reset').onclick=function(e){e.stopPropagation();var nom=A.nombre;A=Object.assign({},DEF,{nombre:nom});set(A);aplicar(A);pintar()};
 }
 function foto(file){
  var img=new Image(),u=URL.createObjectURL(file);
  img.onload=function(){var M=1600,w=img.width,h=img.height,s=Math.min(1,M/Math.max(w,h));var c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);
   var q=.82,d=c.toDataURL('image/jpeg',q);while(d.length>1800000&&q>.4){q-=.1;d=c.toDataURL('image/jpeg',q)}
   A.fondo='foto';cambia('img',d)};
  img.onerror=function(){alert('No pude leer esa imagen.')};img.src=u;
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',construir);else construir();
window.AJUSTES={get:function(){return A}};
})();
