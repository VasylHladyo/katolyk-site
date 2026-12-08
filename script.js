const artworks=[{file:'blue',name:'Blue current'},{file:'silver',name:'Silver matter'},{file:'portrait',name:'Red silence'},{file:'eye',name:'Inner vision'}];
const orbit=document.querySelector('.orbit'),dots=document.querySelector('.dots'),shirt=document.querySelector('#shirt-print');let current=0,position=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,timer,swap;
// Repeat the four prints across twelve gallery positions.
const cards = Array.from({ length: 12 }, (_, i) => {
  const artwork = artworks[i % artworks.length];
  const button = document.createElement('button');
  const image = document.createElement('img');
  button.className = 'print';
  button.tabIndex = -1;
  button.setAttribute('aria-label', `Show ${artwork.name}`);
  image.src = `${artwork.file}.jpg`;
  image.alt = '';
  button.append(image);
  button.addEventListener('click', () => go(i % artworks.length - current));
  orbit.append(button);
  return button;
});
artworks.forEach((art,i)=>{const dot=document.createElement('button');dot.setAttribute('aria-label',`Show ${art.name}`);dot.addEventListener('click',()=>go(i-current));dots.append(dot);const card=document.createElement('button');card.className='art-card';card.innerHTML=`<img src="${art.file}.jpg" alt="${art.name}" loading="lazy"><span>${art.name}<i>0${i+1}</i></span>`;card.addEventListener('click',()=>{go(i-current);document.querySelector('#gallery').scrollIntoView({behavior:'smooth'});});document.querySelector('.art-grid').append(card);});
function render() {
  cards.forEach((card, i) => {
    const angle = (i - position) * Math.PI / 6;
    const side = Math.sin(angle);
    const depth = Math.cos(angle);
    const x = Math.sign(side) * Math.pow(Math.abs(side), .72) * 420;
    const y = depth >= 0 ? 30 - depth * 18 : -15 + depth * 35;
    const size = depth >= 0 ? .78 + depth * .31 : .56;
    card.style.transform = `translate(${x}%, ${y}%) scale(${size}) rotateY(${-side * 54}deg)`;
    card.style.opacity = Math.abs(side) < .12 ? '0' : depth >= 0 ? '1' : '.24';
    card.style.filter = depth < 0 ? 'blur(3px)' : '';
    card.style.pointerEvents = depth >= 0 && Math.abs(side) >= .12 ? 'auto' : 'none';
    card.style.zIndex = depth >= 0 ? '2' : '1';
  });
  Array.from(dots.children).forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === current)));
  document.querySelector('#counter').textContent = `0${current + 1} / 04`;
}
function go(delta){clearTimeout(swap);position+=delta;current=((current+delta)%4+4)%4;shirt.style.opacity='0';swap=setTimeout(()=>{shirt.src=`${artworks[current].file}.jpg`;shirt.alt=artworks[current].name+' on T-shirt';shirt.style.opacity='1';},200);render();restart();}
function restart(){clearInterval(timer);if(!paused&&!document.hidden)timer=setInterval(()=>go(1),5000);}
const pause=document.querySelector('#pause');function setPause(){pause.textContent=paused?'▷':'●';pause.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');}pause.addEventListener('click',()=>{paused=!paused;setPause();restart();});document.querySelector('#prev').addEventListener('click',()=>go(-1));document.querySelector('#next').addEventListener('click',()=>go(1));document.addEventListener('visibilitychange',restart);document.addEventListener('keydown',e=>{if(document.querySelector('dialog').open)return;if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1);});let startX;const hero=document.querySelector('.hero');hero.addEventListener('touchstart',e=>startX=e.changedTouches[0].clientX,{passive:true});hero.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>45)go(d<0?1:-1);},{passive:true});
const content={about:['You are the gallery.','KATOLYK explores the space between clothing and contemporary art. This is an interactive design concept: choose a print and see it on the canvas.'],journal:['Notes from the gallery','Collection 01 brings together blue textile textures, sculptural silver, expressive portraiture, and the inner eye.'],search:['Explore the collection','All four prints are shown below. Close this window and select Collection to explore each artwork.'],account:['Your gallery','This design preview does not include customer accounts.'],cart:['Your cart is empty','This is a gallery and slider concept. Checkout is not connected.'],instagram:['Stay in the frame','An Instagram profile has not been connected to this preview.'],terms:['Preview information','This is a demonstration website with generated artwork. Purchasing and customer services are not active.']};const dialog=document.querySelector('#details');document.querySelectorAll('[data-info]').forEach(b=>b.addEventListener('click',()=>{const key=b.dataset.info;document.querySelector('#dialog-label').textContent='KATOLYK / '+key.toUpperCase();document.querySelector('#dialog-title').textContent=content[key][0];document.querySelector('#dialog-copy').textContent=content[key][1];dialog.showModal();}));document.querySelector('#close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});render();setPause();restart();
