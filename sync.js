/* Cuenta y sincronización (Supabase). Sin configurar, no hace nada. */
(function(){
var SB_URL='https://xxwdbhxzmovbuazxybbw.supabase.co';
var SB_KEY='sb_publishable_5iDYL7lH--iwvzbFTkfXTg_rUA3z2zo'; // clave pública: los datos los protege RLS
if(!SB_URL||!SB_KEY)return;
var KEYS=['eunacom-done','cal-manual','cal-auto','fichas-notas','fichas-apuntes','fichas-tarjetas','fichas-auto','fichas-layout','fichas-bloques','ajustes','plan','pruebas','gcal-id'];
var TS='sync-ts',SES='sb-session',RAW=Storage.prototype;
function J(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
var ts=J(TS,{});
var applying=false;

/* registrar cuándo cambia cada dato local */
var _set=RAW.setItem;
RAW.setItem=function(k,v){_set.call(this,k,v);if(this===localStorage&&!applying&&KEYS.indexOf(k)>-1){ts[k]=Date.now();_set.call(localStorage,TS,JSON.stringify(ts));prog()}};

function ses(){return J(SES,null)}
function saveSes(s){if(s){s.exp=Date.now()+(s.expires_in||3600)*1000-60000;_set.call(localStorage,SES,JSON.stringify(s))}}
function h(tok){return {apikey:SB_KEY,Authorization:'Bearer '+(tok||SB_KEY),'Content-Type':'application/json'}}
async function token(){
 var s=ses();if(!s)return null;
 if(Date.now()<s.exp)return s.access_token;
 try{var r=await fetch(SB_URL+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:h(),body:JSON.stringify({refresh_token:s.refresh_token})});
  if(!r.ok){if(r.status===400||r.status===401)localStorage.removeItem(SES);return null}var n=await r.json();saveSes(n);return n.access_token}catch(e){return null} /* sin internet no se cierra la sesión */
}
function email(){var s=ses();return s&&s.user&&s.user.email}

/* volver del enlace mágico */
(function(){
 if(location.hash.indexOf('access_token=')<0)return;
 var p=new URLSearchParams(location.hash.slice(1));
 if(p.get('access_token')){
  saveSes({access_token:p.get('access_token'),refresh_token:p.get('refresh_token'),expires_in:+p.get('expires_in')||3600,user:{email:null}});
  history.replaceState(null,'',location.pathname+location.search);
 }
})();

function snapshot(){var d={};KEYS.forEach(function(k){var v=localStorage.getItem(k);if(v==null)return;
 if(k==='ajustes'){try{var a=JSON.parse(v);delete a.img;v=JSON.stringify(a)}catch(e){}}
 d[k]={v:v,t:ts[k]||0}});return d}

function mergeNotes(a,b){var o=JSON.parse(JSON.stringify(a||{}));for(var c in b){o[c]=o[c]||{};for(var s in b[c]){var x=o[c][s],y=b[c][s];if(!x||(y.t||'')>=(x.t||''))o[c][s]=y}}return o}

async function pull(){
 var t=await token();if(!t)return;
 var r=await fetch(SB_URL+'/rest/v1/datos?select=data,updated_at',{headers:h(t)});if(!r.ok)throw new Error('pull '+r.status);
 var rows=await r.json();var rem=(rows[0]&&rows[0].data)||{};var changed=false;
 applying=true;
 try{KEYS.forEach(function(k){
  var R=rem[k];if(!R)return;var Lraw=localStorage.getItem(k),Lt=ts[k]||0;
  if(k==='fichas-notas'&&Lraw){var m=JSON.stringify(mergeNotes(JSON.parse(Lraw),JSON.parse(R.v)));if(m!==Lraw){_set.call(localStorage,k,m);changed=true}ts[k]=Math.max(Lt,R.t||0);return}
  if(Lraw==null||(R.t||0)>Lt){
   var val=R.v;
   if(k==='ajustes'){try{var a=JSON.parse(val),l=JSON.parse(Lraw||'{}');if(l.img&&a.fondo==='foto')a.img=l.img;val=JSON.stringify(a)}catch(e){}}
   if(val!==Lraw){_set.call(localStorage,k,val);changed=true}ts[k]=R.t||0;
  }
 })}finally{applying=false}
 _set.call(localStorage,TS,JSON.stringify(ts));
 return changed;
}
async function push(){
 var t=await token();if(!t)return;
 var r=await fetch(SB_URL+'/rest/v1/datos?on_conflict=user_id',{method:'POST',headers:Object.assign(h(t),{Prefer:'resolution=merge-duplicates,return=minimal'}),body:JSON.stringify({data:snapshot(),updated_at:new Date().toISOString()})});
 if(!r.ok)throw new Error('push '+r.status);
}
var timer=null;
function prog(){if(!ses())return;clearTimeout(timer);status('Guardando…');timer=setTimeout(async function(){try{await pull();await push();status('Sincronizado ✓')}catch(e){status('Sin conexión; se reintentará')}},2500)}
var statusEl=null;function status(m){window.__syncMsg=m;if(statusEl)statusEl.textContent=m}

async function arrancar(){
 if(!ses())return;
 try{status('Sincronizando…');var ch=await pull();await push();status('Sincronizado ✓');
  if(ch&&!document.querySelector('#tj.on,section.ed,textarea:focus')&&!sessionStorage.getItem('sync-reload')){sessionStorage.setItem('sync-reload','1');location.reload()}else sessionStorage.removeItem('sync-reload')}
 catch(e){status('Sin conexión')}
 if(!email()){try{var t=await token();var u=await (await fetch(SB_URL+'/auth/v1/user',{headers:h(t)})).json();var s=ses();s.user={email:u.email};_set.call(localStorage,SES,JSON.stringify(s))}catch(e){}}
}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'&&ses())arrancar()});
arrancar();

/* panel de cuenta dentro de ⚙️ */
document.addEventListener('aj-panel',function(ev){
 var p=ev.detail,g=document.createElement('div');g.className='g';
 var em=email();
 if(ses()){
  g.innerHTML='<div class="lb">Cuenta</div><div style="font-size:13px">Sesión iniciada'+(em?' como <b>'+em.replace(/[<>&]/g,'')+'</b>':'')+'</div><div id="sy-st" style="font-size:12px;color:var(--text-secondary);margin:4px 0 6px">'+(window.__syncMsg||'')+'</div><div class="row"><button type="button" class="op" id="sy-now">Sincronizar ahora</button><button type="button" class="op" id="sy-out">Cerrar sesión</button></div>';
  p.insertBefore(g,p.querySelector('.pie'));statusEl=g.querySelector('#sy-st');
  g.querySelector('#sy-now').onclick=function(e){e.stopPropagation();arrancar()};
  g.querySelector('#sy-out').onclick=function(e){e.stopPropagation();localStorage.removeItem(SES);status('');g.innerHTML='<div class="lb">Cuenta</div><div style="font-size:13px">Sesión cerrada.</div>'};
 }else{
  g.innerHTML='<div class="lb">Cuenta (sincroniza tus dispositivos)</div><input type="text" id="sy-em" placeholder="tu@correo.cl" inputmode="email" autocomplete="email"><div class="row" style="margin-top:6px"><button type="button" class="op" id="sy-go">Enviarme un enlace para entrar</button></div><div id="sy-st" style="font-size:12px;color:var(--text-secondary);margin-top:4px">Sin contraseña: te llega un enlace al correo.</div>';
  p.insertBefore(g,p.querySelector('.pie'));statusEl=g.querySelector('#sy-st');
  g.querySelector('#sy-go').onclick=async function(e){e.stopPropagation();var v=g.querySelector('#sy-em').value.trim();if(!/^\S+@\S+\.\S+$/.test(v)){statusEl.textContent='Escribe un correo válido.';return}
   statusEl.textContent='Enviando…';
   try{var r=await fetch(SB_URL+'/auth/v1/otp?redirect_to='+encodeURIComponent(location.origin+location.pathname.replace(/[^/]*$/,'')+'index.html'),{method:'POST',headers:h(),body:JSON.stringify({email:v,create_user:true,options:{emailRedirectTo:location.origin+location.pathname.replace(/[^/]*$/,'')+'index.html'},gotrue_meta_security:{}})});
    statusEl.textContent=r.ok?'Listo: revisa tu correo (y spam) y abre el enlace en este mismo dispositivo.':'No se pudo enviar ('+r.status+'). Intenta de nuevo en un minuto.'}catch(err){statusEl.textContent='Sin conexión.'}};
 }
});
})();
