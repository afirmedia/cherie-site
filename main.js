(()=>{
const CONFIG={whatsapp:""}; // e.g. "254700000000" to show an "Ask us on WhatsApp" button
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const WIGS=[
 {id:"straight",n:"Silky Straight",tex:"Straight",base:24,lens:[18,22,24,28],look:4.2,meta:{w:421,h:833,fx:200,fy:170,fw:196,fh:280}},
 {id:"wavy",n:"Body Wave",tex:"Body wave",base:16,lens:[12,14,16,20],look:5.2,meta:{w:423,h:476,fx:179,fy:166,fw:196,fh:276}},
 {id:"bob",n:"Classic Bob",tex:"Bob",base:12,lens:[10,12,14],look:6.7,meta:{w:350,h:405,fx:168,fy:171,fw:196,fh:256}}
];
const COLS=[{n:"Natural black",c:"#1b1310",g:null},{n:"Espresso",c:"#211713",g:[[14,9,7],[78,54,42]]},{n:"Chocolate",c:"#3B241C",g:[[28,16,11],[140,88,62]]},{n:"Caramel",c:"#76513B",g:[[52,32,20],[196,138,92]]}];
const DENS=["130%","150%","180%"],LACE=["Closure 5×5","Frontal 13×4","Glueless"],CAPS=["Small","Medium","Large"];
const vh=$("#vh"),vt=$("#vt"),body=document.body,reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
let scene=1,busy=false,playing=true,photo=false,sel={w:0,len:24,col:0,den:1,lace:1,cap:1},cart=[],fit={cx:.5,cy:.4,fw:.38,size:1,tilt:0,dy:0};
const imgs={};WIGS.forEach(w=>{const i=new Image();i.src="wig_"+w.id+".webp";imgs[w.id]=i;const t=new Image();t.src="thumb_"+w.id+".webp"});

// ---------- hero ----------
const READY_AT=8.2;
const WCAPS=[{s:3.7,e:4.95,n:"Bone Straight",w:0},{s:5.0,e:6.0,n:"Body Wave",w:1},{s:6.1,e:7.4,n:"Deep Wave",w:1}];let wcapI=-2;
$("#shopNow").onclick=()=>{selectWig(+$("#wcap").dataset.w||0,{noSeek:true});enter()};
vh.play().catch(fail);vt.load();
function fail(){if(playing)$("#tap").hidden=false}
$("#tap").onclick=()=>{$("#tap").hidden=true;(scene===1?vh:vt).play().catch(()=>{})};
$("#pause").onclick=()=>{playing=!playing;$("#pause").textContent=playing?"❚❚":"▶";const v=scene===1?vh:vt;playing?v.play().catch(fail):v.pause()};
$("#snd").onclick=()=>{const m=!vh.muted;vh.muted=vt.muted=m;$("#snd").textContent=m?"Sound off":"Sound on"};
$("#skip").onclick=()=>{vh.currentTime=Math.max(vh.currentTime,READY_AT+.3)};
$("#mark").onclick=e=>{e.preventDefault();if(scene===2)backToHero()};
$("#enter").onclick=enter;
let seatShown=false,uiShown=false;
function tick(){
  if(scene===1){
    const t=vh.currentTime;
    $("#tag1").classList.toggle("in",t>.8&&t<1.5);
    $("#welc").classList.toggle("in",t>1.4&&t<3.4);
    let k=-1;WCAPS.forEach((c,i)=>{if(t>=c.s&&t<c.e)k=i});
    if(k!==wcapI){wcapI=k;const el=$("#wcap");if(k>=0){$("#wcapName").textContent=WCAPS[k].n;el.dataset.w=WCAPS[k].w}el.classList.toggle("in",k>=0)}
    $("#ready").classList.toggle("in",t>=READY_AT);
    if(t>=10||vh.ended){vh.pause();vh.currentTime=Math.min(vh.duration-.05,10.02)}
  }else if(scene===2){
    const t=vt.currentTime;
    if(!uiShown){
      $("#seat").classList.toggle("in",t>.4&&t<2.3);
      if(t>=2.7||vt.ended){showUI()}
      if(t>=3.1&&vt.dataset.mode!=="model"){vt.pause();vt.currentTime=3.1}
    }else if(!vt.dataset.mode&&!vt.paused&&vt.currentTime>=3.1&&vt.currentTime<3.4){vt.pause();vt.currentTime=3.1}
    else if(vt.dataset.mode==="demo"&&(t>=6.95||vt.ended)){vt.pause();vt.dataset.mode="";selectWig(2,{noSeek:true})}
    else if(vt.dataset.mode==="demo"){const k=t<5?0:t<5.55?1:2;if(k!==sel.w)selectWig(k,{noSeek:true})}
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
function showUI(){uiShown=true;$("#seat").classList.remove("in");body.classList.add("ui")}

function enter(){
  if(busy||scene!==1)return;busy=true;
  const sc2=$("#sc2");sc2.classList.add("on");sc2.style.opacity=0;
  vt.currentTime=0;vt.dataset.mode="";if(playing)vt.play().catch(fail);
  $("#ready").classList.remove("in");
  const hw=$("#hwrap");
  if(!reduce)hw.animate([{transform:"scale(1)"},{transform:"scale(1.5)"}],{duration:1400,easing:"cubic-bezier(.6,0,.3,1)",fill:"forwards"});
  const a=sc2.animate([{opacity:0},{opacity:1}],{duration:1300,delay:reduce?0:400,easing:"ease-in-out",fill:"forwards"});
  a.onfinish=()=>{sc2.style.opacity=1;a.cancel();$("#sc1").classList.remove("on");vh.pause();hw.getAnimations().forEach(x=>x.cancel());scene=2;busy=false;body.className=body.className.replace("s-1","s-2")+(uiShown?" ui":"")};
  body.classList.remove("s-1");body.classList.add("s-2");
}
function backToHero(){
  if(busy)return;busy=true;vt.pause();body.classList.remove("ui");uiShown=false;
  const s1=$("#sc1");s1.classList.add("on");vh.currentTime=0;if(playing)vh.play().catch(fail);
  const a=$("#sc2").animate([{opacity:1},{opacity:0}],{duration:900,fill:"forwards"});
  a.onfinish=()=>{$("#sc2").classList.remove("on");$("#sc2").style.opacity="";a.cancel();scene=1;busy=false;body.classList.remove("s-2");body.classList.add("s-1");setPhotoMode(false)};
}

// ---------- wig rail & options ----------
const rail=$("#rail");
WIGS.forEach((w,i)=>{const b=document.createElement("button");b.className="wcard";b.innerHTML=`<img src="thumb_${w.id}.webp" alt="${w.n}"><span><b>${w.n}</b><small>${w.tex} · ${w.base}″ shown</small><i>Try on →</i></span>`;b.onclick=()=>{selectWig(i,{user:true})};rail.appendChild(b)});
function chips(el,list,key,fmt=x=>x){el.innerHTML="";list.forEach((v,i)=>{const b=document.createElement("button");b.textContent=fmt(v);b.onclick=()=>{sel[key]=key==="len"?v:i;renderOpts();draw()};b.dataset.k=key==="len"?v:i;el.appendChild(b)})}
function renderOpts(){
  const w=WIGS[sel.w];
  chips($("#gLen"),w.lens,"len",v=>v+"″");chips($("#gDen"),DENS,"den");chips($("#gLace"),LACE,"lace");chips($("#gCap"),CAPS,"cap");
  [["gLen","len"],["gDen","den"],["gLace","lace"],["gCap","cap"]].forEach(([id,k])=>$$("#"+id+" button").forEach(b=>b.classList.toggle("on",+b.dataset.k===sel[k])));
  const sw=$("#gCol");sw.innerHTML="";COLS.forEach((c,i)=>{const b=document.createElement("button");b.style.background=c.c;b.title=c.n;b.setAttribute("aria-label",c.n);b.classList.toggle("on",i===sel.col);b.onclick=()=>{sel.col=i;renderOpts();draw()};sw.appendChild(b)});
  $("#lenV").textContent=sel.len+"″";$("#colV").textContent=COLS[sel.col].n;
  $("#pName").textContent=w.n;$("#pSpec").textContent=`${sel.len}″ · ${COLS[sel.col].n} · ${DENS[sel.den]} · ${LACE[sel.lace]} · ${CAPS[sel.cap]} cap`;
  $$(".wcard").forEach((c,i)=>c.classList.toggle("on",i===sel.w));
  if(CONFIG.whatsapp){const a=$("#wa");a.hidden=false;a.href=`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Hi CHÉRIE, I'm interested in: "+$("#pName").textContent+" — "+$("#pSpec").textContent)}`}
}
function selectWig(i,o={}){
  const changed=i!==sel.w;sel.w=i;if(changed||o.user)sel.len=WIGS[i].base;
  renderOpts();draw();
  if(!photo&&!o.noSeek&&uiShown){vt.dataset.mode="model";vt.currentTime=WIGS[i].look;vt.pause()}
  if(!photo&&o.user&&!uiShown)showUI();
}

// ---------- photo try-on ----------
const mirror=$("#mirror"),photoEl=$("#photo"),wigbox=$("#wigbox"),canvas=$("#wigc");
function setPhotoMode(on){
  photo=on;body.classList.toggle("hasphoto",on);mirror.hidden=!on;$("#mhint").hidden=!on;$("#adjust").hidden=!on;$("#drop").hidden=on;$("#demo").hidden=on;
  if(on){vt.dataset.mode="";vt.pause();vt.currentTime=3.1;$("#twrap").style.opacity=1}
}
$("#up").onclick=()=>$("#file").click();
$("#change").onclick=()=>$("#file").click();
$("#file").onchange=e=>loadFile(e.target.files[0]);
const drop=$("#drop");["dragover","dragenter"].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add("over")}));
["dragleave","drop"].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove("over")}));
drop.addEventListener("drop",e=>loadFile(e.dataTransfer.files[0]));
$("#demo").onclick=()=>{setPhotoMode(false);vt.dataset.mode="demo";vt.currentTime=3.3;vt.play().catch(fail);selectWig(0,{noSeek:true})};
let imgURL=null;
function loadFile(f){
  if(!f||!f.type.startsWith("image/"))return;
  if(imgURL)URL.revokeObjectURL(imgURL);imgURL=URL.createObjectURL(f);
  const im=$("#uimg");im.onload=async()=>{
    setPhotoMode(true);fit={cx:.5,cy:.4,fw:.4,size:1,tilt:0,dy:0};
    // try native face detection (available in some browsers); otherwise a sensible default
    try{if("FaceDetector" in window){const fd=new FaceDetector({fastMode:true,maxDetectedFaces:1});const r=await fd.detect(im);if(r[0]){const b=r[0].boundingBox,cover=coverMap(im);
      fit.cx=(cover.x+(b.x+b.width/2)*cover.s)/cover.W;fit.cy=(cover.y+(b.y+b.height*0.5)*cover.s)/cover.H;fit.fw=(b.width*1.18*cover.s)/cover.W}}}catch(_){}
    $("#rSize").value=100;$("#rTilt").value=0;$("#rY").value=0;draw();
  };
  im.src=imgURL;
}
function coverMap(im){const W=photoEl.clientWidth,H=photoEl.clientHeight,s=Math.max(W/im.naturalWidth,H/im.naturalHeight);return{s,W,H,x:(W-im.naturalWidth*s)/2,y:(H-im.naturalHeight*s)/2}}
function draw(){
  const w=WIGS[sel.w],m=w.meta,im=imgs[w.id];if(!im.complete){im.onload=draw;return}
  // canvas: top part normal, below-chin part stretched for length
  const yc=m.fy+m.fh/2,k=sel.len/w.base,H=Math.round(yc+(m.h-yc)*k);
  canvas.width=m.w;canvas.height=H;const c=canvas.getContext("2d");c.clearRect(0,0,m.w,H);
  c.drawImage(im,0,0,m.w,yc,0,0,m.w,yc);c.drawImage(im,0,yc,m.w,m.h-yc,0,yc,m.w,(m.h-yc)*k);
  const g=COLS[sel.col].g;
  if(g){const id=c.getImageData(0,0,m.w,H),d=id.data;for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const l=Math.min(1,(.3*d[i]+.59*d[i+1]+.11*d[i+2])/120);d[i]=g[0][0]+(g[1][0]-g[0][0])*l;d[i+1]=g[0][1]+(g[1][1]-g[0][1])*l;d[i+2]=g[0][2]+(g[1][2]-g[0][2])*l}c.putImageData(id,0,0)}
  place();
}
function place(){
  if(!photo)return;const w=WIGS[sel.w],m=w.meta;
  const W=photoEl.clientWidth,H=photoEl.clientHeight;
  const k=(fit.fw*W*fit.size)/m.fw;
  wigbox.style.width=m.w+"px";wigbox.style.height=canvas.height+"px";
  wigbox.style.transformOrigin=`${m.fx}px ${m.fy}px`;
  wigbox.style.left=(fit.cx*W-m.fx)+"px";wigbox.style.top=(fit.cy*H+fit.dy*H/400-m.fy)+"px";
  wigbox.style.transform=`rotate(${fit.tilt}deg) scale(${k})`;
}
addEventListener("resize",place);
$("#rSize").oninput=e=>{fit.size=e.target.value/100;place()};
$("#rTilt").oninput=e=>{fit.tilt=+e.target.value;place()};
$("#rY").oninput=e=>{fit.dy=+e.target.value;place()};
$("#reset").onclick=()=>{fit.size=1;fit.tilt=0;fit.dy=0;$("#rSize").value=100;$("#rTilt").value=0;$("#rY").value=0;place()};
// drag to move
let drag=null;
photoEl.addEventListener("pointerdown",e=>{drag={x:e.clientX,y:e.clientY,cx:fit.cx,cy:fit.cy};photoEl.setPointerCapture(e.pointerId);photoEl.style.cursor="grabbing"});
photoEl.addEventListener("pointermove",e=>{if(!drag)return;fit.cx=drag.cx+(e.clientX-drag.x)/photoEl.clientWidth;fit.cy=drag.cy+(e.clientY-drag.y)/photoEl.clientHeight;place()});
["pointerup","pointercancel"].forEach(ev=>photoEl.addEventListener(ev,()=>{drag=null;photoEl.style.cursor=""}));
photoEl.addEventListener("wheel",e=>{e.preventDefault();fit.size=Math.max(.6,Math.min(1.9,fit.size*(e.deltaY<0?1.04:.96)));$("#rSize").value=Math.round(fit.size*100);place()},{passive:false});
const cmp=$("#cmp");["pointerdown"].forEach(ev=>cmp.addEventListener(ev,()=>wigbox.classList.add("off")));["pointerup","pointerleave","pointercancel"].forEach(ev=>cmp.addEventListener(ev,()=>wigbox.classList.remove("off")));

