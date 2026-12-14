const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav'),form=document.querySelector('#quote form');
menu?.addEventListener('click',()=>{const open=nav?.classList.toggle('open');menu.setAttribute('aria-expanded',String(!!open))});
document.querySelectorAll('.main-nav a').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));
document.querySelectorAll('[data-quote]').forEach(button=>button.addEventListener('click',()=>{nav?.classList.remove('open');const service=button.dataset.service,select=form?.elements.namedItem('service');if(service&&select)select.value=service;document.querySelector('#quote')?.scrollIntoView({behavior:'smooth'});}));
form?.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;form.querySelector('[data-enquiry-status]').textContent='Preview only: your enquiry has not been sent.'});
document.querySelectorAll('.appolo-expand-review').forEach(button=>button.addEventListener('click',()=>{const expanded=button.closest('.reference-review-card').classList.toggle('expanded');button.setAttribute('aria-expanded',String(expanded));button.textContent=expanded?'Show less ↑':'Read full review ↓'}));
const film=document.querySelector('.flow-area-film video'),filmPlay=document.querySelector('.appolo-video-play');
filmPlay?.addEventListener('click',()=>film?.play().catch(()=>{filmPlay.hidden=false}));
film?.addEventListener('playing',()=>{filmPlay.hidden=true});film?.addEventListener('pause',()=>{filmPlay.hidden=false});
if(film&&!film.paused)filmPlay.hidden=true;
const reviewTrack=document.querySelector('.appolo-review-grid'),reviewPosition=document.querySelector('.appolo-review-position');
function moveReview(direction){if(!reviewTrack)return;const first=reviewTrack.querySelector('.reference-review-card');const gap=parseFloat(getComputedStyle(reviewTrack).columnGap)||0;reviewTrack.scrollBy({left:direction*(first.getBoundingClientRect().width+gap),behavior:'smooth'});}
document.querySelector('.appolo-review-prev')?.addEventListener('click',()=>moveReview(-1));document.querySelector('.appolo-review-next')?.addEventListener('click',()=>moveReview(1));
reviewTrack?.addEventListener('scroll',()=>{const first=reviewTrack.querySelector('.reference-review-card');const gap=parseFloat(getComputedStyle(reviewTrack).columnGap)||0;const current=Math.min(reviewTrack.children.length,Math.max(1,Math.round(reviewTrack.scrollLeft/(first.getBoundingClientRect().width+gap))+1));reviewPosition.textContent=`Review ${current} of ${reviewTrack.children.length}`;},{passive:true});
