// меню на телефоні
{const d=document,b=d.body,bur=d.querySelector('.bur'),set=o=>{b.classList.toggle('open',o);bur.setAttribute('aria-expanded',o)};
bur.onclick=()=>set(!b.classList.contains('open'));addEventListener('keydown',e=>e.key==='Escape'&&set(false));
// поява блоків
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let wait=[];
if(!calm)wait=[...d.querySelectorAll('.rv')].filter(e=>e.getBoundingClientRect().top>innerHeight);wait.forEach(e=>e.classList.add('off'));
const up=d.querySelector('.up');let q=0;const go=()=>{q=0;wait=wait.filter(e=>{if(e.getBoundingClientRect().top>innerHeight*.94)return true;e.classList.remove('off')});up.classList.toggle('on',scrollY>600)};
addEventListener('scroll',()=>{if(!q){q=1;requestAnimationFrame(go)}},{passive:true});addEventListener('resize',go);go();
// відео
d.querySelectorAll('video').forEach(v=>{v.muted=true;if(calm){v.pause();v.removeAttribute('autoplay')}else v.play().catch(()=>{})});
// форма: сервіс прийому листів ще не підключений
const f=d.querySelector('form');f.onsubmit=e=>{e.preventDefault();f.querySelector('.msg').innerHTML='Форма ще не підключена, повідомлення не надіслано. Напиши, будь ласка, у <a href="https://t.me/gotobi_group" target="_blank" rel="noopener">Telegram</a> або <a href="https://www.instagram.com/kateryna__shevtsova" target="_blank" rel="noopener">Instagram</a>.'};}
