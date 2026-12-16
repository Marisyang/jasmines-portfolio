const A='./assets/';
const groups=[
  {id:'graphic',zh:'平面与视觉研究',en:'Graphic Design & Visual Research'},
  {id:'digital',zh:'数字体验',en:'Digital Experience'},
  {id:'photo',zh:'摄影',en:'Photography'},
  {id:'film',zh:'影像',en:'Moving Image'},
  {id:'threeD',zh:'三维探索',en:'3D Exploration'}
];
// These notes list the supplied files and visible features without inferring intent.
const projects=[
  {slug:'sound-overload',zhTitle:'声音过载',enTitle:'Sound Overload',group:'graphic',zh:'小组项目，以四张故事板呈现商业、交通、旅游和竞赛场景，并附上由黑白影像组成的结项展板。',en:'A group project featuring four storyboards set in retail, transit, tourism, and competition, along with a final presentation board composed of black-and-white images.',cover:'mixue-storyboard.jpg',tone:'dark',gallery:['research-2.jpg','research-3.jpg','research-4.jpg','mixue-storyboard.jpg','transit-storyboard.jpg','tourism-storyboard.jpg','compete-storyboard.jpg','sound-final-board.jpg']},
  {slug:'sound-overload-research',zhTitle:'声音过载：设计调研与分析',enTitle:'Sound Overload: Design Research & Analysis',group:'graphic',zh:'围绕“声音过载”互动问卷的设计调研，展示问卷结构、场景声音感知与可视化分析，以及声格倾向结果。',en:'Design research for the Sound Overload interactive questionnaire, showing its structure, visual analysis of sound perception in different settings, and sound persona results.',cover:'design-research-a2-2.jpg',tone:'dark',gallery:['design-research-a2-1.jpg','design-research-a2-2.jpg','design-research-a2-3.jpg','design-research-a2-4.jpg'],pdf:'https://marisyang.github.io/jasmines-portfolio/assets/design-research-a2.pdf',pdfZh:'查看完整设计调研 PDF',pdfEn:'View the complete design research PDF'},
  {slug:'choral-concert',zhTitle:'听风起，见荔海',enTitle:'Choral Concert Poster & Booklet',group:'graphic',zh:'2026 年合唱专场的海报与谱册设计。',en:'Poster and booklet design for a 2026 choral concert.',cover:'choral-poster.jpg',tone:'blue',gallery:['choral-poster.jpg','choral-booklet.jpg'],pdf:'choral-booklet.pdf',pdfZh:'查看完整谱册 PDF',pdfEn:'View the complete booklet PDF'},
  {slug:'memphis',zhTitle:'后现代主义的第一声嚎叫',enTitle:'The First Roar of Postmodernism',group:'graphic',zh:'一本以孟菲斯设计为主题的课程手册，包含设计史资料与页面编排。',en:'A course booklet about Memphis design, combining design history research and page layouts.',cover:'memphis-cover-01.jpg',tone:'pink',gallery:['memphis-07.jpg','memphis-08.jpg','memphis-09.jpg','memphis-10.jpg'],pdf:'memphis-book.pdf',pdfZh:'阅读完整手册 PDF',pdfEn:'Read the complete booklet PDF',clip:'memphis-book-preview.mp4',clipZh:'手册翻阅视频',clipEn:'Booklet walkthrough'},
  {slug:'sisd-in-mc',zhTitle:'SISD in MC',enTitle:'SISD in MC',group:'graphic',zh:'两张课程视觉练习版面，分别使用校园建筑照片和游戏角色图像。',en:'Two visual design exercises using campus architecture photographs and game character imagery.',cover:'sis-design-1.jpg',tone:'white',gallery:['sis-design-1.jpg','sis-design-2.jpg']},
  {
    slug:'campus-walk',
    zhTitle:'一场独处散步', enTitle:'A Walk Alone', group:'graphic',
    zh:'用用户旅程图、感官数据、校园地图和分镜漫画，呈现独自在校园散步时的路线选择与情绪变化。',
    en:'A user journey map, sensory data, a campus map, and a comic trace route choices and changes in mood during a solo walk on campus.',
    cover:'campus-board-2.jpg', tone:'white',
    gallery:['campus-board-1.jpg','campus-board-2.jpg']
  },
  {slug:'sound-persona',zhTitle:'声格测试',enTitle:'Sound Persona',group:'digital',zh:'一个声音探索网页，包含蜜雪冰城、自然旅游景点、考场和高铁站四种场景，以及测试结果页面。',en:'An interactive sound exploration website with four settings: Mixue, a nature destination, an exam room, and a train station, plus a results page.',cover:'sound-10.jpg',tone:'dark',gallery:['sound-02.jpg','sound-14.jpg','sound-16.jpg','sound-23.jpg','sound-28.jpg'],url:'https://9kxg70pv4-soundpersonapreview-10u3y6r3co.maozi.io/',pdf:'sound-persona-preview.pdf',pdfZh:'查看网页预览 PDF',pdfEn:'View the website preview PDF'},
  {
    slug:'the-sea-leads-me-home',
    zhTitle:'大海引我归家', enTitle:'The Sea Leads Me Home', group:'photo',
    zh:'一份摄影展作业，以大连和营口的海岸、秋日街景与夜色组成展览海报和三张延展版面。',
    en:'A photography exhibition assignment pairing an exhibition poster with three companion layouts of coastal scenes, autumn streets, and night views in Dalian and Yingkou.',
    cover:'sea-poster.jpg', tone:'dark',
    url:'https://marisyang.github.io/jasmines-portfolio/sea-journey/',
    urlZh:'进入互动摄影展', urlEn:'Visit the interactive photography exhibition',
    gallery:['sea-poster.jpg','sea-panel-1.jpg','sea-panel-2.jpg','sea-panel-3.jpg']
  },
  {
    slug:'the-breath-of-the-bay',
    zhTitle:'湾区的呼吸', enTitle:'The Breath of the Bay', group:'photo',
    zh:'在深圳湾与人才公园一带拍摄水面、城市天际线和植物，并探索配色和 AI 辅助图像处理。',
    en:'Photographs of water, skyline, and vegetation around Shenzhen Bay and Talent Park, with studies in color and AI-assisted image editing.',
    cover:'photo-bay-cover.jpg', tone:'dark',
    gallery:['photo-bay-tower.jpg','photo-bay-garden.jpg','photo-bay-waterfront.jpg','photo-bay-color-study.jpg']
  },
  {
    slug:'hakka-enclosure',
    zhTitle:'客家围', enTitle:'Hakka Enclosure', group:'photo',
    zh:'以鹤湖新居的门洞、庭院、树影和建筑细节为主题，另附一张 AI 辅助的复古风格实验。',
    en:'Photographs of gateways, courtyards, trees, and architectural details at Hehu New Residence, with one AI-assisted study in a vintage style.',
    cover:'photo-hakka-cover.jpg', tone:'dark',
    gallery:['photo-hakka-courtyard.jpg','photo-hakka-canopy.jpg','photo-hakka-gates.jpg','photo-hakka-details.jpg','photo-hakka-ai-study.jpg']
  },
  {slug:'yesterday-sky',zhTitle:'昨日晴空',enTitle:'Yesterday’s Sky',group:'photo',zh:'一组以校园建筑与天空为主题的摄影作品。',en:'A photography series featuring campus buildings and the sky.',cover:'photo-2.jpg',tone:'dark',gallery:['photo-1.jpg','photo-2.jpg','photo-3.jpg','photo-4.jpg','photo-5.jpg','photo-7.jpg'],pdf:'photo-series.pdf',pdfZh:'查看完整摄影作品 PDF',pdfEn:'View the complete photography PDF'},
  {slug:'preset-life',zhTitle:'Preset Life',enTitle:'Preset Life',group:'film',zh:'一部小组制作的 AI 辅助短片，附有海报、影片画面和六页故事板。',en:'A group-produced, AI-assisted short film with a poster, selected frames, and six pages of storyboards.',cover:'preset-poster.jpg',tone:'dark',gallery:['preset-poster.jpg','preset-still-1.jpg','preset-still-2.jpg','preset-storyboard-1.jpg','preset-storyboard-2.jpg','preset-storyboard-3.jpg','preset-storyboard-4.jpg','preset-storyboard-5.jpg','preset-storyboard-6.jpg'],video:'preset-life.mp4'},
  {slug:'paper-name',zhTitle:'一纸假名',enTitle:'A Name on Paper',group:'film',zh:'一部 AI 影像短片，附有影片画面。',en:'An AI-assisted short film presented with selected frames.',cover:'paper-cover.jpg',tone:'dark',gallery:['paper-still-1.jpg','paper-still-2.jpg'],video:'paper-name.mp4'},
  {
    slug:'modeling-study',
    zhTitle:'叶璃手办建模', enTitle:'Ye Li Figurine Study', group:'threeD',
    zh:'以角色插画为参考，展示 AI 辅助建模、模型多角度视图与成品试样。',
    en:'Using a character illustration as a reference, this study shows AI-assisted modeling, several views of the model, and finished samples.',
    cover:'ye-li-color.jpg', tone:'white',
    gallery:['modeling.jpg','ye-li-model-views.jpg','ye-li-finishes.jpg']
  },
  {
    slug:'thinker-print',
    zhTitle:'思考者？', enTitle:'Thinker?', group:'threeD',
    zh:'暑期三维打印课程练习，展示人物模型、问号造型和制作过程。',
    en:'A summer 3D printing exercise showing a figure study, a question mark form, and the production process.',
    cover:'thinker-cover.jpg', tone:'white',
    gallery:['thinker-process.jpg','thinker-views.jpg']
  },
  {
    slug:'sempre',
    zhTitle:'Sempre 驻足', enTitle:'Sempre: A Place to Pause', group:'threeD', year:2025,
    zh:'从多肉植物的形态、色彩和肌理出发，探索头饰构成，并用图纸与模型呈现 螺旋形的半开放砖构空间。',
    en:'Studies of succulent forms, colors, and textures inform a headpiece study and a semi-open spiral brick structure developed through drawings and models.',
    cover:'forms-poster.jpg', tone:'white',
    gallery:['forms-research.jpg','forms-parts.jpg','forms-headpiece.jpg','forms-drawing.jpg','forms-model.jpg']
  }
];
const main=document.getElementById('mainContent'),menu=document.getElementById('menuPanel'),menuButton=document.getElementById('menuButton');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset=n=>/^https?:\/\//.test(n)?n:A+encodeURIComponent(n);
const bi=(zh,en,extra='')=>`<span class="bi ${extra}"><span class="bi-zh" lang="zh-CN">${esc(zh)}</span><span class="bi-en" lang="en">${esc(en)}</span></span>`;
const title=p=>p.zhTitle===p.enTitle?esc(p.zhTitle):bi(p.zhTitle,p.enTitle);
function closeMenu(){menu.hidden=true;menuButton.setAttribute('aria-expanded','false');}
menuButton.addEventListener('click',()=>{menu.hidden=!menu.hidden;menuButton.setAttribute('aria-expanded',String(!menu.hidden));});
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!menuButton.contains(e.target))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));