// ---------- bag ----------
function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("in");clearTimeout(toast._t);toast._t=setTimeout(()=>el.classList.remove("in"),2200)}
$("#add").onclick=()=>{
  cart.push({w:sel.w,spec:$("#pSpec").textContent});renderCart();toast("Added to your bag — "+WIGS[sel.w].n);
  $("#badge").animate([{transform:"scale(1)"},{transform:"scale(1.6)"},{transform:"scale(1)"}],{duration:500});
};
function renderCart(){
  const n=cart.length;$("#badge").textContent=n;$("#badge").classList.toggle("has",n>0);
  const el=$("#cItems");el.innerHTML=n?"":'<p class="empty">Your bag is waiting.</p>';
  cart.forEach((c,k)=>{const r=document.createElement("div");r.className="row";r.innerHTML=`<img src="thumb_${WIGS[c.w].id}.webp" alt=""><div><b>${WIGS[c.w].n}</b><small>${c.spec}<br>Price TBC</small></div>`;const x=document.createElement("button");x.textContent="Remove";x.onclick=()=>{cart.splice(k,1);renderCart()};r.appendChild(x);el.appendChild(r)});
}
$("#bagBtn").onclick=()=>{$("#cart").classList.add("open");$("#cart").setAttribute("aria-hidden","false")};
$("#cClose").onclick=()=>{$("#cart").classList.remove("open");$("#cart").setAttribute("aria-hidden","true")};
$("#cBuy").onclick=()=>{$("#cNote").textContent=cart.length?"Thank you — this is a demo, no order was placed.":"Add a wig to your bag first."};
renderOpts();renderCart();
})();
