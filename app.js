const DATA = {"tg":"https://t.me/chebyk1n","mail":"https://e.mail.ru/compose/?mailto=mailto%3Anikita_chebykin%40bk.ru","beh":"https://www.behance.net/n1k1tachebyk1n","projects":[{"key":"arvo","title":"Arvo","summary":"Помогает выбрать первый актив по цели, сроку и допустимому риску.","meta":"Финтех / iOS","beh":"https://www.behance.net/gallery/259084223/Arvo-Investment-app","headline":"Как выбрать первый актив","intro":"Сценарий первой покупки для тех, кто знает цель и сумму, но ещё не выбрал актив"},{"key":"ai","title":"AI Matchmaker","summary":"ИИ-подборка в дейтинг-приложении, которая меняется с поведением пользователя.","meta":"Дейтинг / iOS","beh":"https://www.behance.net/gallery/260116217/Ai-Matchmaker","headline":"Как сократить перебор анкет?","intro":"Персональная подборка в Premium учитывает, на каких анкетах человек задерживается и какие выбирает"},{"key":"statum","title":"Statum","summary":"Внутренняя CRM: отделы, проекты и рабочие инструменты в одной системе.","meta":"Внутренняя CRM / B2B","beh":"https://www.behance.net/gallery/249713759/Statum-Workflow-CRM-sistema","headline":"Единая CRM для работы внутри компании","intro":"Проекты, задачи, переписка и отчёты в общем пространстве для сотрудников и руководителей"},{"key":"rush","title":"RUSH","summary":"Аренда транспорта разных классов, со спортивными моделями и допуском по рейтингу.","meta":"Кикшеринг / iOS","beh":"https://www.behance.net/gallery/249713027/RUSH-Scooter-rental","headline":"Транспорт под поездку","intro":"Разные типы транспорта, спортивные модели, рейтинг и бонусы"}],"experience":["ОКТ — НОЯ 2026","2 МЕСЯЦА","NDA MedTech","UX/UI-дизайнер","Проектировал пользовательские сценарии для веб-приложений в MedTech, от структуры интерфейса до прототипов. Дорабатывал решения вместе с разработчиками.","АПР 2023 — ИЮЛ 2026","3 ГОДА 4 МЕСЯЦА","ROI","Ведущий UX/UI-дизайнер","Отвечал за дизайн внутренних CRM и B2B-продуктов для нескольких департаментов. Выпустил более пяти CRM-систем, создал общую дизайн-систему и три библиотеки компонентов.","МАЙ 2022 — АПР 2023","1 ГОД","EternalGameStudio","UX/UI-дизайнер","Проектировал игровые интерфейсы и прототипы в Figma, сопровождал интеграцию в Unity и дорабатывал UI по результатам тестирования"]};
const clips={
 arvo:{cover:'arvo-cover',demo:'arvo-demo',heading:"От цели до подтверждения",items:["Сначала человек формулирует, для чего инвестирует.", "Сумма, срок и отношение к риску задают границы подбора.", "Объяснения помогают понять, какой из трёх вариантов подходит под цель.", "До подтверждения ещё можно изменить сумму. Просмотр фонда ни к чему не обязывает."]},
 ai:{cover:'ai-cover',demo:'ai-demo',heading:"Как уточнить вкус без обязательного опроса",items:["Человек отклонил анкету. Это ещё не значит, что ему не понравилось всё сразу.", "Уточнение появляется, только если подбору не хватает информации.", "Одним нажатием можно указать, что не подошло: например, внешность, описание или интересы.", "Вопрос можно пропустить и продолжить поиск."]},
 statum:{cover:'statum-cover',demo:'statum-demo',items:[]},
 rush:{cover:'rush-cover',demo:'rush-demo',heading:"Работа приложения RUSH",items:["Поиск транспорта. В видео показано, как найти самокат на карте, сравнить модели в каталоге и построить маршрут до выбранного транспорта.", "Аренда и поездка. Пользователь открывает карточку самоката, проверяет тариф, начинает аренду и завершает её после поездки.", "Отзыв и история. После завершения поездки можно оставить отзыв, а позже вернуться к её деталям в истории поездок.", "Профиль. В конце видео показано, где посмотреть свой рейтинг, какие модели он открывает и как выйти из профиля."]}
};
const CV='Nikita_Chebykin_Resume.pdf';
const HERO_WIDE=true;
let heroResize;
const adaptiveReels=true;
const isAdaptiveHero = v => v && /^(phone|tablet)$/.test(v.closest('.showreel')?.dataset.format||'');
const heroInView = v => {
 const r=v.getBoundingClientRect();
 return !document.hidden&&v.isConnected&&r.height>0&&r.bottom>0&&r.top<innerHeight;
};
const adaptiveAttempts=new WeakMap();
const isPhoneReel = v => v.dataset.clip==='showreel-phone' && v.closest('.showreel')?.dataset.format==='phone';

