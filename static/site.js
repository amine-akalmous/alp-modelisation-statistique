/* ALP — comportements communs à toutes les pages */
(function(){
  /* Lecture d'une variable CSS (utilisée par les graphiques) */
  window.cssv=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();

  /* Logo : histogramme en points, aux couleurs de la palette */
  function logoSVG(){
    const cols=[1,2,4,6,7,6,4,2,1],p=3.8,h=7*p;let s="";
    cols.forEach((c,i)=>{for(let j=0;j<c;j++){s+=`<circle cx="${(p/2+i*p).toFixed(1)}" cy="${(h-p/2-j*p).toFixed(1)}" r="1.5" style="--i:${i};fill:${j===c-1?(i<4?"var(--a1)":i>4?"var(--a2)":"var(--a1)"):"var(--ink)"}"/>`}});
    return`<svg viewBox="0 0 ${(9*p).toFixed(1)} ${h.toFixed(1)}" height="30" aria-hidden="true" style="display:block">${s}</svg>`;
  }

  document.addEventListener("DOMContentLoaded",()=>{
    document.querySelectorAll(".logo-mark").forEach(e=>e.innerHTML=logoSVG());

    /* Barre de progression + en-tête */
    const bar=document.createElement("div");bar.id="progress";document.body.prepend(bar);
    const hd=document.querySelector("header");
    const onScroll=()=>{const h=document.documentElement,max=h.scrollHeight-h.clientHeight;bar.style.width=(max>0?h.scrollTop/max*100:0)+"%";if(hd)hd.classList.toggle("scrolled",h.scrollTop>8)};
    addEventListener("scroll",onScroll,{passive:true});onScroll();

    /* Apparition au défilement */
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -40px 0px"});
    document.querySelectorAll(".reveal,.journey").forEach(el=>io.observe(el));
    window.observeReveal=el=>io.observe(el);

    /* Compteurs : les chiffres [data-count] défilent jusqu'à leur valeur */
    const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
    const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);
      const el=e.target,to=+el.dataset.count,from=+(el.dataset.from||0),t0=performance.now(),dur=1100;
      if(still){el.textContent=to;return}
      (function step(t){const k=Math.min(1,(t-t0)/dur),v=from+(to-from)*(1-(1-k)**3);el.textContent=Math.round(v);if(k<1)requestAnimationFrame(step)})(t0);
    }),{threshold:.6});
    document.querySelectorAll("[data-count]").forEach(el=>co.observe(el));

    /* Agrandissement des photos [data-zoom] */
    const lb=document.createElement("div");lb.className="lightbox";lb.innerHTML="<img alt=''>";document.body.appendChild(lb);
    document.addEventListener("click",e=>{const im=e.target.closest("img[data-zoom]");if(im){lb.firstChild.src=im.src;lb.firstChild.alt=im.alt;lb.classList.add("show")}});
    lb.addEventListener("click",()=>lb.classList.remove("show"));
    addEventListener("keydown",e=>{if(e.key==="Escape")lb.classList.remove("show")});
  });
})();
