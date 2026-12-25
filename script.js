// Tryb jasny i ciemny: najpierw ustawienie systemu, potem wybór osoby
const root=document.documentElement,tryb=document.getElementById('tryb'),sys=matchMedia('(prefers-color-scheme:dark)');
const saved=()=>{try{return localStorage.getItem('tryb')}catch{return null}};
const theme=t=>{root.dataset.theme=t;const k=t==='dark';
  tryb.setAttribute('aria-label',k?tryb.dataset.jasny:tryb.dataset.ciemny);tryb.title=tryb.getAttribute('aria-label');
  document.querySelector('meta[name=theme-color]').content=k?'#0C1A2C':'#ffffff'};
theme(root.dataset.theme||'light');
tryb.addEventListener('click',()=>{const t=root.dataset.theme==='dark'?'light':'dark';theme(t);try{localStorage.setItem('tryb',t)}catch{}});
sys.addEventListener('change',()=>{if(!saved())theme(sys.matches?'dark':'light')});

// Zmiana języka zostawia czytelnika w tej samej sekcji
document.getElementById('jezyk').addEventListener('click',e=>{
  const s=[...document.querySelectorAll('section[id],footer[id]')].filter(x=>x.getBoundingClientRect().top<innerHeight/2).pop();
  if(s)e.currentTarget.hash=s.id;
});
const box=document.getElementById('cmp'),r=document.getElementById('suwak');
const set=v=>{v=Math.max(0,Math.min(100,v));r.value=v;box.style.setProperty('--x',v+'%')};
r.addEventListener('input',()=>set(+r.value));
const drag=e=>{const b=box.getBoundingClientRect();set((e.clientX-b.left)/b.width*100)};
box.addEventListener('pointerdown',drag);
box.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.buttons)drag(e)});
box.addEventListener('dragstart',e=>e.preventDefault());
const d=document.getElementById('lupa'),big=d.querySelector('img');
document.querySelectorAll('.z').forEach(b=>b.addEventListener('click',()=>{const i=b.querySelector('img');big.src=i.src;big.alt=i.alt;d.showModal();d.scrollTo(0,0)}));
d.querySelector('button').addEventListener('click',()=>d.close());
d.addEventListener('click',e=>{if(e.target===d)d.close()});
