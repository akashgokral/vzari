const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
const year=document.querySelector("#year");
if(year) year.textContent=new Date().getFullYear();
menuButton?.addEventListener("click",()=>{
 const open=menuButton.getAttribute("aria-expanded")==="true";
 menuButton.setAttribute("aria-expanded",String(!open));
 menuButton.setAttribute("aria-label",open?"Open navigation":"Close navigation");
 nav?.classList.toggle("is-open",!open);
});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
 nav.classList.remove("is-open");
 menuButton?.setAttribute("aria-expanded","false");
 menuButton?.setAttribute("aria-label","Open navigation");
}));
document.querySelectorAll(".faq-list details").forEach(item=>item.addEventListener("toggle",()=>{
 if(item.open) document.querySelectorAll(".faq-list details").forEach(other=>{if(other!==item)other.open=false;});
}));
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
