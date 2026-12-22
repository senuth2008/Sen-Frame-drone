const $=id=>document.getElementById(id),q=s=>document.querySelectorAll(s),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const el=(t,p,to)=>{const e=Object.assign(document.createElement(t),p);to&&to.append(e);return e};
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const media=(tag,path,to)=>{const m=el(tag,{className:"media",textContent:path},to);el("img",{src:path,alt:"",loading:"lazy",onerror(){this.remove()}},m);return m};
SERVICES.forEach(([t,d,l,img])=>{const a=el("article",{},$("svc"));media("div",img||`assets/images/${slug(t)}.jpg`,a);el("h3",{textContent:t},a);el("p",{textContent:d},a);const x=el("details",{},a);el("summary",{textContent:"Learn More"},x);el("p",{textContent:l},x)});
INDUSTRIES.forEach(([t,m,d])=>{const a=el("article",{},$("ind"));media("div",`assets/images/${slug(t)}.jpg`,a);const b=el("div",{},a);el("h3",{textContent:t},b);el("p",{textContent:m},b);el("p",{textContent:d},b)});
const cats=["Drone Cinematography","Mobile Videography","Hospitality","Events","Business & Commercial","Tourism & Destinations"];
const list=PROJECTS.map(([t,c,loc,d,img,vid])=>{const k=c.split("|").map(x=>x==="Tourism & Hospitality"?"Hospitality":x);if(/Madu|Bomburu|Mount/.test(t)){const i=k.indexOf("Hospitality");i>-1&&k.splice(i,1);k.push(cats[5])}return{t,k,loc,d,img:img||`assets/images/${slug(t)}.jpg`,vid:vid||`assets/videos/${slug(t)}.mp4`}});
let shown=list,at=0;
function play(i){at=i;const p=shown[i];$("pt").textContent=p.t;$("pm").textContent=`${p.loc}. ${p.k.join(", ")}. ${p.d}`;const frame=p.vid.includes("/embed/");
 const v=el(frame?"iframe":"video",{src:p.vid,controls:true,autoplay:true,playsInline:true,allowFullscreen:true,title:p.t});$("pv").replaceChildren(v);
 if(!frame)v.onerror=()=>$("pv").textContent="This film is coming soon.";if(!$("player").open)$("player").showModal()}
function render(c){shown=list.filter(p=>!c||p.k.includes(c));$("projects").replaceChildren();
 shown.forEach((p,i)=>{const a=el("article",{},$("projects"));const b=media("button",p.img,a);b.ariaLabel="Play "+p.t;b.onclick=()=>play(i);el("h3",{textContent:p.t},a);el("small",{textContent:p.loc+" / "+p.k.join(", ")},a);el("p",{textContent:p.d},a)});rv()}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);calm||e.target.animate(e.target.matches(".media")?[{clipPath:"inset(100% 0 0)"},{clipPath:"inset(0)"}]:[{opacity:0,translate:"0 40px"},{opacity:1,translate:"0 0"}],{duration:1100,easing:"cubic-bezier(.2,.8,.2,1)"})}));
