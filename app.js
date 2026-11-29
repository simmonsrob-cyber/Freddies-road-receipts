"use strict";
// Freddie's Road Receipts: page logic. All data lives on the Pi. This page can run from the Pi or from GitHub Pages.
const API=window.FRR_API!==undefined?window.FRR_API:(/github\.io$/.test(location.hostname)?"https://acars-pi2.tail5b21f4.ts.net:8443":"");
let CODE="";try{CODE=localStorage.getItem("frr-code")||""}catch(e){}
const U=p=>API+p+(CODE?(p.includes("?")?"&":"?")+"k="+encodeURIComponent(CODE):"");
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const PAGE="V74",PI_NEEDS="V74";   // PI_NEEDS: oldest Pi version this page works with. Only raise it when a release changes the Pi.
const HIST=[["V74","Pi update needed","The pinching animation is 50% faster and only the leftmost 20% of the paper crinkles. A taxi receipt can be attached to a hotel stay later: open it in the swipe review and tap Attach to stay. The review shows which stay a taxi is on"],["V73","Page only","After photos upload, there is no confirmation box. The page goes straight on: to the review screen if any receipt could not be matched, otherwise to the swipe review at the first new receipt. Errors still stay on screen until you tap OK"],["V72","Page only","Tapping any receipt image or name opens the swipe review on that receipt"],["V71","Page only","The stay-dates calendar now follows light and dark mode, so the days are easy to read"],["V70","Page only","Fix crop in the swipe review opens straight into the crop corners, with no extra Edit crop tap"],["V69","Pi update needed","The Remove this mission button now says Archive this mission. The Add New hotel button is now at the top under Hotel stays. Crew names found on a receipt are highlighted in the viewer, the swipe review and the receipt window (green for the person it is filed under, yellow for other crew). The swipe review also has a Fix crop button"],["V68","Page only","Hotel dates use one calendar: tap the check-in day, then the check-out day, and the days of the stay show as a bar"],["V67","Page only","The pinch animation runs faster, the paper is 20% shorter so it is cut closer to the plane, and it crinkles more. The swipe button now says Swipe through receipts to verify names"],["V66","Page only","Version chips sit to the right of the title on one line. The intro text under the logo is gone. In the receipt animation the paper stays black-lined and narrows from a square to a triangle at the pinch, and the cut piece falls again"],["V65","Page only","The version under the logo now shows two chips, the page version and Pi version, green when good and red when the Pi needs an update"],["V64","Page only","Removed the Mission dates and Full grid sections from the mission page. Rename mission is now a button at the bottom"],["V63","Page only","In Add New hotel, the main button says Save and upload receipts once you type a name, and Upload first, name fills in automatically while the name is empty"],["V62","Pi update needed","Each mission on the main page says when it was last updated. Opening a hotel closes the other one. The empty open-missions text is gone and sent missions stay in the open list. The paper bends from much further away as the bar squeezes"],["V61","Page only","The big green status bar and the top title are gone. The version sits under the logo (tap it for dev tools) and turns orange if the Pi needs an update. Storage is in the dev tools"],["V60","Page only","The text lines on the receipt bend toward the pinch as the black bar squeezes the paper"],["V59","Page only","The receipt is squeezed where the black bar pinches it off. Filed receipts are laid out in Hotel, Non-A and Taxi columns with dotted lines. New Swipe through receipts button with a Wrong person swap"],["V58","Page only","The receipt window scrolls down to the bottom of a long receipt: the mouse wheel scrolls it until you zoom in, and the page behind no longer moves"],["V57","Pi update needed","Plane pinches the receipt off with a pop and a torn edge. Taxi button reads Add taxi. A new hotel needs no name: it defaults to yesterday to today, and the name is read from the receipt"],["V56","Page only","Removed the top box on the mission page. AC Review is now the Email to Work email button at the bottom, and Rename is inside Mission dates"],["V55","Page only","The plane strains while it cuts off the receipt: squinting eye, angry brow, gritted teeth and a sweat drop"],["V54","Page only","The receipt now tears off at its length, flutters down, and a new one prints a few seconds later, on a loop"],["V53","Pi update needed","Clear-name receipts are no longer blocked by a bad remembered word. When one person is left they get the receipt; with two left, only those two are compared. Better paper detection for the crop outline"],["V52","Pi update needed","Receipts are filed under the closest name even when it is only half sure. Only unreadable ones wait for review"],["V51","Page only","The receipt coming out of the plane is longer"],["V50","Page only","Tap the Taxi line under a hotel to open its taxi receipts"],["V49","Page only","Removed the Pick the person first words under Taxi"],["V48","Page only","The page now reloads its files every time the version changes, so a phone cannot show an old copy"],["V47","Page only","Stay rows show just the x of x number, no bar. Not sure whose button removed from the mission page. Tapping Taxi lists the taxi receipts so you can open them"],["V46","Pi update needed","Rename a mission with the Rename button. Missing-receipt warnings are gone; counts are plain numbers now"],["V45","Pi update needed","Receipt zoom works like a photo: pinch in on a spot, drag, double-tap. A wrong tap no longer teaches the matcher a bad name, and the review shows how close each guess was"],["V44","Page only","First try at zoom on receipts"],["V43","Page only","Receipt review shows all the text the scan read and lists every crew member to tap, not just the top guesses"],["V42","Page only","The main button now reads Add New hotel. Receipt window opens on the saved cropped view; an Edit crop button switches to the crop handles"],["V41","Pi update needed","A clearly read full name now links the receipt even when another person shares the first or last name"],["V40","Pi update needed","Names on a receipt are matched more reliably when the address shares a line with the guest name. Receipts waiting for review are re-checked after the update. The plane now prints a receipt out of its tail"],["V39","Pi update needed","Optional check-out date on a hotel stay, shown as a range with the number of nights"],["V38","Page only","Storage bar fills as space is used. Batch label removed from stays. Taxi picker starts with nobody checked"],["V37","Page only","Unchecking Non-A asks twice, then removes its receipts. Storage left shown as a bar on the green version bar"],["V36","Pi update needed","Shows how much storage is left on the Pi"],["V35","Page only","Receipt window: tap a name instead of typing, Re-scan and Delete moved to the top"],["V34","Page only","Hotel, Non-A and Taxi upload boxes sit side by side"],["V33","Page only","Stay window split into Hotel, Non Availability and Taxi, each with one Add receipts button. Non-A button removed from the hotel row"],["V32","Page only","Hotel name and date edited with a small pencil next to the hotel name"],["V31","Page only","Non-A button on each hotel row: pick the person, then upload or take photos"],["V30","Page only","Tap or hover the 6 of 8 number for a done / missing popup, trip overview with who is missing"],["V29","Page only","Upload progress and a who-was-it check shown on screen"],["V28","Pi update needed","Crop outline starts on the detected paper edges. CNA removed, taxis can attach to a hotel"],["V27","Page only","Shrink is automatic, receipt window layout, version bar"],["V26","Page only","Stays open in place. (The V26 Pi zip only changed the version number.)"],["V25","Pi update needed","PDF and Word uploads, pick the person for Taxi and CNA"],["V24","Pi update needed","Non Availability and archive changes"],["V23","Pi update needed","Dev tools, archived missions, Taxi and CNA holder"]];const GB=n=>n>=1e9?(n/1e9).toFixed(1)+" GB":Math.round(n/1e6)+" MB";
const diskBar=()=>{const d=S.disk;if(!d||!d.total)return"";const used=Math.max(0,Math.min(100,Math.round(100*(d.total-d.free)/d.total))),low=d.free<1e9||d.free/d.total<.1;return `<div class="dbar${low?" low":""}"><i style="width:${used}%"></i></div><div class="dtxt">Storage: ${GB(d.free)} free of ${GB(d.total)} (${used}% used)${low?" &#9888; running low":""}</div>`};
const diskTxt=()=>{const d=S.disk;if(!d)return"";const low=d.free<1e9||d.free/d.total<.1;return ` &middot; <span class="${low?"lowdisk":""}">Storage ${GB(d.free)} free of ${GB(d.total)}${low?" &#9888; running low":""}</span>`};
const vnum=v=>+(String(v||"").replace(/\D/g,"")||0);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function toast(t){const d=document.createElement("div");d.className="toast";d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
async function api(path,body,method){
  try{
    const h=CODE?{"X-Code":CODE}:{};
    const r=await fetch(API+path,body===undefined?{headers:h}:{method:method||"POST",...(body instanceof FormData?{body,headers:h}:{headers:{"Content-Type":"application/json",...h},body:JSON.stringify(body)})});
    const j=await r.json().catch(()=>({ok:false,error:"The Pi did not understand that. It is probably running an older version than this page. Run the latest update on the Pi."}));
    if(!r.ok&&j.ok===undefined)j.ok=false;
    return j;
  }catch(e){return {ok:false,error:"Could not reach the Pi. Check your signal, then try again. If it keeps failing the Pi may be off."}}
}
function loginScreen(msg){
  setHead("Freddie's Road Receipts",null);
  app.innerHTML=`<div class="card"><h2>Passcode</h2><div class="mut">${esc(msg||"Type the passcode once. This phone remembers it.")}</div><input type="password" id="pc" autocomplete="off" autocapitalize="off" placeholder="Passcode"><button class="btn pri" id="pcb">Open</button></div>`;
  const go2=()=>{CODE=$("#pc").value.trim();try{localStorage.setItem("frr-code",CODE)}catch(e){}nav()};
  $("#pcb").onclick=go2;$("#pc").onkeydown=e=>{if(e.key==="Enter")go2()};
}
const openStays=new Set(),openWho=new Set();let S={roster:[],tags:[],trips:[]},busy=0,selTag=null,shrinkOn=true;   // big photos are always shrunk before sending
const P=id=>S.roster.find(p=>p.id===id)||{id,name:"?"};
const last=p=>p.name.split(" ").slice(-1)[0];
const FA='accept="image/*,application/pdf,.pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"';const HOTEL="Hotel",NONA="NONA";
const TL=g=>g===NONA?"Non Availability":g;
const TORD=["Hotel","Taxi",NONA,"CNA"];
const tagsSorted=()=>[...S.tags].sort((a,b)=>{const x=TORD.indexOf(a),y=TORD.indexOf(b);return (x<0?99:x)-(y<0?99:y)});
const TRIP=id=>S.trips.find(t=>t.id==id);
function findBatch(id){for(const t of S.trips){const b=t.batches.find(x=>x.id==id);if(b)return{t,b}}return{}}
const counts=r=>(r.status==="matched"||r.status==="confirmed")&&r.pid&&r.tag===HOTEL;
const present=b=>new Set(b.receipts.filter(counts).map(r=>r.pid));
const missing=(t,b)=>t.members.filter(id=>!present(b).has(id));
const queue=t=>t.batches.flatMap(b=>b.receipts.filter(r=>r.status==="needs_review").map(r=>({r,b})));
const hotel=b=>b.hotelFinal||b.hotelGuess||(b.label&&!/^Batch \d+$/.test(b.label)?b.label:"Hotel");
const dateTxt=b=>{const d=b.dateFinal||b.dateGuess;if(!d)return"";const f=x=>new Date(x+"T12:00").toLocaleDateString(undefined,{month:"short",day:"numeric"});
  const o=b.dateOut;if(!o||o<=d)return f(d);const n=Math.round((new Date(o+"T12:00")-new Date(d+"T12:00"))/864e5);return f(d)+" to "+f(o)+" ("+n+" night"+(n>1?"s":"")+")"};
const bLabel=b=>hotel(b)+(dateTxt(b)?` (${dateTxt(b)})`:"");
const live=t=>t.batches.filter(b=>b.receipts.length&&b.kind!=="extras");
const hotels=t=>t.batches.filter(b=>b.kind!=="extras");
const yestStr=()=>{const d=new Date(Date.now()-864e5);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const todayStr=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
function report(t){return t.members.map(id=>({p:P(id),miss:live(t).filter(b=>missing(t,b).includes(id))})).sort((a,b)=>b.miss.length-a.miss.length)}
function stats(t){let miss=0,bats=0;live(t).forEach(b=>{bats++;miss+=missing(t,b).length});return{miss,bats,q:queue(t).length,rc:t.batches.reduce((a,b)=>a+b.receipts.length,0)}}
const kb=n=>n>=1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB";
function fname(t,r){
  const who=r.pid?last(P(r.pid)):"Unsorted";
  const same=t.batches.flatMap(b=>b.receipts).filter(x=>x.pid===r.pid&&x.tag===r.tag&&x.date===r.date&&x.status!=="needs_review"&&x.status!=="processing");
  const n=Math.max(1,same.findIndex(x=>x.id===r.id)+1);
  return `${who}_${r.date}_${r.tag}${n>1?"_"+n:""}.pdf`;
}
let needLogin=false;
async function refresh(){const s=await api("/api/state");if(s&&s.trips){S=s;needLogin=false}else if(s&&s.auth){needLogin=true}}

// a file dropped outside the box must not make the browser open it and leave the page
window.addEventListener("dragover",e=>e.preventDefault());
window.addEventListener("drop",e=>e.preventDefault());
// ---- router
const app=$("#app"),titleEl=$("#title"),backBtn=$("#back");let backTo=null;
const go=h=>{location.hash=h};
backBtn.onclick=()=>backTo&&go(backTo);
function setHead(title,back){titleEl.textContent=title;backTo=back;backBtn.style.display=back?"":"none";document.querySelector("header.top").style.display=(title||back)?"":"none"}
function verBar(){
  const old=document.getElementById("vbar");if(old)old.remove();
  const pi=S.version||"",ok=pi&&vnum(pi)>=vnum(PI_NEEDS),d=S.disk,low=d&&d.total&&(d.free<1e9||d.free/d.total<.1);
  const chip=(txt,c)=>`<span class="vchip ${c}">${esc(txt)}</span>`,pc=!pi?"":ok?"good":"bad";
  const badge=document.getElementById("ver");if(badge){badge.innerHTML=chip(PAGE,"good")+(pi?chip("Pi "+pi,pc):"");badge.classList.remove("bad")}
  const hv=document.getElementById("herov");
  if(hv){hv.className="herov";
    hv.innerHTML=chip(PAGE,"good")+(pi?chip("Pi "+pi,pc):"")+(low?chip("Storage low","bad"):"");
    hv.onclick=()=>go("#/dev");hv.onkeydown=e=>{if(e.key==="Enter")go("#/dev")}}
}
async function render(){popHide();
  const [,page,id]=(location.hash||"#/").split("/");
  const t=TRIP(id);
  const pages={"":home,dev:devPage,roster:rosterPage,newtrip:()=>newTrip(),trip:()=>t?tripPage(t):home(),batch:()=>batchPage(id),review:()=>t?reviewPage(t):home(),ac:()=>t?acPage(t):home()};
  (pages[page||""]||home)();
  verBar();
}
async function nav(){await refresh();if(needLogin){loginScreen(CODE?"That passcode did not work. Try again.":"");return}await render();window.scrollTo(0,0)}
window.addEventListener("hashchange",nav);
// pages that other people can change refresh themselves every few seconds
setInterval(async()=>{
  if(busy||$("#layer").innerHTML||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
  const pg=(location.hash||"#/").split("/")[1]||"";
  if(!["","trip","batch","review"].includes(pg))return;
  if(needLogin)return;const y=window.scrollY;const op=[...document.querySelectorAll("details[open]")].map(d=>(d.querySelector("b")||{}).textContent);await refresh();if(needLogin)return;await render();document.querySelectorAll("details").forEach(d=>{if(op.includes((d.querySelector("b")||{}).textContent))d.open=true});window.scrollTo(0,y);
},6000);

// ---- pages
function datesTxt(t){
  const f=d=>{if(!d)return"";const [y,m,dd]=d.split("-");return new Date(+y,+m-1,+dd).toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"})};
  const a=f(t.startDate),b=f(t.endDate);return a&&b?a+" to "+b:a?"Starts "+a:b?"Ends "+b:"";
}
const updTxt=t=>{let m=t.created||"";t.batches.forEach(b=>b.receipts.forEach(r=>{if(r.at&&r.at>m)m=r.at}));if(!m)return "";const d=new Date(m);if(isNaN(d))return "";return d.toLocaleString([],{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})};
function mcard(t){
  const st=stats(t),up=updTxt(t);
  const pill=`<span class="pill">${st.rc} receipt${st.rc===1?"":"s"}</span>`;
  return `<a class="mcard" href="#/trip/${t.id}"><div class="row sp"><b>${esc(t.name)}</b>${pill}</div>
  <div class="mut">${datesTxt(t)?datesTxt(t)+" &middot; ":""}${t.members.length} people &middot; ${hotels(t).length} hotel${hotels(t).length===1?"":"s"}${up?` &middot; Updated ${esc(up)}`:""}${st.q?` &middot; <span style="color:var(--warn);font-weight:700">${st.q} to review</span>`:""}</div></a>`;
}
function home(){
  setHead("",null);
  const live0=S.trips.filter(t=>!t.archived),open=live0,done=[];
  app.innerHTML=`<div class="hero"><svg viewBox="0 0 470 130" class="c5" role="img" aria-label="Cartoon C-5 Galaxy"><g stroke="#1b2733" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
<path d="M14 6h60M30 118h40" stroke="#bcd3ee" stroke-dasharray="2 9"/>
<path d="M300 44L314 10h26l-6 36z" fill="#8f9eb0"/><rect x="298" y="3" width="58" height="11" rx="5" fill="#a9b6c6"/>
<path d="M18 76C14 52 40 42 70 42h180c36 0 56 4 82-14l16 4-8 38c-12 20-50 22-90 22H70c-32 0-48-4-52-16z" fill="#aab6c5"/>
<path d="M20 78c4 8 20 12 50 12h180c40 0 76-2 90-22-10 14-40 16-90 16H70c-26 0-46-2-50-6z" fill="#e3e9f0" stroke="none"/>
<path d="M126 50L190 50 250 22 214 22z" fill="#7f8ea1"/>
<path d="M146 62v12M204 62v12" stroke-width="5"/><rect x="128" y="72" width="44" height="20" rx="10" fill="#5d6c7e"/><rect x="186" y="72" width="44" height="20" rx="10" fill="#5d6c7e"/>
<circle cx="136" cy="102" r="9" fill="#2b3642"/><circle cx="160" cy="102" r="9" fill="#2b3642"/><circle cx="214" cy="102" r="9" fill="#2b3642"/><circle cx="238" cy="102" r="9" fill="#2b3642"/>
<path d="M44 50c8-4 20-6 34-6l4 12c-14 0-28 2-40 6z" fill="#7fc4ff"/>
<g class="eye"><circle cx="52" cy="66" r="11" fill="#fff"/><circle cx="55" cy="67" r="5" fill="#1b2733" stroke="none"/><circle cx="57" cy="64" r="1.8" fill="#fff" stroke="none"/></g>
<g class="smile"><path d="M28 80q12 10 28 2" fill="none" stroke-width="3.5"/></g><g class="strain"><path d="M38 53l22 7" stroke-width="4" stroke-linecap="round"/><path d="M30 82h28M36 79v6M42 79v6M48 79v6M54 79v6" fill="none" stroke-width="2.8" stroke-linecap="round"/><path d="M44 36q-5 8 0 12q5-4 0-12z" fill="#7fc4ff" stroke-width="2"/></g>
</g><defs><clipPath id="slot"><path d="M346 4H500V124H346Z"/></clipPath></defs>
<g clip-path="url(#slot)"><g class="rcpt"><path d="M230.0 40.0L234.0 40.0L238.0 40.0L242.0 40.0L246.0 40.0L250.0 40.0L254.0 40.0L258.0 40.0L262.0 40.0L266.0 40.0L270.0 40.0L274.0 40.0L278.0 40.0L282.0 40.0L286.0 40.0L290.0 40.0L294.0 40.0L298.0 40.0L302.0 40.0L306.0 40.0L310.0 40.0L314.0 40.0L318.0 40.0L322.0 40.0L326.0 40.0L330.0 40.0L334.0 40.0L338.0 40.0L342.0 40.0L346.0 40.0L350.0 40.0L354.0 40.0L358.0 40.0L362.0 40.0L366.0 40.0L370.0 40.0L374.0 40.0L378.0 40.0L382.0 40.0L386.0 40.0L390.0 40.0L394.0 40.0L398.0 40.0L402.0 40.0L406.0 40.0L410.0 40.0L414.0 40.0L418.0 40.0L422.0 40.0L426.0 40.0L430.0 40.0L434.0 40.0L438.0 40.0L439.0 40.0L443.0 44.0L439.0 48.0L443.0 52.0L439.0 56.0L443.0 60.0L439.0 64.0L443.0 68.0L439.0 72.0L443.0 76.0L439.0 80.0L443.0 84.0L439.0 88.0L435.0 88.0L431.0 88.0L427.0 88.0L423.0 88.0L419.0 88.0L415.0 88.0L411.0 88.0L407.0 88.0L403.0 88.0L399.0 88.0L395.0 88.0L391.0 88.0L387.0 88.0L383.0 88.0L379.0 88.0L375.0 88.0L371.0 88.0L367.0 88.0L363.0 88.0L359.0 88.0L355.0 88.0L351.0 88.0L347.0 88.0L343.0 88.0L339.0 88.0L335.0 88.0L331.0 88.0L327.0 88.0L323.0 88.0L319.0 88.0L315.0 88.0L311.0 88.0L307.0 88.0L303.0 88.0L299.0 88.0L295.0 88.0L291.0 88.0L287.0 88.0L283.0 88.0L279.0 88.0L275.0 88.0L271.0 88.0L267.0 88.0L263.0 88.0L259.0 88.0L255.0 88.0L251.0 88.0L247.0 88.0L243.0 88.0L239.0 88.0L235.0 88.0L231.0 88.0Z" fill="#fff" stroke="#1b2733" stroke-width="2.5" stroke-linejoin="round"><animate attributeName="d" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="M230.0 40.0L234.0 40.0L238.0 40.0L242.0 40.0L246.0 40.0L250.0 40.0L254.0 40.0L258.0 40.0L262.0 40.0L266.0 40.0L270.0 40.0L274.0 40.0L278.0 40.0L282.0 40.0L286.0 40.0L290.0 40.0L294.0 40.0L298.0 40.0L302.0 40.0L306.0 40.0L310.0 40.0L314.0 40.0L318.0 40.0L322.0 40.0L326.0 40.0L330.0 40.0L334.0 40.0L338.0 40.0L342.0 40.0L346.0 40.0L350.0 40.0L354.0 40.0L358.0 40.0L362.0 40.0L366.0 40.0L370.0 40.0L374.0 40.0L378.0 40.0L382.0 40.0L386.0 40.0L390.0 40.0L394.0 40.0L398.0 40.0L402.0 40.0L406.0 40.0L410.0 40.0L414.0 40.0L418.0 40.0L422.0 40.0L426.0 40.0L430.0 40.0L434.0 40.0L438.0 40.0L439.0 40.0L443.0 44.0L439.0 48.0L443.0 52.0L439.0 56.0L443.0 60.0L439.0 64.0L443.0 68.0L439.0 72.0L443.0 76.0L439.0 80.0L443.0 84.0L439.0 88.0L435.0 88.0L431.0 88.0L427.0 88.0L423.0 88.0L419.0 88.0L415.0 88.0L411.0 88.0L407.0 88.0L403.0 88.0L399.0 88.0L395.0 88.0L391.0 88.0L387.0 88.0L383.0 88.0L379.0 88.0L375.0 88.0L371.0 88.0L367.0 88.0L363.0 88.0L359.0 88.0L355.0 88.0L351.0 88.0L347.0 88.0L343.0 88.0L339.0 88.0L335.0 88.0L331.0 88.0L327.0 88.0L323.0 88.0L319.0 88.0L315.0 88.0L311.0 88.0L307.0 88.0L303.0 88.0L299.0 88.0L295.0 88.0L291.0 88.0L287.0 88.0L283.0 88.0L279.0 88.0L275.0 88.0L271.0 88.0L267.0 88.0L263.0 88.0L259.0 88.0L255.0 88.0L251.0 88.0L247.0 88.0L243.0 88.0L239.0 88.0L235.0 88.0L231.0 88.0Z;M230.0 40.0L234.0 40.0L238.0 40.0L242.0 40.0L246.0 40.0L250.0 40.0L254.0 40.0L258.0 40.0L262.0 40.0L266.0 40.0L270.0 40.0L274.0 40.0L278.0 40.0L282.0 40.0L286.0 40.0L290.0 40.0L294.0 40.0L298.0 40.0L302.0 40.0L306.0 40.0L310.0 40.0L314.0 40.0L318.0 40.0L322.0 40.0L326.0 40.0L330.0 40.0L334.0 40.0L338.0 40.0L342.0 40.0L346.0 40.0L350.0 40.0L354.0 40.0L358.0 40.0L362.0 40.0L366.0 40.0L370.0 40.0L374.0 40.0L378.0 40.0L382.0 40.0L386.0 40.0L390.0 40.0L394.0 40.0L398.0 40.0L402.0 40.0L406.0 40.0L410.0 40.0L414.0 40.0L418.0 40.0L422.0 40.0L426.0 40.0L430.0 40.0L434.0 40.0L438.0 40.0L439.0 40.0L443.0 44.0L439.0 48.0L443.0 52.0L439.0 56.0L443.0 60.0L439.0 64.0L443.0 68.0L439.0 72.0L443.0 76.0L439.0 80.0L443.0 84.0L439.0 88.0L435.0 88.0L431.0 88.0L427.0 88.0L423.0 88.0L419.0 88.0L415.0 88.0L411.0 88.0L407.0 88.0L403.0 88.0L399.0 88.0L395.0 88.0L391.0 88.0L387.0 88.0L383.0 88.0L379.0 88.0L375.0 88.0L371.0 88.0L367.0 88.0L363.0 88.0L359.0 88.0L355.0 88.0L351.0 88.0L347.0 88.0L343.0 88.0L339.0 88.0L335.0 88.0L331.0 88.0L327.0 88.0L323.0 88.0L319.0 88.0L315.0 88.0L311.0 88.0L307.0 88.0L303.0 88.0L299.0 88.0L295.0 88.0L291.0 88.0L287.0 88.0L283.0 88.0L279.0 88.0L275.0 88.0L271.0 88.0L267.0 88.0L263.0 88.0L259.0 88.0L255.0 88.0L251.0 88.0L247.0 88.0L243.0 88.0L239.0 88.0L235.0 88.0L231.0 88.0Z;M230.0 48.2L234.0 50.2L238.0 47.4L242.0 47.1L246.0 49.0L250.0 47.5L254.0 49.0L258.0 49.8L262.0 46.8L266.0 47.9L270.0 48.6L274.0 47.4L278.0 49.8L282.0 49.0L286.0 46.6L290.0 48.6L294.0 48.0L298.0 47.8L302.0 50.3L306.0 48.1L310.0 46.9L314.0 48.8L318.0 47.4L322.0 48.5L326.0 50.2L330.0 47.3L334.0 47.6L338.0 48.7L342.0 47.1L346.0 49.4L350.0 49.3L354.0 47.4L358.0 48.0L362.0 47.7L366.0 47.4L370.0 47.0L374.0 46.7L378.0 46.4L382.0 46.1L386.0 45.7L390.0 45.4L394.0 45.1L398.0 44.7L402.0 44.4L406.0 44.1L410.0 43.8L414.0 43.4L418.0 43.1L422.0 42.8L426.0 42.5L430.0 42.1L434.0 41.8L438.0 41.5L439.0 41.4L443.0 44.9L439.0 48.8L443.0 52.4L439.0 56.3L443.0 60.0L439.0 63.7L443.0 67.6L439.0 71.2L443.0 75.1L439.0 78.6L443.0 82.7L439.0 86.1L435.0 85.6L431.0 85.1L427.0 84.7L423.0 84.2L419.0 83.8L415.0 83.3L411.0 82.8L407.0 82.4L403.0 81.9L399.0 81.5L395.0 81.0L391.0 80.6L387.0 80.1L383.0 79.6L379.0 79.2L375.0 78.7L371.0 78.3L367.0 77.8L363.0 77.5L359.0 77.2L355.0 75.4L351.0 76.4L347.0 76.8L343.0 75.8L339.0 78.1L335.0 76.4L331.0 74.6L327.0 77.0L323.0 76.2L319.0 76.4L315.0 78.3L311.0 75.5L307.0 75.2L303.0 77.2L299.0 75.7L295.0 77.1L291.0 77.9L287.0 74.8L283.0 76.0L279.0 76.8L275.0 75.6L271.0 77.9L267.0 77.1L263.0 74.7L259.0 76.7L255.0 76.2L251.0 75.9L247.0 78.4L243.0 76.1L239.0 75.0L235.0 77.0L231.0 75.6Z;M230.0 58.3L234.0 62.6L238.0 56.4L242.0 55.8L246.0 59.9L250.0 56.6L254.0 60.1L258.0 61.8L262.0 55.0L266.0 57.5L270.0 59.2L274.0 56.4L278.0 61.8L282.0 60.1L286.0 54.7L290.0 59.0L294.0 57.8L298.0 57.2L302.0 62.8L306.0 57.9L310.0 55.4L314.0 59.7L318.0 56.5L322.0 58.9L326.0 62.7L330.0 56.1L334.0 56.9L338.0 59.3L342.0 55.8L346.0 60.9L350.0 60.8L354.0 56.6L358.0 57.8L362.0 57.0L366.0 56.4L370.0 55.6L374.0 54.9L378.0 54.2L382.0 53.5L386.0 52.7L390.0 52.0L394.0 51.3L398.0 50.5L402.0 49.8L406.0 49.1L410.0 48.4L414.0 47.6L418.0 46.9L422.0 46.2L426.0 45.5L430.0 44.7L434.0 44.0L438.0 43.3L439.0 43.1L443.0 45.9L439.0 49.9L443.0 52.9L439.0 56.6L443.0 60.0L439.0 63.4L443.0 67.1L439.0 70.1L443.0 74.1L439.0 76.9L443.0 81.2L439.0 83.7L435.0 82.7L431.0 81.6L427.0 80.6L423.0 79.6L419.0 78.6L415.0 77.6L411.0 76.5L407.0 75.5L403.0 74.5L399.0 73.5L395.0 72.5L391.0 71.5L387.0 70.4L383.0 69.4L379.0 68.4L375.0 67.4L371.0 66.4L367.0 65.3L363.0 64.6L359.0 63.9L355.0 60.1L351.0 62.3L347.0 63.1L343.0 61.0L339.0 66.0L335.0 62.2L331.0 58.3L327.0 63.6L323.0 61.7L319.0 62.1L315.0 66.3L311.0 60.1L307.0 59.6L303.0 63.9L299.0 60.6L295.0 63.9L291.0 65.5L287.0 58.7L283.0 61.4L279.0 63.2L275.0 60.4L271.0 65.6L267.0 63.8L263.0 58.4L259.0 62.9L255.0 61.8L251.0 61.2L247.0 66.6L243.0 61.6L239.0 59.2L235.0 63.6L231.0 60.5Z;M230.0 40.0L234.0 40.0L238.0 40.0L242.0 40.0L246.0 40.0L250.0 40.0L254.0 40.0L258.0 40.0L262.0 40.0L266.0 40.0L270.0 40.0L274.0 40.0L278.0 40.0L282.0 40.0L286.0 40.0L290.0 40.0L294.0 40.0L298.0 40.0L302.0 40.0L306.0 40.0L310.0 40.0L314.0 40.0L318.0 40.0L322.0 40.0L326.0 40.0L330.0 40.0L334.0 40.0L338.0 40.0L342.0 40.0L346.0 40.0L350.0 40.0L354.0 40.0L358.0 40.0L362.0 40.0L366.0 40.0L370.0 40.0L374.0 40.0L378.0 40.0L382.0 40.0L386.0 40.0L390.0 40.0L394.0 40.0L398.0 40.0L402.0 40.0L406.0 40.0L410.0 40.0L414.0 40.0L418.0 40.0L422.0 40.0L426.0 40.0L430.0 40.0L434.0 40.0L438.0 40.0L439.0 40.0L443.0 44.0L439.0 48.0L443.0 52.0L439.0 56.0L443.0 60.0L439.0 64.0L443.0 68.0L439.0 72.0L443.0 76.0L439.0 80.0L443.0 84.0L439.0 88.0L435.0 88.0L431.0 88.0L427.0 88.0L423.0 88.0L419.0 88.0L415.0 88.0L411.0 88.0L407.0 88.0L403.0 88.0L399.0 88.0L395.0 88.0L391.0 88.0L387.0 88.0L383.0 88.0L379.0 88.0L375.0 88.0L371.0 88.0L367.0 88.0L363.0 88.0L359.0 88.0L355.0 88.0L351.0 88.0L347.0 88.0L343.0 88.0L339.0 88.0L335.0 88.0L331.0 88.0L327.0 88.0L323.0 88.0L319.0 88.0L315.0 88.0L311.0 88.0L307.0 88.0L303.0 88.0L299.0 88.0L295.0 88.0L291.0 88.0L287.0 88.0L283.0 88.0L279.0 88.0L275.0 88.0L271.0 88.0L267.0 88.0L263.0 88.0L259.0 88.0L255.0 88.0L251.0 88.0L247.0 88.0L243.0 88.0L239.0 88.0L235.0 88.0L231.0 88.0Z;M230.0 40.0L234.0 40.0L238.0 40.0L242.0 40.0L246.0 40.0L250.0 40.0L254.0 40.0L258.0 40.0L262.0 40.0L266.0 40.0L270.0 40.0L274.0 40.0L278.0 40.0L282.0 40.0L286.0 40.0L290.0 40.0L294.0 40.0L298.0 40.0L302.0 40.0L306.0 40.0L310.0 40.0L314.0 40.0L318.0 40.0L322.0 40.0L326.0 40.0L330.0 40.0L334.0 40.0L338.0 40.0L342.0 40.0L346.0 40.0L350.0 40.0L354.0 40.0L358.0 40.0L362.0 40.0L366.0 40.0L370.0 40.0L374.0 40.0L378.0 40.0L382.0 40.0L386.0 40.0L390.0 40.0L394.0 40.0L398.0 40.0L402.0 40.0L406.0 40.0L410.0 40.0L414.0 40.0L418.0 40.0L422.0 40.0L426.0 40.0L430.0 40.0L434.0 40.0L438.0 40.0L439.0 40.0L443.0 44.0L439.0 48.0L443.0 52.0L439.0 56.0L443.0 60.0L439.0 64.0L443.0 68.0L439.0 72.0L443.0 76.0L439.0 80.0L443.0 84.0L439.0 88.0L435.0 88.0L431.0 88.0L427.0 88.0L423.0 88.0L419.0 88.0L415.0 88.0L411.0 88.0L407.0 88.0L403.0 88.0L399.0 88.0L395.0 88.0L391.0 88.0L387.0 88.0L383.0 88.0L379.0 88.0L375.0 88.0L371.0 88.0L367.0 88.0L363.0 88.0L359.0 88.0L355.0 88.0L351.0 88.0L347.0 88.0L343.0 88.0L339.0 88.0L335.0 88.0L331.0 88.0L327.0 88.0L323.0 88.0L319.0 88.0L315.0 88.0L311.0 88.0L307.0 88.0L303.0 88.0L299.0 88.0L295.0 88.0L291.0 88.0L287.0 88.0L283.0 88.0L279.0 88.0L275.0 88.0L271.0 88.0L267.0 88.0L263.0 88.0L259.0 88.0L255.0 88.0L251.0 88.0L247.0 88.0L243.0 88.0L239.0 88.0L235.0 88.0L231.0 88.0Z"/></path><path d="M250.0 46.0L253.9 46.0L257.8 46.0L261.7 46.0L265.7 46.0L269.6 46.0L273.5 46.0L277.4 46.0L281.3 46.0L285.2 46.0L289.1 46.0L293.0 46.0L297.0 46.0L300.9 46.0L304.8 46.0L308.7 46.0L312.6 46.0L316.5 46.0L320.4 46.0L324.3 46.0L328.3 46.0L332.2 46.0L336.1 46.0L340.0 46.0" fill="none" stroke="#1b2733" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="M250.0 46.0L253.9 46.0L257.8 46.0L261.7 46.0L265.7 46.0L269.6 46.0L273.5 46.0L277.4 46.0L281.3 46.0L285.2 46.0L289.1 46.0L293.0 46.0L297.0 46.0L300.9 46.0L304.8 46.0L308.7 46.0L312.6 46.0L316.5 46.0L320.4 46.0L324.3 46.0L328.3 46.0L332.2 46.0L336.1 46.0L340.0 46.0;M250.0 46.0L253.9 46.0L257.8 46.0L261.7 46.0L265.7 46.0L269.6 46.0L273.5 46.0L277.4 46.0L281.3 46.0L285.2 46.0L289.1 46.0L293.0 46.0L297.0 46.0L300.9 46.0L304.8 46.0L308.7 46.0L312.6 46.0L316.5 46.0L320.4 46.0L324.3 46.0L328.3 46.0L332.2 46.0L336.1 46.0L340.0 46.0;M250.0 51.3L253.9 52.9L257.8 51.7L261.7 49.8L265.7 52.8L269.6 52.7L273.5 51.1L277.4 52.5L281.3 51.0L285.2 50.5L289.1 53.6L293.0 52.2L297.0 50.8L300.9 52.3L304.8 50.9L308.7 51.5L312.6 53.8L316.5 51.3L320.4 50.6L324.3 52.5L328.3 51.2L332.2 52.2L336.1 53.4L340.0 50.3;M250.0 57.7L253.9 61.4L257.8 58.6L261.7 54.5L265.7 61.0L269.6 60.9L273.5 57.4L277.4 60.6L281.3 57.1L285.2 56.0L289.1 62.9L293.0 59.8L297.0 56.6L300.9 60.0L304.8 56.9L308.7 58.2L312.6 63.4L316.5 57.7L320.4 56.1L324.3 60.4L328.3 57.5L332.2 59.8L336.1 62.4L340.0 55.5;M250.0 46.0L253.9 46.0L257.8 46.0L261.7 46.0L265.7 46.0L269.6 46.0L273.5 46.0L277.4 46.0L281.3 46.0L285.2 46.0L289.1 46.0L293.0 46.0L297.0 46.0L300.9 46.0L304.8 46.0L308.7 46.0L312.6 46.0L316.5 46.0L320.4 46.0L324.3 46.0L328.3 46.0L332.2 46.0L336.1 46.0L340.0 46.0;M250.0 46.0L253.9 46.0L257.8 46.0L261.7 46.0L265.7 46.0L269.6 46.0L273.5 46.0L277.4 46.0L281.3 46.0L285.2 46.0L289.1 46.0L293.0 46.0L297.0 46.0L300.9 46.0L304.8 46.0L308.7 46.0L312.6 46.0L316.5 46.0L320.4 46.0L324.3 46.0L328.3 46.0L332.2 46.0L336.1 46.0L340.0 46.0"/></path><path d="M352.0 46.0L355.9 46.0L359.8 46.0L363.7 46.0L367.6 46.0L371.5 46.0L375.4 46.0L379.3 46.0L383.2 46.0L387.1 46.0L390.9 46.0L394.8 46.0L398.7 46.0L402.6 46.0L406.5 46.0L410.4 46.0L414.3 46.0L418.2 46.0L422.1 46.0L426.0 46.0" fill="none" stroke="#1b2733" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="M352.0 46.0L355.9 46.0L359.8 46.0L363.7 46.0L367.6 46.0L371.5 46.0L375.4 46.0L379.3 46.0L383.2 46.0L387.1 46.0L390.9 46.0L394.8 46.0L398.7 46.0L402.6 46.0L406.5 46.0L410.4 46.0L414.3 46.0L418.2 46.0L422.1 46.0L426.0 46.0;M352.0 46.0L355.9 46.0L359.8 46.0L363.7 46.0L367.6 46.0L371.5 46.0L375.4 46.0L379.3 46.0L383.2 46.0L387.1 46.0L390.9 46.0L394.8 46.0L398.7 46.0L402.6 46.0L406.5 46.0L410.4 46.0L414.3 46.0L418.2 46.0L422.1 46.0L426.0 46.0;M352.0 51.4L355.9 52.2L359.8 51.7L363.7 51.2L367.6 51.1L371.5 50.8L375.4 50.6L379.3 50.4L383.2 50.2L387.1 49.9L390.9 49.7L394.8 49.5L398.7 49.3L402.6 49.1L406.5 48.8L410.4 48.6L414.3 48.4L418.2 48.2L422.1 47.9L426.0 47.7;M352.0 57.9L355.9 59.7L359.8 58.7L363.7 57.5L367.6 57.3L371.5 56.8L375.4 56.3L379.3 55.8L383.2 55.3L387.1 54.8L390.9 54.3L394.8 53.8L398.7 53.3L402.6 52.8L406.5 52.3L410.4 51.8L414.3 51.3L418.2 50.8L422.1 50.3L426.0 49.8;M352.0 46.0L355.9 46.0L359.8 46.0L363.7 46.0L367.6 46.0L371.5 46.0L375.4 46.0L379.3 46.0L383.2 46.0L387.1 46.0L390.9 46.0L394.8 46.0L398.7 46.0L402.6 46.0L406.5 46.0L410.4 46.0L414.3 46.0L418.2 46.0L422.1 46.0L426.0 46.0;M352.0 46.0L355.9 46.0L359.8 46.0L363.7 46.0L367.6 46.0L371.5 46.0L375.4 46.0L379.3 46.0L383.2 46.0L387.1 46.0L390.9 46.0L394.8 46.0L398.7 46.0L402.6 46.0L406.5 46.0L410.4 46.0L414.3 46.0L418.2 46.0L422.1 46.0L426.0 46.0"/></path><path d="M250.0 54.0L254.0 54.0L258.0 54.0L262.0 54.0L266.0 54.0L270.0 54.0L274.0 54.0L278.0 54.0L282.0 54.0L286.0 54.0L290.0 54.0L294.0 54.0L298.0 54.0L302.0 54.0L306.0 54.0L310.0 54.0L314.0 54.0" fill="none" stroke="#1b2733" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="M250.0 54.0L254.0 54.0L258.0 54.0L262.0 54.0L266.0 54.0L270.0 54.0L274.0 54.0L278.0 54.0L282.0 54.0L286.0 54.0L290.0 54.0L294.0 54.0L298.0 54.0L302.0 54.0L306.0 54.0L310.0 54.0L314.0 54.0;M250.0 54.0L254.0 54.0L258.0 54.0L262.0 54.0L266.0 54.0L270.0 54.0L274.0 54.0L278.0 54.0L282.0 54.0L286.0 54.0L290.0 54.0L294.0 54.0L298.0 54.0L302.0 54.0L306.0 54.0L310.0 54.0L314.0 54.0;M250.0 55.9L254.0 57.1L258.0 55.0L262.0 56.3L266.0 58.4L270.0 56.0L274.0 56.5L278.0 56.7L282.0 54.7L286.0 57.2L290.0 57.9L294.0 55.7L298.0 57.1L302.0 56.0L306.0 54.9L310.0 58.0L314.0 57.1;M250.0 58.1L254.0 60.9L258.0 56.2L262.0 59.0L266.0 63.7L270.0 58.4L274.0 59.5L278.0 60.0L282.0 55.5L286.0 61.2L290.0 62.6L294.0 57.8L298.0 60.8L302.0 58.4L306.0 56.0L310.0 62.8L314.0 60.9;M250.0 54.0L254.0 54.0L258.0 54.0L262.0 54.0L266.0 54.0L270.0 54.0L274.0 54.0L278.0 54.0L282.0 54.0L286.0 54.0L290.0 54.0L294.0 54.0L298.0 54.0L302.0 54.0L306.0 54.0L310.0 54.0L314.0 54.0;M250.0 54.0L254.0 54.0L258.0 54.0L262.0 54.0L266.0 54.0L270.0 54.0L274.0 54.0L278.0 54.0L282.0 54.0L286.0 54.0L290.0 54.0L294.0 54.0L298.0 54.0L302.0 54.0L306.0 54.0L310.0 54.0L314.0 54.0"/></path><path d="M340.0 54.0L344.0 54.0L348.0 54.0L352.0 54.0L356.0 54.0L360.0 54.0L364.0 54.0L368.0 54.0L372.0 54.0L376.0 54.0L380.0 54.0L384.0 54.0L388.0 54.0L392.0 54.0L396.0 54.0L400.0 54.0L404.0 54.0L408.0 54.0" fill="none" stroke="#1b2733" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="M340.0 54.0L344.0 54.0L348.0 54.0L352.0 54.0L356.0 54.0L360.0 54.0L364.0 54.0L368.0 54.0L372.0 54.0L376.0 54.0L380.0 54.0L384.0 54.0L388.0 54.0L392.0 54.0L396.0 54.0L400.0 54.0L404.0 54.0L408.0 54.0;M340.0 54.0L344.0 54.0L348.0 54.0L352.0 54.0L356.0 54.0L360.0 54.0L364.0 54.0L368.0 54.0L372.0 54.0L376.0 54.0L380.0 54.0L384.0 54.0L388.0 54.0L392.0 54.0L396.0 54.0L400.0 54.0L404.0 54.0L408.0 54.0;M340.0 54.7L344.0 57.7L348.0 57.2L352.0 56.1L356.0 56.9L360.0 56.1L364.0 56.2L368.0 56.2L372.0 56.1L376.0 56.0L380.0 55.9L384.0 55.8L388.0 55.7L392.0 55.6L396.0 55.5L400.0 55.4L404.0 55.3L408.0 55.2;M340.0 55.5L344.0 62.2L348.0 61.1L352.0 58.6L356.0 60.4L360.0 58.6L364.0 58.9L368.0 58.8L372.0 58.6L376.0 58.4L380.0 58.1L384.0 57.9L388.0 57.7L392.0 57.5L396.0 57.3L400.0 57.1L404.0 56.8L408.0 56.6;M340.0 54.0L344.0 54.0L348.0 54.0L352.0 54.0L356.0 54.0L360.0 54.0L364.0 54.0L368.0 54.0L372.0 54.0L376.0 54.0L380.0 54.0L384.0 54.0L388.0 54.0L392.0 54.0L396.0 54.0L400.0 54.0L404.0 54.0L408.0 54.0;M340.0 54.0L344.0 54.0L348.0 54.0L352.0 54.0L356.0 54.0L360.0 54.0L364.0 54.0L368.0 54.0L372.0 54.0L376.0 54.0L380.0 54.0L384.0 54.0L388.0 54.0L392.0 54.0L396.0 54.0L400.0 54.0L404.0 54.0L408.0 54.0"/></path><path d="M250.0 62.0L253.9 62.0L257.8 62.0L261.7 62.0L265.7 62.0L269.6 62.0L273.5 62.0L277.4 62.0L281.3 62.0L285.2 62.0L289.1 62.0L293.0 62.0L297.0 62.0L300.9 62.0L304.8 62.0L308.7 62.0L312.6 62.0L316.5 62.0L320.4 62.0L324.3 62.0L328.3 62.0L332.2 62.0L336.1 62.0L340.0 62.0" fill="none" stroke="#1b2733" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="M250.0 62.0L253.9 62.0L257.8 62.0L261.7 62.0L265.7 62.0L269.6 62.0L273.5 62.0L277.4 62.0L281.3 62.0L285.2 62.0L289.1 62.0L293.0 62.0L297.0 62.0L300.9 62.0L304.8 62.0L308.7 62.0L312.6 62.0L316.5 62.0L320.4 62.0L324.3 62.0L328.3 62.0L332.2 62.0L336.1 62.0L340.0 62.0;M250.0 62.0L253.9 62.0L257.8 62.0L261.7 62.0L265.7 62.0L269.6 62.0L273.5 62.0L277.4 62.0L281.3 62.0L285.2 62.0L289.1 62.0L293.0 62.0L297.0 62.0L300.9 62.0L304.8 62.0L308.7 62.0L312.6 62.0L316.5 62.0L320.4 62.0L324.3 62.0L328.3 62.0L332.2 62.0L336.1 62.0L340.0 62.0;M250.0 60.9L253.9 61.6L257.8 60.4L261.7 62.6L265.7 61.6L269.6 59.2L273.5 61.6L277.4 61.8L281.3 60.7L285.2 62.4L289.1 60.6L293.0 59.4L297.0 62.5L300.9 61.8L304.8 60.6L308.7 61.9L312.6 60.0L316.5 60.3L320.4 63.1L324.3 61.2L328.3 60.3L332.2 61.7L336.1 60.1L340.0 61.3;M250.0 59.6L253.9 61.0L257.8 58.5L261.7 63.3L265.7 61.1L269.6 55.7L273.5 61.1L277.4 61.6L281.3 59.2L285.2 62.9L289.1 58.9L293.0 56.3L297.0 63.1L300.9 61.5L304.8 58.9L308.7 61.9L312.6 57.6L316.5 58.2L320.4 64.5L324.3 60.1L328.3 58.2L332.2 61.3L336.1 57.8L340.0 60.4;M250.0 62.0L253.9 62.0L257.8 62.0L261.7 62.0L265.7 62.0L269.6 62.0L273.5 62.0L277.4 62.0L281.3 62.0L285.2 62.0L289.1 62.0L293.0 62.0L297.0 62.0L300.9 62.0L304.8 62.0L308.7 62.0L312.6 62.0L316.5 62.0L320.4 62.0L324.3 62.0L328.3 62.0L332.2 62.0L336.1 62.0L340.0 62.0;M250.0 62.0L253.9 62.0L257.8 62.0L261.7 62.0L265.7 62.0L269.6 62.0L273.5 62.0L277.4 62.0L281.3 62.0L285.2 62.0L289.1 62.0L293.0 62.0L297.0 62.0L300.9 62.0L304.8 62.0L308.7 62.0L312.6 62.0L316.5 62.0L320.4 62.0L324.3 62.0L328.3 62.0L332.2 62.0L336.1 62.0L340.0 62.0"/></path><path d="M360.0 62.0L363.9 62.0L367.8 62.0L371.7 62.0L375.6 62.0L379.4 62.0L383.3 62.0L387.2 62.0L391.1 62.0L395.0 62.0L398.9 62.0L402.8 62.0L406.7 62.0L410.6 62.0L414.4 62.0L418.3 62.0L422.2 62.0L426.1 62.0L430.0 62.0" fill="none" stroke="#1b2733" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="M360.0 62.0L363.9 62.0L367.8 62.0L371.7 62.0L375.6 62.0L379.4 62.0L383.3 62.0L387.2 62.0L391.1 62.0L395.0 62.0L398.9 62.0L402.8 62.0L406.7 62.0L410.6 62.0L414.4 62.0L418.3 62.0L422.2 62.0L426.1 62.0L430.0 62.0;M360.0 62.0L363.9 62.0L367.8 62.0L371.7 62.0L375.6 62.0L379.4 62.0L383.3 62.0L387.2 62.0L391.1 62.0L395.0 62.0L398.9 62.0L402.8 62.0L406.7 62.0L410.6 62.0L414.4 62.0L418.3 62.0L422.2 62.0L426.1 62.0L430.0 62.0;M360.0 60.9L363.9 61.3L367.8 61.3L371.7 61.3L375.6 61.3L379.4 61.4L383.3 61.4L387.2 61.4L391.1 61.5L395.0 61.5L398.9 61.5L402.8 61.6L406.7 61.6L410.6 61.6L414.4 61.7L418.3 61.7L422.2 61.7L426.1 61.8L430.0 61.8;M360.0 59.5L363.9 60.5L367.8 60.4L371.7 60.5L375.6 60.5L379.4 60.6L383.3 60.7L387.2 60.7L391.1 60.8L395.0 60.9L398.9 61.0L402.8 61.0L406.7 61.1L410.6 61.2L414.4 61.2L418.3 61.3L422.2 61.4L426.1 61.5L430.0 61.5;M360.0 62.0L363.9 62.0L367.8 62.0L371.7 62.0L375.6 62.0L379.4 62.0L383.3 62.0L387.2 62.0L391.1 62.0L395.0 62.0L398.9 62.0L402.8 62.0L406.7 62.0L410.6 62.0L414.4 62.0L418.3 62.0L422.2 62.0L426.1 62.0L430.0 62.0;M360.0 62.0L363.9 62.0L367.8 62.0L371.7 62.0L375.6 62.0L379.4 62.0L383.3 62.0L387.2 62.0L391.1 62.0L395.0 62.0L398.9 62.0L402.8 62.0L406.7 62.0L410.6 62.0L414.4 62.0L418.3 62.0L422.2 62.0L426.1 62.0L430.0 62.0"/></path><path d="M250.0 70.0L254.0 70.0L258.0 70.0L262.0 70.0L266.0 70.0L270.0 70.0L274.0 70.0L278.0 70.0L282.0 70.0L286.0 70.0L290.0 70.0L294.0 70.0L298.0 70.0L302.0 70.0L306.0 70.0L310.0 70.0L314.0 70.0L318.0 70.0L322.0 70.0L326.0 70.0L330.0 70.0" fill="none" stroke="#1b2733" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="M250.0 70.0L254.0 70.0L258.0 70.0L262.0 70.0L266.0 70.0L270.0 70.0L274.0 70.0L278.0 70.0L282.0 70.0L286.0 70.0L290.0 70.0L294.0 70.0L298.0 70.0L302.0 70.0L306.0 70.0L310.0 70.0L314.0 70.0L318.0 70.0L322.0 70.0L326.0 70.0L330.0 70.0;M250.0 70.0L254.0 70.0L258.0 70.0L262.0 70.0L266.0 70.0L270.0 70.0L274.0 70.0L278.0 70.0L282.0 70.0L286.0 70.0L290.0 70.0L294.0 70.0L298.0 70.0L302.0 70.0L306.0 70.0L310.0 70.0L314.0 70.0L318.0 70.0L322.0 70.0L326.0 70.0L330.0 70.0;M250.0 67.1L254.0 66.0L258.0 65.9L262.0 67.0L266.0 64.2L270.0 65.0L274.0 67.2L278.0 65.5L282.0 66.6L286.0 66.5L290.0 63.8L294.0 66.0L298.0 66.8L302.0 65.4L306.0 67.1L310.0 65.7L314.0 63.9L318.0 66.7L322.0 66.2L326.0 65.7L330.0 67.4;M250.0 63.6L254.0 61.1L258.0 60.8L262.0 63.4L266.0 57.2L270.0 59.0L274.0 63.8L278.0 59.9L282.0 62.4L286.0 62.3L290.0 56.3L294.0 61.0L298.0 62.9L302.0 59.7L306.0 63.7L310.0 60.4L314.0 56.5L318.0 62.6L322.0 61.4L326.0 60.4L330.0 64.1;M250.0 70.0L254.0 70.0L258.0 70.0L262.0 70.0L266.0 70.0L270.0 70.0L274.0 70.0L278.0 70.0L282.0 70.0L286.0 70.0L290.0 70.0L294.0 70.0L298.0 70.0L302.0 70.0L306.0 70.0L310.0 70.0L314.0 70.0L318.0 70.0L322.0 70.0L326.0 70.0L330.0 70.0;M250.0 70.0L254.0 70.0L258.0 70.0L262.0 70.0L266.0 70.0L270.0 70.0L274.0 70.0L278.0 70.0L282.0 70.0L286.0 70.0L290.0 70.0L294.0 70.0L298.0 70.0L302.0 70.0L306.0 70.0L310.0 70.0L314.0 70.0L318.0 70.0L322.0 70.0L326.0 70.0L330.0 70.0"/></path><path d="M350.0 70.0L353.8 70.0L357.7 70.0L361.5 70.0L365.3 70.0L369.2 70.0L373.0 70.0L376.8 70.0L380.7 70.0L384.5 70.0L388.3 70.0L392.2 70.0L396.0 70.0" fill="none" stroke="#1b2733" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="M350.0 70.0L353.8 70.0L357.7 70.0L361.5 70.0L365.3 70.0L369.2 70.0L373.0 70.0L376.8 70.0L380.7 70.0L384.5 70.0L388.3 70.0L392.2 70.0L396.0 70.0;M350.0 70.0L353.8 70.0L357.7 70.0L361.5 70.0L365.3 70.0L369.2 70.0L373.0 70.0L376.8 70.0L380.7 70.0L384.5 70.0L388.3 70.0L392.2 70.0L396.0 70.0;M350.0 66.3L353.8 66.5L357.7 65.3L361.5 66.1L365.3 66.3L369.2 66.4L373.0 66.6L376.8 66.8L380.7 66.9L384.5 67.1L388.3 67.2L392.2 67.4L396.0 67.5;M350.0 61.7L353.8 62.2L357.7 59.6L361.5 61.2L365.3 61.8L369.2 62.1L373.0 62.5L376.8 62.8L380.7 63.2L384.5 63.5L388.3 63.8L392.2 64.2L396.0 64.5;M350.0 70.0L353.8 70.0L357.7 70.0L361.5 70.0L365.3 70.0L369.2 70.0L373.0 70.0L376.8 70.0L380.7 70.0L384.5 70.0L388.3 70.0L392.2 70.0L396.0 70.0;M350.0 70.0L353.8 70.0L357.7 70.0L361.5 70.0L365.3 70.0L369.2 70.0L373.0 70.0L376.8 70.0L380.7 70.0L384.5 70.0L388.3 70.0L392.2 70.0L396.0 70.0"/></path><path d="M408.0 70.0L412.0 70.0L416.0 70.0L420.0 70.0L424.0 70.0L428.0 70.0" fill="none" stroke="#1b2733" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="M408.0 70.0L412.0 70.0L416.0 70.0L420.0 70.0L424.0 70.0L428.0 70.0;M408.0 70.0L412.0 70.0L416.0 70.0L420.0 70.0L424.0 70.0L428.0 70.0;M408.0 68.0L412.0 68.2L416.0 68.4L420.0 68.5L424.0 68.7L428.0 68.9;M408.0 65.6L412.0 66.0L416.0 66.4L420.0 66.7L424.0 67.1L428.0 67.5;M408.0 70.0L412.0 70.0L416.0 70.0L420.0 70.0L424.0 70.0L428.0 70.0;M408.0 70.0L412.0 70.0L416.0 70.0L420.0 70.0L424.0 70.0L428.0 70.0"/></path><path d="M250.0 78.0L254.0 78.0L258.0 78.0L262.0 78.0L266.0 78.0L270.0 78.0L274.0 78.0L278.0 78.0L282.0 78.0L286.0 78.0L290.0 78.0L294.0 78.0L298.0 78.0L302.0 78.0" fill="none" stroke="#1b2733" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="M250.0 78.0L254.0 78.0L258.0 78.0L262.0 78.0L266.0 78.0L270.0 78.0L274.0 78.0L278.0 78.0L282.0 78.0L286.0 78.0L290.0 78.0L294.0 78.0L298.0 78.0L302.0 78.0;M250.0 78.0L254.0 78.0L258.0 78.0L262.0 78.0L266.0 78.0L270.0 78.0L274.0 78.0L278.0 78.0L282.0 78.0L286.0 78.0L290.0 78.0L294.0 78.0L298.0 78.0L302.0 78.0;M250.0 72.2L254.0 69.6L258.0 70.7L262.0 70.4L266.0 69.0L270.0 72.0L274.0 71.5L278.0 69.6L282.0 71.1L286.0 69.6L290.0 69.5L294.0 72.5L298.0 70.6L302.0 70.0;M250.0 65.2L254.0 59.3L258.0 61.7L262.0 61.1L266.0 58.0L270.0 64.6L274.0 63.6L278.0 59.3L282.0 62.7L286.0 59.4L290.0 59.2L294.0 65.7L298.0 61.7L302.0 60.2;M250.0 78.0L254.0 78.0L258.0 78.0L262.0 78.0L266.0 78.0L270.0 78.0L274.0 78.0L278.0 78.0L282.0 78.0L286.0 78.0L290.0 78.0L294.0 78.0L298.0 78.0L302.0 78.0;M250.0 78.0L254.0 78.0L258.0 78.0L262.0 78.0L266.0 78.0L270.0 78.0L274.0 78.0L278.0 78.0L282.0 78.0L286.0 78.0L290.0 78.0L294.0 78.0L298.0 78.0L302.0 78.0"/></path><path d="M330.0 78.0L333.9 78.0L337.8 78.0L341.7 78.0L345.7 78.0L349.6 78.0L353.5 78.0L357.4 78.0L361.3 78.0L365.2 78.0L369.1 78.0L373.0 78.0L377.0 78.0L380.9 78.0L384.8 78.0L388.7 78.0L392.6 78.0L396.5 78.0L400.4 78.0L404.3 78.0L408.3 78.0L412.2 78.0L416.1 78.0L420.0 78.0" fill="none" stroke="#1b2733" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="M330.0 78.0L333.9 78.0L337.8 78.0L341.7 78.0L345.7 78.0L349.6 78.0L353.5 78.0L357.4 78.0L361.3 78.0L365.2 78.0L369.1 78.0L373.0 78.0L377.0 78.0L380.9 78.0L384.8 78.0L388.7 78.0L392.6 78.0L396.5 78.0L400.4 78.0L404.3 78.0L408.3 78.0L412.2 78.0L416.1 78.0L420.0 78.0;M330.0 78.0L333.9 78.0L337.8 78.0L341.7 78.0L345.7 78.0L349.6 78.0L353.5 78.0L357.4 78.0L361.3 78.0L365.2 78.0L369.1 78.0L373.0 78.0L377.0 78.0L380.9 78.0L384.8 78.0L388.7 78.0L392.6 78.0L396.5 78.0L400.4 78.0L404.3 78.0L408.3 78.0L412.2 78.0L416.1 78.0L420.0 78.0;M330.0 70.7L333.9 68.8L337.8 71.4L341.7 72.0L345.7 69.4L349.6 70.6L353.5 70.5L357.4 70.3L361.3 71.3L365.2 71.3L369.1 71.6L373.0 71.9L377.0 72.2L380.9 72.5L384.8 72.8L388.7 73.0L392.6 73.3L396.5 73.6L400.4 73.9L404.3 74.2L408.3 74.5L412.2 74.8L416.1 75.1L420.0 75.3;M330.0 61.8L333.9 57.6L337.8 63.4L341.7 64.8L345.7 58.9L349.6 61.5L353.5 61.3L357.4 60.9L361.3 63.2L365.2 63.1L369.1 63.8L373.0 64.4L377.0 65.1L380.9 65.7L384.8 66.3L388.7 67.0L392.6 67.6L396.5 68.3L400.4 68.9L404.3 69.5L408.3 70.2L412.2 70.8L416.1 71.5L420.0 72.1;M330.0 78.0L333.9 78.0L337.8 78.0L341.7 78.0L345.7 78.0L349.6 78.0L353.5 78.0L357.4 78.0L361.3 78.0L365.2 78.0L369.1 78.0L373.0 78.0L377.0 78.0L380.9 78.0L384.8 78.0L388.7 78.0L392.6 78.0L396.5 78.0L400.4 78.0L404.3 78.0L408.3 78.0L412.2 78.0L416.1 78.0L420.0 78.0;M330.0 78.0L333.9 78.0L337.8 78.0L341.7 78.0L345.7 78.0L349.6 78.0L353.5 78.0L357.4 78.0L361.3 78.0L365.2 78.0L369.1 78.0L373.0 78.0L377.0 78.0L380.9 78.0L384.8 78.0L388.7 78.0L392.6 78.0L396.5 78.0L400.4 78.0L404.3 78.0L408.3 78.0L412.2 78.0L416.1 78.0L420.0 78.0"/></path><path d="M350.0 48.0L350.0 52.0L350.0 56.0L350.0 60.0L350.0 64.0L350.0 68.0L350.0 72.0L350.0 76.0L350.0 80.0" fill="none" stroke="#1b2733" stroke-width="1.4" stroke-linecap="round" opacity="0"><animate attributeName="d" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="M350.0 48.0L350.0 52.0L350.0 56.0L350.0 60.0L350.0 64.0L350.0 68.0L350.0 72.0L350.0 76.0L350.0 80.0;M350.0 48.0L350.0 52.0L350.0 56.0L350.0 60.0L350.0 64.0L350.0 68.0L350.0 72.0L350.0 76.0L350.0 80.0;M350.0 52.2L350.0 54.0L350.0 56.2L350.0 59.0L350.0 62.0L350.0 64.9L350.0 67.5L350.0 69.9L350.0 72.1;M350.0 57.4L350.0 56.4L350.0 56.5L350.0 57.7L350.0 59.5L350.0 61.1L350.0 62.1L350.0 62.4L350.0 62.6;M350.0 48.0L350.0 52.0L350.0 56.0L350.0 60.0L350.0 64.0L350.0 68.0L350.0 72.0L350.0 76.0L350.0 80.0;M350.0 48.0L350.0 52.0L350.0 56.0L350.0 60.0L350.0 64.0L350.0 68.0L350.0 72.0L350.0 76.0L350.0 80.0"/><animate attributeName="opacity" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="0;0;.5;.9;0;0"/></path><path d="M357.0 46.0L357.0 50.0L357.0 54.0L357.0 58.0L357.0 62.0L357.0 66.0L357.0 70.0L357.0 74.0L357.0 78.0L357.0 82.0" fill="none" stroke="#1b2733" stroke-width="1.4" stroke-linecap="round" opacity="0"><animate attributeName="d" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="M357.0 46.0L357.0 50.0L357.0 54.0L357.0 58.0L357.0 62.0L357.0 66.0L357.0 70.0L357.0 74.0L357.0 78.0L357.0 82.0;M357.0 46.0L357.0 50.0L357.0 54.0L357.0 58.0L357.0 62.0L357.0 66.0L357.0 70.0L357.0 74.0L357.0 78.0L357.0 82.0;M357.0 52.2L357.0 54.9L357.0 57.2L357.0 59.3L357.0 61.2L357.0 63.2L357.0 65.4L357.0 67.9L357.0 70.4L357.0 72.9;M357.0 59.9L357.0 60.9L357.0 61.1L357.0 60.8L357.0 60.2L357.0 59.8L357.0 59.8L357.0 60.3L357.0 61.1L357.0 61.8;M357.0 46.0L357.0 50.0L357.0 54.0L357.0 58.0L357.0 62.0L357.0 66.0L357.0 70.0L357.0 74.0L357.0 78.0L357.0 82.0;M357.0 46.0L357.0 50.0L357.0 54.0L357.0 58.0L357.0 62.0L357.0 66.0L357.0 70.0L357.0 74.0L357.0 78.0L357.0 82.0"/><animate attributeName="opacity" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="0;0;.5;.9;0;0"/></path><path d="M364.0 44.0L364.0 48.0L364.0 52.0L364.0 56.0L364.0 60.0L364.0 64.0L364.0 68.0L364.0 72.0L364.0 76.0L364.0 80.0L364.0 84.0" fill="none" stroke="#1b2733" stroke-width="1.4" stroke-linecap="round" opacity="0"><animate attributeName="d" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="M364.0 44.0L364.0 48.0L364.0 52.0L364.0 56.0L364.0 60.0L364.0 64.0L364.0 68.0L364.0 72.0L364.0 76.0L364.0 80.0L364.0 84.0;M364.0 44.0L364.0 48.0L364.0 52.0L364.0 56.0L364.0 60.0L364.0 64.0L364.0 68.0L364.0 72.0L364.0 76.0L364.0 80.0L364.0 84.0;M364.0 49.9L364.0 52.4L364.0 54.9L364.0 57.5L364.0 60.0L364.0 62.6L364.0 65.1L364.0 67.6L364.0 70.0L364.0 72.5L364.0 75.0;M364.0 57.2L364.0 57.8L364.0 58.5L364.0 59.3L364.0 60.1L364.0 60.8L364.0 61.5L364.0 62.1L364.0 62.7L364.0 63.3L364.0 63.9;M364.0 44.0L364.0 48.0L364.0 52.0L364.0 56.0L364.0 60.0L364.0 64.0L364.0 68.0L364.0 72.0L364.0 76.0L364.0 80.0L364.0 84.0;M364.0 44.0L364.0 48.0L364.0 52.0L364.0 56.0L364.0 60.0L364.0 64.0L364.0 68.0L364.0 72.0L364.0 76.0L364.0 80.0L364.0 84.0"/><animate attributeName="opacity" dur="4s" repeatCount="indefinite" keyTimes="0;.3;.38;.4;.41;1" values="0;0;.5;.9;0;0"/></path></g></g>
<g class="rfall"><path d="M349 40H439l4 4l-4 4l4 4l-4 4l4 4l-4 4l4 4l-4 4l4 4l-4 4l4 4l-4 4H349l-3 -4l3 -4l-3 -4l3 -4l-3 -4l3 -4l-3 -4l3 -4l-3 -4l3 -4l-3 -4l3 -4z" fill="#fff" stroke="#1b2733" stroke-width="2.5" stroke-linejoin="round"/><g fill="none" stroke="#1b2733" stroke-width="2.5" stroke-linecap="round"><path d="M352 46H426" /><path d="M352 54H408" /><path d="M360 62H430" /><path d="M352 70H396" /><path d="M408 70H428" /><path d="M352 78H420" /></g></g>
<g class="bar"><rect x="340" y="34" width="9" height="38" rx="3" fill="#2b3642" stroke="#1b2733" stroke-width="2.5"/></g>
<text x="262" y="74" font-family="Arial Black,Impact,sans-serif" font-size="17" fill="#fff" stroke="#1b2733" stroke-width="3" paint-order="stroke" transform="rotate(-2 262 74)">C-5</text></svg><div class="herorow"><div class="herot">Freddie's Road Receipts</div><div class="herov" id="herov" role="button" tabindex="0" title="Dev tools"></div></div></div>
  ${open.map(mcard).join("")}
  <a class="btn pri" href="#/newtrip">+ Start a new mission</a>
  ${done.length?`<h2 style="margin-top:1.4rem">Sent</h2>${done.map(mcard).join("")}`:""}
  <a class="btn" href="#/roster" style="margin-top:1rem">People (roster)</a>`;
}
function rosterPage(){
  setHead("People","#/");
  app.innerHTML=`<div class="card"><h2>Roster</h2>${S.roster.map(p=>`<div class="row sp" style="min-height:52px;border-bottom:1px solid var(--line)"><div><b>${esc(p.name)}</b>${p.aliases?`<div class="mut">also: ${esc(p.aliases)}</div>`:""}</div><div class="row"><button class="btn sm" data-e="${p.id}">Edit</button><button class="btn sm" data-t="${p.id}">${p.active?"Active":"Off"}</button></div></div>`).join("")||'<div class="mut">Nobody yet.</div>'}</div>
  <div class="card"><h2>Add a person</h2><input type="text" id="nn" placeholder="Full name, like Mike Johnson"><div style="height:.5rem"></div><input type="text" id="na" placeholder="Other spellings on receipts, separated by commas (optional)"><button class="btn pri" id="add">Add person</button></div>`;
  app.querySelectorAll("[data-t]").forEach(b=>b.onclick=async()=>{const p=P(+b.dataset.t);await api("/api/person/"+p.id,{active:p.active?0:1});await refresh();rosterPage()});
  app.querySelectorAll("[data-e]").forEach(b=>b.onclick=()=>editPerson(P(+b.dataset.e)));
  $("#add").onclick=async()=>{const n=$("#nn").value.trim();if(!n)return toast("Type a name first");const r=await api("/api/person",{name:n,aliases:$("#na").value.trim()});if(!r.ok)return toast(r.error);await refresh();rosterPage();toast("Added "+n)};
}
function editPerson(p){
  const L=$("#layer");L.innerHTML=`<div class="modal"><div class="sheet"><h2>Edit person</h2><input type="text" id="en" value="${esc(p.name)}"><div style="height:.5rem"></div><input type="text" id="ea" value="${esc(p.aliases)}" placeholder="Other spellings, separated by commas"><button class="btn pri" id="es">Save</button><button class="btn danger" id="ed">Remove this person</button><button class="btn" id="ec">Close</button></div></div>`;
  $("#ec").onclick=()=>L.innerHTML="";
  $("#ed").onclick=async()=>{
    const n=S.trips.reduce((a,t)=>a+t.batches.reduce((x,b)=>x+b.receipts.filter(r=>r.pid===p.id).length,0),0);
    if(!confirm("Remove "+p.name+" from the crew? "+(n?n+" receipt"+(n===1?"":"s")+" filed under them will go back to 'Not sure whose these are' (the receipts are kept).":"They have no receipts filed."))) return;
    const r=await api("/api/person/"+p.id+"/delete",{});if(!r.ok)return toast(r.error||"Could not remove.");
    L.innerHTML="";toast(p.name+" removed");await refresh();rosterPage();
  };
  $("#es").onclick=async()=>{const r=await api("/api/person/"+p.id,{name:$("#en").value,aliases:$("#ea").value});if(!r.ok)return toast(r.error);L.innerHTML="";await refresh();rosterPage()};
}
// one-tap crews: adds the people to the roster (if missing) and ticks them for this mission. Always optional.
const CREWS={"Crew 4":["Matthew Allen","Cale Simmons","Samuel Johnson","Katie Ha","Tristian Acosta","Jason Johns","Alicia Grajeda","Sebastian Romero"]};
const nkey=n=>String(n||"").toUpperCase().replace(/[^A-Z'\- ]/g," ").split(/\s+/).filter(Boolean).join(" ");
function newTrip(pre=[],nameVal=""){
  setHead("New mission","#/");
  app.innerHTML=`<div class="card"><h2>Mission name</h2><input type="text" id="tn" placeholder="e.g. Pacific Mission, Apr 2026" value="${esc(nameVal)}"></div>
  <div class="card"><h2>Who is on this mission?</h2><div class="mut" style="margin-bottom:.4rem">Everyone on the crew list is ticked. Untick anyone who is not on this one.</div>
  <div class="row" style="margin-bottom:.4rem">${Object.keys(CREWS).map(k=>`<button class="btn sm" data-crew="${esc(k)}">+ ${esc(k)} (${CREWS[k].length} people)</button>`).join("")}</div>
  ${S.roster.filter(p=>p.active).map(p=>`<label class="chk"><input type="checkbox" value="${p.id}" ${(pre.length?pre.includes(p.id):true)?"checked":""}> ${esc(p.name)}</label>`).join("")}</div>
  <button class="btn pri" id="go">Start mission</button>`;
  app.querySelectorAll("[data-crew]").forEach(b=>b.onclick=async()=>{
    const names=CREWS[b.dataset.crew],keep=[...app.querySelectorAll("input[type=checkbox]:checked")].map(c=>+c.value),nv=$("#tn").value;
    const ids=[];
    for(const n of names){
      let p=S.roster.find(x=>nkey(x.name)===nkey(n));
      if(!p){const r=await api("/api/person",{name:n});if(!r.ok){toast(r.error||"Could not add "+n);return}await refresh();p=S.roster.find(x=>nkey(x.name)===nkey(n))}
      if(p){if(!p.active){await api("/api/person/"+p.id,{active:1});await refresh()}ids.push(p.id)}
    }
    newTrip([...new Set([...keep,...ids])],nv);toast(b.dataset.crew+" added");
  });
  $("#go").onclick=async()=>{const n=$("#tn").value.trim();const m=[...app.querySelectorAll("input[type=checkbox]:checked")].map(c=>+c.value);
    if(!n)return toast("Give the mission a name");
    const r=await api("/api/trip",{name:n,members:m});if(!r.ok)return toast(r.error);await refresh();go("#/trip/"+r.id)};
}
function stayKey(b){return b.dateFinal||b.dateGuess||"9999-99-99"}
function stayCard(t,b){
  const m=missing(t,b),n=t.members.length-m.length,full=t.members.length>0&&!m.length,empty=!b.receipts.length;
  const pc=t.members.length?Math.round(100*n/t.members.length):0;
  const have=present(b);
  const pill=empty?'<span class="pill">No receipts yet</span>':`<span class="pill tap" data-who="s${b.id}" data-have="${esc(t.members.filter(i=>have.has(i)).map(i=>last(P(i))).join("|"))}" data-miss="${esc(t.members.filter(i=>!have.has(i)).map(i=>last(P(i))).join("|"))}" role="button" tabindex="0">${n} of ${t.members.length}${full?" &#10003;":""}</span>`;
  const tagSet=g=>new Set(b.receipts.filter(r=>(r.status==="matched"||r.status==="confirmed")&&r.pid&&r.tag===g).map(r=>r.pid));
  const nS=tagSet(NONA),reqN=b.nonaRequired||b.receipts.some(r=>r.tag===NONA),tS=tagSet("Taxi"),nOk=t.members.length>0&&t.members.every(i=>nS.has(i));
  const subN=reqN?`<div class="sub"><span><b>Non Availability</b></span><span class="pill tap" data-who="m${b.id}" data-have="${esc(t.members.filter(i=>nS.has(i)).map(i=>last(P(i))).join("|"))}" data-miss="${esc(t.members.filter(i=>!nS.has(i)).map(i=>last(P(i))).join("|"))}" role="button" tabindex="0">${t.members.filter(i=>nS.has(i)).length} of ${t.members.length}</span></div>`:"";
  const subT=tS.size?`<div class="sub" data-stx="${b.id}" role="button" tabindex="0" style="cursor:pointer"><span><b>Taxi</b> <span class="mut">${t.members.filter(i=>tS.has(i)).map(i=>esc(last(P(i)))).join(", ")}</span></span><span class="pill">${tS.size} filed &rsaquo;</span></div>`:"";
  const people=t.members.map(id=>`<span class="pchip ${have.has(id)?"y":"n"}">${have.has(id)?"&#10003;":"&#10007;"} ${esc(last(P(id)))}</span>`).join("");
  return `<div class="staywrap"><details class="stay ${full?"done":""}" data-sid="${b.id}"><summary><div class="row sp"><div><b>${esc(hotel(b)||b.label)}</b> <button type="button" class="edbtn" data-ed="${b.id}" title="Edit hotel name and date" aria-label="Edit hotel name and date">&#9998;</button><div class="mut">${esc(dateTxt(b)||"No date yet")}</div></div>${pill}</div></summary>
  <div class="spanel" data-b="${b.id}"></div>${empty?`<div class="row" style="gap:.5rem"><button class="btn sm danger" data-delstay="${b.id}">Remove this empty stay</button></div>`:""}</details>${subN}${subT}</div>`;
}
function devFiles(t){
  const bs=t.batches.filter(b=>b.receipts.length);
  if(!bs.length)return '<div class="mut" style="margin-left:1rem">No files yet.</div>';
  return bs.map(b=>`<details class="fold sub"><summary>&#128193; ${esc(b.kind==="extras"?"Other receipts":(hotel(b)+(dateTxt(b)?" ("+dateTxt(b)+")":"")))} <span class="mut">${b.receipts.length}</span></summary>${b.receipts.map(r=>`<button class="file" data-vr="${r.id}">&#128196; ${esc(fname(t,r))}${r.status==="needs_review"?' <span class="pill warn">review</span>':""}</button>`).join("")}</details>`).join("");
}
function devPage(){
  setHead("Dev tools","#/");
  const act=S.trips.filter(t=>!t.archived),arc=S.trips.filter(t=>t.archived);
  const all=[...S.trips];const findR=id=>{for(const t of all)for(const b of t.batches){const r=b.receipts.find(x=>x.id==id);if(r)return r}};
  app.innerHTML=`<div class="card"><b>Dev tools</b> <span class="mut">page ${PAGE} &middot; server ${esc(S.version||"?")}</span></div>
  <details class="fold" open><summary>&#128193; Missions <span class="mut">${act.length}</span></summary>${act.map(t=>`<details class="fold sub"><summary>&#128193; ${esc(t.name)}</summary>${devFiles(t)}</details>`).join("")||'<div class="mut" style="margin-left:1rem">None.</div>'}</details>
  <details class="fold"><summary>&#128274; Archived <span class="mut">${arc.length}</span></summary>${arc.map(t=>`<div class="card"><div><b>${esc(t.name)}</b></div><div class="mut">Removed ${esc((t.archivedAt||"").slice(0,10))}</div><details class="fold sub"><summary>&#128193; Files</summary>${devFiles(t)}</details><div class="row" style="gap:.5rem;margin-top:.5rem"><button class="btn sm pri" data-restore="${t.id}">Restore</button><button class="btn sm danger" data-purge="${t.id}">Erase forever</button></div></div>`).join("")||'<div class="mut" style="margin-left:1rem">Nothing archived.</div>'}</details>
  <details class="fold"><summary>&#9881; System</summary><div class="card"><div class="mut">Pi address: ${esc(API||location.origin)}</div><div class="mut">Server version: ${esc(S.version||"?")}</div>${S.disk?`${diskBar()}<div class="mut">Storage: ${GB(S.disk.free)} free of ${GB(S.disk.total)}. Receipts and photos use ${GB(S.disk.app)}.</div>`:""}<div class="mut">This page needs the Pi on ${PI_NEEDS} or newer.</div><div class="who" style="margin-top:.6rem">Which versions need a Pi update</div>${HIST.map(h=>`<div class="mut"><b>${h[0]}</b> &middot; ${h[1]==='Page only'?'page only, no Pi update':'<b>Pi update needed</b>'} &middot; ${esc(h[2])}</div>`).join("")}<button class="btn sm" id="signout">Forget the passcode on this phone</button></div></details>`;
  app.querySelectorAll("[data-vr]").forEach(bt=>bt.onclick=()=>viewer(findR(bt.dataset.vr)));
  app.querySelectorAll("[data-restore]").forEach(bt=>bt.onclick=async()=>{const r=await api("/api/trip/"+bt.dataset.restore+"/restore",{});if(!r.ok)return toast(r.error||"Could not restore.");toast("Mission restored");await refresh();devPage()});
  app.querySelectorAll("[data-purge]").forEach(bt=>bt.onclick=async()=>{const t=TRIP(bt.dataset.purge);
    if(!confirm('Erase "'+t.name+'" for good? Every photo, scan and zip is removed from the Pi. This cannot be undone.'))return;
    if(!confirm("Last chance. Erase it forever?"))return;
    const r=await api("/api/trip/"+t.id+"/purge",{});if(!r.ok)return toast(r.error||"Could not erase.");toast("Erased");await refresh();devPage()});
  $("#signout").onclick=()=>{try{localStorage.removeItem("frr-code")}catch(e){}CODE="";nav()};
}
function rangeCal(host,a,b){
  let ci=a||"",co=b||"";const base=ci?new Date(ci+"T00:00"):new Date();let vy=base.getFullYear(),vm=base.getMonth();
  const iso=(y,m,d)=>y+"-"+String(m+1).padStart(2,"0")+"-"+String(d).padStart(2,"0");
  const nice=d=>new Date(d+"T00:00").toLocaleDateString(undefined,{month:"short",day:"numeric"});
  const draw=()=>{const first=new Date(vy,vm,1).getDay(),days=new Date(vy,vm+1,0).getDate();let cells="";
    for(let i=0;i<first;i++)cells+='<span></span>';
    for(let d=1;d<=days;d++){const k=iso(vy,vm,d);let c="rcd";if(k===ci)c+=" in";if(k===co)c+=" out";if(ci&&co&&k>ci&&k<co)c+=" mid";cells+='<button type="button" class="'+c+'" data-d="'+k+'">'+d+'</button>'}
    const nights=ci&&co?Math.round((new Date(co+"T00:00")-new Date(ci+"T00:00"))/864e5):0;
    const info=!ci?"Tap the check-in day":!co?"Check-in "+nice(ci)+". Now tap the check-out day (optional)":nice(ci)+" to "+nice(co)+" ("+nights+" night"+(nights===1?"":"s")+")";
    host.innerHTML='<div class="rc"><div class="rch"><button type="button" class="btn sm" data-m="-1">&lsaquo;</button><b>'+new Date(vy,vm,1).toLocaleDateString(undefined,{month:"long",year:"numeric"})+'</b><button type="button" class="btn sm" data-m="1">&rsaquo;</button></div><div class="rcg">'+["S","M","T","W","T","F","S"].map(x=>'<span class="dw">'+x+'</span>').join("")+cells+'</div><div class="mut rcinfo">'+info+'</div></div>';
    host.querySelectorAll("[data-m]").forEach(bt=>bt.onclick=()=>{vm+=+bt.dataset.m;if(vm<0){vm=11;vy--}if(vm>11){vm=0;vy++}draw()});
    host.querySelectorAll("[data-d]").forEach(bt=>bt.onclick=()=>{const k=bt.dataset.d;if(!ci||co||k<ci){ci=k;co=""}else if(k===ci){co=""}else co=k;draw()})};
  draw();return{get:()=>({ci,co})};
}
function stayModal(t){
  const L=$("#layer");
  L.innerHTML=`<div class="modal"><div class="sheet"><h2>Add New hotel</h2><input type="text" id="hn1" placeholder="Hotel name (optional, we read it from the receipt)" autocomplete="off"><div style="height:.5rem"></div><div class="mut" style="margin-bottom:.2rem">Stay dates</div><div id="rc1"></div><button class="btn pri" id="sgo">Upload first, name fills in automatically</button><button class="btn" id="ssv">Save hotel only (upload later)</button><button class="btn" id="scl">Cancel</button></div></div>`;
  $("#scl").onclick=()=>L.innerHTML="";
  const cal1=rangeCal($("#rc1"),yestStr(),todayStr());
  const lab=()=>{$("#sgo").textContent=$("#hn1").value.trim()?"Save and upload receipts":"Upload first, name fills in automatically"};
  $("#hn1").addEventListener("input",lab);
  const save=async go2=>{const n=$("#hn1").value.trim();
    const b=await api("/api/trip/"+t.id+"/batch",{});if(!b.ok)return toast(b.error||"Could not add.");
    await api("/api/batch/"+b.id+"/meta",{hotel:n,date:cal1.get().ci,dateOut:cal1.get().co});
    L.innerHTML="";await refresh();if(go2)openStays.add(b.id);else toast("Hotel saved");tripPage(TRIP(t.id))};
  $("#sgo").onclick=()=>save(true);$("#ssv").onclick=()=>save(false);
}
function tripPage(t){
  setHead(t.name,"#/");
  const q=queue(t).length,st=stats(t);
  const stays=hotels(t).sort((x,y)=>stayKey(x)<stayKey(y)?-1:stayKey(x)>stayKey(y)?1:x.id-y.id);
  const complete=stays.filter(b=>b.receipts.length&&!missing(t,b).length).length;
  const lv=live(t);
  const OPT=["Taxi"];
  const catSet=g=>new Set(t.batches.flatMap(b=>b.receipts.filter(r=>(r.status==="matched"||r.status==="confirmed")&&r.pid&&r.tag===g).map(r=>r.pid)));
  const catBox=g=>{const h=catSet(g),n=t.members.filter(id=>h.has(id)).length,op=OPT.includes(g),ok=n===t.members.length&&n>0;return `<button class="catbox" data-cat="${esc(g)}"><span><b>${esc(g==="Taxi"?"Add taxi":TL(g))}</b></span><span class="pill">${op?n+" filed":n+" of "+t.members.length}</span></button>`};
  const need=lv.length*t.members.length,got=need-st.miss,pct=need?Math.round(100*got/need):0;
  const who=report(t).filter(x=>x.miss.length),lbl=b=>hotel(b)||b.label;
  const overview=lv.length?`<div class="mut" style="margin-bottom:.5rem">${st.rc} receipt${st.rc===1?"":"s"} filed</div>`:"";
  app.innerHTML=`  <h2 style="margin:.9rem 0 .4rem">Hotel stays</h2>
  <button class="btn pri" id="nb" style="margin-bottom:.6rem">Add New hotel</button>
  ${stays.map(b=>stayCard(t,b)).join("")||'<div class="card mut">No stays yet. Start one for your first hotel.</div>'}
  ${t.members.length?catBox("Taxi"):""}
  ${t.status==="sent"?'<button class="btn" id="reopen">Reopen mission</button>':""}
  <a class="btn" href="#/ac/${t.id}" style="margin-top:.8rem;background:#0b6b3a;border-color:#0b6b3a;color:#fff;text-align:center">Email to Work email</a>
  <button class="btn" id="rn" style="margin-top:.6rem">&#9998; Rename mission</button>
  <div style="height:1rem"></div><button class="btn danger" id="delmission">Archive this mission</button>`;
  $("#rn").onclick=async()=>{const n=prompt("Mission name",t.name);if(n===null)return;const v=n.trim();if(!v)return toast("The name cannot be empty.");const r=await api("/api/trip/"+t.id+"/name",{name:v});if(!r.ok)return toast(r.error||"Could not rename.");await refresh();render();toast("Renamed")};
  $("#delmission").onclick=async()=>{
    const n=t.batches.reduce((a,b)=>a+b.receipts.length,0);
    if(!confirm('Archive "'+t.name+'"? It leaves the main page. Its '+n+' receipt'+(n===1?"":"s")+' are kept and it moves to Archived in Dev tools (tap the version number at the top).'))return;
    const r=await api("/api/trip/"+t.id+"/delete",{});if(!r.ok)return toast(r.error||"Could not remove.");
    toast("Mission archived");await refresh();go("#/");
  };
  bindWho(app);
  app.querySelectorAll("details.stay").forEach(d=>{const sid=+d.dataset.sid,box=d.querySelector(".spanel");
    d.addEventListener("toggle",()=>{if(d.open){app.querySelectorAll("details.stay").forEach(o=>{if(o!==d&&o.open)o.open=false});openStays.add(sid);if(!box.dataset.f){box.dataset.f=1;fillStay(box)}}else openStays.delete(sid)});
    if(sid===[...openStays].pop())d.open=true});
  $("#nb").onclick=()=>stayModal(t);
  app.querySelectorAll("[data-stx]").forEach(el=>el.onclick=()=>{
    const b=t.batches.find(x=>x.id==el.dataset.stx),tx=b?b.receipts.filter(r=>r.tag==="Taxi"):[];
    if(!tx.length)return;if(tx.length===1)return openRcpt(tx[0]);
    const L=$("#layer");L.innerHTML=`<div class="modal"><div class="sheet"><h2>Taxi receipts</h2><div class="mut" style="margin-bottom:.3rem">${tx.length} filed for ${esc(hotel(b)||b.label)} (tap one to open):</div>${tx.map(r=>`<button type="button" class="file" data-tx="${r.id}">&#128196; ${r.pid?esc(P(r.pid).name):"Not sure whose"}</button>`).join("")}<button class="btn" id="tcl">Close</button></div></div>`;
    $("#tcl").onclick=()=>L.innerHTML="";L.querySelectorAll("[data-tx]").forEach(x=>x.onclick=()=>openRcpt(tx.find(r=>r.id==x.dataset.tx)))});
  app.querySelectorAll("[data-cat]").forEach(bt=>bt.onclick=()=>{const g=bt.dataset.cat,h=catSet(g),L=$("#layer");
    let who=0,stay=0;
    L.innerHTML=`<div class="modal"><div class="sheet"><h2>${esc(TL(g))}</h2>${(()=>{const tx=t.batches.flatMap(b=>b.receipts.filter(r=>r.tag===g).map(r=>({r,b})));return tx.length?`<div class="mut" style="margin-bottom:.3rem">${tx.length} ${esc(TL(g)).toLowerCase()} receipt${tx.length===1?"":"s"} filed (tap to open):</div>${tx.map(({r,b})=>`<button type="button" class="file" data-tx="${r.id}">&#128196; ${r.pid?esc(P(r.pid).name):"Not sure whose"}${hotel(b)?" &middot; "+esc(hotel(b)):""}</button>`).join("")}<div style="height:.6rem"></div>`:""})()}<div class="mut">Tap the person who got the taxi, then add the receipt. You can add as many taxis as you need.</div><div class="pchips">${t.members.map(id=>`<button type="button" class="pchip pick" data-w="${id}">${esc(P(id).name)}</button>`).join("")}</div><div class="mut" id="wsel">Pick a name first.</div><div class="mut" style="margin-top:.6rem">Attach to a hotel stay (optional):</div><div class="pchips"><button type="button" class="pchip pick sel" data-s="0">Not attached</button>${hotels(t).map(b=>`<button type="button" class="pchip pick" data-s="${b.id}">${esc(hotel(b)||b.label)}${dateTxt(b)?" &middot; "+esc(dateTxt(b)):""}</button>`).join("")}</div><button class="btn pri" id="cpk" disabled>Add receipt from library or files</button><button class="btn" id="csh" disabled>Take photo</button><input type="file" id="cf" ${FA} multiple hidden><input type="file" id="cc" accept="image/*" capture="environment" hidden><div id="prog"></div><button class="btn" id="ccl">Close</button></div></div>`;
    $("#ccl").onclick=()=>L.innerHTML="";
    L.querySelectorAll("[data-tx]").forEach(el=>el.onclick=()=>openRcpt(t.batches.flatMap(b=>b.receipts).find(x=>x.id==el.dataset.tx)));
    L.querySelectorAll("[data-w]").forEach(el=>el.onclick=()=>{who=+el.dataset.w;L.querySelectorAll("[data-w]").forEach(x=>x.classList.toggle("sel",x===el));$("#wsel").textContent="Adding for "+P(who).name;$("#cpk").disabled=$("#csh").disabled=false});
    L.querySelectorAll("[data-s]").forEach(el=>el.onclick=()=>{stay=+el.dataset.s;L.querySelectorAll("[data-s]").forEach(x=>x.classList.toggle("sel",x===el))});
    $("#cpk").onclick=()=>$("#cf").click();$("#csh").onclick=()=>$("#cc").click();
    const go3=async e=>{const fs=[...e.target.files];e.target.value="";if(!fs.length||!who)return;
      let target=stay;if(!target){const x=await api("/api/trip/"+t.id+"/extras",{});if(!x.ok)return toast(x.error||"Could not start.");await refresh();target=x.id}
      await upload({id:target},fs,g,who);L.innerHTML=""};
    $("#cf").onchange=go3;$("#cc").onchange=go3});
  app.querySelectorAll("[data-ed]").forEach(bt=>bt.onclick=e=>{e.preventDefault();e.stopPropagation();
    const b=TRIP(t.id).batches.find(x=>x.id==bt.dataset.ed),L=$("#layer");
    L.innerHTML=`<div class="modal"><div class="sheet"><h2>Hotel and date</h2><div class="mut">${b.hotelGuess&&!b.hotelFinal?"Our guess, tap to fix:":"Change the name or date."}</div><input type="text" id="ehn" value="${esc(b.hotelFinal||b.hotelGuess)}" placeholder="Hotel name" autocomplete="off"><div style="height:.5rem"></div><div class="mut" style="margin:.3rem 0 .2rem">Stay dates</div><div id="rc2"></div><button class="btn pri" id="esv">Save</button><button class="btn" id="ecl">Cancel</button></div></div>`;
    $("#ecl").onclick=()=>L.innerHTML="";
    const cal2=rangeCal($("#rc2"),b.dateFinal||b.dateGuess||"",b.dateOut||"");
    $("#esv").onclick=async()=>{const r=await api("/api/batch/"+b.id+"/meta",{hotel:$("#ehn").value,date:cal2.get().ci,dateOut:cal2.get().co});if(r&&r.ok===false)return toast(r.error||"Could not save.");L.innerHTML="";await refresh();toast("Saved");tripPage(TRIP(t.id))}});
  app.querySelectorAll("[data-delstay]").forEach(bt=>bt.onclick=async()=>{if(!confirm("Remove this empty stay?"))return;const r=await api("/api/batch/"+bt.dataset.delstay+"/delete",{});if(!r.ok)return toast(r.error||"Could not remove.");await refresh();tripPage(TRIP(t.id))});
  const ro=$("#reopen");if(ro)ro.onclick=async()=>{await api("/api/trip/"+t.id+"/status",{status:"open"});await refresh();tripPage(TRIP(t.id));toast("Mission reopened")};
}
function personUpload(t,b,tag){
  const L=$("#layer"),h=tag==="Taxi"?new Set():new Set(b.receipts.filter(r=>(r.status==="matched"||r.status==="confirmed")&&r.pid&&r.tag===tag).map(r=>r.pid));let who=0;
  L.innerHTML=`<div class="modal"><div class="sheet"><h2>${esc(TL(tag))}</h2><div class="mut">${esc(hotel(b)||b.label)}. ${tag==="Taxi"?"Tap who got the taxi, then add the receipt. You can add as many taxis as you need.":"Tap the person, then add the receipt. A check means that person already has one."}</div><div class="pchips">${t.members.map(id=>`<button type="button" class="pchip pick ${h.has(id)?"y":""}" data-w="${id}">${h.has(id)?"&#10003; ":""}${esc(P(id).name)}</button>`).join("")}</div><div class="mut" id="wsel">Pick a name first.</div><button class="btn pri" id="npk" disabled>Add receipts</button><input type="file" id="nf" ${FA} multiple hidden><button class="btn" id="ncl">Close</button></div></div>`;
  $("#ncl").onclick=()=>L.innerHTML="";
  L.querySelectorAll("[data-w]").forEach(el=>el.onclick=()=>{who=+el.dataset.w;L.querySelectorAll("[data-w]").forEach(x=>x.classList.toggle("sel",x===el));$("#wsel").textContent="Adding for "+P(who).name;$("#npk").disabled=false});
  $("#npk").onclick=()=>$("#nf").click();
  $("#nf").onchange=async ev=>{const fs=[...ev.target.files];ev.target.value="";if(!fs.length||!who)return;await upload({id:b.id},fs,tag,who);L.innerHTML=""};
}
function popHide(){const p=document.getElementById("pop");if(p)p.hidden=true;popFor=null}
let popFor=null;
function popShow(el){
  let p=document.getElementById("pop");if(!p){p=document.createElement("div");p.id="pop";document.body.appendChild(p)}
  const li=v=>v?v.split("|").map(n=>`<div>${esc(n)}</div>`).join(""):'<div class="mut">nobody</div>';
  p.innerHTML=`<div class="pcol"><b>Not yet</b>${li(el.dataset.miss)}</div><div class="pcol have"><b>&#10003; Done</b>${li(el.dataset.have)}</div>`;
  p.hidden=false;popFor=el;
  const r=el.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight;
  let x=Math.min(Math.max(8,r.right-w),innerWidth-w-8),y=r.bottom+6;if(y+h>innerHeight-8)y=Math.max(8,r.top-h-6);
  p.style.left=x+"px";p.style.top=y+"px";
}
const canHover=matchMedia("(hover:hover)").matches;
document.addEventListener("click",e=>{if(popFor&&!e.target.closest("[data-who]")&&!e.target.closest("#pop"))popHide()});
window.addEventListener("scroll",popHide,{passive:true});
function bindWho(root){root.querySelectorAll("[data-who]").forEach(p=>{
  const tg=e=>{e.preventDefault();e.stopPropagation();popFor===p?popHide():popShow(p)};
  p.onclick=tg;p.onkeydown=e=>{if(e.key==="Enter"||e.key===" ")tg(e)};
  if(canHover){p.onmouseenter=()=>popShow(p);p.onmouseleave=()=>{if(popFor===p)popHide()}}})}
function stayPanel(t,b){
  const aw=b.receipts.filter(r=>r.status==="needs_review").length,pr=b.receipts.filter(r=>r.status==="processing").length;
  const byP={};b.receipts.filter(r=>(r.status==="matched"||r.status==="confirmed")&&r.pid).forEach(r=>(byP[r.pid]??=[]).push(r));
  const nh=new Set(b.receipts.filter(r=>(r.status==="matched"||r.status==="confirmed")&&r.pid&&r.tag===NONA).map(r=>r.pid)),anyN=b.receipts.some(r=>r.tag===NONA),req=true;
  return `${aw?`<div class="card"><a class="lnk" href="#/review/${t.id}">${aw} receipt${aw>1?"s":""} to review</a></div>`:""}
  ${pr?`<div class="card">Reading ${pr} receipt${pr>1?"s":""}… this page updates by itself.</div>`:""}
  <button class="btn pri sret">Save and return</button>
  <div class="tri">
   <div class="drop"><h2>Hotel</h2>
    <input type="file" class="files" ${FA} multiple hidden>
    <button class="btn pri pick">Add receipts</button>
    <div class="prog-box"></div></div>
   <div class="drop"><h2>Non-A</h2>
    <button class="btn pri npick">Add receipts</button><input type="file" class="nfiles" ${FA} multiple hidden></div>
   <div class="drop"><h2>Taxi</h2><button class="btn pri tpick">Add receipts</button></div>
  </div>
  <div class="mut" style="margin:-.3rem 0 .8rem;font-size:.85rem">Photos are named by last name, date and type. On a computer you can also drag files onto the Hotel box.</div>

  ${b.receipts.length?'<button class="btn swiperev">Swipe through receipts to verify names</button>':""}
  ${Object.keys(byP).length?`<div class="card"><h2>Filed receipts</h2><div class="fcols fhead"><span>Hotel</span><span>Non-A</span><span>Taxi</span></div>${t.members.filter(i=>byP[i]).map(i=>{const th=r=>`<button class="thumb" data-r="${r.id}" style="width:100%" title="${esc(fname(t,r))}"><img src="${U(r.img)}" alt="">${r.inferred?'<span class="tag">guessed</span>':""}</button>`;const col=g=>byP[i].filter(r=>g==="Taxi"?r.tag==="Taxi":g===NONA?r.tag===NONA:(r.tag!=="Taxi"&&r.tag!==NONA));return `<div class="frow"><div class="who">${esc(P(i).name)}</div><div class="fcols">${[HOTEL,NONA,"Taxi"].map(g=>`<div class="fcell">${col(g).map(th).join("")}</div>`).join("")}</div></div>`}).join("")}</div>`:""}`;
}
function openRcpt(r){if(!r)return;const f=S.trips.flatMap(t=>t.batches.map(b=>({t,b}))).find(x=>x.b.receipts.some(y=>y.id===r.id));if(f)swipeReview(f.t,f.b,r.id);else cropModal(r)}
function swipeReview(t0,b0,startRid){
  const L=$("#layer");let idx=0,pick=false,att=false,list=[];
  const items=()=>{const {t,b}=findBatch(b0.id);const ord=r=>{const i=t.members.indexOf(r.pid);return i<0?99:i};return b.receipts.filter(r=>r.status!=="processing").slice().sort((x,y)=>ord(x)-ord(y)||String(x.tag).localeCompare(String(y.tag)))};
  const tagTxt=r=>r.tag===NONA?"Non-A":r.tag==="Taxi"?"Taxi":"Hotel";
  const close=()=>{document.removeEventListener("keydown",key);L.innerHTML="";render()};
  const go=d=>{if(!list.length)return;idx=(idx+d+list.length)%list.length;draw()};
  const key=e=>{if(!$("#swi"))return;if(e.key==="ArrowLeft")go(-1);else if(e.key==="ArrowRight")go(1)};
  const assign=async pid=>{const r=list[idx],ok=x=>x.status==="matched"||x.status==="confirmed";
    const other=r.pid?list.find(o=>o.id!==r.id&&o.pid===pid&&o.tag===r.tag&&ok(o)):null,was=r.pid;
    let res=await api("/api/receipt/"+r.id+"/confirm",{person_id:pid});if(!res.ok)return toast(res.error||"Could not change it");
    if(other){res=await api("/api/receipt/"+other.id+"/confirm",{person_id:was});if(!res.ok)toast(res.error||"Could not finish the swap")}
    await refresh();pick=false;toast(other?"Swapped "+last(P(pid))+" and "+last(P(was)):"Moved to "+P(pid).name);draw()};
  const moveTo=async(bid)=>{const r=list[idx];let dest=bid;if(!dest){const x=await api("/api/trip/"+findBatch(b0.id).t.id+"/extras",{});if(!x.ok)return toast(x.error||"Could not do that");dest=x.id}
    const res=await api("/api/receipt/"+r.id+"/move",{batch_id:dest});if(!res.ok)return toast(res.error||"Could not attach it");await refresh();att=false;toast(bid?"Attached to the stay":"Taxi is not attached to a stay");draw()};
  function draw(){list=items();if(!list.length){close();return}idx=Math.min(idx,list.length-1);const r=list[idx],{t,b:cb}=findBatch(b0.id);
    if(att){const hs=hotels(t).filter(x=>x.id!==cb.id);L.innerHTML=`<div class="modal"><div class="sheet"><h2>Attach this taxi to a stay</h2><div class="mut">Pick the hotel stay it belongs to. You can change it again later.</div><div class="pchips">${hs.map(x=>`<button type="button" class="pchip pick" data-at="${x.id}">${esc(hotel(x)||x.label)}${dateTxt(x)?" &middot; "+esc(dateTxt(x)):""}</button>`).join("")}${cb.kind!=="extras"?`<button type="button" class="pchip pick" data-at="0">Not attached</button>`:""}</div><button class="btn" id="swb2" style="margin-top:.6rem">Back</button></div></div>`;
      L.querySelectorAll("[data-at]").forEach(el=>el.onclick=()=>moveTo(+el.dataset.at));$("#swb2").onclick=()=>{att=false;draw()};return}
    if(pick){L.innerHTML=`<div class="modal"><div class="sheet"><h2>Whose receipt is this?</h2><div class="mut">Tap the right person. If they already have one, the two swap names.</div><div class="pchips">${t.members.map(id=>`<button type="button" class="pchip pick ${r.pid===id?"sel":""}" data-sw="${id}">${esc(P(id).name)}</button>`).join("")}</div><button class="btn" id="swb" style="margin-top:.6rem">Back</button></div></div>`;
      L.querySelectorAll("[data-sw]").forEach(el=>el.onclick=()=>assign(+el.dataset.sw));$("#swb").onclick=()=>{pick=false;draw()};return}
    const nm=r.pid&&P(r.pid)?P(r.pid).name:"Not sure whose";
    L.innerHTML=`<div class="modal" style="align-items:stretch"><div class="swp"><div class="swt"><button class="btn sm" id="swl">&lsaquo;</button><b>${idx+1} of ${list.length}</b><button class="btn sm" id="swr">&rsaquo;</button></div><div class="swnm"><b>${esc(nm)}</b> <span class="mut">${tagTxt(r)}${r.tag==="Taxi"?(cb.kind==="extras"?" &middot; not attached to a stay":" &middot; "+esc(hotel(cb)||cb.label)):""}${r.inferred?" &middot; guessed":""}${r.status==="needs_review"?" &middot; not sure":""}</span></div><div class="swi" id="swi"><img src="${U(r.img)}" alt=""></div><div class="mut" style="text-align:center;font-size:.75rem">Swipe left or right for the next receipt</div><div class="row" style="gap:.5rem;padding:.5rem"><button class="btn danger" id="swx" style="flex:2">Wrong person</button>${r.tag==="Taxi"?'<button class="btn" id="swa" style="flex:1">Attach to stay</button>':""}<button class="btn" id="swf" style="flex:1">Fix crop</button><button class="btn" id="swc" style="flex:1">Close</button></div></div></div>`;
    $("#swl").onclick=()=>go(-1);$("#swr").onclick=()=>go(1);$("#swc").onclick=close;$("#swx").onclick=()=>{pick=true;draw()};const sa=$("#swa");if(sa)sa.onclick=()=>{att=true;draw()};$("#swf").onclick=()=>cropModal(r,()=>{refresh().then(draw)},true);
    const box=$("#swi");nameMarks(box,$("img",box),r,t.members,r.pid);let sx=0,sy=0;box.addEventListener("touchstart",e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
    box.addEventListener("touchend",e=>{const c=e.changedTouches[0],dx=c.clientX-sx,dy=c.clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>1.5*Math.abs(dy))go(dx<0?1:-1)},{passive:true})}
  list=items();idx=Math.max(0,list.findIndex(r=>r.id==startRid));document.addEventListener("keydown",key);draw();
}
function fillStay(box){
  const id=+box.dataset.b,{t,b}=findBatch(id);if(!b){box.innerHTML="";return}
  box.innerHTML=stayPanel(t,b);const q=s=>box.querySelector(s),prog=q(".prog-box");bindWho(box);
  const sw=q(".swiperev");if(sw)sw.onclick=()=>swipeReview(t,b);
  q(".sret").onclick=async()=>{openStays.delete(b.id);await refresh();toast("Saved");tripPage(TRIP(t.id));window.scrollTo(0,0)};
  const fromInput=e=>{const fs=[...e.target.files];e.target.value="";if(fs.length)upload(b,fs,HOTEL)};
  q(".pick").onclick=()=>q(".files").click();q(".tpick").onclick=()=>personUpload(t,b,"Taxi");
  q(".files").onchange=fromInput;
  q(".npick").onclick=()=>q(".nfiles").click();q(".nfiles").onchange=e=>{const fs=[...e.target.files];e.target.value="";if(fs.length)upload(b,fs,NONA)};
  const dz=q(".drop");
  ["dragenter","dragover"].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.add("over")}));
  ["dragleave","drop"].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.remove("over")}));
  dz.addEventListener("drop",e=>{
    const fs=[...(e.dataTransfer?e.dataTransfer.files:[])].filter(f=>/^image\//.test(f.type)||/\.(jpe?g|png|heic|heif|pdf|docx?)$/i.test(f.name));
    if(!fs.length)return toast("Drop photos, PDFs or Word files.");
    upload(b,fs,HOTEL);
  });
  box.querySelectorAll("button.thumb").forEach(el=>el.onclick=()=>openRcpt(findBatch(id).b.receipts.find(r=>r.id==el.dataset.r)));
}
function batchPage(id){   // old links: show that stay opened inside its mission
  const {t,b}=findBatch(id);if(!b)return home();
  openStays.add(b.id);tripPage(t);
}
async function shrinkFile(f){
  try{
    const url=URL.createObjectURL(f);const im=new Image();await new Promise((ok,no)=>{im.onload=ok;im.onerror=no;im.src=url});
    const sc=Math.min(1,1600/Math.max(im.width,im.height));
    const c=document.createElement("canvas");c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);
    c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);
    const blob=await new Promise(r=>c.toBlob(r,"image/jpeg",.8));
    return blob&&blob.size<f.size?new File([blob],f.name.replace(/\.\w+$/,"")+".jpg",{type:"image/jpeg"}):f;
  }catch(e){return f}   // e.g. HEIC the browser cannot draw: send as is
}
function tray(){let t=document.getElementById("utray");if(!t){t=document.createElement("div");t.id="utray";document.body.appendChild(t)}return t}
async function upload(b,files,tag,pid){
  busy++;
  const T=tray(),draw=(head,rows,foot)=>{T.innerHTML=`<div class="uhead"><b>${head}</b></div>${rows}${foot||""}`;T.hidden=false};
  const row=(name,msg,pct,cls)=>`<div class="urow ${cls||""}"><div class="row sp"><span class="uname">${esc(name)}</span><span class="mut">${msg}</span></div>${pct==null?"":`<div class="prog"><i style="width:${pct}%"></i></div>`}</div>`;
  const nf=files.length,plural=nf>1?"s":"";
  draw(`Uploading ${nf} file${plural}`,files.map(f=>row(f.name,"Waiting",5)).join(""));
  let tid=0,next=null;
  try{
    const fd=new FormData();fd.append("tag",tag);if(pid)fd.append("person_id",pid);const sizes=[];
    for(let i=0;i<nf;i++){
      draw(`Preparing ${i+1} of ${nf}`,files.map((f,j)=>row(f.name,j<i?"Ready":j===i?"Preparing…":"Waiting",j<i?25:j===i?10:5)).join(""));
      const f=/^image\//.test(files[i].type)?await shrinkFile(files[i]):files[i];
      sizes.push(kb(files[i].size)+(f.size<files[i].size?" to "+kb(f.size):""));fd.append("files",f);
    }
    draw(`Sending ${nf} file${plural} to the Pi`,files.map((f,i)=>row(f.name,"Sending… "+sizes[i],40)).join(""));
    const r=await api("/api/batch/"+b.id+"/upload",fd);
    if(!r.ok){draw("Upload failed",`<div class="err">${esc(r.error||"Upload failed.")}</div>`,`<button class="btn" id="uok">OK</button>`);$("#uok").onclick=()=>T.hidden=true;return}
    const errs=(r.errors||[]).map(e=>`<div class="err">${esc(e)}</div>`).join("");
    const ids=r.ids;let done=!ids.length,tries=0,rs=[];
    while(!done&&tries++<400){
      await refresh();const fb=findBatch(b.id);tid=fb.t.id;rs=fb.b.receipts.filter(x=>ids.includes(x.id));
      done=rs.every(x=>x.status!=="processing");
      draw(done?"Finishing…":"Reading receipts on the Pi…",errs+ids.map((id,i)=>{const x=rs.find(y=>y.id===id);return row("Receipt "+(i+1),!x||x.status==="processing"?"Reading…":"Read",!x||x.status==="processing"?65:100)}).join(""));
      if(!done)await sleep(1500);
    }
    await refresh();const fb=findBatch(b.id);tid=fb.t.id;rs=fb.b.receipts.filter(x=>ids.includes(x.id));
    let ok=0,bad=0;
    const rows=ids.map((id,i)=>{const x=rs.find(y=>y.id===id);
      if(!x)return row("Receipt "+(i+1),"missing",null,"bad");
      const read=(x.sugg||[])[0];
      if((x.status==="matched"||x.status==="confirmed")&&x.pid){ok++;return `<div class="urow good"><div class="row sp"><span class="uname">&#10003; ${esc(P(x.pid).name)}</span><span class="mut">${esc(TL(x.tag))}${x.inferred?" &middot; guessed by elimination":""}</span></div>${read?`<div class="mut">Name read: ${esc(read)}</div>`:""}</div>`}
      bad++;return `<div class="urow bad"><div class="row sp"><span class="uname">? Could not tell whose</span><span class="mut">${esc(TL(x.tag))}</span></div><div class="mut">${read?"Name read: "+esc(read)+". ":""}${esc(x.note||"Check it on the review screen.")}</div></div>`}).join("");
    if(errs||!ids.length||ids.some(id=>!rs.find(y=>y.id===id))){draw(bad?`Uploaded: ${ok} filed, ${bad} to check`:`Uploaded: all ${ok} filed`,errs+rows,`<div class="row" style="gap:.5rem;margin-top:.5rem">${bad&&tid?`<a class="btn pri" id="urv" href="#/review/${tid}" style="flex:1;text-align:center">Review the ${bad}</a>`:""}<button class="btn" id="uok" style="flex:1">OK</button></div>`);
    $("#uok").onclick=()=>T.hidden=true;const rv=$("#urv");if(rv)rv.onclick=()=>T.hidden=true}
    else{T.hidden=true;const first=ids[0];next=bad&&tid?()=>go("#/review/"+tid):()=>{const f=findBatch(b.id);if(f.b)swipeReview(f.t,f.b,first)}}
  }finally{busy--}
  await refresh();render();
  if(typeof next==="function")next();
}
async function delReceipt(r,after){
  if(!confirm("Delete this receipt? The photo and scan are removed from the Pi. This cannot be undone."))return;
  const res=await api("/api/receipt/"+r.id+"/delete",{});
  if(!res.ok)return toast(res.error||"Could not delete.");
  toast("Receipt deleted");await refresh();after();
}
function dlist(id){return `<datalist id="${id}">${S.roster.map(p=>`<option value="${esc(p.name)}">`).join("")}</datalist>`}
function reviewPage(t){
  setHead("Not sure whose these are","#/trip/"+t.id);
  const items=queue(t);
  if(!items.length){app.innerHTML=`<div class="card"><span class="pill ok">All clear</span> Nothing waiting for review.</div>`;return}
  app.innerHTML=items.map(({r,b})=>{
    const have=r.cands.map(c=>P(c).name);
    const names=(r.sugg||[]).filter(n=>!have.includes(n));
    return `<div class="card"><div class="mut">${esc(b.label)}: ${esc(hotel(b))} &middot; tag: <b>${esc(TL(r.tag))}</b></div>
    <div class="q"><img src="${U(r.img)}" alt="" data-c="${r.id}"><div><div class="ocr">${esc(r.text.slice(0,200))}</div><details class="ftx"><summary>Show all text read</summary><pre>${esc(r.text||"(nothing read)")}</pre></details><div class="mut" style="margin-top:.3rem">${esc(r.note)} ${r.cands.length?"Best guesses:":"Pick who this is:"}</div></div></div>
    <div class="candbtns">${r.cands.map(c=>`<button class="btn" data-r="${r.id}" data-p="${c}">${esc(P(c).name)}</button>`).join("")}
    <div class="mut" style="margin-top:.4rem">${r.cands.length?"Or tap anyone else on the crew:":"Tap the crew member:"}</div><div class="candbtns">${t.members.filter(id=>!r.cands.includes(id)).sort((x,y)=>(missing(t,b).includes(y)?1:0)-(missing(t,b).includes(x)?1:0)).map(id=>`<button class="btn sm${missing(t,b).includes(id)?"":" dim"}" data-r="${r.id}" data-p="${id}">${esc(P(id).name)}</button>`).join("")}</div>
    <div class="row"><input type="text" list="dl" placeholder="Pick a crew name" data-in="${r.id}" style="flex:1"><button class="btn sm pri" data-go="${r.id}">Add</button></div><button class="btn danger" data-del="${r.id}">Delete this receipt</button></div></div>`}).join("")+dlist("dl");
  const fileAs=async(rid,body,label)=>{const r=await api("/api/receipt/"+rid+"/confirm",body);if(!r.ok)return toast(r.error);toast("Filed under "+label);await refresh();reviewPage(TRIP(t.id))};
  app.querySelectorAll("[data-p]").forEach(bt=>bt.onclick=()=>fileAs(bt.dataset.r,{person_id:+bt.dataset.p},P(+bt.dataset.p).name));
  app.querySelectorAll("[data-n]").forEach(bt=>bt.onclick=()=>fileAs(bt.dataset.r,{name:bt.dataset.n},bt.dataset.n));
  app.querySelectorAll("[data-go]").forEach(bt=>bt.onclick=()=>{const v=app.querySelector(`[data-in="${bt.dataset.go}"]`).value.trim();if(!v)return toast("Type a name first");fileAs(bt.dataset.go,{name:v},v)});
  app.querySelectorAll("img[data-c]").forEach(im=>im.onclick=()=>openRcpt(items.find(x=>x.r.id==im.dataset.c).r));
  app.querySelectorAll("[data-del]").forEach(bt=>bt.onclick=()=>delReceipt(items.find(x=>x.r.id==bt.dataset.del).r,()=>reviewPage(TRIP(t.id))));
}
function acPage(t){
  setHead("Aircraft Commander Review","#/trip/"+t.id);
  const inc=t.members.filter(id=>t.batches.some(b=>b.receipts.some(r=>r.pid===id))),q=queue(t).length;
  app.innerHTML=`${q?`<div class="card" style="background:var(--warnbg)"><b>${q} receipt${q>1?"s":""} still not sure whose.</b> <a class="lnk" href="#/review/${t.id}">Review them first</a></div>`:""}
  <div class="card"><h2>Included in the email</h2>${inc.map(id=>`<span class="pill ok" style="margin:.15rem">${esc(P(id).name)}</span>`).join(" ")||'<span class="mut">No receipts yet</span>'}</div>
  <a class="btn" href="#/trip/${t.id}">Back to mission</a><button class="btn pri" id="send">Build and send</button><div id="out"></div>`;
  $("#send").onclick=async()=>{
    const out=$("#out");out.innerHTML=`<div class="card"><div>Building the PDFs and zip, then emailing… this can take a minute on the Pi.</div><div class="prog"><i style="width:60%"></i></div></div>`;
    busy++;const r=await api("/api/trip/"+t.id+"/ac-send",{});busy--;
    if(r.mb===undefined){out.innerHTML=`<div class="err">${esc(r.error||"Something went wrong.")}</div>`;return}
    const tree=Object.entries(r.tree||{}).map(([f,fs])=>`${f}/\n`+fs.map(n=>"    "+n).join("\n")).join("\n");
    out.innerHTML=`<div class="card"><span class="pill ${r.ok?"ok":"warn"}">${r.ok?"Sent":"Built, not emailed"}</span>
    <p>${r.receipts} receipts, zip is <b>${r.mb} MB</b>. ${r.ok?(r.attached?"Attached to the email, with a download link too.":"Too big to attach, so the email has a link only."):""}</p>
    ${r.error?`<div class="err">${esc(r.error)}</div>`:""}
    <pre class="tree">SUMMARY.pdf\n${esc(tree)}</pre>
    <a class="btn" href="${esc(r.link)}">Download the zip</a><div class="mut" style="word-break:break-all">${esc(r.link)}</div></div>`;
    await refresh();
  };
}
const WORDS={};
const lev=(a,b)=>{const m=a.length,n=b.length;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]};
const nameToks=p=>String(p&&p.name||"").toUpperCase().replace(/[^A-Z ]/g," ").split(/\s+/).filter(x=>x.length>=3);
async function nameMarks(host,img,r,ids,own){
  let d=WORDS[r.id];
  if(!d){try{const j=await fetch(U("/words/"+r.id)).then(x=>x.ok?x.json():null);if(j&&j.words)d=WORDS[r.id]=j}catch(e){}}
  if(!d||!img.isConnected)return null;
  const toks=ids.map(id=>({id,t:nameToks(P(id))})),lay=document.createElement("div");lay.className="hlay";
  d.words.forEach(([txt,l,t,w,h])=>{let hit=null;
    for(const pt of String(txt).toUpperCase().split(/[^A-Z]+/).filter(x=>x.length>=3))for(const k of toks)for(const tk of k.t)
      if(pt===tk||(tk.length>=5&&pt.length>=4&&Math.abs(pt.length-tk.length)<=1&&lev(pt,tk)<=1)){if(hit===null||k.id===own)hit=k.id}
    if(hit!==null){const e=document.createElement("div");e.className="hlb"+(hit===own?" own":"");e.style.cssText="left:"+100*l/d.w+"%;top:"+100*t/d.h+"%;width:"+100*w/d.w+"%;height:"+100*h/d.h+"%";lay.appendChild(e)}});
  const fit=()=>{lay.style.width=img.offsetWidth+"px";lay.style.height=img.offsetHeight+"px";lay.style.transformOrigin="0 0";lay.style.transform=img.style.transform};
  host.appendChild(lay);fit();img.addEventListener("load",fit);return lay;
}
const tripIds=r=>{const tr=S.trips.find(t=>t.batches.some(b=>b.receipts.some(x=>x.id===r.id)));return tr?tr.members:[]};
function zoomPan(box,img,o={}){
  let s=1,x=0,y=0,on=true,t0=null,last=0;const MAX=6;
  const W=()=>box.clientWidth,H=()=>box.clientHeight,iw=()=>img.offsetWidth,ih=()=>img.offsetHeight;
  const clamp=()=>{const ax=(a,b,c)=>b*s<=a?(a-b*s)/2:Math.min(0,Math.max(a-b*s,c));x=ax(W(),iw(),x);y=ax(H(),ih(),y)};
  const apply=()=>{clamp();img.style.transform=`translate(${x}px,${y}px) scale(${s})`;if(o.also)o.also().forEach(e=>{e.style.transformOrigin="0 0";e.style.transform=img.style.transform});box.style.touchAction=(s>1||!o.pageScroll)?"none":"pan-y"};
  const zoomAt=(ns,cx,cy)=>{ns=Math.min(MAX,Math.max(1,ns));const px=(cx-x)/s,py=(cy-y)/s;s=ns;x=cx-px*s;y=cy-py*s;if(s===1&&o.pageScroll){x=0;y=0}apply()};
  const pt=(e,i)=>{const r=box.getBoundingClientRect();return[e.touches[i].clientX-r.left,e.touches[i].clientY-r.top]};
  img.style.transformOrigin="0 0";img.style.touchAction="none";img.draggable=false;
  box.addEventListener("touchstart",e=>{if(!on)return;
    if(e.touches.length===2){const a=pt(e,0),b=pt(e,1);t0={d:Math.hypot(a[0]-b[0],a[1]-b[1]),s,px:((a[0]+b[0])/2-x)/s,py:((a[1]+b[1])/2-y)/s}}
    else if(e.touches.length===1){const a=pt(e,0);t0={pan:true,ax:a[0],ay:a[1],x,y};
      const n=Date.now();if(n-last<300){zoomAt(s>1.2?1:2.5,a[0],a[1]);t0=null;e.preventDefault()}last=n}},{passive:false});
  box.addEventListener("touchmove",e=>{if(!on||!t0)return;
    if(e.touches.length===2&&t0.d){e.preventDefault();const a=pt(e,0),b=pt(e,1),d=Math.hypot(a[0]-b[0],a[1]-b[1]);
      s=Math.min(MAX,Math.max(1,t0.s*d/t0.d));const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;x=mx-t0.px*s;y=my-t0.py*s;apply()}
    else if(e.touches.length===1&&t0.pan&&(s>1||!o.pageScroll)){e.preventDefault();const a=pt(e,0);x=t0.x+a[0]-t0.ax;y=t0.y+a[1]-t0.ay;apply()}},{passive:false});
  box.addEventListener("touchend",e=>{if(e.touches.length===1){const a=pt(e,0);t0={pan:true,ax:a[0],ay:a[1],x,y}}else if(!e.touches.length)t0=null},{passive:true});
  box.addEventListener("wheel",e=>{if(!on)return;if(o.pageScroll&&s===1&&!e.ctrlKey)return;e.preventDefault();const r=box.getBoundingClientRect();zoomAt(s*(e.deltaY<0?1.2:1/1.2),e.clientX-r.left,e.clientY-r.top)},{passive:false});
  let md=null;box.addEventListener("mousedown",e=>{if(on&&s>1)md=[e.clientX,e.clientY,x,y]});
  window.addEventListener("mousemove",e=>{if(md){x=md[2]+e.clientX-md[0];y=md[3]+e.clientY-md[1];apply()}});
  window.addEventListener("mouseup",()=>{md=null});
  box.addEventListener("dblclick",e=>{if(!on)return;const r=box.getBoundingClientRect();zoomAt(s>1.2?1:2.5,e.clientX-r.left,e.clientY-r.top)});
  return{by:f=>zoomAt(s*f,W()/2,H()/2),reset:()=>{s=1;x=0;y=0;apply()},enable:v=>{on=v;if(!v){s=1;x=0;y=0;img.style.transform="";box.style.touchAction=""}else apply()},fit:()=>{apply()}}}
