(() => {
  if (!document.querySelector('.hero .arc') || !document.querySelector('.hero .switch') || !document.querySelector('.row')) return;
const shots=[...document.querySelectorAll('.arc img')],btns=document.querySelectorAll('.switch button');
const spread=()=>innerWidth<700?11:13;
let pos=-1;
const row=document.querySelector('.row'),strip=document.createElement('div');
strip.className='strip';strip.append(...row.children);row.append(strip);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 [...strip.children].forEach(el=>{const c=el.cloneNode();c.alt='';strip.append(c)});
 row.classList.add('auto');
 row.onclick=()=>row.classList.toggle('paused');
}
const state={p:-1};
const dock=document.querySelector('.dock'),hero=document.querySelector('.hero'),end=document.querySelector('.end');
const toggleDock=()=>dock.classList.toggle('show',hero.getBoundingClientRect().bottom<0&&end.getBoundingClientRect().top>innerHeight);
addEventListener('scroll',toggleDock,{passive:true});
function draw(){shots.forEach((el,i)=>{el.style.transform=`rotate(${(i-3-state.p)*spread()}deg)`;el.style.zIndex=10-Math.round(Math.abs(i-3-state.p))})}
draw();addEventListener('resize',draw);
btns.forEach((b,i)=>b.onclick=()=>{btns.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));document.body.classList.toggle('cinema-on',i===1);
 const p=i?1.5:-1; window.gsap?gsap.to(state,{p,duration:1,ease:'power3.inOut',onUpdate:draw}):(state.p=p,draw())});
if(window.gsap&&window.ScrollTrigger&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
 gsap.from('h1',{y:80,opacity:0,duration:1,ease:'power4.out'});
 gsap.from('.arc',{y:240,duration:1.3,ease:'power4.out'});
 const cards=gsap.utils.toArray('.card');
 if(innerWidth>700)cards.slice(0,-1).forEach((c,i)=>gsap.to(c,{scale:.9,ease:'none',scrollTrigger:{trigger:cards[i+1],start:'top bottom',end:'top 8%',scrub:true}}));
 gsap.utils.toArray('.col').forEach((c,i)=>gsap.fromTo(c,{yPercent:i%2?-40:0},{yPercent:i%2?0:-40,ease:'none',scrollTrigger:{trigger:'.wall',start:'top bottom',end:'bottom top',scrub:1}}));
 addEventListener('load',()=>ScrollTrigger.refresh());
}

const bar=document.querySelector('.bar');
const progress=()=>bar.style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`;
addEventListener('scroll',progress,{passive:true});
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{
  if(d.open)document.querySelectorAll('details').forEach(o=>o!==d&&(o.open=false));
  window.ScrollTrigger&&ScrollTrigger.refresh();
}));
if(window.gsap&&window.ScrollTrigger&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  gsap.utils.toArray('.info h2,.grid li,.facts div').forEach(el=>
    gsap.from(el,{y:50,opacity:0,duration:.8,ease:'power3.out',clearProps:'all',scrollTrigger:{trigger:el,start:'top 92%',once:true}}));
}

})();

(() => {
  "use strict";
  // Every download link also has a verified static destination for no-JS,
  // offline previews, or a temporarily unavailable/rate-limited GitHub API.
  const repo = "MEDELBOU3/SM-music-movie-android-app";
  const pathPrefix = "/" + repo + "/releases/download/";
  const fallbackVersion = [1, 1, 0];
  const stableTag = /^v?(\d+)\.(\d+)\.(\d+)$/;
  const compare = parts => {
    for (let i = 0; i < fallbackVersion.length; i++) {
      if (parts[i] !== fallbackVersion[i]) return parts[i] - fallbackVersion[i];
    }
    return 0;
  };
  const update = release => {
    if (!release || release.draft || release.prerelease) return;
    const version = stableTag.exec(release.tag_name);
    if (!version || compare(version.slice(1).map(Number)) < 0 || !Array.isArray(release.assets)) return;
    const known = release.assets.filter(asset => asset &&
      asset.state === "uploaded" && Number.isSafeInteger(asset.size) && asset.size > 0 &&
      typeof asset.name === "string" && /^[A-Za-z0-9._-]+\.apk$/i.test(asset.name) &&
      !/(?:^|[-_.])(?:debug|unsigned)(?:[-_.]|$)/i.test(asset.name) &&
      typeof asset.browser_download_url === "string")
      .map(asset => {
        try {
          const url = new URL(asset.browser_download_url);
          const expectedPath = pathPrefix + encodeURIComponent(release.tag_name) + "/" + encodeURIComponent(asset.name);
          return url.origin === "https://github.com" && !url.username && !url.password &&
            url.pathname === expectedPath && !url.search && !url.hash ? { asset, url } : null;
        } catch { return null; }
      }).filter(Boolean);
    const standard = known.find(entry => entry.asset.name.toLowerCase() === ("SM-HUB-" + release.tag_name + ".apk").toLowerCase());
    const entry = standard || (known.length === 1 && /^sm[-_. ]?hub/i.test(known[0].asset.name) ? known[0] : null);
    if (!entry) return;
    document.querySelectorAll("[data-download]").forEach(link => { link.href = entry.url.href; });
    document.querySelectorAll("[data-version]").forEach(label => { label.textContent = "v" + version.slice(1).join("."); });
    document.querySelectorAll("[data-size]").forEach(label => { label.textContent = (entry.asset.size / 1e6).toFixed(1) + " MB"; });
  };
  if (document.querySelector("[data-download]") && location.protocol === "https:" && typeof fetch === "function") {
    fetch("https://api.github.com/repos/" + repo + "/releases/latest", {
      credentials: "omit",
      headers: { Accept: "application/vnd.github+json" }
    }).then(response => response.ok ? response.json() : null).then(update).catch(() => {});
  }
})();
