/* Repasos del plan → Google Calendar, en un calendario aparte "Repasos". Sin CLIENT_ID no hace nada. */
(function(){
var CLIENT_ID='1093889338385-v6d6mp0q0c06fk3k93ns2h9ffo8jv8f3.apps.googleusercontent.com'; // público
var SCOPE='https://www.googleapis.com/auth/calendar.app.created'; // solo calendarios creados por esta página
var API='https://www.googleapis.com/calendar/v3';
var INT=[1,3,7,14,30];
if(!CLIENT_ID)return;

var fmt=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santiago'});
function J(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function add(s,n){var p=s.split('-');return new Date(Date.UTC(+p[0],p[1]-1,+p[2]+n)).toISOString().slice(0,10)}
function hex(s){return Array.from(new TextEncoder().encode(s)).map(function(b){return b.toString(16).padStart(2,'0')}).join('')}

/* eventos que deberían existir: estudio inicial, próximo repaso y los siguientes si todo va "Bien" */
function deseados(P,hoy){
 var out={};
 function ev(id,fecha,titulo){out[id]={id:id,status:'confirmed',summary:titulo,start:{date:fecha},end:{date:add(fecha,1)},transparency:'transparent'}}
 (P.items||[]).forEach(function(it){
  var base=hex(it.id),ex=(P.exams||{})[it.lista]||'',lim=ex?add(ex,-1):'';
  if(!it.hist.length&&it.last>=hoy&&it.last!==it.due)ev(base+'e',it.last,'📘 Estudiar: '+it.name);
  if(!it.due)return;
  var d=it.due<hoy?hoy:it.due,s=it.stage;
  if(!it.hist.length&&it.due===it.last){ev(base+'e',d,'📘 Estudiar: '+it.name);d=add(d,INT[s]);if(lim&&d>lim)d=lim;if(d===out[base+'e'].start.date)return}
  while(s<INT.length){
   ev(base+'s'+s,d,'🔁 Repaso '+(s+1)+': '+it.name);
   s++;if(s>=INT.length||(lim&&d>=lim))break;
   d=add(d,INT[s]);if(lim&&d>lim)d=lim;
  }
 });
 return out;
}

var tok=null,cliente=null,pendiente=false,ocupado=false,otra=false,estado=null;
try{tok=JSON.parse(sessionStorage.getItem('gcal-tok'))}catch(e){}
function vigente(){return tok&&Date.now()<tok.exp}
function conectado(){return !!localStorage.getItem('gcal-on')}
function msg(m){if(estado)estado.textContent=m}
function pedirPermiso(){
 if(!window.google||!google.accounts){msg('Google aún no carga. Intenta de nuevo en unos segundos.');return}
 cliente=cliente||google.accounts.oauth2.initTokenClient({client_id:CLIENT_ID,scope:SCOPE,
  callback:function(r){if(r.error||!r.access_token){msg('No se autorizó el acceso.');return}
   tok={t:r.access_token,exp:Date.now()+(r.expires_in-60)*1000};sessionStorage.setItem('gcal-tok',JSON.stringify(tok));
   localStorage.setItem('gcal-on','1');pintar();sincronizar()},
  error_callback:function(){msg('No se abrió la ventana de Google. Toca "Actualizar calendario".')}});
 cliente.requestAccessToken({prompt:''});
}
async function api(metodo,ruta,cuerpo){
 var r=await fetch(API+ruta,{method:metodo,headers:{Authorization:'Bearer '+tok.t,'Content-Type':'application/json'},body:cuerpo?JSON.stringify(cuerpo):undefined});
 if(r.status===401){tok=null;sessionStorage.removeItem('gcal-tok')}
 if(!r.ok){var e=new Error('Google '+r.status);e.status=r.status;throw e}
 return r.status===204?null:r.json();
}
async function calendario(){
 var id=J('gcal-id',null);
 if(id){try{await api('GET','/calendars/'+encodeURIComponent(id));return id}catch(e){if(e.status!==404&&e.status!==410)throw e}}
 var c=await api('POST','/calendars',{summary:'Repasos',timeZone:'America/Santiago'});
 localStorage.setItem('gcal-id',JSON.stringify(c.id));return c.id;
}
async function sincronizar(){
 if(!vigente())return;
 if(ocupado){otra=true;return}
 ocupado=true;msg('Actualizando calendario…');
 try{
  var hoy=fmt.format(new Date()),quiero=deseados(J('plan',{items:[]}),hoy);
  var base='/calendars/'+encodeURIComponent(await calendario())+'/events';
  var hay={},pag='';
  do{var l=await api('GET',base+'?maxResults=2500'+(pag?'&pageToken='+pag:''));(l.items||[]).forEach(function(e){hay[e.id]=e});pag=l.nextPageToken}while(pag);
  for(var id in quiero){var q=quiero[id],h=hay[id];
   if(h){if(h.summary!==q.summary||h.start.date!==q.start.date)await api('PUT',base+'/'+id,q)}
   else{try{await api('POST',base,q)}catch(e){if(e.status!==409)throw e;await api('PUT',base+'/'+id,q)}} /* 409: ya existió y se borró */
  }
  /* se borra solo de hoy en adelante; lo pasado queda como historial */
  for(var k in hay)if(!quiero[k]&&hay[k].start&&hay[k].start.date>=hoy)await api('DELETE',base+'/'+k);
  msg('Calendario al día ✓');
 }catch(e){msg('No se pudo actualizar ('+e.message+'). Toca "Actualizar calendario".')}
 ocupado=false;if(otra){otra=false;sincronizar()}
}
function firma(){return JSON.stringify(deseados(J('plan',{items:[]}),fmt.format(new Date())))}
var ultima=null;
/* se llama desde el mismo clic que guarda el plan, así Google permite abrir su ventana */
document.addEventListener('plan-guardado',function(){
 if(!conectado())return;var f=firma();if(f===ultima)return;ultima=f;
 if(vigente())sincronizar();else pedirPermiso();
});
function pintar(){
 var c=document.getElementById('gcal');if(!c)return;c.style.display='';
 c.innerHTML='<h3>3 · Google Calendar</h3><div class="row"><button type="button" class="btn" id="gc-go">'+(conectado()?'Actualizar calendario':'Conectar Google Calendar')+'</button>'+(conectado()?'<button type="button" class="btn s" id="gc-off">Desconectar</button>':'')+'</div><div class="mini" id="gc-st" style="margin-top:6px">Los repasos se anotan en un calendario aparte llamado "Repasos". La página no ve tus otros eventos.</div>';
 estado=c.querySelector('#gc-st');
 c.querySelector('#gc-go').onclick=function(){if(vigente())sincronizar();else pedirPermiso()};
 var off=c.querySelector('#gc-off');if(off)off.onclick=function(){localStorage.removeItem('gcal-on');sessionStorage.removeItem('gcal-tok');tok=null;pintar()};
}
var g=document.createElement('script');g.src='https://accounts.google.com/gsi/client';g.async=true;document.head.appendChild(g);
document.addEventListener('DOMContentLoaded',function(){ultima=firma();pintar();if(conectado()&&vigente())sincronizar()});
})();