function rv(){q("main h2:not(#oh),.media").forEach(x=>io.observe(x))}
["All Work",...cats].forEach((n,i)=>{const b=el("button",{className:"f",textContent:n,ariaPressed:String(!i)},$("filters"));b.onclick=()=>{q(".f").forEach(x=>x.ariaPressed=String(x===b));const go=()=>render(i?n:"");document.startViewTransition&&!calm?document.startViewTransition(go):go()}});
render("");
$("x").onclick=()=>$("player").close();$("nx").onclick=()=>play((at+1)%shown.length);$("player").onclose=()=>$("pv").replaceChildren();
TESTIMONIALS.forEach(([a,n])=>el("p",{className:"quote",textContent:`${a} (${n})`},$("tst")));
if(!TESTIMONIALS.length)for(let i=0;i<2;i++)el("p",{className:"quote",textContent:"A client’s words about their project will appear here."},$("tst"));
$("bg").src=SITE.heroVideo||"assets/videos/hero.mp4";if(calm)$("bg").pause();
new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{if(on&&!calm){v.src||(v.src=v.dataset.src);v.play().catch(()=>{})}else v.pause()})).observe(document.querySelector(".lazy"));
const head=document.querySelector("header"),menu=o=>{head.classList.toggle("open",o);$("menu").ariaExpanded=String(o);$("menu").textContent=o?"Close":"Menu";paint()};
function paint(){const s=scrollY>40||head.classList.contains("open");head.classList.toggle("solid",s);const im=$("brand").querySelector("img");if(im)im.src=`assets/logo-light.png`;if(!calm&&scrollY<innerHeight)$("bg").style.translate=`0 ${scrollY*.25}px`}
addEventListener("scroll",()=>requestAnimationFrame(paint),{passive:true});$("menu").onclick=()=>menu(!head.classList.contains("open"));q("nav a").forEach(a=>a.onclick=()=>menu(false));
const spy=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&q("nav a").forEach(a=>a.classList.toggle("on",a.hash==="#"+e.target.id))),{rootMargin:"-45% 0px -50%"});q("section[id]").forEach(s=>spy.observe(s));paint();
const waURL=t=>`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
if(SITE.whatsapp)Object.assign($("wa"),{href:waURL("Hi SEN_FRAME, I'd like to ask about a project."),target:"_blank",rel:"noopener"});
Object.entries(SITE.social).forEach(([n,u])=>u&&el("a",{className:"btn",textContent:n,href:u,target:"_blank",rel:"noopener"},$("socials")));
if(SITE.email)el("a",{className:"btn",textContent:"Email",href:"mailto:"+SITE.email},$("socials"));
$("inquiry").onsubmit=e=>{
 e.preventDefault();
 const via=e.submitter?.value||"wa",f=new FormData(e.target);
 if(!f.getAll("Services").length){$("status").textContent="Choose at least one service, or Not Sure Yet.";return}
 const keys=[...new Set(f.keys())];
 const msg="New SEN_FRAME inquiry\n"+keys.map(k=>k+": "+f.getAll(k).join(", ")).join("\n");
 if(via==="wa"&&SITE.whatsapp){window.open(waURL(msg),"_blank");$("status").textContent="WhatsApp is opening. Press send there to finish."}
 else if(via==="mail"&&SITE.email){location.href=`mailto:${SITE.email}?subject=Project inquiry&body=${encodeURIComponent(msg)}`;$("status").textContent="Your email app is opening. Press send there to finish."}
 else $("status").textContent="This contact option isn’t set up yet. Please message @sen_frame on Instagram.";
};

/* promotion */
(()=>{const pre=location.search.includes("preview"),live=PROMO.active&&PROMO.discount&&(!PROMO.until||Date.now()<=Date.parse(PROMO.until+"T23:59:59+05:30"));
if(!live&&!pre)return;const s=$("offer");s.hidden=false;
const img=el("img",{src:PROMO.image,alt:PROMO.heading,onerror(){this.replaceWith(el("span",{textContent:"Poster coming soon"}))}},s.querySelector(".poster"));
Object.entries({ol:PROMO.label,oh:PROMO.heading,od:PROMO.description,ob:(PROMO.discount||"[DISCOUNT]")+"% OFF",ov:PROMO.validity,oc:PROMO.cta}).forEach(([k,v])=>$(k).textContent=v);
const link=PROMO.whatsappLink||(SITE.whatsapp?waURL("Hi SEN_FRAME, I'd like to claim your offer."):"");
Object.assign($("oc"),link?{href:link,target:"_blank",rel:"noopener"}:{href:"#contact"});
if(calm)return;const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();
s.querySelector(".poster").animate([{clipPath:"inset(0 100% 0 0)",translate:"-40px 0"},{clipPath:"inset(0)",translate:"0 0"}],{duration:1300,easing:"cubic-bezier(.2,.8,.2,1)"});
[...s.querySelector(".copy").children].forEach((c,i)=>c.animate([{opacity:0,translate:"0 30px",scale:c.id==="ob"?.6:1},{opacity:1,translate:"0 0",scale:1}],{duration:800,delay:250+i*110,fill:"backwards",easing:"cubic-bezier(.2,1.2,.3,1)"}))},{threshold:.2});o.observe(s)})();
/* progress bar, staggered motion, soft viewer close */
addEventListener("scroll",()=>$("bar").style.scale=`${scrollY/(document.body.scrollHeight-innerHeight)} 1`,{passive:true});
if(!calm){const st=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;st.unobserve(e.target);[...e.target.children].forEach((c,i)=>c.animate([{opacity:0,translate:e.target.matches(".why")?"40px 0":"0 36px"},{opacity:1,translate:"0 0"}],{duration:900,delay:i*120,fill:"backwards",easing:"cubic-bezier(.2,.8,.2,1)"}))}));q(".why,.steps,#ind article>div:not(.media),#contact>div").forEach(x=>st.observe(x));
const d=$("player"),shut=e=>{e.preventDefault();d.classList.add("closing");setTimeout(()=>{d.close();d.classList.remove("closing")},350)};$("x").onclick=shut;d.addEventListener("cancel",shut)}
/* footer social links */
Object.entries(SITE.social).forEach(([n,u])=>u&&el("a",{textContent:n,href:u,target:"_blank",rel:"noopener"},document.querySelector("footer")));
