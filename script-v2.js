const SOUND_PERSONA_URL = 'https://marisyang.github.io/jasmines-portfolio/sound-persona/';

const A='./assets/';
const groups=[
  {id:'graphic',name:'Graphic Design & Visual Research'},
  {id:'photo',name:'Photography'},
  {id:'film',name:'Moving Image'},
  {id:'threeD',name:'3D Exploration'}
];
const projects=[
  {
    slug: 'sound-overload',
    title: 'Sound Overload',
    group: 'graphic',
    credit: 'Group 12',
    medium: 'Research, film & interaction design',
    summary: 'A group project about what happens when everyday sounds pile up, explored through an interactive survey, four storyboards, a concept film, and a multisensory installation proposal.',
    cover: 'sound-overload-cover.jpg',
    tone: 'dark',
    video: 'sound-overload-film.mp4',
    url: SOUND_PERSONA_URL,
    urlLabel: 'Try Sound Persona',
    sections: [
      {
        title: 'The installation concept',
        text: 'How does a noisy place change when you can take its sounds apart? The proposed VR installation starts with all the sounds of a scene playing at once. Visitors use hand gestures to remove individual layers. The visuals and the corresponding tactile or scent cues fade with each layer until the scene falls quiet.',
        gallery: ['sound-overload-concept.jpg'],
        wide: true,
      },
      {
        title: 'Four soundscapes',
        text: 'The team storyboarded four familiar settings: a Mixue shop, a railway station waiting area, a scenic spot, and an exam room. Each storyboard looks at how layered sounds affect the person in that setting.',
        gallery: ['mixue-storyboard.jpg', 'transit-storyboard.jpg', 'tourism-storyboard.jpg', 'compete-storyboard.jpg'],
        paired: true,
      },
      {
        title: 'Research and visual analysis',
        text: 'The interactive questionnaire asked participants how they recognized and rated sounds across the four settings, and what colors, shapes, textures, or scents they associated with them. The boards show these associations alongside open responses and Sound Persona profiles.',
        gallery: ['design-research-a2-1.jpg', 'design-research-a2-2.jpg', 'design-research-a2-3.jpg', 'design-research-a2-4.jpg', 'research-2.jpg', 'research-3.jpg', 'research-4.jpg'],
        links: [{ path: 'https://marisyang.github.io/jasmines-portfolio/assets/design-research-a2.pdf', label: 'Read the research report (PDF)' }],
      },
      {
        title: 'TouchDesigner studies',
        text: 'The team explored particle effects in TouchDesigner as a way to visualize layers of sound.',
        gallery: ['sound-overload-touchdesigner.jpg'],
        wide: true,
      },
      {
        title: 'Final presentation boards',
        text: 'The A1 board brings together the installation proposal, storyboards, survey findings, and TouchDesigner work. The companion board collects stills from the concept film, which moves from isolated everyday scenes to layered black-and-white imagery.',
        gallery: ['sound-overload-a1.jpg', 'sound-final-board.jpg'],
        wide: true,
        links: [
          { path: 'sound-overload-a1.jpg', label: 'Open the A1 presentation board' },
          { path: 'sound-overload-final-board.pdf', label: 'Open the film board (PDF)' },
        ],
      },
      {
        title: 'Sound Persona',
        text: 'The browser experience lets visitors explore the four settings, respond to their soundscapes, and see a profile based on their answers.',
        gallery: ['sound-02.jpg', 'sound-10.jpg', 'sound-14.jpg', 'sound-16.jpg', 'sound-23.jpg', 'sound-28.jpg'],
        links: [
          { path: SOUND_PERSONA_URL, label: 'Open Sound Persona', primary: true },
          { path: 'sound-persona-preview.pdf', label: 'See the web preview (PDF)' },
        ],
      },
    ],
  },
  {slug:'choral-concert',title:'Choral Concert Poster & Booklet',group:'graphic',summary:'A poster and score booklet for a 2026 choral concert.',cover:'choral-poster.jpg',tone:'blue',gallery:['choral-poster.jpg','choral-booklet.jpg'],pdf:'choral-booklet.pdf',pdfLabel:'View the complete booklet PDF'},
  {slug:'memphis',title:'The First Roar of Postmodernism',group:'graphic',summary:'An illustrated booklet on the Memphis design movement, made for a design history course.',cover:'memphis-cover-01.jpg',tone:'pink',gallery:['memphis-07.jpg','memphis-08.jpg','memphis-09.jpg','memphis-10.jpg'],pdf:'memphis-book.pdf',pdfLabel:'Read the complete booklet PDF',clip:'memphis-book-preview.mp4',clipTitle:'Booklet walkthrough'},
  {slug:'sisd-in-mc',title:'SISD in MC',group:'graphic',summary:'Two design studies that bring together campus architecture and game characters.',cover:'sis-design-1.jpg',tone:'white',gallery:['sis-design-1.jpg','sis-design-2.jpg']},
  {
    slug:'the-sea-leads-me-home',
    title:'The Sea Leads Me Home', group:'photo',

    summary:'An exhibition poster and three companion layouts featuring coastlines, autumn streets, and night scenes in Dalian and Yingkou.',
    cover:'sea-poster.jpg', tone:'dark',
    url:'https://marisyang.github.io/jasmines-portfolio/sea-journey/',
     urlLabel:'Visit the interactive photography exhibition',
    gallery:['sea-poster.jpg','sea-panel-1.jpg','sea-panel-2.jpg','sea-panel-3.jpg']
  },
  {
    slug:'the-breath-of-the-bay',
    title:'The Breath of the Bay', group:'photo',

    summary:'Photographs of Shenzhen Bay and Talent Park, with experiments in color and AI-assisted editing.',
    cover:'photo-bay-cover.jpg', tone:'dark',
    gallery:['photo-bay-tower.jpg','photo-bay-garden.jpg','photo-bay-waterfront.jpg','photo-bay-color-study.jpg']
  },
  {
    slug:'hakka-enclosure',
    title:'Hakka Enclosure', group:'photo',

    summary:'Photographs of the gates, courtyards, trees, and architectural details at Hehu New Residence, alongside a vintage-style AI edit.',
    cover:'photo-hakka-cover.jpg', tone:'dark',
    gallery:['photo-hakka-courtyard.jpg','photo-hakka-canopy.jpg','photo-hakka-gates.jpg','photo-hakka-details.jpg','photo-hakka-ai-study.jpg']
  },
  {slug:'yesterday-sky',title:'Yesterday’s Sky',group:'photo',summary:'A photography series featuring campus buildings and the sky.',cover:'photo-2.jpg',tone:'dark',gallery:['photo-1.jpg','photo-2.jpg','photo-3.jpg','photo-4.jpg','photo-5.jpg','photo-7.jpg'],pdf:'photo-series.pdf',pdfLabel:'View the complete photography PDF'},
  {slug:'preset-life',title:'Preset Life',group:'film',summary:'A group-produced, AI-assisted short film with a poster, selected frames, and six pages of storyboards.',cover:'preset-poster.jpg',tone:'dark',gallery:['preset-poster.jpg','preset-still-1.jpg','preset-still-2.jpg','preset-storyboard-1.jpg','preset-storyboard-2.jpg','preset-storyboard-3.jpg','preset-storyboard-4.jpg','preset-storyboard-5.jpg','preset-storyboard-6.jpg'],video:'preset-life.mp4'},
  {slug:'paper-name',title:'A Name on Paper',group:'film',summary:'An AI-assisted short film presented with selected frames.',cover:'paper-cover.jpg',tone:'dark',gallery:['paper-still-1.jpg','paper-still-2.jpg'],video:'paper-name.mp4'},
  {
    slug:'modeling-study',
    title:'Ye Li Figurine Study', group:'threeD',

    summary:'A figurine based on a character illustration, with views of the AI-assisted 3D model and finished samples.',
    cover:'ye-li-color.jpg', tone:'white',
    gallery:['modeling.jpg','ye-li-model-views.jpg','ye-li-finishes.jpg']
  },
];
const main = document.getElementById('mainContent');
const menu = document.getElementById('menuPanel');
const menuButton = document.getElementById('menuButton');
const formerSoundProjects = new Set(['sound-overload-research', 'sound-persona']);

