const artworks=[{file:'blue',name:'Blue current'},{file:'silver',name:'Silver matter'},{file:'portrait',name:'Red silence'},{file:'eye',name:'Inner vision'},{file:'violet',name:'Violet threads'}];
const orbit=document.querySelector('.orbit'),dots=document.querySelector('.dots'),shirt=document.querySelector('#shirt-print');let current=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,timer;
const cards = artworks.map((artwork, i) => {
  const button = document.createElement('button');
  const image = document.createElement('img');
  button.type = 'button';
  button.className = 'print';
  button.setAttribute('aria-label', `Show ${artwork.name}`);
  image.src = `${artwork.file}.jpg`;
  image.alt = '';
  button.append(image);
  button.addEventListener('click', () => go(i - current));
  orbit.append(button);
  return button;
});
const shirtColors = [
  { id: 'white', label: 'White', swatch: '#f4f2f0' },
  { id: 'graphite', label: 'Graphite', swatch: '#29282b' },
  { id: 'gray', label: 'Gray', swatch: '#929093' },
];
const scene = document.querySelector('.scene');

shirtColors.forEach(({ id, label, swatch }) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', `${label} T-shirt`);
  button.setAttribute('aria-pressed', String(id === 'white'));
  button.style.setProperty('--swatch', swatch);
  button.addEventListener('click', () => {
    scene.dataset.shirtColor = id;
    [...dots.children].forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
  });
  dots.append(button);
});

artworks.forEach((art, i) => {
  const card = document.createElement('button');
  card.className = 'art-card';
  card.innerHTML = `<img src="${art.file}.jpg" alt="${art.name}" loading="lazy"><span>${art.name}<i>0${i+1}</i></span>`;
  card.addEventListener('click', () => {
    go(i - current);
    document.querySelector('.frame').scrollIntoView({ behavior: 'smooth' });
  });
  document.querySelector('.art-grid').append(card);
});
const slots = [
  { x: '0cqw', y: '12%', scale: '.9', tilt: 0 },
  { x: '23cqw', y: '0%', scale: '1', tilt: -12 },
  { x: '36cqw', y: '-28%', scale: '.72', tilt: -28 },
  { x: '-36cqw', y: '-28%', scale: '.72', tilt: 28 },
  { x: '-23cqw', y: '0%', scale: '1', tilt: 12 },
];

function render() {
  cards.forEach((card, i) => {
    const offset = (i - current + artworks.length) % artworks.length;
    const { x, y, scale, tilt } = slots[offset];
    const active = offset === 0;
    const outer = offset === 2 || offset === 3;

    card.style.transform = `translate(${x}, ${y}) scale(${scale}) rotateY(${tilt}deg)`;
    card.style.opacity = active ? '0' : outer ? '.68' : '1';
    card.style.pointerEvents = active ? 'none' : 'auto';
    card.style.zIndex = outer ? '1' : '2';
    card.tabIndex = active ? -1 : 0;
    card.setAttribute('aria-hidden', String(active));
  });

  const artwork = artworks[current];
  shirt.src = `${artwork.file}.jpg`;
  shirt.alt = `${artwork.name} on T-shirt`;
  document.querySelector('#counter').textContent =
    `${String(current + 1).padStart(2, '0')} / ${String(artworks.length).padStart(2, '0')}`;
}

function go(delta) {
  current = (current + delta + artworks.length) % artworks.length;
  render();
  restart();
}
function restart(){clearInterval(timer);if(!paused&&!document.hidden)timer=setInterval(()=>go(1),5000);}
const pause=document.querySelector('#pause');function setPause(){pause.textContent=paused?'▷':'●';pause.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');}pause.addEventListener('click',()=>{paused=!paused;setPause();restart();});document.querySelector('#prev').addEventListener('click',()=>go(-1));document.querySelector('#next').addEventListener('click',()=>go(1));document.addEventListener('visibilitychange',restart);document.addEventListener('keydown',e=>{if(document.querySelector('dialog').open)return;if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1);});let startX;const hero=document.querySelector('.hero');hero.addEventListener('touchstart',e=>startX=e.changedTouches[0].clientX,{passive:true});hero.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>45)go(d<0?1:-1);},{passive:true});
const content={about:['You are the gallery.','KATOLYK explores the space between clothing and contemporary art. This is an interactive design concept: choose a print and see it on the canvas.'],journal:['Notes from the gallery','Collection 01 brings together blue textile textures, sculptural silver, expressive portraiture, the inner eye, and violet embroidery.'],search:['Explore the collection','All five prints are shown below. Close this window and select Collection to explore each artwork.'],account:['Your gallery','This design preview does not include customer accounts.'],cart:['Your cart is empty','This is a gallery and slider concept. Checkout is not connected.'],instagram:['Stay in the frame','An Instagram profile has not been connected to this preview.'],terms:['Preview information','This is a demonstration website with generated artwork. Purchasing and customer services are not active.']};const dialog=document.querySelector('#details');document.querySelectorAll('[data-info]').forEach(b=>b.addEventListener('click',()=>{const key=b.dataset.info;document.querySelector('#dialog-label').textContent='KATOLYK / '+key.toUpperCase();document.querySelector('#dialog-title').textContent=content[key][0];document.querySelector('#dialog-copy').textContent=content[key][1];dialog.showModal();}));document.querySelector('#close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});render();setPause();restart();