function row(p){
  const g=groups.find(x=>x.id===p.group);
  return `<button class="project-row" type="button" data-project="${p.slug}" aria-label="${esc(p.zhTitle)} / ${esc(p.enTitle)}"><span class="number">${String(projects.indexOf(p)+1).padStart(2,'0')}</span><span class="title">${title(p)}</span><span class="description">${bi(p.zh,p.en)}</span><span class="category">${bi(g.zh,g.en)}</span><span class="year">${p.year ?? 2026}</span><span class="arrow" aria-hidden="true">↗</span></button>`;
}
function home(){
  document.title='Jasmine‘s — Portfolio';
  main.innerHTML=`<div class="home"><section class="intro-space"><div class="intro-index">PORTFOLIO / 2026</div></section><div class="section-nav"><a href="#work">${bi('作品','Work')} <span>↓</span></a></div><section id="work" aria-label="Works">${groups.map((g,i)=>`<section class="work-group"><div class="group-heading"><span>${String(i+1).padStart(2,'0')} / 05</span><h2>${bi(g.zh,g.en)}</h2><span>${String(projects.filter(p=>p.group===g.id).length).padStart(2,'0')} WORKS</span></div><div class="project-list">${projects.filter(p=>p.group===g.id).map(row).join('')}</div></section>`).join('')}</section><div class="home-ending"><strong>Jasmine‘s.</strong></div></div><div id="hoverPreview" class="hover-preview" aria-hidden="true"></div>`;
  main.querySelector('.intro-space').insertAdjacentHTML('afterbegin','<p class="intro-note" lang="en">This is an evolving portfolio by a second-year university student. I’m learning design through practice, and I’ll keep developing my skills and refining the work shared here.</p>');
  const preview=document.getElementById('hoverPreview');
  main.querySelectorAll('[data-project]').forEach(el=>{const p=projects.find(x=>x.slug===el.dataset.project);const show=()=>{preview.innerHTML=`<img src="${asset(p.cover)}" alt="">`;preview.classList.add('active');};const hide=()=>preview.classList.remove('active');el.addEventListener('click',()=>{location.hash='#project='+p.slug;});el.addEventListener('mouseenter',show);el.addEventListener('mouseleave',hide);el.addEventListener('focus',show);el.addEventListener('blur',hide);});
}
function image(name,i){const wide=/^(research|photo|modeling|sea-poster)/.test(name),tall=/storyboard|^sound-|^sea-panel/.test(name);return `<figure class="gallery-item ${wide?'wide':tall?'tall':''}"><img src="${asset(name)}" alt="Work image ${i+1}" loading="lazy"></figure>`;}
function clipMarkup(project) {
  if (!project.clip) return '';
  return `<section class="supplemental-clip">
    <div class="gallery-heading"><h2>${bi(project.clipZh, project.clipEn)}</h2></div>
    <video controls playsinline preload="none" poster="${asset(project.cover)}" aria-label="${esc(project.clipEn)}">
      <source src="${asset(project.clip)}" type="video/mp4">
    </video>
  </section>`;
}
function detail(p){
  document.title=`${p.enTitle} — Jasmine‘s`;
  const g=groups.find(x=>x.id===p.group),next=projects[(projects.indexOf(p)+1)%projects.length];
  const cover=p.slug==='sound-persona'?`<div class="phone-stack" aria-label="Three Sound Persona screens"><img src="${asset('sound-02.jpg')}" alt="Question screen"><img src="${asset('sound-10.jpg')}" alt="Scene screen"><img src="${asset('sound-23.jpg')}" alt="Results screen"></div>`:p.video?`<video controls playsinline preload="metadata" poster="${asset(p.cover)}" aria-label="Play ${esc(p.enTitle)}"><source src="${asset(p.video)}" type="video/mp4"></video>`:`<img class="${/^(photo|modeling)/.test(p.cover)?'wide':''}" src="${asset(p.cover)}" alt="${esc(p.enTitle)} cover">`;
  main.innerHTML=`<article class="detail"><div class="detail-top"><a class="back-link" href="#">${bi('← 返回作品','← Back to work')}</a><span class="detail-kicker">${String(projects.indexOf(p)+1).padStart(2,'0')} / ${String(projects.length).padStart(2,'0')}</span></div><h1 class="detail-title">${title(p)}</h1><div class="detail-meta"><div>${bi('项目','Project','meta-label')}${bi(g.zh,g.en)}<span class="meta-year">${p.year ?? 2026}</span></div><div>${bi('简介','Overview','meta-label')}<div class="summary">${bi(p.zh,p.en)}</div></div><div>${bi('媒介','Medium','meta-label')}${bi(g.zh,g.en)}</div></div><div class="detail-hero ${p.tone}">${cover}</div><section class="detail-copy"><h2>${bi('作品介绍','About this work')}</h2><p>${bi(p.zh,p.en)}</p></section><section><div class="gallery-heading"><h2>${bi('作品图像','Selected images')}</h2><span>${String(p.gallery.length).padStart(2,'0')} IMAGES</span></div><div class="gallery">${p.gallery.map(image).join('')}</div></section>${clipMarkup(p)}<div class="project-links">${p.url?`<a class="document-link primary-link" href="${p.url}" target="_blank" rel="noopener noreferrer">${bi(p.urlZh ?? '进入声格测试网站',p.urlEn ?? 'Visit Sound Persona')}<span aria-hidden="true">↗</span></a>`:''}${p.pdf?`<a class="document-link" href="${asset(p.pdf)}" target="_blank" rel="noopener">${bi(p.pdfZh,p.pdfEn)}<span aria-hidden="true">↗</span></a>`:''}</div><a class="next-project" href="#project=${next.slug}"><span class="next-label">${bi('下一个项目','Next project')}</span><strong>${title(next)}</strong><span class="next-arrow">↗</span></a></article>`;
}
function route(){closeMenu();const hash=decodeURIComponent(location.hash.slice(1));if(hash.startsWith('project=')){const p=projects.find(x=>x.slug===hash.slice(8));p?detail(p):home();}else home();window.scrollTo(0,0);if(hash==='work')document.getElementById('work')?.scrollIntoView();}
window.addEventListener('hashchange',route);route();
function tick(){document.getElementById('clock').textContent=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date());}tick();setInterval(tick,1000);
