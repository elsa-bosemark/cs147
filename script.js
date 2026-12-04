// Each card shows the name, the role, then the degrees one per line.
const teamMembers = [
  { name: 'Ahyan M.', role: 'Developer', degrees: ['BS CS'], photo: 'assets/team-1.png' },
  { name: 'Elsa B.', role: 'Designer', degrees: ['BS Design', 'MS HCI'], photo: 'assets/team-2.png' },
  { name: 'Jia L.', role: 'Designer', degrees: ['BS Design', 'MS HCI'], photo: 'assets/team-3.png' },
  { name: 'Kelly B.G.', role: 'Developer', degrees: ['BS CS HCI', 'MS CS AI'], photo: 'assets/team-4.png' },
];
const plants = [
  '<path d="M90 220V80M90 155C20 155 30 100 36 92c39 0 62 21 54 63ZM90 125c0-55 43-70 61-59 0 43-22 65-61 59ZM90 190c-49 4-59-26-60-42 33-7 58 6 60 42Z"/>',
  '<path d="M87 220c-10-62 4-107 10-164M91 160c-51-3-60-41-50-59 36 8 49 30 50 59ZM92 124c46-3 59-34 53-55-32 0-55 26-53 55ZM89 198c47-6 57-35 50-51-30 2-48 22-50 51Z"/>',
  '<path d="M90 220V106M90 150l-39-37M90 180l41-46"/><circle cx="90" cy="75" r="18"/><path d="M90 57c-25-43-47-9-18 8-48-5-41 34 2 20-33 37 4 55 16 8 13 47 50 29 16-8 44 14 50-25 2-20 29-17 7-51-18-8Z"/><path d="M50 114c-33-3-34-37-25-44 24 7 30 26 25 44ZM128 136c30-2 40-32 30-44-25 7-32 22-30 44Z"/>',
  '<path d="M83 220c0-87 26-120 39-156M87 178c-48 4-64-30-61-51 39-2 58 22 61 51ZM98 141c51 6 68-23 66-43-36-5-62 15-66 43ZM111 106c-42-7-53-36-42-54 29 6 43 25 42 54Z"/>',
];
const grid = document.getElementById('team-grid');
teamMembers.forEach((member, index) => {
  const card = document.createElement('article');
  card.className = 'team-card';
  const portrait = document.createElement('div');
  portrait.className = 'portrait';
  if (member.photo) {
    const image = document.createElement('img');
    image.src = member.photo;
    image.alt = member.name;
    image.style.cssText = 'width:100%;height:100%;object-fit:cover';
    image.loading = 'lazy';
    portrait.append(image);
  } else {
    portrait.innerHTML = `<svg viewBox="0 0 180 250" aria-hidden="true">${plants[index]}</svg><span>Team member ${String(index + 1).padStart(2, '0')}</span>`;
  }
  const name = document.createElement('h3');
  name.textContent = member.name;
  const role = document.createElement('p');
  role.className = 'role';
  role.textContent = member.role;
  const degrees = document.createElement('p');
  degrees.textContent = member.degrees.join('\n');
  card.append(portrait, name, role, degrees);
  grid.append(card);
});
// Prints tip toward the pointer as it moves over them, up to 8 degrees each way.
if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  grid.querySelectorAll('.portrait').forEach(portrait => {
    portrait.addEventListener('pointermove', event => {
      const box = portrait.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      portrait.style.setProperty('--rx', `${(0.5 - y) * 16}deg`);
      portrait.style.setProperty('--ry', `${(x - 0.5) * 16}deg`);
      portrait.style.setProperty('--gx', `${x * 100}%`);
      portrait.style.setProperty('--gy', `${y * 100}%`);
    });
    portrait.addEventListener('pointerleave', () => {
      portrait.style.removeProperty('--rx');
      portrait.style.removeProperty('--ry');
    });
  });
}
// Our work, in the order we made it. The last five close the story as a bento: four cards beside the featured final piece.
// Files live in assignment_downloads/, covers in assignment_downloads/covers/. Leave pdf, cover, href, or video empty until that file is ready; it shows as a placeholder.
// pdf: what the cover opens. cover: an image of the PDF's first page. video: a YouTube or Vimeo embed URL.
// embed: a YouTube embed URL played right in the card's cover (portrait, for a Short).
const work = [
  { title: 'Needfinding', pdf: 'assignment_downloads/A1.pdf', cover: 'assignment_downloads/covers/A1.jpg', files: [{ label: 'PowerPoint', type: 'slides', href: 'assignment_downloads/A1.pptx' }] },
  { title: 'POVs, HMWs and experience prototypes', pdf: 'assignment_downloads/A2.pdf', cover: 'assignment_downloads/covers/A2.jpg', files: [{ label: 'PowerPoint', type: 'slides', href: 'assignment_downloads/A2.pptx' }] },
  { title: 'Concept video', pdf: 'assignment_downloads/A4.pdf', cover: 'assignment_downloads/covers/A4.jpg', files: [{ label: 'PowerPoint', type: 'slides', href: 'assignment_downloads/A4.pptx' }, { label: 'Watch', type: 'video', video: 'https://www.youtube.com/embed/fZAmPD2v1Gg?autoplay=1' }, { label: 'Concept video', type: 'download', href: 'assignment_downloads/A4_Concept_Video_Compressed.mp4.zip' }] },
  { title: 'Low-fi prototyping and usability testing', pdf: 'assignment_downloads/A5.pdf', cover: 'assignment_downloads/covers/A5.jpg', files: [{ label: 'PowerPoint', type: 'slides', href: 'assignment_downloads/A5.pptx' }, { label: 'Sketch report', type: 'doc', href: 'assignment_downloads/A5_SketchReport.pdf' }] },
  { title: 'Interactive medium-fi prototype', pdf: 'assignment_downloads/A6.pdf', cover: 'assignment_downloads/covers/A6.jpg', files: [{ label: 'Prototype', type: 'link', href: 'https://www.figma.com/proto/q1CqyCqSM2ClbAZqmbeeVK/A6-Prototype?node-id=4-792&p=f&t=dXI3bme3f0bfRXHn-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=4%3A792&show-proto-sidebar=1' }, { label: 'Figma', type: 'design', href: 'https://www.figma.com/design/q1CqyCqSM2ClbAZqmbeeVK/A6-Prototype?node-id=0-1&p=f&t=dXI3bme3f0bfRXHn-0' }, { label: 'README', type: 'doc', href: 'assignment_downloads/A6_README.pdf' }] },
  { title: 'Heuristic evaluation synthesis', pdf: 'assignment_downloads/A9_Heuristic_Evaluation.pdf', cover: 'assignment_downloads/covers/A9.jpg', files: [{ label: 'PDF', type: 'doc', href: 'assignment_downloads/A9_Heuristic_Evaluation.pdf' }, { label: 'Spreadsheet', type: 'sheet', href: 'assignment_downloads/A9_Heuristic_Evaluation.xlsx' }] },
  { title: 'Interactive high-fi prototype', pdf: 'assignment_downloads/A8.pdf', cover: 'assignment_downloads/covers/A8.jpg', files: [{ label: 'PowerPoint', type: 'slides', href: 'assignment_downloads/A8.pptx' }, { label: 'Prototype', type: 'link', href: 'https://github.com/cs147L-26au/etch' }, { label: 'README', type: 'doc', href: 'assignment_downloads/A8_README.pdf' }] },
  { title: 'Poster, pitch and demo video', pdf: '', cover: '', files: [{ label: 'Pitch slide', type: 'slides', href: 'assignment_downloads/Pitch_Slide.png' }, { label: 'Pitch script', type: 'doc', href: 'assignment_downloads/Pitch_Script.pdf' }, { label: 'Poster', type: 'image', href: 'assignment_downloads/Poster.png' }, { label: 'Demo on YouTube', type: 'link', href: 'https://youtube.com/shorts/y89TyvVB_8g' }, { label: 'Download demo', type: 'download', href: 'assignment_downloads/Demo_Video.mp4.zip' }], embed: 'https://www.youtube.com/embed/y89TyvVB_8g?rel=0' },
  { title: 'Final report', pdf: '', cover: '', files: [{ label: 'Word doc', type: 'doc', href: '' }, { label: 'PDF', type: 'doc', href: '' }] },
];
const workGrid = document.getElementById('work-grid');
const videoDialog = document.getElementById('video-dialog');
const videoFrame = videoDialog.querySelector('iframe');
// 24px stroke icons, one per file type.
const fileIcons = {
  slides: '<path d="M3 4h18M4 4v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4M12 16v4M9 20h6"/>',
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6"/>',
  link: '<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
  design: '<path d="M9 3h3v6H9a3 3 0 0 1 0-6zM12 3h3a3 3 0 0 1 0 6h-3zM9 9h3v6H9a3 3 0 0 1 0-6zM9 15h3v3a3 3 0 1 1-3-3z"/><circle cx="15" cy="12" r="3"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
  video: '<path d="M7 4v16l13-8z"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  sheet: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',
};
function workFile(file) {
  const ready = file.href || file.video;
  const link = document.createElement(!ready ? 'span' : file.video ? 'button' : 'a');
  link.className = 'work-file';
  link.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${fileIcons[file.type]}</svg>`;
  const label = document.createElement('span');
  label.textContent = file.label;
  link.append(label);
  if (!ready) {
    link.classList.add('is-pending');
    link.title = 'Coming soon';
  } else if (file.video) {
    link.type = 'button';
    link.addEventListener('click', () => {
      videoFrame.src = file.video;
      videoDialog.showModal();
    });
  } else {
    link.href = file.href;
    if (/\.(pptx|xlsx|zip)$/.test(file.href)) link.download = '';
    else {
      link.target = '_blank';
      link.rel = 'noopener';
    }
  }
  return link;
}
const bento = document.createElement('div');
bento.className = 'work-bento';
const bentoSide = document.createElement('div');
bentoSide.className = 'work-side';
bento.append(bentoSide);
const bentoStart = Math.max(0, work.length - 5);
work.forEach((piece, index) => {
  const featured = index === work.length - 1;
  const card = document.createElement('article');
  card.className = featured ? 'work-card work-featured' : 'work-card';
  const cover = document.createElement(piece.pdf ? 'a' : 'div');
  cover.className = 'work-cover';
  if (piece.pdf) {
    cover.href = piece.pdf;
    cover.target = '_blank';
    cover.rel = 'noopener';
    cover.setAttribute('aria-label', `Open the ${piece.title} PDF`);
    cover.innerHTML = '<span class="work-open" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></span>';
  } else if (piece.embed) {
    cover.classList.add('has-embed');
  } else {
    card.classList.add('is-pending');
    // One span per letter so the letters can hop in a wave on hover.
    const soon = document.createElement('span');
    soon.className = 'work-soon';
    soon.setAttribute('role', 'img');
    soon.setAttribute('aria-label', 'Coming soon');
    [...'Coming soon'].forEach((letter, i) => {
      const span = document.createElement('span');
      span.textContent = letter;
      span.style.setProperty('--i', i);
      soon.append(span);
    });
    cover.append(soon);
  }
  if (piece.embed) {
    const frame = document.createElement('div');
    frame.className = 'work-embed';
    const iframe = document.createElement('iframe');
    iframe.src = piece.embed;
    iframe.title = `${piece.title}: video`;
    iframe.loading = 'lazy';
    iframe.allow = 'encrypted-media; picture-in-picture; web-share';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    frame.append(iframe);
    cover.append(frame);
  }
  if (piece.cover) {
    const image = document.createElement('img');
    image.src = piece.cover;
    image.alt = '';
    image.loading = 'lazy';
    cover.prepend(image);
  }
  const body = document.createElement('div');
  body.className = 'work-body';
  const title = document.createElement('h3');
  title.textContent = piece.title;
  const files = document.createElement('div');
  files.className = 'work-files';
  files.append(...piece.files.map(workFile));
  body.append(title, files);
  card.append(cover, body);
  if (featured) bento.append(card);
  else if (index >= bentoStart) bentoSide.append(card);
  else workGrid.append(card);
});
workGrid.append(bento);
videoDialog.addEventListener('close', () => { videoFrame.src = 'about:blank'; });

if ('IntersectionObserver' in window) {
  const links = document.querySelectorAll('nav a');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    });
  }, { rootMargin: '-15% 0px -55% 0px' });
  document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
}

// The seed packet opens three ways:
// 1. Drag the scissors along the dashed seam. Past 85% the strip tears off.
// 2. Tap (or press Enter on) the scissors, and they cut the seam by themselves.
// 3. Scroll. The first 40% of the way through the hero tears the strip off; from 30% on, the body drops away as the site comes up.
// Once the scissors have cut the strip, it stays off, even if you scroll back up.
const packet = document.querySelector('.packet');
const hero = document.getElementById('home');
const scissors = packet && packet.querySelector('.scissors');
const seam = packet && packet.querySelector('.packet-tear');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let cut = 0;
let torn = false;
let scrollTear = 0;
const showTear = () => packet.style.setProperty('--tear', (torn ? 1 : scrollTear).toFixed(3));
// The cut only moves forward: you can't un-cut paper.
const setCut = value => {
  cut = Math.max(cut, Math.min(1, value));
  packet.style.setProperty('--cut', cut.toFixed(3));
};
function finishCut() {
  if (torn) return;
  torn = true;
  setCut(1);
  packet.classList.add('is-torn');
  showTear();
  setTimeout(() => document.getElementById('idea').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }), reduceMotion ? 0 : 700);
}
if (packet && scissors) {
  let pressed = false;
  let dragged = false;
  let startX = 0;
  scissors.addEventListener('pointerdown', event => {
    pressed = true;
    dragged = false;
    startX = event.clientX;
    packet.classList.add('is-cutting');
    scissors.setPointerCapture(event.pointerId);
  });
  scissors.addEventListener('pointermove', event => {
    if (!pressed || torn) return;
    if (Math.abs(event.clientX - startX) > 4) dragged = true;
    if (!dragged) return;
    const box = seam.getBoundingClientRect();
    setCut((event.clientX - box.left - 22) / (box.width - 44));
    if (cut >= 0.85) finishCut();
  });
  const release = () => { pressed = false; };
  scissors.addEventListener('pointerup', release);
  scissors.addEventListener('pointercancel', release);
  // A tap or Enter runs the cut from wherever the scissors are to the end of the seam.
  scissors.addEventListener('click', () => {
    if (dragged) { dragged = false; return; }
    if (torn) return;
    packet.classList.add('is-cutting');
    if (reduceMotion) { finishCut(); return; }
    const from = cut;
    const start = performance.now();
    const step = now => {
      const t = Math.min(1, (now - start) / 900);
      const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      setCut(from + (1 - from) * eased);
      if (t < 1) requestAnimationFrame(step);
      else finishCut();
    };
    requestAnimationFrame(step);
  });
}
if (packet && !reduceMotion) {
  let queued = false;
  const tear = () => {
    queued = false;
    const progress = Math.min(1, Math.max(0, scrollY / (hero.offsetHeight * 0.7)));
    scrollTear = Math.min(1, progress / 0.4);
    showTear();
    packet.style.setProperty('--open', Math.max(0, (progress - 0.3) / 0.7).toFixed(3));
  };
  addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(tear); }
  }, { passive: true });
  tear();
}

const headerVideo = document.querySelector('.footer-video');
if (headerVideo) {
  headerVideo.defaultPlaybackRate = 0.75;
  const slowHeaderVideo = () => { headerVideo.playbackRate = 0.75; };
  headerVideo.addEventListener('loadedmetadata', slowHeaderVideo);
  headerVideo.addEventListener('play', slowHeaderVideo);
  slowHeaderVideo();
}
