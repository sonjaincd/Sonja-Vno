const panel = document.querySelector('#sonja_bg');
const home = new URL(panel.dataset.home, location.origin);
const list = document.querySelector('.main-post-list');
function syncCover() {
  if (!list || !panel) return;
  const open = location.hash === '#blog' || location.pathname.replace(/index\.html$/, '') !== home.pathname;
  document.querySelector(".navigation-wrapper")?.classList.remove("visible");
  list.classList.toggle('hidden', !open);
  panel.classList.toggle('panel-cover--collapsed', open);
}
if (list) {
  syncCover();
  window.addEventListener('hashchange',syncCover);
}
document.querySelector('.btn-mobile-menu__icon')?.addEventListener('click',()=>{
  document.querySelector('.navigation-wrapper')?.classList.toggle('visible');
});
async function cover() {
  const lib = panel.dataset.library;
  if (!lib) return;
  const items = (await (await fetch(new URL('js/'+encodeURIComponent(lib)+'.json', home))).json()).images;
  if (!items.length) return;
  const key = 'cover:'+home.pathname+':'+lib;
  let n = Math.floor(Math.random()*items.length);
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && saved.until>Date.now() && items[saved.n]) n=saved.n;
    else localStorage.setItem(key, JSON.stringify({n,until:Date.now()+3600000}));
  } catch {}
  const pic=items[n], img=new Image();
  img.referrerPolicy='no-referrer';
  img.src=new URL(pic.url.replace(/^\/(?!\/)/, ''), home).href;
  await img.decode();
  panel.style.backgroundImage='url('+JSON.stringify(img.src)+')';
  document.getElementById('sonja_title').textContent=pic.title || '';
  document.getElementById('sonja_station').textContent=pic.wp || '';
}
cover().catch(()=>{});