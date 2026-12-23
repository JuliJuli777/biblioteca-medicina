// Eventos de Google Calendar importados desde un archivo .ics. Se guardan solo en este navegador.
window.GCAL=(function(){
 const K='gcal-eventos',TZ='America/Santiago';
 const pad=n=>String(n).padStart(2,'0');
 const fmtD=new Intl.DateTimeFormat('en-CA',{timeZone:TZ}),fmtT=new Intl.DateTimeFormat('en-GB',{timeZone:TZ,hour:'2-digit',minute:'2-digit',hour12:false});
 function parseDT(v){ // returns {d,t}
  v=v.trim();let m=v.match(/^(\d{4})(\d{2})(\d{2})$/);if(m)return{d:`${m[1]}-${m[2]}-${m[3]}`,t:''};
  m=v.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z?)$/);if(!m)return null;
  if(m[7]){const dt=new Date(Date.UTC(+m[1],m[2]-1,+m[3],+m[4],+m[5],+m[6]));return{d:fmtD.format(dt),t:fmtT.format(dt)}}
  return{d:`${m[1]}-${m[2]}-${m[3]}`,t:`${m[4]}:${m[5]}`};
 }
 const D=s=>{const [y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)};
 const add=(s,n)=>new Date(D(s)+n*864e5).toISOString().slice(0,10);
 const unesc=s=>s.replace(/\\n/gi,' ').replace(/\\([,;\\])/g,'$1');
 function parse(txt){
  txt=txt.replace(/\r?\n[ \t]/g,'');const lines=txt.split(/\r?\n/);const out=[];let ev=null;
  for(const L of lines){
   if(L==='BEGIN:VEVENT'){ev={};continue}
   if(L==='END:VEVENT'){if(ev&&ev.s&&ev.st)expand(ev,out);ev=null;continue}
   if(!ev)continue;const i=L.indexOf(':');if(i<0)continue;const key=L.slice(0,i).split(';')[0],val=L.slice(i+1);
   if(key==='SUMMARY')ev.s=unesc(val);else if(key==='DTSTART')ev.st=parseDT(val);else if(key==='DTEND')ev.en=parseDT(val);else if(key==='RRULE')ev.rr=val;else if(key==='EXDATE'&&parseDT(val.split(',')[0]))(ev.ex=ev.ex||[]).push(...val.split(',').map(x=>(parseDT(x)||{}).d));else if(key==='STATUS'&&val==='CANCELLED')ev.cancel=true;
  }
  return out;
 }
 function expand(ev,out){
  if(ev.cancel)return;const first=ev.st.d,t=ev.st.t;
  let last=ev.en&&ev.en.d>first?(ev.st.t?ev.en.d:add(ev.en.d,-1)):first;if(last<first)last=first;
  const lo=add(fmtD.format(new Date()),-60),hi=add(fmtD.format(new Date()),400);
  const push=(d)=>{if(d>=lo&&d<=hi&&!(ev.ex||[]).includes(d))out.push({d,t,s:ev.s})};
  const span=Math.round((D(last)-D(first))/864e5);
  const one=(d)=>{for(let k=0;k<=Math.min(span,31);k++)push(add(d,k))};
  if(!ev.rr){one(first);return}
  const r={};ev.rr.split(';').forEach(p=>{const [a,b]=p.split('=');r[a]=b});
  const itv=+r.INTERVAL||1,until=r.UNTIL?(parseDT(r.UNTIL)||{}).d:'',cnt=r.COUNT?+r.COUNT:Infinity;
  const days={MO:1,TU:2,WE:3,TH:4,FR:5,SA:6,SU:0};
  let n=0,d=first,guard=0;
  if(r.FREQ==='DAILY'){while(d<=hi&&guard++<2000&&n<cnt&&(!until||d<=until)){one(d);n++;d=add(d,itv)}}
  else if(r.FREQ==='WEEKLY'){const bd=(r.BYDAY?r.BYDAY.split(',').map(x=>days[x.slice(-2)]):[new Date(D(first)).getUTCDay()]);
   let ws=add(first,-((new Date(D(first)).getUTCDay()+6)%7));
   while(ws<=hi&&guard++<500&&n<cnt){for(let k=0;k<7;k++){const dd=add(ws,k),wd=new Date(D(dd)).getUTCDay();if(dd>=first&&bd.includes(wd)){if(until&&dd>until)return;if(n>=cnt)return;one(dd);n++}}ws=add(ws,7*itv)}}
  else if(r.FREQ==='MONTHLY'){let [y,m,dd]=first.split('-').map(Number);while(guard++<60&&n<cnt){const s=`${y}-${pad(m)}-${pad(dd)}`;if(s>hi||(until&&s>until))break;if(new Date(D(s)).getUTCDate()===dd){one(s);n++}m+=itv;while(m>12){m-=12;y++}}}
  else if(r.FREQ==='YEARLY'){let [y,m,dd]=first.split('-').map(Number);while(guard++<5&&n<cnt){const s=`${y}-${pad(m)}-${pad(dd)}`;if(s>hi||(until&&s>until))break;one(s);n++;y+=itv}}
  else one(first);
 }
 function save(evs){try{localStorage.setItem(K,JSON.stringify({at:new Date().toISOString(),ev:evs}))}catch(e){}}
 function load(){try{return JSON.parse(localStorage.getItem(K))||{ev:[]}}catch(e){return{ev:[]}}}
 function map(){const m={};(load().ev||[]).forEach(e=>(m[e.d]=m[e.d]||[]).push(e));Object.values(m).forEach(a=>a.sort((x,y)=>(x.t||'').localeCompare(y.t||'')));return m}
 function clear(){try{localStorage.removeItem(K)}catch(e){}}
 return{parse,save,load,map,clear};
})();
