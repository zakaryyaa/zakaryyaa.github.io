const words = {
  en: {
    title:'Mohammad Mahdi Zakaryaee — Architect in Iran',home:'Home',projects:'Projects',profile:'Profile',contact:'Contact',
    name:'Mohammad Mahdi Zakaryaee', given:'Mohammad Mahdi',family:'Zakaryaee',role:'Architect based in Iran',explore:'View projects',
    work:'Selected work',all:'All',architecture:'Architecture',interiors:'Interiors',film:'Film',
    previous:'Previous project',next:'Next project',close:'Close',zoom:'Enlarge image',reduce:'Return to details',
    more:'View project',picture:'View',print:'Print résumé',top:'Back to top',
    about:'I’m an architect based in Iran. I design residential façades and interiors, from the deep frames around a balcony to the curve of a kitchen island. I use daylight and concealed lighting to bring out the grain of wood and the edges of stone.',
    location:'Based in',iran:'Iran',focus:'Focus',scope:'Residential architecture and interior design'
  },
  fa: {
    title:'محمدمهدی زکریایی | معمار در ایران',home:'خانه',projects:'پروژه‌ها',profile:'درباره من',contact:'تماس',
    name:'محمدمهدی زکریایی',given:'محمدمهدی',family:'زکریایی',role:'معمار، ساکن ایران',explore:'مشاهدهٔ پروژه‌ها',
    work:'گزیدهٔ آثار',all:'همه',architecture:'معماری',interiors:'طراحی داخلی',film:'ویدئو',
    previous:'پروژهٔ قبلی',next:'پروژهٔ بعدی',close:'بستن',zoom:'بزرگ‌نمایی تصویر',reduce:'بازگشت به توضیحات',
    more:'مشاهدهٔ پروژه',picture:'تصویر',print:'چاپ رزومه',top:'بازگشت به بالا',
    about:'من معمارم و در ایران زندگی می‌کنم. در طراحی نما و فضای داخلی خانه، از عمق قاب بالکن تا انحنای جزیرهٔ آشپزخانه برایم اهمیت دارد. با نور روز و نورپردازی مخفی، رگه‌های چوب و لبه‌های سنگ را برجسته می‌کنم.',
    location:'محل فعالیت',iran:'ایران',focus:'زمینهٔ فعالیت',scope:'معماری مسکونی و طراحی داخلی'
  }
};
const projects = [
  {type:'architecture', photos:['corner'],
   en:['Corner Residence','Pale stone frames wrap the street corner. Planted balconies sit deep inside the upper frames, while the lower windows turn the corner behind glass.'],
   fa:['ساختمان نبش','قاب‌های سنگی روشن در کنج دو خیابان به هم می‌رسند. بالکن‌های سبز در عمق قاب‌های بالایی قرار گرفته‌اند و پنجره‌های سرتاسری در طبقات پایین دور کنج می‌چرخند.']},
  {type:'interiors', photos:['island'],
   en:['Sculpted Island','One end of the stone worktop folds down to the floor. A curved opening reveals the closely spaced timber ribs beneath.'],
   fa:['جزیرهٔ سنگی','صفحهٔ سنگی جزیره از یک سمت تا کف ادامه پیدا می‌کند. برش منحنی سنگ، شیارهای عمودی چوب را در زیر پیشخوان نمایان می‌کند.']},
  {type:'interiors', photos:['botanical','botanical-side'],
   en:['Botanical Bedroom','A botanical panel rises behind the bed between two slender wall lights. Sheer curtains soften the daylight across the textured fabrics.'],
   fa:['اتاق خواب با نقش برگ','نقش شاخ‌وبرگ میان دو چراغ دیواری باریک، دیوار پشت تخت را می‌پوشاند. پردهٔ نازک، نور روز را روی بافت پارچه‌ها پخش می‌کند.']},
  {type:'film', photos:['atrium'],
   en:['Double-Height Interior','A short walkthrough follows the curved timber balcony, the illuminated stone steps and the kitchen below.'],
   fa:['فضای دو‌ارتفاعی','در این ویدئوی کوتاه، از لبهٔ چوبی و منحنی بالکن به پله‌های سنگی نورپردازی‌شده و آشپزخانهٔ طبقهٔ پایین می‌رسیم.']},
  {type:'architecture', photos:['facade','elevation'],
   en:['Linear Façade','Vertical strips of light run alongside fluted panels. Dark balcony fronts cross these lines and mark the individual floors.'],
   fa:['نمای خطی','نوارهای عمودی نور در کنار سطوح شیاردار امتداد دارند. پیشانی تیرهٔ بالکن‌ها این خطوط را قطع و مرز طبقات را مشخص می‌کند.']},
  {type:'interiors', photos:['niche','niche-evening'],
   en:['Recessed Bar','A single wooden counter connects a planted recess to a rounded display cabinet. Two views show how the light around the shelves changes the depth of the niche.'],
   fa:['بار توکار','پیشخوان چوبی یکپارچه، فضای سبز فرورفته در دیوار را به ویترینی با گوشه‌های گرد پیوند می‌دهد. دو تصویر، تأثیر نور دور قفسه‌ها را بر عمق طاقچه نشان می‌دهند.']},
  {type:'interiors', photos:['lounge'],
   en:['Sunlit Lounge','Slim brass lines divide the wall into broad panels. A band of afternoon light crosses the seating and picks up the warm tones of the timber floor.'],
   fa:['نشیمن آفتاب‌گیر','خطوط باریک برنجی دیوار را به قاب‌های بزرگ تقسیم می‌کنند. نور عصر از روی مبلمان می‌گذرد و رنگ گرم کف چوبی را نمایان می‌کند.']},
  {type:'interiors', photos:['parquet'],
   en:['Parquet Bedroom','The diagonal grain of the parquet meets a grid of large wall panels. A narrow line of light traces the ceiling above the bed.'],
   fa:['اتاق خواب با کف‌پوش چوبی','خطوط مورب پارکت در کنار شبکهٔ پنل‌های بزرگ دیوار قرار گرفته‌اند. نور خطی، لبهٔ سقف بالای تخت را دنبال می‌کند.']},
  {type:'interiors', photos:['galley'],
   en:['Timber Kitchen','The wood grain continues from the upper cabinets down the backsplash and across the counter. Concealed light draws a continuous line above the sink.'],
   fa:['آشپزخانهٔ چوبی','رگه‌های چوب از کابینت‌های بالا تا دیوار بین کابینت‌ها و سطح کار ادامه دارند. نور مخفی خطی پیوسته بالای سینک می‌کشد.']},
  {type:'interiors', photos:['amber'],
   en:['Amber Bedroom','A smoked-glass wardrobe brings depth to a compact room. The rounded corners of the tall wall frames repeat the soft edges of the bed.'],
   fa:['اتاق خواب کهربایی','درهای شیشه‌ای دودی کمد به فضای کوچک اتاق عمق می‌دهند. گوشه‌های گرد قاب‌های بلند دیوار، انحنای لبه‌های تخت را تکرار می‌کنند.']}
];
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const featured=[0,1,4,5], dialog=$('dialog');
let lang=new URLSearchParams(location.search).get('lang')==='fa'?'fa':'en';
let slide=0,filter='all',current=0,view=0,sequence=projects;
const t=k=>words[lang][k], dir=()=>lang==='fa'?-1:1;
const num=n=>String(n).padStart(2,'0').replace(/\d/g,d=>lang==='fa'?'۰۱۲۳۴۵۶۷۸۹'[d]:d);
const icon=id=>'<svg class="'+id+'"><use href="#'+id+'"/></svg>';
function translate(){
  const root=document.documentElement;
  root.lang=lang; root.dir=dir()===1?'ltr':'rtl';document.title=t('title');
  $$('[data-t]').forEach(x=>x.textContent=t(x.dataset.t));
  $$('[data-label]').forEach(x=>x.setAttribute('aria-label',t(x.dataset.label)));
  $$('[data-lang]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.lang===lang));
  feature(0);gallery();
}
function feature(delta){
  slide=(slide+delta+featured.length)%featured.length;
  const p=projects[featured[slide]], img=$('.cover img');
  img.src=p.photos[0]+'.webp';img.alt=p[lang][0];
  $('.cover').setAttribute('aria-label',t('more')+' · '+img.alt);
  $('.index').textContent=num(slide+1);$('.total').textContent=num(featured.length);
  $('.track i').style.width=((slide+1)*100/featured.length)+'%';
  $('.feature-title').textContent=img.alt;
  if(delta && !matchMedia('(prefers-reduced-motion: reduce)').matches)
    img.animate([{opacity:.42},{opacity:1}],{duration:420,easing:'ease-out'});
}
function gallery(){
  $$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',filter===b.dataset.filter));
  $('.grid').dataset.group=filter;
  $('.grid').replaceChildren();
  projects.forEach((p,i)=>{
    const b=document.createElement('button'), title=p[lang][0];
    b.className='card';b.hidden=filter!=='all'&&filter!==p.type;
    const badge=p.type==='film'?'<span class="playback">'+icon('play')+' 0:14</span>':'';
    b.innerHTML='<span class="thumb"><img loading="'+(i<3?"eager":"lazy")+'" src="'+p.photos[0]+'.webp" alt="">'+badge+'</span><span class="name">'+title+icon('out')+'</span><span class="type">'+t(p.type)+'</span>';
    b.onclick=()=>openProject(i,filter);
    $('.grid').append(b);
  });
}
function openProject(i,group='all'){
  sequence=projects.filter(p=>group==='all'||group===p.type);
  current=sequence.indexOf(projects[i]);
  dialog.showModal();display(0);
}
function display(delta){
  current=(current+delta+sequence.length)%sequence.length;
  const p=sequence[current];
  $('.category').textContent=t(p.type);
  $('#project-title').textContent=p[lang][0];
  $('.description').textContent=p[lang][1];
  $('.browse span').textContent=num(current+1)+' / '+num(sequence.length);
  $('.browse').hidden=sequence.length===1;
  $('.views').replaceChildren();
  if(p.photos.length>1)p.photos.forEach((src,i)=>{
    const b=document.createElement('button');
    b.innerHTML='<img src="'+src+'.webp" alt="'+t('picture')+' '+num(i+1)+'">';
    b.onclick=()=>show(i);$('.views').append(b);
  });
  show(0); dialog.scrollTop=0;
}
function show(index){
  view=index;const p=sequence[current];
  dialog.classList.remove('zoomed');
  $$('.views button').forEach((el,i)=>el.setAttribute('aria-pressed',view===i));
  if(p.type==='film'){
    $('.media').innerHTML='<video playsinline controls preload="metadata" poster="atrium.webp" src="walkthrough.mp4" aria-label="'+p[lang][0]+'"></video>';
    return;
  }
  $('.media').innerHTML='<button class="zoom" aria-label="'+t('zoom')+'"><img src="'+p.photos[view]+'.webp" alt="'+p[lang][0]+' · '+t('picture')+' '+num(view+1)+'">'+icon('expand')+'</button>';
  $('.zoom').onclick=()=>{
    const big=dialog.classList.toggle('zoomed');
    $('.zoom').setAttribute('aria-label',t(big?'reduce':'zoom'));
    dialog.scrollTop=0;
  };
}
$$('[data-lang]').forEach(b=>b.onclick=()=>{
  lang=b.dataset.lang;const u=new URL(location.href);
  if(lang==='fa')u.searchParams.set('lang',lang);else u.searchParams.delete('lang');
  history.replaceState(null,'',u);translate();
});
$$('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;gallery()});
$('.cover').onclick=$('.feature-title').onclick=()=>openProject(featured[slide]);
$('.close').onclick=()=>dialog.close();
dialog.onclose=()=>{$('.media').replaceChildren();dialog.classList.remove('zoomed')};
dialog.oncancel=e=>{if(dialog.classList.contains('zoomed')){e.preventDefault();$('.zoom').click()}};
$('.print').onclick=()=>window.print();
for(const [area,action] of [['.feature',feature],['dialog',display]]){
  $(area+' .previous').onclick=()=>action(-1);
  $(area+' .next').onclick=()=>action(1);
  const target=$(area==='dialog'?'.media':'.cover');
  let start;
  target.addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
  target.addEventListener('touchend',e=>{
    if(!start||e.target.tagName==='VIDEO')return;
    const dx=start.clientX-e.changedTouches[0].clientX;
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(start.clientY-e.changedTouches[0].clientY)*1.4)action(Math.sign(dx)*dir());
    start=null;
  });
}
document.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.tagName==='VIDEO')return;
  const step=(e.key==='ArrowRight'?1:-1)*dir();
  if(dialog.open){
    const v=view+step;
    if(v>=0&&v<sequence[current].photos.length)show(v);else display(step);
  }else if($('.feature').getBoundingClientRect().bottom>100) feature(step);
});
translate();
