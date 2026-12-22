import{c as G,X as I,a as j,P as S,M as E,K as z,T as N,R as V,A as W,G as X}from"./x-B7Cx2L8t.js";const J=[["line",{x1:"6",x2:"10",y1:"11",y2:"11"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"}]],k=[{id:"passy",title:"Pont de Bir-Hakeim",line:"6",color:"#8be377",ink:"#09171b",route:"line=6&station=Passy&progress=.39&view=exterior&light=dusk",focus:"72%"},{id:"arts",title:"Arts et Métiers",line:"11",color:"#754927",ink:"white",route:"line=11&station=Arts+et+M%C3%A9tiers&camera=3",focus:"67%"},{id:"cab",title:"Jaurès",line:"7bis",color:"#89e573",ink:"#06191d",route:"line=7bis&station=Jaur%C3%A8s&view=driver",focus:"65%"},{id:"chapelle",title:"La Chapelle",line:"2",color:"#135fda",ink:"white",route:"line=2&station=La+Chapelle&progress=.21&view=exterior&light=dusk",focus:"71%"},{id:"bir-hakeim",title:"La Seine",line:"6",color:"#8be377",ink:"#09171b",route:"line=6&station=Passy&view=exterior&camera=5&progress=.38&light=night",focus:"72%"}],h=e=>"./cinema/"+e+"?cut=3",o=(e,t=20,r=!1)=>G(e,{width:t,height:t,"stroke-width":r?1.5:1.85,"aria-hidden":"true",fill:r?"currentColor":"none"}).outerHTML,T=e=>`<button type="button" class="round close" aria-label="Close ${e}">${o(I,22)}</button>`,$=`<a class="action start" href="./?play">${o(J,23)}Play now</a>`,K=`<svg viewBox="0 0 44 44" class="clock" aria-hidden="true">
  <circle cx="22" cy="22" r="21" fill="currentColor" />
  <g stroke="#121b24">${Array.from({length:12},(e,t)=>`<path d="M22 3v${t%3?2.6:4.2}" stroke-width="1.8" transform="rotate(${t*30} 22 22)"/>`).join("")}
  <path data-hour d="M22 24V12" stroke-width="3.4"/><path data-minute d="M22 24V7" stroke-width="2.2"/></g>
  <path data-second d="M22 27V4.5" stroke="#ed392d" stroke-width="1.5"/><circle cx="22" cy="22" r="1.6" fill="#ed392d"/>
</svg>`;document.documentElement.classList.add("landing");document.body.insertAdjacentHTML("beforeend",`
  <main class="cover">
    <div class="scenes" aria-hidden="true"></div>
    <header>
      <img class="symbol" src="./m.svg" width="54" height="54" alt="Métro">
      <nav aria-label="Explore">
        <a href="./?view=map" aria-label="Network map">${o(E)}<span>Network map</span></a>
        <button id="guide" aria-label="How to play">${o(z,21)}<span>How to play</span></button>
      </nav>
      <div class="paris-time" aria-label="Local time in Paris">${K}<span>Paris</span><time></time></div>
    </header>
    <section class="introduction" aria-labelledby="title">
      <div class="genre"><i></i>Train simulator</div>
      <h1 id="title">Métro Paris</h1>
      <p>Take the controls or ride as a passenger across all 16 lines of the Paris Métro.</p>
      <div class="actions">
        ${$}
        <button id="watch" class="action" aria-label="Watch trailer, 53 seconds">${o(S,17,!0)}Watch trailer<span>0:53</span></button>
      </div>
    </section>
    <footer>
      <div class="reel" role="group" aria-label="Preview scenes">
        <div class="previews">${k.map(e=>`<button aria-label="Preview ${e.title}" title="${e.title}" class="frame" aria-pressed="false">
          <img src="${h(e.id+"-small.webp")}" alt="" width="320" height="192"><i></i>
        </button>`).join("")}</div>
        <button id="motion" class="round"></button>
      </div>
      <a id="visit"><span class="roundel"></span><span class="place"></span>${o(N,18)}</a>
    </footer>
  </main>
  <dialog id="theatre" aria-label="Métro Paris trailer">
    <div class="film-caption"><strong>Métro Paris</strong><span>Trailer</span>${T("trailer")}</div>
    <div class="screen">
      <video id="film" controls playsinline preload="none" aria-label="Métro Paris, trailer in French">
        <track label="English" kind="captions" srclang="en" src="${h("en.vtt")}">
        <track label="Français" kind="captions" srclang="fr" src="${h("fr.vtt")}">
      </video>
      <div class="encore" hidden>
        ${$}
        <button id="again" class="action">${o(V,18)}Replay</button>
      </div>
    </div>
    <p class="failure" hidden>Can't play the trailer. <a href="${h("metro-paris.mp4")}">Open the MP4</a></p>
  </dialog>
  <dialog id="instructions" aria-labelledby="help-title">
    <div class="help-head"><h2 id="help-title">How to play</h2>${T("instructions")}</div>
    <section><h3>${o(E)}Choose a station</h3>
      <p>Start at Trocadéro or open the <a href="./?view=map">network map</a> to pick a line, station or train. Drag to look around and pinch or scroll to zoom.</p>
    </section>
    <section><h3>${o(W)}Ride as a passenger</h3>
      <p>Select <b>Ride as passenger</b> on the platform. Try the camera menu for a window seat or an outside view. Turn on sound for the station announcements.</p>
    </section>
    <section><h3>${o(X)}Drive the train</h3>
      <p>Select <b>Drive train</b> and close the doors. After the buzzer, push the lever forward to accelerate and pull back to brake. Open the doors at the next stop.</p>
    </section>
    <div class="shortcuts">
      <span><kbd>W</kbd><kbd>S</kbd>Power / brake</span><span><kbd>E</kbd>Doors</span><span><kbd>C</kbd>Camera</span><span><kbd>M</kbd>Map</span>
    </div>
    ${$}
  </dialog>
`);const i=e=>document.querySelector(e),O=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Paris",hourCycle:"h23",hour:"2-digit",minute:"2-digit",second:"2-digit"}),Y=["hour","minute","second"].map(e=>document.querySelector("[data-"+e+"]")),Z=i("time");function D(){const e=O.format(new Date),[t,r,d]=e.split(":").map(Number),a=[30*t+.5*r,6*r+.1*d,6*d];Y.forEach((p,n)=>p.setAttribute("transform",`rotate(${a[n]} 22 22)`)),Z.textContent=e}D();setInterval(D,1e3);const L=i(".scenes"),M=[...document.querySelectorAll(".frame")],v=i("#visit"),g=i("#motion"),u=i("#theatre"),l=i("#film"),b=i("#instructions"),P=matchMedia("(prefers-reduced-motion: reduce)"),H=navigator.connection?.saveData;let m=!P.matches&&!H,y=-1,s,A=!1;function x(){const e=m?"Pause previews":"Play previews";g.title=e,g.setAttribute("aria-label",e),g.innerHTML=o(m?j:S,17,!0)}function F(){return!m||document.hidden||A||u.open||b.open}function c(){if(x(),F()){s.pause();return}const e=s;e.hasAttribute("src")||(e.src=h(k[y].id+".mp4")),e.play().catch(t=>{s!==e||t.name==="AbortError"||(m=!1,x())})}function C(e){if(e===y){s.readyState&&(s.currentTime=0);return}const t=k[e],r=s;r?.pause(),y=e,M.forEach((n,f)=>{n.setAttribute("aria-pressed",String(f===e)),n.style.removeProperty("--percent")}),v.href="./?"+t.route,v.title="Explore "+t.title+" in the simulator",v.setAttribute("aria-label",v.title),i(".place").textContent=t.title;const d=i(".roundel");d.style.backgroundColor=t.color,d.style.color=t.ink,d.innerHTML=t.line.replace("bis","<small>bis</small>");const a=s=document.createElement("video");a.playsInline=!0,a.defaultMuted=a.muted=!0,a.poster=h(t.id+".webp"),a.style.setProperty("--focus",t.focus),a.setAttribute("tabindex","-1");const p=()=>{if(s!==a||a.classList.contains("shown"))return;a.classList.add("shown");const n=[...L.querySelectorAll("video:not(:last-child)")];setTimeout(()=>n.forEach(f=>{f.remove(),f.removeAttribute("src"),f.load()}),650)};if(L.append(a),!r)p();else{const n=new Image;n.onload=n.onerror=p,n.src=a.poster,a.addEventListener("loadeddata",p,{once:!0})}a.ontimeupdate=()=>{a===s&&a.duration&&M[e].style.setProperty("--percent",100*a.currentTime/a.duration+"%")},a.onended=()=>{a===s&&!F()&&C((y+1)%k.length)},c()}M.forEach((e,t)=>e.addEventListener("click",()=>C(t)));g.onclick=()=>{m=!m,c()};P.onchange=()=>{m=!P.matches&&!H,c()};document.addEventListener("visibilitychange",c);window.addEventListener("pagehide",()=>{A=!0,l.pause(),c()});window.addEventListener("pageshow",()=>{A=!1,c()});function R(){i(".encore").hidden=!0,l.currentTime=0,l.play().catch(()=>{})}function q(){u.open||(b.open&&b.close(),u.showModal(),c(),l.hasAttribute("src")||(l.src=h("metro-paris.mp4")),R())}l.onended=()=>{u.open&&(i(".encore").hidden=!1,i(".encore a").focus({preventScroll:!0}))};l.onplay=()=>{i(".encore").hidden=!0};i("#again").onclick=()=>{R(),l.focus({preventScroll:!0})};l.onerror=()=>{i(".failure").hidden=!1};i("#watch").onclick=()=>{location.hash!=="#trailer"&&history.pushState({film:!0},"","#trailer"),q()};i("#guide").onclick=()=>{b.showModal(),c()};function w(e){e.close(),e===u&&(l.pause(),location.hash==="#trailer"&&(history.state?.film?history.back():history.replaceState(null,"",location.pathname+location.search))),c()}for(const e of[u,b])e.querySelector(".close").onclick=()=>w(e),e.oncancel=t=>{t.preventDefault(),w(e)},e.onclick=t=>{if(t.target===e){const{x:r,y:d,right:a,bottom:p}=e.getBoundingClientRect();(t.clientX<r||t.clientX>a||t.clientY<d||t.clientY>p)&&w(e)}};function B(){location.hash==="#trailer"?q():u.open&&w(u)}window.addEventListener("hashchange",B);C(0);B();