function syncPhoneReel(v){
 if(!isPhoneReel(v))return;
 if(heroInView(v)){playAdaptiveHero(v);return;}
 if(!v.paused){
  adaptiveAttempts.delete(v);
  v.pause();
 }
}
function toggleHeroPlay(v,show){
 const button=v.closest('.showreel')?.querySelector('.reel-play');
 if(button)button.hidden=!show;
}
function playAdaptiveHero(v,manual=false){
 if(!isAdaptiveHero(v))return;
 if(!manual&&(!heroInView(v)||reduced.matches)){if(reduced.matches)toggleHeroPlay(v,true);return;}
 if(!manual&&adaptiveAttempts.has(v))return;
 if(!manual&&isPhoneReel(v)&&!v.paused&&!v.error&&v.getAttribute('src')==='assets/showreel-phone.mp4')return;
 const src=v.dataset.clip==='showreel-tablet'?'assets/showreel-tablet-clean.mp4':'assets/'+v.dataset.clip+'.mp4', attempt={src};
 adaptiveAttempts.set(v,attempt);
 v.defaultMuted=true;v.muted=true;v.playsInline=true;v.preload='auto';
 if(isPhoneReel(v)){
  v.setAttribute('webkit-playsinline','');
  v.autoplay=true;
 }
 if(v.getAttribute('src')!==src){v.src=src;}else if(manual&&v.error){v.load();}
 v.play().then(()=>{
  if(adaptiveAttempts.get(v)===attempt&&isAdaptiveHero(v))toggleHeroPlay(v,false);
 }).catch(err=>{
  if(adaptiveAttempts.get(v)===attempt&&isAdaptiveHero(v)&&heroInView(v)&&err.name!=='AbortError')toggleHeroPlay(v,true);
 }).finally(()=>{
  if(adaptiveAttempts.get(v)===attempt)adaptiveAttempts.delete(v);
 });
}
function setupAdaptiveHero(v){
 const button=v.closest('.showreel')?.querySelector('.reel-play');
 if(!button)return;
 button.addEventListener('click',()=>playAdaptiveHero(v,true));
 v.addEventListener('playing',()=>toggleHeroPlay(v,false));
 v.addEventListener('canplay',()=>{if(isAdaptiveHero(v)&&v.paused&&!reduced.matches)playAdaptiveHero(v);});
 v.addEventListener('error',()=>{if(isAdaptiveHero(v)&&heroInView(v))toggleHeroPlay(v,true);});
}

