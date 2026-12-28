const categories = [
 {id:'oculi',name:'Окулы',icon:'✧',title:'ОКУЛУСЫ',note:'Цена указана за 1 шт',rows:[
 ['Анемокул — всего 65 шт','4₽'],['Багровый Агат — всего 80','5₽'],['Фактор памяти — всего 244','3₽'],['Геокул — всего 131 шт','5₽'],['Кристаллы — всего 80 шт','4₽'],['Карпы — всего 50 шт','7₽'],['Электрокул — всего 181 шт','6₽'],['Дендрокул — всего 271 шт','9₽'],['Гидрокул — всего 271 шт','7₽'],['Пирокул — всего 271 шт','6₽'],['Лунокул — всего 271 шт','4₽'],['Криокул — всего 140 шт','7₽'],['Оперенье — всего 36 шт','15₽'],['Аранары — всего 76 шт','7₽']]},
 {id:'wishes',name:'Молитвы',icon:'✦',title:'МОЛИТВЫ',rows:[['С 1 по 45 ранг','20₽ / 10 ✦'],['С 46 по 60 ранг','30₽ / 20 ✦']]},
 {id:'character',name:'Прокачка персонажа',icon:'♜',title:'ПРОКАЧКА ПЕРСОНАЖА',note:'Цена за каждые 10 уровней',rows:[['С 1 по 70 ур','100₽ / 70 ✦'],['С 70 по 80 ур','150₽ / 100 ✦'],['С 80 по 90 ур','200₽ / 120 ✦']]},
 {id:'talents',name:'Таланты',icon:'✺',title:'ТАЛАНТЫ',note:'Цена за каждый 1 уровень',rows:[['1–3 уровень','20₽'],['3–6 уровень','40₽'],['6–10 уровень','70₽']]},
 {id:'resources',name:'Ресурсы',icon:'❀',title:'РЕСУРСЫ',note:'Можно в коопе',rows:[['1 шт (цветы и ресурсы с мобов)','2₽ / 1 ✦'],['1 поход на босса','10₽ / 5 ✦']]},
 {id:'clear',name:'Зачистка',icon:'⌖',title:'ЗАЧИСТКА',note:'Цена варьируется от того, есть у Вас компас или нет и на сколько % уже зачищена территория',rows:[['Мондштадт','400₽'],['Драконий хребет','350₽'],['Храм пространства','550₽'],['Ли Юэ','900₽'],['Долина Чэнь Юй','500₽'],['Разлом','600₽'],['Инадзума','1650₽'],['Энкономия','750₽'],['Сумеру','1850₽'],['Пустыня','3500₽'],['Фонтейн','2000₽'],['Море древности','700₽'],['Натлан','2500₽'],['Курорт','500₽'],['Священная гора','600₽'],['Нод-край','1500₽'],['Луна','750₽'],['Снежная (на момент 7.1)','2500₽']]},
 {id:'story',name:'Сюжет',icon:'▤',title:'СЮЖЕТ',note:'Цена указана за прохождение 1 главы',rows:[['Мондштадт','150₽'],['Ли Юэ','200₽'],['Инадзума','250₽'],['Сумеру','250₽'],['Фонтейн','250₽'],['Натлан','350₽'],['Нод-Край','450₽'],['Снежная','550₽'],['Задания легенд','150₽'],['Задание мира','по договорённости'],['Встречи (все концовки)','100₽']]}
];
const app=document.getElementById('app');
const maple='<svg viewBox="0 0 32 34" width="100%" height="100%" aria-hidden="true"><path fill="currentColor" d="M16 1l4 9 5-4-1 9 7-2-5 8 3 3-11 3-1 6h-2l1-7-11-3 3-3-7-8 9 2-1-9 5 5z"/></svg>';
function oculusCarousel(){
 const files=['anemo.png','geo.png','electro.png','dendro.png','hydro.png','pyro.png','cryo.webp','lunar.png'];
 return `<span class="oculus-carousel" aria-hidden="true">${files.map((file,i)=>`<img src="icons/${file}" class="${file==='cryo.webp'?'cryo':''}" style="animation-delay:-${((8-i)%8)*3}s">`).join('')}</span>`;
}
function wishesCarousel(){
 return `<span class="oculus-carousel wishes-carousel" aria-hidden="true"><img src="icons/intertwined-fate.png"><img src="icons/primogem.png" style="animation-delay:-3s"></span>`;
}
function talentsCarousel(){
 return `<span class="oculus-carousel talents-carousel" aria-hidden="true">${['talent-gold.png','talent-blue.png','talent-teal.png'].map((file,i)=>`<img src="icons/${file}" style="animation-delay:-${((3-i)%3)*3}s">`).join('')}</span>`;
}
function clearingCarousel(){
 return `<span class="oculus-carousel map-carousel" aria-hidden="true">${[1,2,3,4].map((n,i)=>`<img src="icons/map-${n}.png" style="animation-delay:-${((4-i)%4)*3}s">`).join('')}</span>`;
}
function categoryIcon(c){
 if(c.id==='oculi') return oculusCarousel();
 if(c.id==='wishes') return wishesCarousel();
 if(c.id==='character') return '<span class="level-mark" aria-hidden="true">1-90</span>';
 if(c.id==='talents') return '<img class="category-picture" src="icons/talent-coin.png" alt="">';
 if(c.id==='resources') return talentsCarousel();
 if(c.id==='clear') return clearingCarousel();
 return `<span class="icon" aria-hidden="true">${c.icon}</span>`;
}
function externalCards(){
 return `<a class="category external-card reviews" href="https://t.me/kacher_genshi" target="_blank" rel="noopener noreferrer"><span class="external-icon" aria-hidden="true">✉</span><span class="card-title">Отзывы <span aria-hidden="true">↗</span></span></a>
 <a class="category external-card advertising" href="https://t.me/kadzukacher" target="_blank" rel="noopener noreferrer"><span class="external-icon" aria-hidden="true">◈</span><span class="card-title">Реклама <span aria-hidden="true">↗</span></span></a>`;
}
function sceneVideo(kind){
 const home=kind==='home';
 const mobile=home?'genshin-mobile-fast.mp4':'categories-mobile-fast.mp4';
 const desktop=home?'genshin-fast.mp4':'categories-fast.mp4';
 const cover=home?'home-cover.jpg':'categories-cover.jpg';
 return `<video autoplay muted loop playsinline preload="auto" poster="${cover}" aria-hidden="true"><source src="${mobile}" type="video/mp4" media="(max-width: 760px)"><source src="${desktop}" type="video/mp4"></video>`;
}
function preparePlayback(){
 const videos=[...document.querySelectorAll('video')];
 const quiet=window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
 videos.forEach(video=>{
  video.muted=true;
  video.defaultMuted=true;
  if(quiet){video.autoplay=false;video.preload='none';video.pause();return}
  video.addEventListener('error',()=>{video.style.visibility='hidden'});
  const play=()=>{if(!document.hidden) video.play().catch(()=>{})};
  video.addEventListener('canplay',play,{once:true});
  play();
 });
 document.onvisibilitychange=()=>{
  videos.forEach(video=>{
   if(document.hidden || quiet) video.pause();
   else video.play().catch(()=>{});
  });
 };
}
function leaves(){return Array.from({length:13},(_,i)=>`<span class="leaf" style="left:${(i*37+7)%96}%;color:${['#c76a31','#d49940','#a64730'][i%3]};width:${15+i%4*4}px;height:${18+i%4*4}px;animation-duration:${9+i%5*2}s;animation-delay:-${i*1.7}s">${maple}</span>`).join('')}
function addAmbientLeaves(){
 const layer=document.getElementById('ambient-leaves');
 const colors=['#c96b32','#df9d39','#b8422d','#d77b32','#bd8134','#b85837','#e5ad55'];
 const random=(i,s)=>{const n=Math.sin(i*127.1+s*311.7)*43758.5453;return n-Math.floor(n)};
 layer.innerHTML=Array.from({length:28},(_,i)=>{
  const size=12+random(i,2)*24;
  const duration=15+random(i,3)*16;
  return `<span class="ambient-leaf" style="--x:${random(i,1)*100}%;--size:${size}px;--duration:${duration}s;--delay:-${random(i,4)*duration}s;--drift:${random(i,5)*100-50}px;--turn:${random(i,6)>.5?1:-1};--leaf-color:${colors[i%colors.length]};--alpha:${.45+random(i,7)*.4}">${maple}</span>`;
 }).join('');
}
function render(){
 const route=location.hash.slice(1)||'home';
 document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===(route==='home'?'home':'categories')));
 if(route==='home'){
 app.innerHTML=`<section class="hero enter"><div class="hero-scene">${sceneVideo('home')}</div><div class="leaves" aria-hidden="true">${leaves()}</div><div class="hero-copy"><div class="eyebrow">Путеводитель по Тейвату</div><h1>Услуги по <span>геншину</span></h1><p>Помощь с путешествием по Тейвату. Выберите нужную услугу и посмотрите цены.</p><a class="primary" href="#categories">Сделать заказ <span aria-hidden="true">→</span></a></div></section>`;
 }else if(route==='categories'){
 app.innerHTML=`<section class="page enter water-surface category-water"><canvas class="water-canvas" aria-hidden="true"></canvas><div class="category-banner">${sceneVideo('categories')}<div class="banner-copy"><a class="back" href="#home">← На главную</a><div class="eyebrow">Услуги</div><h2>Выберите категорию</h2><p class="intro">Откройте категорию, чтобы увидеть прайс.</p></div></div><div class="grid">${categories.map(c=>`<a class="category" href="#${c.id}">${categoryIcon(c)}<span class="card-title">${c.name}<span aria-hidden="true">→</span></span></a>`).join('')}${externalCards()}</div></section>`;
 }else{
 const c=categories.find(c=>c.id===route);
 if(!c){location.hash='home';return}
 app.innerHTML=`<section class="page enter water-surface water-price"><canvas class="water-canvas" aria-hidden="true"></canvas><div class="crumbs"><a class="back" href="#categories">← Назад</a><a class="back" href="#home">На главную</a></div><div class="eyebrow">Прайс</div><h2>- ${c.title} -</h2><div class="price-list">${c.rows.map(([name,price])=>`<div class="price-row"><span>${name}</span><strong>${price}</strong></div>`).join('')}</div>${c.note?`<p class="note">${c.note}</p>`:''}</section>`;
 }
 window.scrollTo(0,0);
 preparePlayback();
 mountWaterSurfaces();
}
window.addEventListener('hashchange',render);
addAmbientLeaves();
render();