function esc(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function asset(path) {
  return /^https?:\/\//.test(path) ? path : './assets/' + encodeURIComponent(path);
}

function closeMenu() {
  menu.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
  menu.hidden = !menu.hidden;
  menuButton.setAttribute('aria-expanded', String(!menu.hidden));
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

function row(project, group) {
  return `<a class="project-row" href="#project=${project.slug}" data-project="${project.slug}">
    <span class="title">${esc(project.title)}</span>
    <span class="description">${esc(project.summary)}</span>
    <span class="category">${esc(group.name)}</span>
    <span class="year">2026</span>
  </a>`;
}

function home() {
  document.title = 'Jasmine‘s — Portfolio';
  main.innerHTML = `
    <div class="home">
      <section class="intro-space">
        <p class="intro-note">This is an evolving portfolio by a second-year university student. I’m learning design through practice, and I’ll keep developing my skills and refining the work shared here.</p>
        <div class="intro-index">PORTFOLIO / 2026</div>
      </section>
      <div class="section-nav"><a href="#work">Work</a></div>
      <section id="work" aria-label="Selected work">
        ${groups.map(group => `<section class="work-group">
          <div class="group-heading"><h2>${group.name}</h2></div>
          <div class="project-list">${projects.filter(project => project.group === group.id).map(project => row(project, group)).join('')}</div>
        </section>`).join('')}
      </section>
      <div class="home-ending"><strong>Jasmine‘s.</strong></div>
    </div>
    <div id="hoverPreview" class="hover-preview" aria-hidden="true"></div>`;

  const preview = document.getElementById('hoverPreview');
  for (const link of main.querySelectorAll('[data-project]')) {
    const project = projects.find(item => item.slug === link.dataset.project);
    const show = () => {
      preview.innerHTML = `<img src="${asset(project.cover)}" alt="">`;
      preview.classList.add('active');
    };
    const hide = () => preview.classList.remove('active');
    link.addEventListener('mouseenter', show);
    link.addEventListener('mouseleave', hide);
    link.addEventListener('focus', show);
    link.addEventListener('blur', hide);
  }
}

function gallery(images, title, wide = false, paired = false) {
  return `<div class="gallery${paired ? ' gallery-paired' : ''}">${images.map((name, index) => {
    let layout = '';
    if (wide || /^(research|photo|modeling|sea-poster)/.test(name)) layout = 'wide';
    else if (/storyboard|^sound-|^sea-panel/.test(name)) layout = 'tall';
    return `<figure class="gallery-item ${layout}">
      <img src="${asset(name)}" alt="${esc(title)} ${index + 1}" loading="lazy">
    </figure>`;
  }).join('')}</div>`;
}

function video(src, poster, title) {
  return `<video controls playsinline preload="none" poster="${asset(poster)}" aria-label="${esc(title)}">
    <source src="${asset(src)}" type="video/mp4">
  </video>`;
}

function documentLink(path, label, primary = false) {
  return `<a class="document-link${primary ? ' primary-link' : ''}" href="${esc(path)}"
    target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
}

function sectionMarkup(section) {
  const links = (section.links ?? []).map(link => documentLink(asset(link.path), link.label, link.primary)).join('');
  return `<section class="case-section">
    <div class="gallery-heading"><h2>${esc(section.title)}</h2></div>
    <p>${esc(section.text)}</p>
    ${gallery(section.gallery, section.title, section.wide, section.paired)}
    ${links ? `<div class="project-links">${links}</div>` : ''}
  </section>`;
}

function detail(project) {
  document.title = `${project.title} — Jasmine‘s`;
  const group = groups.find(item => item.id === project.group);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const hero = project.video
    ? video(project.video, project.cover, project.sections ? 'Play the Sound Overload concept film' : `Play ${project.title}`)
    : `<img class="${/^(photo|modeling)/.test(project.cover) ? 'wide' : ''}" src="${asset(project.cover)}" alt="${esc(project.title)} cover">`;
  const urlLink = project.url ? documentLink(project.url, project.urlLabel, true) : '';
  const pdfLink = project.pdf ? documentLink(asset(project.pdf), project.pdfLabel) : '';
  const standardGallery = project.gallery
    ? `<section><div class="gallery-heading"><h2>Selected images</h2></div>${gallery(project.gallery, project.title)}</section>`
    : '';
  const clip = project.clip
    ? `<section class="supplemental-clip"><div class="gallery-heading"><h2>${esc(project.clipTitle)}</h2></div>
        ${video(project.clip, project.cover, project.clipTitle)}
      </section>`
    : '';
  main.innerHTML = `<article class="detail">
    <div class="detail-top"><a class="back-link" href="#work">Back to work</a></div>
    <h1 class="detail-title">${esc(project.title)}</h1>
    <div class="detail-meta">
      <div><span class="meta-label">Project</span>${esc(project.credit ?? group.name)}<span class="meta-year">2026</span></div>
      <div class="summary">${esc(project.summary)}</div>
      ${project.medium ? `<div><span class="meta-label">Medium</span>${esc(project.medium)}</div>` : ''}
    </div>
    ${project.sections && urlLink ? `<div class="project-links case-entry">${urlLink}</div>` : ''}
    ${project.sections ? '<h2 class="film-heading">Concept film</h2>' : ''}
    <div class="detail-hero ${project.tone}">${hero}</div>
    ${project.sections ? project.sections.map(sectionMarkup).join('') : standardGallery}
    ${clip}
    ${!project.sections && (urlLink || pdfLink) ? `<div class="project-links">${urlLink}${pdfLink}</div>` : ''}
    <a class="next-project" href="#project=${next.slug}">
      <span class="next-label">Next project</span><strong>${esc(next.title)}</strong>
    </a>
  </article>`;
}

function route() {
  closeMenu();
  const hash = location.hash.slice(1);
  const slug = hash.startsWith('project=') ? hash.slice('project='.length) : '';
  const merged = formerSoundProjects.has(slug);
  if (merged) history.replaceState(null, '', '#project=sound-overload');
  const project = projects.find(item => item.slug === (merged ? 'sound-overload' : slug));
  if (project) detail(project);
  else home();
  window.scrollTo(0, 0);
  if (hash === 'work') document.getElementById('work')?.scrollIntoView();
}

window.addEventListener('hashchange', route);
route();

function tick() {
  document.getElementById('clock').textContent = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).format(new Date());
}
tick();
setInterval(tick, 1000);