function pickHeroFilm(){
 const stage=main.querySelector('.hero-stage'), v=stage?.querySelector('video');
 if(!v)return;
 const stageRatio=stage.clientHeight>0?stage.clientWidth/stage.clientHeight:1;
 const useWide=HERO_WIDE&&stageRatio>=2.01;
 const adaptive=!adaptiveReels?'':innerWidth<=700?'phone':innerWidth<=1000?'tablet':'';
 const previous=v.dataset.clip;
 // Keep the frame filled without forcing a square source into a horizontal crop.
 const tabletWide=stageRatio>=1.40||(stageRatio>1.28&&(previous==='showreel'||previous==='showreel-wide'));
 const tabletTall=stageRatio<.84||(stageRatio<.90&&previous==='showreel-phone');
 const name=adaptive==='phone'?'showreel-phone':adaptive==='tablet'?(tabletWide?(useWide?'showreel-wide':'showreel'):tabletTall?'showreel-phone':'showreel-tablet'):(useWide?'showreel-wide':'showreel');
 const holder=v.closest('.showreel'),format=adaptive||(useWide?'wide':'standard');
 const sameFormat=holder.dataset.format===format;
 holder.dataset.format=format;
 if(v.dataset.clip===name&&sameFormat)return;
 v.dataset.clip=name;
 holder.querySelector('.film-poster').src='assets/'+name+'-still.webp';
 if(adaptive){
  adaptiveAttempts.delete(v);
  if(reduced.matches)toggleHeroPlay(v,true);
  else if(v.hasAttribute('src')&&heroInView(v))playAdaptiveHero(v);
  return;
 }
 toggleHeroPlay(v,false);
 if(!v.hasAttribute('src'))return;
 const t=v.currentTime, wasPlaying=!v.paused;
 v.defaultMuted=true;v.muted=true;
 v.src='assets/'+name+'.mp4';
 v.addEventListener('loadedmetadata',()=>{if(Number.isFinite(t))v.currentTime=Math.min(t,Math.max(0,v.duration-.05));if(wasPlaying&&!document.hidden)v.play().catch(()=>{});},{once:true});
}
const labels=[['task','Задача'],['research','Исследование'],['solution','Решение'],['screens','Экраны'],['results','Итоги']];
const root=document.documentElement, main=document.querySelector('main'), header=document.getElementById('site-header');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current='',last=0,delta=0,headerOn=false,awaitingFrame=false,observer=null;
let pageScroll=null;

function collectScrollNodes(){
 const toc=main.querySelector('.toc');
 return {
  hero:main.querySelector('.hero'), toc,
  sections:toc?labels.map(([id])=>[id,document.getElementById(id)]):[],
  links:toc?new Map([...toc.querySelectorAll('[data-section]')].map(a=>[a.dataset.section,a])):null,
  active:null,
  cards:[...main.querySelectorAll('.project-card')].map(node=>({node,progress:null,lift:null}))
 };
}

