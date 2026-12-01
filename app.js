(() => {
  'use strict';

  const STORAGE_KEY_REFLECTIONS = 'academic_portfolio_reflections_v1';

  const SECTIONS = {
    about: {
      title: 'نبذة عني',
      subtitle: 'الهوية الأكاديمية والفلسفة التعليمية',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>`,
      render: renderAbout
    },
    courses: {
      title: 'مقرراتي',
      subtitle: 'المساقات الدراسية والمخرجات المعرفية (2026 — 2027)',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a2 2 0 0 1 2 2v14.5a1.5 1.5 0 0 0-1.5-1.5H4.5A2.5 2.5 0 0 1 2 15.5v-10Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a2 2 0 0 0-2 2v14.5a1.5 1.5 0 0 1 1.5-1.5h6a2.5 2.5 0 0 0 2.5-2.5v-10Z"/></svg>`,
      render: renderCourses
    },
    projects: {
      title: 'مشاريعي',
      subtitle: 'النماذج التصميمية والتطبيقات التعليمية التفاعلية',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7.5 12 4l6 3.5-6 3.5-6-3.5Z"/><path d="M4 12.5h16"/><path d="M5.5 16.5h13"/><path d="M7.5 20h9"/></svg>`,
      render: renderProjects
    },
    skills: {
      title: 'مهاراتي',
      subtitle: 'الكفايات التربوية والتقنية في تصميم التعليم',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.8 10.65c.65.54 1.15 1.35 1.3 2.35h5c.15-1 .65-1.81 1.3-2.35A6 6 0 0 0 12 3Z"/></svg>`,
      render: renderSkills
    },
    reflections: {
      title: 'تأملاتي',
      subtitle: 'قراءات نقدية وتأملات مهنية خلال الرحلة الأكاديمية',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3"/><path d="M9 4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1H9V4Z"/><path d="M8 10h4"/><path d="M8 14h3"/><path d="m14.5 16.5 4.8-4.8a1.4 1.4 0 0 0-2-2l-4.8 4.8-.5 2.5 2.5-.5Z"/></svg>`,
      render: renderReflections
    },
    certificates: {
      title: 'شهاداتي',
      subtitle: 'الاعتمادات المهنية وورش العمل التخصصية',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5"/><path d="M9.5 13.5 8 21l4-2 4 2-1.5-7.5"/></svg>`,
      render: renderCertificates
    }
  };

  const COURSES_DATA = [
    {
      title: 'أسس تصميم التعليم',
      semester: 'الفصل الأول',
      code: 'EDT 501',
      desc: 'دراسة نماذج التصميم التعليمي (ADDIE، ديك وكاري، ميريل) وتطبيقها في بناء وحدات تعلم فعّالة.',
      tags: ['نموذج ADDIE', 'تحليل المتعلمين', 'الأهداف السلوكية']
    },
    {
      title: 'تطوير الوسائط المتعددة التعليمية',
      semester: 'الفصل الأول',
      code: 'EDT 504',
      desc: 'تطبيق مبادئ ماير للتعلم بالوسائط المتعددة وإنتاج محتوى بصري وتفاعلي يقلل العبء المعرفي.',
      tags: ['نظرية ماير', 'الإنفوجرافيك', 'المونتاج التعليمي']
    },
    {
      title: 'بيئات التعلم الإلكترونية والرقمية',
      semester: 'الفصل الثاني',
      code: 'EDT 510',
      desc: 'تصميم وإدارة أنظمة إدارة التعلم (LMS) وتكامل أدوات التفاعل المتزامن وغير المتزامن.',
      tags: ['Moodle', 'SCORM', 'التعلم المدمج']
    },
    {
      title: 'الذكاء الاصطناعي في التعليم',
      semester: 'الفصل الثاني',
      code: 'EDT 518',
      desc: 'توظيف تطبيقات الذكاء الاصطناعي التوليدي في تخصيص التعلم وبناء المساعدات التعليمية الذكية.',
      tags: ['التعلم التكيفي', 'هندسة الأوامر', 'الأخلاقيات الرقمية']
    }
  ];

  const PROJECTS_DATA = [
    {
      title: 'وحدة تعليمية تفاعلية في مهارات البحث الرقمي',
      category: 'تصميم تعليمي',
      status: 'مكتمل',
      desc: 'تصميم وحدة تعلم إلكتروني متكاملة وفق نموذج ADDIE تتضمن سيناريوهات محاكاة واختبارات تكوينية.',
      tags: ['Articulate Storyline', 'ADDIE', 'تقويم تكويني']
    },
    {
      title: 'منصة مصغرة للتعلم القائم على المشاريع',
      category: 'تقنيات ناشئة',
      status: 'نموذج أولي',
      desc: 'تطوير بيئة ويب تفاعلية تدعم العمل التعاوني بين الطلبة مع لوحة متابعة لتقدم الفرق.',
      tags: ['HTML/CSS/JS', 'UX تعليمي', 'تعلم تعاوني']
    },
    {
      title: 'سلسلة فيديوهات تفاعلية لشرح مفاهيم البرمجة',
      category: 'وسائط متعددة',
      status: 'مكتمل',
      desc: 'إنتاج دروس مرئية مدعومة بأسئلة تفاعلية مدمجة لرفع معدل الاستبقاء المعرفي.',
      tags: ['H5P', 'تصميم حركي', 'نظرية العبء المعرفي']
    },
    {
      title: 'دليل توظيف الذكاء الاصطناعي للمعلمين',
      category: 'تقنيات ناشئة',
      status: 'مكتمل',
      desc: 'حقيبة تدريبية رقمية تفاعلية تساعد أعضاء هيئة التدريس على إعداد الأنشطة والتقويم بمساعدة الذكاء الاصطناعي.',
      tags: ['حقيبة تدريبية', 'AI في التعليم', 'تصميم تجربة التعلم']
    }
  ];

  const SKILLS_GROUPS = [
    {
      group: 'تصميم التعليم والمنهجية',
      items: [
        { name: 'نماذج التصميم التعليمي (ADDIE / SAM)', level: 92 },
        { name: 'صياغة الأهداف ومواءمة التقويم', level: 90 },
        { name: 'تصميم تجربة المتعلم (LXD)', level: 86 }
      ]
    },
    {
      group: 'الأدوات والتقنيات التعليمية',
      items: [
        { name: 'أدوات التأليف الإلكتروني (Storyline / H5P)', level: 88 },
        { name: 'إدارة أنظمة التعلم (LMS / Moodle)', level: 85 },
        { name: 'تطوير الويب التفاعلي (HTML / CSS / JS)', level: 82 }
      ]
    }
  ];

  const DEFAULT_REFLECTIONS = [
    {
      id: 'ref-1',
      title: 'من التلقين إلى التصميم المتمحور حول المتعلم',
      date: 'نوفمبر 2026',
      body: 'أدركت خلال دراسة نماذج التصميم التعليمي أن التقنية وحدها لا تصنع تعلماً عميقاً؛ بل يبدأ الأثر الحقيقي من فهم احتياجات المتعلم وبناء أنشطة تحفز التفكير النقدي.'
    },
    {
      id: 'ref-2',
      title: 'توازن العبء المعرفي في الوسائط الرقمية',
      date: 'ديسمبر 2026',
      body: 'تطبيق مبادئ ماير على مشاريعي العملية غيّر نظرتي لتصميم الشرائح والفيديو التعليمي؛ فالبساطة والوضوح البصري يضاعفان التركيز والاستيعاب.'
    }
  ];

  const CERTIFICATES_DATA = [
    {
      title: 'شهادة تصميم التعلم الإلكتروني الاحترافي',
      issuer: 'أكاديمية تكنولوجيا التعليم',
      year: '2026',
      credential: 'ID: EDT-2026-412'
    },
    {
      title: 'ورشة تطبيقات الذكاء الاصطناعي في التعليم العالي',
      issuer: 'مركز الابتكار التربوي',
      year: '2026',
      credential: '15 ساعة تدريبية'
    },
    {
      title: 'أساسيات تصميم تجربة المستخدم (UX) للمنتجات التعليمية',
      issuer: 'منصة مهارات المستقبل',
      year: '2027',
      credential: 'شهادة إتمام معتمدة'
    }
  ];

  // DOM Elements
  const modal = document.getElementById('sectionModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalIcon = document.getElementById('modalIcon');
  const modalBody = document.getElementById('modalBody');
  const sectionSwitcher = document.getElementById('sectionSwitcher');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const toastEl = document.getElementById('toast');

  let activeSectionKey = null;
  let toastTimer = null;

  // Initialize card click handlers
  document.querySelectorAll('.nav-card').forEach((card) => {
    card.addEventListener('click', () => {
      const key = card.getAttribute('data-section');
      openSection(key);
    });
  });

  closeModalBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });

  function openSection(key) {
    const section = SECTIONS[key];
    if (!section) return;

    activeSectionKey = key;
    modalTitle.textContent = section.title;
    modalSubtitle.textContent = section.subtitle;
    modalIcon.innerHTML = section.icon;

    renderSwitcher(key);
    modalBody.innerHTML = '';
    section.render(modalBody);

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => {
      modal.classList.add('is-open');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!modal.classList.contains('is-open')) {
        modal.hidden = true;
      }
    }, 240);
  }

  function renderSwitcher(currentKey) {
    sectionSwitcher.innerHTML = '';
    Object.entries(SECTIONS).forEach(([key, sec]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `switcher-pill${key === currentKey ? ' active' : ''}`;
      btn.textContent = sec.title;
      btn.addEventListener('click', () => {
        if (key !== activeSectionKey) openSection(key);
      });
      sectionSwitcher.appendChild(btn);
    });
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2600);
  }

  /* ==================== SECTION RENDERERS ==================== */

  function renderAbout(container) {
    container.innerHTML = `
      <div class="content-card">
        <div class="about-profile">
          <div class="avatar-badge" aria-hidden="true">ت</div>
          <div class="profile-meta">
            <h3>باحث/ـة في تصميم التعليم والتكنولوجيا</h3>
            <p>برنامج الدراسات العليا — العام الأكاديمي 2026 – 2027</p>
          </div>
        </div>

        <div class="quote-box">
          "من المعرفة إلى الأثر: أسعى إلى تحويل النظريات التربوية وتقنيات التعلم الحديثة إلى تجارب تعليمية إنسانية، واضحة، وقابلة للقياس."
        </div>

        <div class="stats-row">
          <div class="stat-box">
            <span class="stat-value">4+</span>
            <span class="stat-label">مقررات تخصصية</span>
          </div>
          <div class="stat-box">
            <span class="stat-value">4</span>
            <span class="stat-label">مشاريع تطبيقية</span>
          </div>
          <div class="stat-box">
            <span class="stat-value">3</span>
            <span class="stat-label">شهادات مهنية</span>
          </div>
        </div>
      </div>

      <div class="content-card">
        <h4 class="item-title" style="margin-bottom: 0.5rem;">الرؤية والأهداف الأكاديمية</h4>
        <p class="item-desc">
          يركز هذا الملف على توثيق رحلة التطور المعرفي والمهاري في مجال تصميم التعليم والتكنولوجيا، بدءاً من تحليل الاحتياجات التعليمية وبناء المحتوى الرقمي، وصولاً إلى توظيف الذكاء الاصطناعي والوسائط التفاعلية لتحسين جودة مخرجات التعلم.
        </p>
      </div>
    `;
  }

  function renderCourses(container) {
    const semesters = ['الكل', 'الفصل الأول', 'الفصل الثاني'];
    let selected = 'الكل';

    const wrapper = document.createElement('div');
    const filterBar = createFilterBar(semesters, (val) => {
      selected = val;
      draw();
    });
    const grid = document.createElement('div');
    grid.className = 'inner-grid';

    wrapper.appendChild(filterBar);
    wrapper.appendChild(grid);
    container.appendChild(wrapper);

    function draw() {
      const items = selected === 'الكل'
        ? COURSES_DATA
        : COURSES_DATA.filter((c) => c.semester === selected);

      grid.innerHTML = items.map((c) => `
        <article class="item-card">
          <div class="item-top">
            <h3 class="item-title">${escapeHtml(c.title)}</h3>
            <span class="badge">${escapeHtml(c.code)}</span>
          </div>
          <p class="item-desc">${escapeHtml(c.desc)}</p>
          <div class="tags-list">
            <span class="tag">${escapeHtml(c.semester)}</span>
            ${c.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
          </div>
        </article>
      `).join('');
    }

    draw();
  }

  function renderProjects(container) {
    const categories = ['الكل', 'تصميم تعليمي', 'وسائط متعددة', 'تقنيات ناشئة'];
    let selected = 'الكل';

    const wrapper = document.createElement('div');
    const filterBar = createFilterBar(categories, (val) => {
      selected = val;
      draw();
    });
    const grid = document.createElement('div');
    grid.className = 'inner-grid';

    wrapper.appendChild(filterBar);
    wrapper.appendChild(grid);
    container.appendChild(wrapper);

    function draw() {
      const items = selected === 'الكل'
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter((p) => p.category === selected);

      grid.innerHTML = items.map((p) => `
        <article class="item-card">
          <div class="item-top">
            <h3 class="item-title">${escapeHtml(p.title)}</h3>
            <span class="badge">${escapeHtml(p.status)}</span>
          </div>
          <p class="item-desc">${escapeHtml(p.desc)}</p>
          <div class="tags-list">
            ${p.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
          </div>
        </article>
      `).join('');
    }

    draw();
  }

  function renderSkills(container) {
    container.innerHTML = SKILLS_GROUPS.map((group) => `
      <div class="content-card">
        <h3 class="item-title" style="margin-bottom: 1rem;">${escapeHtml(group.group)}</h3>
        ${group.items.map((skill) => `
          <div class="skill-item">
            <div class="skill-header">
              <span>${escapeHtml(skill.name)}</span>
              <span>${skill.level}%</span>
            </div>
            <div class="skill-track">
              <div class="skill-fill" data-level="${skill.level}"></div>
            </div>
          </div>
        `).join('')}
      </div>
    `).join('');

    // Animate progress bars after paint
    requestAnimationFrame(() => {
      container.querySelectorAll('.skill-fill').forEach((bar) => {
        bar.style.width = `${bar.getAttribute('data-level')}%`;
      });
    });
  }

  function renderReflections(container) {
    let reflections = loadReflections();

    container.innerHTML = `
      <div class="content-card">
        <h3 class="item-title" style="margin-bottom: 0.75rem;">أضف تأملاً جديداً</h3>
        <form class="reflection-form" id="reflectionForm">
          <input type="text" class="input-field" id="refTitle" placeholder="عنوان التأمل (مثال: تجربة تصميم نشاط تفاعلي)" required />
          <textarea class="textarea-field" id="refBody" placeholder="اكتب أبرز ما تعلمته والتحديات والحلول المقترحة..." required></textarea>
          <button type="submit" class="primary-btn">حفظ التأمل</button>
        </form>
      </div>
      <div id="reflectionsList"></div>
    `;

    const form = container.querySelector('#reflectionForm');
    const listEl = container.querySelector('#reflectionsList');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const titleInput = container.querySelector('#refTitle');
      const bodyInput = container.querySelector('#refBody');
      const title = titleInput.value.trim();
      const body = bodyInput.value.trim();
      if (!title || !body) return;

      const newItem = {
        id: `ref-${Date.now()}`,
        title,
        body,
        date: new Intl.DateTimeFormat('ar-SA', { month: 'long', year: 'numeric' }).format(new Date())
      };

      reflections = [newItem, ...reflections];
      saveReflections(reflections);
      form.reset();
      drawList();
      showToast('تم حفظ التأمل بنجاح');
    });

    function drawList() {
      listEl.innerHTML = reflections.map((r) => `
        <article class="content-card" style="margin-top: 1rem;">
          <div class="item-top" style="margin-bottom: 0.4rem;">
            <h4 class="item-title">${escapeHtml(r.title)}</h4>
            <span class="badge">${escapeHtml(r.date)}</span>
          </div>
          <p class="item-desc">${escapeHtml(r.body)}</p>
        </article>
      `).join('');
    }

    drawList();
  }

  function renderCertificates(container) {
    const grid = document.createElement('div');
    grid.className = 'inner-grid';
    grid.innerHTML = CERTIFICATES_DATA.map((cert) => `
      <article class="item-card cert-card">
        <span class="cert-issuer">${escapeHtml(cert.issuer)}</span>
        <h3 class="item-title">${escapeHtml(cert.title)}</h3>
        <div class="tags-list">
          <span class="tag">${escapeHtml(cert.year)}</span>
          <span class="tag">${escapeHtml(cert.credential)}</span>
        </div>
      </article>
    `).join('');

    container.appendChild(grid);
  }

  /* ==================== HELPERS ==================== */

  function createFilterBar(options, onSelect) {
    const bar = document.createElement('div');
    bar.className = 'filter-bar';
    options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-btn${idx === 0 ? ' active' : ''}`;
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        bar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        onSelect(opt);
      });
      bar.appendChild(btn);
    });
    return bar;
  }

  function loadReflections() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_REFLECTIONS);
      if (!raw) return [...DEFAULT_REFLECTIONS];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length ? parsed : [...DEFAULT_REFLECTIONS];
    } catch {
      return [...DEFAULT_REFLECTIONS];
    }
  }

  function saveReflections(items) {
    try {
      localStorage.setItem(STORAGE_KEY_REFLECTIONS, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
})();
