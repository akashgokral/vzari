const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
document.querySelector("#year").textContent=new Date().getFullYear();
menuButton?.addEventListener("click",()=>{
  const open=menuButton.getAttribute("aria-expanded")==="true";
  menuButton.setAttribute("aria-expanded",String(!open));
  menuButton.setAttribute("aria-label",open?"Open navigation":"Close navigation");
  nav?.classList.toggle("is-open",!open);
});
nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("is-open");
  menuButton?.setAttribute("aria-expanded","false");
  menuButton?.setAttribute("aria-label","Open navigation");
}));
document.querySelectorAll(".faq-list details").forEach(item=>{
  item.addEventListener("toggle",()=>{
    if(item.open) document.querySelectorAll(".faq-list details").forEach(other=>{if(other!==item)other.open=false;});
  });
});

/* Lightweight scroll reveals; no library or network dependency. */
(()=>{
 const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const targets=document.querySelectorAll("main section:not(.hero),.trust-strip,.category-card,.step,.faq-list details,.detail-section,.page-intro,.page-hero,.page-cta,.journal-card,.contact-panel");
 if(reduced||!("IntersectionObserver" in window)){targets.forEach(el=>el.classList.add("is-visible"));return;}
 targets.forEach((el,index)=>{
   if(el.classList.contains("reveal"))return;
   el.classList.add("reveal");
   if(el.matches(".category-card,.step,.journal-card"))el.style.setProperty("--reveal-delay",(index%5)*75+"ms");
   if(el.matches(".category-card,.journal-card"))el.classList.add("reveal-scale");
 });
 const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
     if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}
   });
 },{threshold:.12,rootMargin:"0px 0px -45px 0px"});
 targets.forEach(el=>observer.observe(el));
})();


/* Google review carousel: loops automatically, pauses for interaction, and respects reduced motion. */
(()=> {
 const carousel=document.querySelector("[data-review-carousel]");
 if(!carousel)return;
 const slides=[...carousel.querySelectorAll("[data-review-slide]")];
 const dots=[...carousel.querySelectorAll("[data-review-dot]")];
 const previous=carousel.querySelector("[data-review-prev]");
 const next=carousel.querySelector("[data-review-next]");
 if(slides.length<2)return;
 const reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??false;
 let index=Math.max(0,slides.findIndex(slide=>slide.classList.contains("is-active")));
 let timer=null;
 let paused=reduced;
 const show=(nextIndex)=>{
   index=(nextIndex+slides.length)%slides.length;
   slides.forEach((slide,i)=>{
     const active=i===index;
     slide.classList.toggle("is-active",active);
     slide.setAttribute("aria-hidden",String(!active));
     if(active)slide.removeAttribute("inert");else slide.setAttribute("inert","");
   });
   dots.forEach((dot,i)=>{
     const active=i===index;
     dot.classList.toggle("is-active",active);
     if(active)dot.setAttribute("aria-current","true");else dot.removeAttribute("aria-current");
   });
 };
 const stop=()=>{if(timer!==null){window.clearInterval(timer);timer=null;}};
 const start=()=>{
   stop();
   if(paused||document.hidden)return;
   timer=window.setInterval(()=>show(index+1),6000);
 };
 const pause=()=>{paused=true;stop();};
 const resume=()=>{if(reduced)return;paused=false;start();};
 previous?.addEventListener("click",()=>{show(index-1);start();});
 next?.addEventListener("click",()=>{show(index+1);start();});
 dots.forEach((dot,i)=>dot.addEventListener("click",()=>{show(i);start();}));
 carousel.addEventListener("mouseenter",pause);
 carousel.addEventListener("mouseleave",resume);
 carousel.addEventListener("focusin",pause);
 carousel.addEventListener("focusout",event=>{if(!carousel.contains(event.relatedTarget))resume();});
 document.addEventListener("visibilitychange",start);
 show(index);
 start();
})();