function viewer(r){
  if(!r)return;
  const L=$("#layer");let z=1,orig=false;
  L.innerHTML=`<div class="modal" style="align-items:stretch"><div class="viewer"><div class="vbar"><button class="btn sm" id="vzm">&minus;</button><button class="btn sm" id="vzp">+</button><button class="btn sm" id="vzf">Fit</button><button class="btn sm" id="vzo">Original</button><button class="btn sm" id="vcr">Fix crop</button><button class="btn sm pri" id="vcl">Close</button></div>
  <div class="vbox" id="vb"><img id="vi" src="${U("/img/"+r.id)}" alt=""></div><div class="mut" style="color:#ccc;text-align:center;font-size:.75rem;padding:.3rem">Pinch or double-tap to zoom in on a spot. Drag to move around.</div></div></div>`;
  const vi=$("#vi"),vb=$("#vb");
  let hl=null;const zp=zoomPan(vb,vi,{also:()=>hl?[hl]:[]});nameMarks(vb,vi,r,tripIds(r),r.pid).then(l=>{hl=l});$("#vzp").onclick=()=>zp.by(1.5);$("#vzm").onclick=()=>zp.by(1/1.5);$("#vzf").onclick=()=>zp.reset();
  vi.onload=()=>zp.fit();
  $("#vzo").onclick=e=>{orig=!orig;vi.src=U("/img/"+r.id+(orig?"?orig=1":""));if(hl)hl.style.display=orig?"none":"";e.target.textContent=orig?"Cleaned":"Original"};
  $("#vcl").onclick=()=>L.innerHTML="";
  $("#vcr").onclick=()=>cropModal(r);
}
function cropModal(r,back,edit){
  if(!r)return;
  const tr=S.trips.find(t=>t.batches.some(b=>b.receipts.some(x=>x.id===r.id)));const mem=tr?tr.members:S.roster.map(p=>p.id);
  const L=$("#layer");L.innerHTML=`<div class="modal"><div class="sheet"><h2>Receipt</h2>
  <div class="row stk" id="rv" style="gap:.5rem"><button class="btn pri" id="ecrop" style="flex:2">Edit crop</button><button class="btn danger" id="rm" style="flex:1">Delete</button><button class="btn" id="cl" style="flex:1">Close</button></div>
  <div class="row stk" id="re" style="gap:.5rem" hidden><button class="btn pri" id="ap" style="flex:2">Re-scan with crop</button><button class="btn" id="ec" style="flex:1">Cancel</button><button class="btn danger" id="rm2" style="flex:1">Delete</button></div>
  <div class="mut" style="margin-top:.6rem">Filed under (tap a name to change):</div><div class="pchips">${mem.map(id=>`<button type="button" class="pchip pick ${r.pid===id?"sel":""}" data-mv="${id}">${r.pid===id?"&#10003; ":""}${esc(P(id).name)}</button>`).join("")}</div>
  <div class="row zbar" id="zb" style="gap:.4rem;margin-top:.5rem"><button class="btn sm" id="zm">&minus;</button><button class="btn sm" id="zp">+</button><button class="btn sm" id="zf">Fit</button><span class="mut" style="align-self:center">Pinch or double-tap to zoom in on a spot</span></div>
  <div class="cropbox zm" id="cb"><img src="${U("/img/"+r.id)}" alt=""><svg><polygon id="pg" fill="rgba(76,141,255,.15)" stroke="#4c8dff" stroke-width="3"/></svg></div>
  <details class="ftx"><summary>Show text read from this receipt</summary><pre>${esc(r.text||"(nothing read)")}</pre></details>
  <div class="mut" id="cn" hidden>Drag the four corners to the edges of the paper, then tap Re-scan with crop at the top.</div></div></div>`;
  const cb=$("#cb"),img=$("img",cb);let pts=[[.02,.02],[.98,.02],[.98,.98],[.02,.98]],hs=[];
  const draw=()=>{const w=cb.clientWidth,h=cb.clientHeight;$("#pg").setAttribute("points",pts.map(p=>p[0]*w+","+p[1]*h).join(" "));hs.forEach((e,i)=>{e.style.left=pts[i][0]*w+"px";e.style.top=pts[i][1]*h+"px"})};
  pts.forEach((p,i)=>{const e=document.createElement("div");e.className="handle";cb.appendChild(e);hs.push(e);
    e.onpointerdown=ev=>{e.setPointerCapture(ev.pointerId);e.onpointermove=m=>{const R=cb.getBoundingClientRect();pts[i]=[Math.min(1,Math.max(0,(m.clientX-R.left)/R.width)),Math.min(1,Math.max(0,(m.clientY-R.top)/R.height))];draw()};e.onpointerup=()=>{e.onpointermove=null}}});
  let hl=null,editing=false;const zp=zoomPan(cb,img,{pageScroll:true,also:()=>hl?[hl]:[]});nameMarks(cb,img,r,mem,r.pid).then(l=>{hl=l;if(l&&editing)l.style.display="none"});$("#zp").onclick=()=>zp.by(1.5);$("#zm").onclick=()=>zp.by(1/1.5);$("#zf").onclick=()=>zp.reset();
  const setMode=on=>{editing=on;if(hl)hl.style.display=on?"none":"";zp.enable(!on);img.style.transform=on?"none":"";$("#zb").hidden=on;cb.classList.toggle("zm",!on);img.src=U("/img/"+r.id+(on?"?orig=1":""));$("#rv").hidden=on;$("#re").hidden=!on;$("#cn").hidden=!on;$("#pg").style.display=on?"":"none";hs.forEach(e=>e.style.display=on?"":"none");if(on)setTimeout(draw,50)};
  img.onload=()=>{if(editing)draw()};setMode(false);if(edit)setMode(true);
  $("#ecrop").onclick=()=>setMode(true);$("#ec").onclick=()=>{if(edit&&back)back();else setMode(false)};
  api("/api/receipt/"+r.id+"/quad").then(j=>{if(j&&j.ok&&Array.isArray(j.quad)){pts=j.quad;draw()}});
  $("#cl").onclick=()=>{if(back)back();else L.innerHTML=""};
  const del=async()=>{await delReceipt(r,()=>{if(back)refresh().then(back);else{L.innerHTML="";render()}})};$("#rm").onclick=del;$("#rm2").onclick=del;
  L.querySelectorAll("[data-mv]").forEach(el=>el.onclick=async()=>{const res=await api("/api/receipt/"+r.id+"/confirm",{person_id:+el.dataset.mv});if(!res.ok)return toast(res.error);toast("Saved");await refresh();if(back)back();else{L.innerHTML="";render()}});
  $("#ap").onclick=async()=>{const res=await api("/api/receipt/"+r.id+"/crop",{points:pts});toast(res.ok?"Re-scanning…":res.error);await refresh();if(back)back();else{L.innerHTML="";render()}};
}
{const v=document.getElementById("ver");if(v){const o=()=>go("#/dev");v.onclick=o;v.onkeydown=e=>{if(e.key==="Enter")o()}}}
nav();

// pop sound when the plane cuts off the receipt (browsers allow sound only after a tap, and the phone's silent switch mutes it)
(()=>{let ctx=null,last=0;const wake=()=>{try{if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(A)ctx=new A()}if(ctx&&ctx.state==="suspended")ctx.resume()}catch(e){}};
["pointerdown","touchend","keydown"].forEach(e=>addEventListener(e,wake,{passive:true}));
const pop=()=>{try{if(!ctx||ctx.state!=="running")return;const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.setValueAtTime(620,t);o.frequency.exponentialRampToValueAtTime(70,t+.09);g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(.001,t+.11);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.12)}catch(e){}};
setInterval(()=>{try{const el=document.querySelector(".c5 .rfall");if(!el||!el.getAnimations||document.hidden)return;const an=el.getAnimations()[0];if(!an)return;const t=an.currentTime%4000;if(last<1600&&t>=1600)pop();last=t}catch(e){}},50)})();
