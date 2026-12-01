(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Theme initialization & persistence
  const root = document.documentElement;
  const themeButtons = document.querySelectorAll('.themes button');

  function applyTheme(theme) {
    const valid = ['teal', 'violet', 'amber'].includes(theme) ? theme : 'teal';
    root.dataset.theme = valid;
    themeButtons.forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.t === valid));
    });
    try {
      localStorage.setItem('theme', valid);
    } catch (e) {}
  }

  let savedTheme = 'teal';
  try {
    savedTheme = localStorage.getItem('theme') || 'teal';
  } catch (e) {}
  applyTheme(savedTheme);

  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.t));
  });

  // Shared helper to escape HTML safely
  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Generate tailored SVG device mockups for each project
  function renderProjectMockup(p) {
    if (p.device === 'mobile') {
      return `
        <svg viewBox="0 0 360 220" role="img" aria-label="${esc(p.name)} mobile app preview">
          <g transform="translate(52,18)">
            <rect x="0" y="0" width="110" height="184" rx="18" fill="#111827" />
            <rect x="5" y="6" width="100" height="172" rx="13" fill="#FFFFFF" />
            <rect x="38" y="10" width="34" height="5" rx="2.5" fill="#111827" />
            <rect x="14" y="26" width="82" height="28" rx="8" fill="${p.accent}" opacity="0.16" />
            <rect x="22" y="34" width="52" height="6" rx="3" fill="${p.accent}" />
            <rect x="22" y="43" width="34" height="4" rx="2" fill="#6B7280" />
            <rect x="14" y="62" width="82" height="46" rx="10" fill="${p.accent}" opacity="0.9" />
            <text x="55" y="89" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700" font-family="Outfit, sans-serif">${esc(p.shortTitle)}</text>
            <rect x="14" y="116" width="38" height="26" rx="6" fill="#F3F4F6" />
            <rect x="58" y="116" width="38" height="26" rx="6" fill="#F3F4F6" />
            <rect x="14" y="150" width="82" height="18" rx="9" fill="#111827" />
          </g>
          <g transform="translate(192,28)">
            <rect x="0" y="0" width="110" height="174" rx="18" fill="#111827" />
            <rect x="5" y="6" width="100" height="162" rx="13" fill="#FFFFFF" />
            <rect x="38" y="10" width="34" height="5" rx="2.5" fill="#111827" />
            <circle cx="55" cy="44" r="16" fill="${p.accent}" opacity="0.2" />
            <circle cx="55" cy="44" r="8" fill="${p.accent}" />
            <rect x="16" y="70" width="78" height="8" rx="4" fill="#111827" opacity="0.85" />
            <rect x="24" y="84" width="62" height="6" rx="3" fill="#9CA3AF" />
            <rect x="14" y="100" width="82" height="20" rx="6" fill="#F3F4F6" />
            <rect x="14" y="126" width="82" height="20" rx="6" fill="#F3F4F6" />
            <rect x="14" y="152" width="82" height="10" rx="5" fill="${p.accent}" />
          </g>
        </svg>`;
    }

    return `
      <svg viewBox="0 0 360 220" role="img" aria-label="${esc(p.name)} web platform preview">
        <g transform="translate(26,18)">
          <rect x="18" y="0" width="272" height="164" rx="12" fill="#111827" />
          <rect x="26" y="8" width="256" height="148" rx="6" fill="#FFFFFF" />
          <rect x="26" y="8" width="54" height="148" fill="#1F2937" />
          <circle cx="40" cy="24" r="6" fill="${p.accent}" />
          <rect x="34" y="42" width="36" height="5" rx="2.5" fill="#9CA3AF" />
          <rect x="34" y="55" width="30" height="5" rx="2.5" fill="#6B7280" />
          <rect x="34" y="68" width="34" height="5" rx="2.5" fill="#6B7280" />
          <rect x="34" y="81" width="26" height="5" rx="2.5" fill="#6B7280" />
          <rect x="92" y="20" width="120" height="10" rx="4" fill="#111827" />
          <text x="92" y="44" fill="#4B5563" font-size="9" font-weight="600" font-family="Outfit, sans-serif">${esc(p.shortTitle)}</text>
          <rect x="92" y="54" width="56" height="36" rx="6" fill="${p.accent}" opacity="0.18" />
          <rect x="155" y="54" width="56" height="36" rx="6" fill="#F3F4F6" />
          <rect x="218" y="54" width="54" height="36" rx="6" fill="#F3F4F6" />
          <rect x="92" y="98" width="180" height="46" rx="8" fill="#F9FAFB" stroke="#E5E7EB" />
          <rect x="104" y="122" width="16" height="16" rx="3" fill="${p.accent}" opacity="0.5" />
          <rect x="128" y="114" width="16" height="24" rx="3" fill="${p.accent}" opacity="0.75" />
          <rect x="152" y="106" width="16" height="32" rx="3" fill="${p.accent}" />
          <rect x="176" y="118" width="16" height="20" rx="3" fill="${p.accent}" opacity="0.65" />
          <rect x="200" y="108" width="16" height="30" rx="3" fill="${p.accent}" opacity="0.9" />
          <rect x="224" y="112" width="16" height="26" rx="3" fill="${p.accent}" opacity="0.7" />
          <path d="M2 168 H306 L296 180 H12 Z" fill="#374151" />
        </g>
      </svg>`;
  }

  window.renderProjectMockup = renderProjectMockup;

  // Reusable interactive screen carousel for multi-screen projects
  function mountScreenCarousel(container, project) {
    if (!container || !project.screens || !project.screens.length) return;
    const allScreens = project.screens;
    const groups = ['All', ...new Set(allScreens.map(s => s.group))];
    let activeGroup = 'All';
    let currentIndex = 0;

    function filtered() {
      return activeGroup === 'All'
        ? allScreens
        : allScreens.filter(s => s.group === activeGroup);
    }

    function render() {
      const list = filtered();
      if (currentIndex >= list.length) currentIndex = 0;
      const item = list[currentIndex];

      container.innerHTML = `
        <div class="carousel-wrap">
          <div class="carousel-top">
            <div class="filters" role="group" aria-label="Filter screens">
              ${groups.map(g => {
                const count = g === 'All' ? allScreens.length : allScreens.filter(s => s.group === g).length;
                return `<button type="button" class="filter-btn ${g === activeGroup ? 'active' : ''}" data-c-group="${esc(g)}">${esc(g)} (${count})</button>`;
              }).join('')}
            </div>
            <span class="carousel-counter">${currentIndex + 1} / ${list.length}</span>
          </div>

          <div class="carousel-frame">
            <button type="button" class="carousel-arrow prev" data-c-nav="-1" aria-label="Previous screen">‹</button>
            <div class="carousel-stage ${item.theme === 'dark' ? 'is-dark' : 'is-light'} ${item.scroll ? 'is-scroll' : ''}">
              <img src="${esc(item.src)}" alt="${esc(item.title)}">
            </div>
            <button type="button" class="carousel-arrow next" data-c-nav="1" aria-label="Next screen">›</button>
          </div>

          <div class="carousel-caption">
            <div>
              <span class="tagline">${esc(item.group)}</span>
              <strong>${esc(item.title)}</strong>
              ${item.scroll ? '<span class="scroll-hint">Scroll inside frame ↓</span>' : ''}
            </div>
            <p class="muted">${esc(item.caption)}</p>
          </div>

          <div class="carousel-thumbs" role="list" aria-label="Screen thumbnails">
            ${list.map((s, i) => `
              <button type="button" class="carousel-thumb ${i === currentIndex ? 'active' : ''} ${s.theme === 'dark' ? 'is-dark' : 'is-light'}" data-c-idx="${i}" aria-label="View ${esc(s.title)}" title="${esc(s.title)}">
                <img src="${esc(s.src)}" alt="${esc(s.title)}" loading="lazy">
              </button>`).join('')}
          </div>
        </div>`;

      const activeThumb = container.querySelector('.carousel-thumb.active');
      if (activeThumb) {
        activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }

    function navigate(delta) {
      const list = filtered();
      currentIndex = (currentIndex + delta + list.length) % list.length;
      render();
    }

    container.onclick = e => {
      const gBtn = e.target.closest('[data-c-group]');
      if (gBtn) {
        activeGroup = gBtn.dataset.cGroup;
        currentIndex = 0;
        render();
        return;
      }
      const navBtn = e.target.closest('[data-c-nav]');
      if (navBtn) {
        navigate(Number(navBtn.dataset.cNav));
        return;
      }
      const thumbBtn = e.target.closest('[data-c-idx]');
      if (thumbBtn) {
        currentIndex = Number(thumbBtn.dataset.cIdx);
        render();
      }
    };

    const ownerDialog = container.closest('dialog');
    const keyTarget = ownerDialog || container;
    keyTarget.onkeydown = e => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigate(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        navigate(1);
      }
    };

    let touchStartX = null;
    container.ontouchstart = e => {
      if (!e.target.closest('.carousel-stage')) return;
      touchStartX = e.changedTouches[0].clientX;
    };
    container.ontouchend = e => {
      if (touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 40) navigate(dx < 0 ? 1 : -1);
    };

    render();
  }

  window.mountScreenCarousel = mountScreenCarousel;

  // Toast helper
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  // Copy buttons
  document.addEventListener('click', async e => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      showToast('Copied: ' + value);
    } catch (err) {
      const tmp = document.createElement('input');
      tmp.value = value;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      tmp.remove();
      showToast('Copied: ' + value);
    }
  });

  // Mobile drawer toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    };
    menuToggle.addEventListener('click', () => {
      const opening = mobileDrawer.hidden;
      mobileDrawer.hidden = !opening;
      menuToggle.setAttribute('aria-expanded', String(opening));
    });
    mobileDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));
    document.addEventListener('click', e => {
      if (!mobileDrawer.hidden && !mobileDrawer.contains(e.target) && !menuToggle.contains(e.target)) {
        closeDrawer();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 780 && !mobileDrawer.hidden) closeDrawer();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !mobileDrawer.hidden) closeDrawer();
    });
  }

  // Marquee
  const trackEl = document.getElementById('track');
  if (trackEl && typeof PROJECTS !== 'undefined') {
    const tile = p => `
      <div class="tile" style="--c:${p.color}">
        <span>${esc(p.category)}</span>
        <b>${esc(p.name)}</b>
      </div>`;
    trackEl.innerHTML = PROJECTS.map(tile).join('').repeat(2);
  }

  // Portfolio Grid & Filters
  const projectsEl = document.getElementById('projects');
  const filterBtns = document.querySelectorAll('.filter-btn');

  function renderProjects(filter = 'all') {
    if (!projectsEl || typeof PROJECTS === 'undefined') return;
    const list = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.filterGroup === filter);
    projectsEl.innerHTML = list.map(p => {
      const hasScreens = p.screens && p.screens.length;
      const thumbBg = p.cover && p.coverTheme === 'dark' ? '#07090F' : p.color;
      const thumbVisual = p.cover
        ? `<img class="thumb-img" src="${esc(p.cover)}" alt="${esc(p.name)} screen preview" loading="lazy">`
        : renderProjectMockup(p);
      const countBadge = hasScreens ? `<span class="screens-pill">${p.screens.length} Screens</span>` : '';

      return `
      <article class="project card">
        <div class="thumb ${p.cover ? 'has-image' : ''}" style="--c:${thumbBg}" ${p.cover ? `data-quick-project="${p.id}" role="button" tabindex="0" aria-label="Preview ${esc(p.name)} screens"` : ''}>${thumbVisual}${countBadge}</div>
        <div class="project-top">
          <h3>${esc(p.name)}</h3>
          <span class="tagline">${esc(p.category)}</span>
        </div>
        <p class="muted">${esc(p.summary)}</p>
        <div class="project-actions">
          <button type="button" class="btn-quick" data-quick-project="${p.id}">${hasScreens ? `View ${p.screens.length} Screens` : 'Quick Preview'}</button>
          <a class="btn-case" href="project.html?p=${p.id}">Case Study ↗</a>
        </div>
      </article>`;
    }).join('');
  }

  if (projectsEl) {
    renderProjects('all');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProjects(btn.dataset.filter);
      });
    });
  }

  // Project Quick Preview Modal
  const projectModal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const closeProjectModal = document.getElementById('close-project-modal');

  if (projectModal && modalBody) {
    function openProjectPreview(projectId) {
      const p = PROJECTS.find(x => x.id === projectId);
      if (!p) return;

      const hasScreens = p.screens && p.screens.length;
      modalBody.innerHTML = `
        <span class="tag">${esc(p.category)}</span>
        <h2 id="modal-title">${esc(p.name)}</h2>
        <p class="muted">${esc(p.summary)}</p>
        <div id="modal-media"></div>
        <ul class="meta">
          <li><span class="muted">Role</span><strong>${esc(p.role)}</strong></li>
          <li><span class="muted">Timeline</span><strong>${esc(p.timeline)}</strong></li>
          <li><span class="muted">Tools</span><strong>${esc(p.tools.join(', '))}</strong></li>
        </ul>
        <div class="case-grid">
          <div class="card case-box">
            <h3>Challenge</h3>
            <p>${esc(p.challenge)}</p>
          </div>
          <div class="card case-box">
            <h3>Solution</h3>
            <p>${esc(p.solution)}</p>
          </div>
        </div>
        <div class="actions">
          <a class="btn" href="project.html?p=${p.id}">Open Full Case Study ↗</a>
          <a class="btn btn-ghost" href="#contact" id="modal-hire-link">Inquire About Similar Work</a>
        </div>`;

      projectModal.onkeydown = null;
      const modalMedia = document.getElementById('modal-media');
      if (hasScreens) {
        modalMedia.className = 'modal-carousel-host';
        mountScreenCarousel(modalMedia, p);
      } else {
        modalMedia.className = 'modal-thumb';
        modalMedia.style.background = p.color;
        modalMedia.innerHTML = renderProjectMockup(p);
      }

      const hireLink = document.getElementById('modal-hire-link');
      if (hireLink) {
        hireLink.addEventListener('click', () => projectModal.close());
      }
      projectModal.showModal();
    }

    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-quick-project]');
      if (!btn) return;
      openProjectPreview(btn.dataset.quickProject);
    });

    document.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const el = e.target.closest('[data-quick-project][role="button"]');
      if (!el) return;
      e.preventDefault();
      openProjectPreview(el.dataset.quickProject);
    });

    if (closeProjectModal) closeProjectModal.addEventListener('click', () => projectModal.close());
    projectModal.addEventListener('click', e => {
      if (e.target === projectModal) projectModal.close();
    });
  }

  // Toolkit & Resume Tabs Population
  const toolkitGrid = document.getElementById('toolkit-grid');
  if (toolkitGrid && typeof TOOLS !== 'undefined') {
    toolkitGrid.innerHTML = TOOLS.map(t => `
      <li>
        <div class="tool-badge" aria-hidden="true">${esc(t.badge)}</div>
        <strong>${esc(t.name)}</strong>
        <span>${esc(t.note)}</span>
      </li>`).join('');
  }

  const aboutBio = document.getElementById('about-bio');
  if (aboutBio && typeof PROFILE !== 'undefined') {
    aboutBio.textContent = PROFILE.bio;
  }

  const expList = document.getElementById('experience-list');
  if (expList && typeof EXPERIENCE !== 'undefined') {
    expList.innerHTML = EXPERIENCE.map(item => `
      <article class="timeline-card">
        <span class="timeline-period">${esc(item.period)}</span>
        <span class="timeline-org">${esc(item.company)}</span>
        <h4>${esc(item.role)}</h4>
        <p>${esc(item.summary)}</p>
        ${item.highlights && item.highlights.length ? `<ul class="timeline-bullets">${item.highlights.map(h => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
      </article>`).join('');
  }

  const eduList = document.getElementById('education-list');
  if (eduList && typeof EDUCATION !== 'undefined') {
    eduList.innerHTML = EDUCATION.map(item => `
      <article class="timeline-card">
        <span class="timeline-period">${esc(item.period)}</span>
        <span class="timeline-org">${esc(item.institution)}</span>
        <h4>${esc(item.degree)}</h4>
      </article>`).join('');
  }

  const barsEl = document.getElementById('bars');
  if (barsEl && typeof SKILLS !== 'undefined') {
    barsEl.innerHTML = SKILLS.map(([name, val]) => `
      <li>
        <span>${esc(name)}</span>
        <b>${val}%</b>
        <i style="--v:${val}%"></i>
      </li>`).join('');
  }

  const extraSkillsEl = document.getElementById('extra-skills');
  if (extraSkillsEl && typeof EXTRA_SKILLS !== 'undefined') {
    extraSkillsEl.innerHTML = `
      <span class="muted">Additional Competencies:</span>
      ${EXTRA_SKILLS.map(s => `<span class="tagline">${esc(s)}</span>`).join('')}`;
  }

  const resumeToolsEl = document.getElementById('resume-tools-list');
  if (resumeToolsEl && typeof TOOLS !== 'undefined') {
    resumeToolsEl.innerHTML = TOOLS.map(t => `
      <article class="tool-card">
        <div class="tool-badge" aria-hidden="true">${esc(t.badge)}</div>
        <h4>${esc(t.name)}</h4>
        <p>${esc(t.note)}</p>
      </article>`).join('');
  }

  // Accessible Tabs with keyboard navigation
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

  function activateTab(tab) {
    tabs.forEach(t => {
      const selected = t === tab;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
    });
    panels.forEach(p => {
      p.hidden = p.id !== tab.dataset.tab;
    });
  }

  if (tabs.length) {
    tabs.forEach((tab, idx) => {
      tab.tabIndex = idx === 0 ? 0 : -1;
      tab.addEventListener('click', () => activateTab(tab));
      tab.addEventListener('keydown', e => {
        let next = idx;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        else return;

        e.preventDefault();
        tabs[next].focus();
        activateTab(tabs[next]);
      });
    });
  }

  // Social Links
  const socialLinks = document.getElementById('social-links');
  if (socialLinks && typeof PROFILE !== 'undefined') {
    socialLinks.innerHTML = PROFILE.socials.map(s => `
      <a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.label)} (${esc(s.note)})" title="${esc(s.label)}">${esc(s.short)}</a>`).join('');
  }

  // Contact Form -> Compose Mailto
  const contactForm = document.getElementById('contact-form');
  if (contactForm && typeof PROFILE !== 'undefined') {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(contactForm);
      const senderName = String(fd.get('senderName') || '').trim();
      const senderEmail = String(fd.get('senderEmail') || '').trim();
      const message = String(fd.get('message') || '').trim();
      const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName}`);
      const body = encodeURIComponent(`Hi Rahul,\n\n${message}\n\nFrom: ${senderName}\nReply to: ${senderEmail}`);
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      showToast('Opening your email app...');
    });
  }

  // Printable Resume Modal
  const resumeModal = document.getElementById('resume-modal');
  const printableResume = document.getElementById('printable-resume');
  const closeResumeModal = document.getElementById('close-resume-modal');
  const printResumeBtn = document.getElementById('print-resume-btn');

  function buildPrintableResume() {
    if (!printableResume || typeof PROFILE === 'undefined') return;
    printableResume.innerHTML = `
      <div class="pr-head">
        <div>
          <h2>${esc(PROFILE.fullName)}</h2>
          <p>${esc(PROFILE.role)} · ${esc(PROFILE.experienceYears)} Experience</p>
        </div>
        <div class="pr-contact">
          <div>${esc(PROFILE.email)}</div>
          <div>${esc(PROFILE.phone)}</div>
          <div>${esc(PROFILE.location)} · Languages: ${esc(PROFILE.languages)}</div>
        </div>
      </div>

      <div class="pr-sec">
        <h3>Profile</h3>
        <p>${esc(PROFILE.bio)}</p>
      </div>

      <div class="pr-grid">
        <div>
          <div class="pr-sec">
            <h3>Experience</h3>
            ${EXPERIENCE.map(x => `
              <p><strong>${esc(x.role)}</strong> — ${esc(x.company)} (${esc(x.period)})<br>${esc(x.summary)}</p>
            `).join('')}
          </div>
          <div class="pr-sec">
            <h3>Selected Projects</h3>
            <ul>
              ${PROJECTS.map(p => `<li><strong>${esc(p.name)}</strong> (${esc(p.category)}): ${esc(p.summary)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div>
          <div class="pr-sec">
            <h3>Education</h3>
            ${EDUCATION.map(ed => `
              <p><strong>${esc(ed.degree)}</strong><br>${esc(ed.institution)} (${esc(ed.period)})</p>
            `).join('')}
          </div>
          <div class="pr-sec">
            <h3>Core Skills</h3>
            <ul>
              ${SKILLS.map(([s, v]) => `<li>${esc(s)} — ${v}%</li>`).join('')}
            </ul>
          </div>
          <div class="pr-sec">
            <h3>Design Tools</h3>
            <p>${TOOLS.map(t => esc(t.name)).join(' · ')}</p>
          </div>
        </div>
      </div>`;
  }

  function openResumeModal() {
    if (!resumeModal) return;
    buildPrintableResume();
    if (mobileDrawer && !mobileDrawer.hidden) {
      mobileDrawer.hidden = true;
      if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    }
    resumeModal.showModal();
  }

  ['open-resume-nav', 'open-resume-mobile', 'open-resume-hero', 'open-resume-about', 'open-resume-footer'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', openResumeModal);
  });

  if (closeResumeModal && resumeModal) {
    closeResumeModal.addEventListener('click', () => resumeModal.close());
    resumeModal.addEventListener('click', e => {
      if (e.target === resumeModal) resumeModal.close();
    });
  }

  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => window.print());
  }
})();