const e=s=>String(s??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const displayCopy = {'head-logo':'chebyk1n','hero-role':'product designer','hero-tg':'телеграм','head-tg':'Telegram','foot-tg':'телеграм','foot-beh':'behance'};
const glyph=(id,label,cls='')=>{
 const kind=id.startsWith('case-')?'nt-case':id==='next-label'?'nt-next-label':id.startsWith('next-')?'nt-next-name':'';
 const inherited=kind==='nt-next-label'||kind==='nt-next-name'?'':'nt-leporid';
 return '<span class="native-type nt-'+e(id)+' '+kind+' '+inherited+' '+e(cls)+'">'+e(displayCopy[id]||label)+'</span>';
};

const download=(variant='head')=>'<a class="btn download-btn" href="'+CV+'" download>'+glyph((variant==='foot'?'head':variant)+'-cv','Скачать резюме')+'</a>';
const ext=(url,text,cl='')=>'<a '+(cl?'class="'+cl+'" ':'')+'href="'+e(url)+'"'+(url.startsWith('mailto:')?'':' target="_blank" rel="noopener noreferrer"')+'>'+e(text)+'</a>';
const href=(page,anchor='')=>'#/'+page+(anchor?'/'+anchor:'');
function head(){
 header.innerHTML='<div class="wrap edge-wrap"><a class="btn wordmark" href="#/" aria-label="Чебыкин — на главную">'+glyph('head-logo','Чебыкин')+'</a><nav class="navlinks" aria-label="Главное меню"><a href="#/works">'+glyph('head-works','Работы')+'</a><a href="#/experience">'+glyph('head-exp','Опыт')+'</a><a class="contact" href="'+e(DATA.tg)+'" target="_blank" rel="noopener noreferrer">'+glyph('head-tg','Telegram')+'</a><a class="contact" href="'+e(DATA.mail)+'" target="_blank" rel="noopener noreferrer">'+glyph('head-mail','Почта')+'</a></nav>'+download()+'</div>';
}
function footer(){return '<footer class="footer"><div class="wrap edge-wrap"><div class="footer-name">'+glyph('foot-name','Никита Чебыкин')+'</div><div class="right">'+download('foot')+'</div><nav class="footlinks" aria-label="Контакты"><a href="'+e(DATA.tg)+'" target="_blank" rel="noopener noreferrer">'+glyph('foot-tg','Telegram')+'</a><a href="'+e(DATA.mail)+'" target="_blank" rel="noopener noreferrer">'+glyph('foot-mail','Почта')+'</a><a href="'+e(DATA.beh)+'" target="_blank" rel="noopener noreferrer">'+glyph('foot-beh','Behance')+'</a></nav><a class="right tag" href="#/">'+glyph('foot-home','На главную ↑')+'</a></div></footer>';}
const asset=(file)=>'assets/'+file+'.webp';
function film(name,cls,poster,aria){
 const preview=name==='showreel'&&adaptiveReels&&innerWidth<=1000?name+(innerWidth<=700?'-phone':'-tablet'):name;
 return '<div class="clip '+cls+'" data-film="'+e(name)+'" aria-label="'+e(aria)+'">'+'<img class="film-poster" src="assets/'+e(preview)+'-still.webp" alt=""><video data-clip="'+e(name)+'" muted autoplay loop playsinline preload="metadata" aria-label="'+e(aria)+'"></video>'+(name==='showreel'?'<button class="reel-play" type="button" hidden>Воспроизвести видео</button>':'')+'<span class="video-unavailable">Видео недоступно в этой сборке</span></div>';
}
function coverStill(p){return '<img class="still" src="'+asset(p.key+'-mockup')+'" alt=""/>';}
function home(){
 const list=DATA.projects.map((p,i)=>'<a class="project-card" data-card="'+p.key+'" style="--i:'+i+'" href="'+href(p.key)+'" aria-label="Открыть проект '+e(p.title)+'"><div class="project-copy"><span class="number">'+String(i+1).padStart(2,'0')+'</span><h3>'+e(p.title)+'</h3><p>'+e(p.summary)+'</p><div class="project-bottom"><span class="tag">'+e(p.meta)+'</span><span class="btn">Смотреть проект ↗</span></div></div><div class="project-media"><picture>'+(['arvo','ai'].includes(p.key)?'<source media="(min-width: 1001px)" srcset="'+asset(p.key+'-mockup-hd')+'">':'')+'<img src="'+asset(['rush','statum'].includes(p.key)?p.key+'-mockup-hd':p.key+'-mockup')+'" alt=""></picture></div></a>').join('');
 const a=DATA.experience,jobs=[];for(let i=0;i+4<a.length;i+=5){jobs.push('<article class="job"><div class="tag period">'+'<span>'+e(a[i])+'</span><span class="period-separator" aria-hidden="true"> · </span><span>'+e(a[i+1])+'</span>'+'</div><div><h3>'+e(a[i+2])+'</h3><p class="jobrole">'+e(a[i+3])+'</p><p>'+e(a[i+4])+'</p></div></article>');}
 return '<section class="hero" id="cover"><div class="wrap"><div class="hero-top"><div class="identity"><img class="portrait" src="'+asset('portrait-figma')+'" alt="Никита Чебыкин"><div><h1>'+glyph('hero-name','Никита Чебыкин')+'</h1><p class="role">'+glyph('hero-role','Product Designer')+'</p><p>Санкт-Петербург. 4+ года в продуктовом UX/UI-дизайне.<br>Проектирую CRM, дизайн-системы и мобильные продукты.</p></div></div><nav class="hero-links" aria-label="Навигация обложки">'+download('hero')+'<a href="#/works">'+glyph('hero-works','Работы')+'</a><a href="#/experience">'+glyph('hero-exp','Опыт')+'</a><a href="'+e(DATA.tg)+'" target="_blank" rel="noopener noreferrer">'+glyph('hero-tg','Telegram')+'</a><a href="'+e(DATA.mail)+'" target="_blank" rel="noopener noreferrer">'+glyph('hero-mail','Почта')+'</a></nav></div>'+'<div class="hero-stage">'+film('showreel','showreel','<div class="still">'+DATA.projects.map(coverStill).join('')+'</div>','Шоурил четырёх проектов')+'</div></div></section><section id="works" class="featured"><div class="wrap"><div class="section-lead"><h2 class="display-live">Избранные работы</h2><span class="tag">2026</span></div><div class="stack">'+list+'</div></div></section><section id="experience" class="experience"><div class="wrap"><div class="intro"><h2 class="display-live">Опыт работы</h2><span class="tag">4 года 5 месяцев</span>'+download()+'</div><div class="jobs">'+jobs.join('')+'</div></div></section>'+footer();
}
function casePage(p){
 const c=clips[p.key], nxt=DATA.projects[(DATA.projects.indexOf(p)+1)%DATA.projects.length];
 const toc='<nav class="toc" aria-label="Содержание кейса"><div class="wrap">'+labels.map(([id,n])=>'<a href="'+href(p.key,id)+'" data-section="'+id+'">'+n+'</a>').join('')+'</div></nav>';
 const one=(id,n)=>nativeCaseHTML(p.key,id,n);
 const fallback='<img src="'+asset(p.key+'-mockup')+'" alt="">';
 const demo='<section class="demo-block case-width" aria-label="Демонстрация интерфейса"><h2>'+e(c.heading||'Работа приложения '+p.title)+'</h2><div class="demo-layout '+(!c.items.length?'wide':'')+'">'+film(c.demo,'demo-clip',fallback,'Демонстрация интерфейса '+p.title)+(c.items.length?'<ol>'+c.items.map(x=>'<li>'+e(x)+'</li>').join('')+'</ol>':'')+'</div></section>';
 const poster=fallback;
 return '<section class="case-hero" id="cover"><div class="case-width"><p class="tag">'+e(({statum:'B2B / Внутренняя CRM',rush:'RUSH / Кикшеринг / Мобильное приложение'})[p.key]||p.meta)+'</p><h1>'+glyph('case-'+p.key,p.headline)+'</h1><p class="introtext">'+e(p.intro)+'</p>'+film(c.cover,'case-cover',poster,'Видеообложка '+p.title)+'</div></section><div class="case-reading">'+toc+labels.slice(0,4).map(([id,n])=>one(id,n)).join('')+demo+(NATIVE_CASES[p.key].some(n=>n[2].startsWith('Что проверить'))?one('checks','Что проверить'):'')+one('results','Итоги')+'<div class="case-width full-case">'+ext(p.beh,'Полная версия кейса ↗','btn')+'</div></div><footer class="next-case"><div class="case-width">'+glyph('next-label','Следующий проект')+'<a href="'+href(nxt.key)+'">'+glyph('next-'+nxt.key,nxt.title+' →')+'</a></div></footer>';
}
function setHeader(show){
 if(headerOn===show)return;
 headerOn=show;root.classList.toggle('header-on',show);
 header.inert=!show;
}
function route(hash=location.hash){
 const chunks=hash.replace(/^#\/?/,'').split('/').filter(Boolean);
 if(!chunks.length)return {page:'',anchor:''};
 if(['works','experience'].includes(chunks[0]))return {page:'',anchor:chunks[0]};
 return DATA.projects.some(p=>p.key===chunks[0])?{page:chunks[0],anchor:chunks[1]||''}:{page:'',anchor:''};
}
function activateVideo(){
 observer?.disconnect();
 heroResize?.disconnect();
 const stage=main.querySelector('.hero-stage');
 const reel=stage?.querySelector('video');
 if(reel)setupAdaptiveHero(reel);
 pickHeroFilm();
 if(HERO_WIDE&&stage){heroResize=new ResizeObserver(pickHeroFilm);heroResize.observe(stage);}

 const vs=[...main.querySelectorAll('video[data-clip]')];
 if(reduced.matches)return;
 // The visible phone cover should not wait for the first observer delivery.
 if(reel)syncPhoneReel(reel);
 observer=new IntersectionObserver(entries=>{
   for(const {target:v,isIntersecting} of entries){
     if(isPhoneReel(v)){syncPhoneReel(v);continue;}
     if(isAdaptiveHero(v)){
       if(isIntersecting&&!document.hidden)playAdaptiveHero(v);
       else v.pause();
       continue;
     }
     if(isIntersecting&&!document.hidden) {
       if(!v.getAttribute('src')){
         const name=v.dataset.clip;
         v.muted=true;
         v.addEventListener('error',()=>{v.closest('.clip').classList.add('failed');v.style.display='none';},{once:true});
         v.src='assets/'+name+'.mp4'+(name==='arvo-demo'?'?v=arvo-r16-4k':'');
       }
       v.play().catch(()=>{});
     } else v.pause();
   }
 },{threshold:.12});
 vs.forEach(v=>observer.observe(v));
}
function syncSection(){
 const {toc,sections,links,active}=pageScroll;if(!toc)return;
 const limit=Math.max(toc.getBoundingClientRect().bottom+45,parseFloat(getComputedStyle(root).getPropertyValue("--head"))+65);let id='task';
 for(const [key,section] of sections){if(section.getBoundingClientRect().top<=limit)id=key;}
 if(Math.ceil(scrollY+innerHeight)>=document.documentElement.scrollHeight-1)id='results';
 if(id===active)return;
 if(active)links.get(active).removeAttribute('aria-current');
 links.get(id).setAttribute('aria-current','location');
 pageScroll.active=id;
}
function move(anchor,animate){
 const el=anchor?document.getElementById(anchor):null;
 if(el)el.scrollIntoView({block:'start',behavior:animate&&!reduced.matches?'smooth':'instant'});
 else window.scrollTo({top:0,behavior:animate&&!reduced.matches?'smooth':'instant'});
}
function render(force=false){
 const r=route();const changed=force || current!==r.page;
 if(changed){
  observer?.disconnect();
  heroResize?.disconnect();
  main.querySelectorAll('video[src]').forEach(v=>{
   v.pause();v.removeAttribute('src');v.load();
  });
  current=r.page;const p=DATA.projects.find(p=>p.key===r.page);
  main.innerHTML=p?casePage(p):home();decorate();if(!force)main.focus({preventScroll:true});document.title='chebyk1n';
  pageScroll=collectScrollNodes();move(r.anchor,false);last=window.scrollY;delta=0;
  setHeader(!!p && !r.anchor);activateVideo();syncSection();driveStack();
 }else{
  move(r.anchor,true);
  if(!r.anchor)setHeader(!!current);
 }
}
function driveStack(){
 const {cards}=pageScroll;
 if(!cards.length||reduced.matches)return;
 // Read all geometry before writing styles to avoid repeated synchronous layout.
 const tops=cards.map(({node})=>node.getBoundingClientRect().top);
 const heights=cards.map(({node})=>node.offsetHeight);
 const top=parseFloat(getComputedStyle(cards[0].node).top)||0;
 for(let i=0;i<cards.length;i++){
  const entry=cards[i],h=heights[i];
  const raw=i===cards.length-1||tops[i]>top+36?0:Math.max(0,Math.min(1,1-(tops[i+1]-top)/(h*.88)));
  const progress=(raw*raw*(3-2*raw)).toFixed(3);
  const lift=i===0?'0':(Math.max(0,Math.min(1,1-(tops[i]-top)/(h*.9)))).toFixed(3);
  if(entry.progress!==progress){entry.node.style.setProperty('--stack-progress',progress);entry.progress=progress;}
  if(entry.lift!==lift){entry.node.style.setProperty('--stack-lift',lift);entry.lift=lift;}
 }
}
function scrollCheck(){
 awaitingFrame=false;const y=Math.max(0,scrollY);const change=y-last;last=y;
 const hero=pageScroll.hero, heroHeight=hero?.offsetHeight;
 syncSection();driveStack();
 if(menu.open)return;
 if(hero&&y<heroHeight-2){delta=0;setHeader(false);return;}
 if(!hero&&y<8){delta=0;setHeader(true);return;}
 delta=change*delta<0?change:delta+change;
 if(delta>8){setHeader(false);delta=0;}
 if(delta<-8){setHeader(true);delta=0;}
}
function queue(){if(!awaitingFrame){awaitingFrame=true;requestAnimationFrame(scrollCheck);}}
window.addEventListener('scroll',queue,{passive:true});
window.addEventListener('hashchange',()=>render());
window.addEventListener('resize',queue,{passive:true});
document.addEventListener('visibilitychange',()=>{main.querySelectorAll('video[data-clip]').forEach(v=>{
 if(isPhoneReel(v)){syncPhoneReel(v);return;}
 if(isAdaptiveHero(v)){if(document.hidden)v.pause();else playAdaptiveHero(v);return;}
 if(!v.hasAttribute('src'))return;
 if(document.hidden)v.pause();else if(v.getBoundingClientRect().bottom>0&&v.getBoundingClientRect().top<innerHeight)v.play().catch(()=>{});
});});
window.addEventListener('pageshow',()=>{
 const v=main.querySelector('.showreel video');
 if(isAdaptiveHero(v))playAdaptiveHero(v);
});
document.addEventListener('click',ev=>{
 const a=ev.target.closest('a[href^="#/"]');if(!a||ev.metaKey||ev.ctrlKey||ev.altKey||ev.shiftKey)return;
 if(a.getAttribute('href')===location.hash||(!location.hash&&a.getAttribute('href')==='#/')){ev.preventDefault();render();}
});
reduced.addEventListener('change',()=>{main.querySelectorAll('video').forEach(v=>{v.pause();v.removeAttribute('src');v.load();});activateVideo();});
document.querySelector('.skip').addEventListener('click',ev=>{ev.preventDefault();main.focus();});
history.scrollRestoration='manual';head();
const burger='<button class="burger" type="button" aria-label="Меню" aria-haspopup="dialog" aria-controls="menu" aria-expanded="false"><i></i></button>';
header.firstElementChild.insertAdjacentHTML('beforeend',burger);
const menu=document.createElement('dialog');
menu.id='menu';
menu.setAttribute('aria-label','Навигация');
menu.innerHTML=header.firstElementChild.innerHTML;
menu.querySelector('button').outerHTML='<button class="dismiss">Закрыть</button>';
document.body.append(menu);
let opener;
document.addEventListener('click',event=>{
 const b=event.target.closest('.burger');
 if(b){
  opener=b;b.setAttribute('aria-expanded','true');menu.classList.toggle('dark',!!b.closest('.hero'));
  menu.showModal();menu.querySelector('.dismiss').focus();
 }else if(menu.open&&(event.target.closest('a,.dismiss')||event.clientY>menu.getBoundingClientRect().bottom))menu.close();
},true);
menu.addEventListener('close',()=>opener?.setAttribute('aria-expanded','false'));
matchMedia('(min-width:701px)').addEventListener('change',()=>menu.close());
function decorate(){
 const hero=main.querySelector('.hero>.wrap');
 if(hero){
  hero.insertAdjacentHTML('afterbegin','<div class="mast">'+header.firstElementChild.innerHTML+'</div>');
  const bio=hero.querySelector('.identity p:not(.role)');
  hero.querySelector('.identity').append(bio);
 }
 const table=main.querySelector('.nf-table');
 if(table){
  const grid=document.createElement('div');grid.className='compare';
  for(let i=1;i<5;i++){
   const box=document.createElement('section');
   const title=document.createElement('h4');title.textContent=table.rows[0].cells[i].textContent.replace('‑','-');box.append(title);
   for(const row of [...table.rows].slice(1)){
    const line=document.createElement('div'),status=document.createElement('b');
    status.textContent=row.cells[i].textContent;
    line.append(row.cells[0].textContent,status);box.append(line);
   }
   grid.append(box);
  }
  table.parentElement.after(grid);
 }
 main.querySelectorAll('.project-bottom .btn,.full-case a').forEach(x=>x.innerHTML=x.innerHTML.replace('↗','<span class="arrow">↗︎</span>'));
 main.querySelectorAll('video').forEach(v=>v.addEventListener('loadedmetadata',()=>{
  if(!v.closest('.showreel,.demo-clip'))v.parentElement.style.aspectRatio=v.videoWidth+'/'+v.videoHeight;
 }));
}
header.inert=true;render(true);