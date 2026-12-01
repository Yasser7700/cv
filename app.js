(() => {
  'use strict';

  const STORAGE_KEY_REFLECTIONS = 'academic_portfolio_reflections_v3';

  const COURSE_OUTCOMES = [
    { id: 'CLO1', text: 'التمييز بين المفاهيم والأنواع والخصائص والأدوار الأساسية لتقييم وتقويم التعلم.' },
    { id: 'CLO2', text: 'شرح أساليب التقويم المتنوعة وكيفية توظيفها في تقييم ودعم التعلم.' },
    { id: 'CLO3', text: 'تصميم أدوات تقييم هادفة لقياس نتائج التعلم بناءً على التغذية الراجعة وبيانات التعلم.' },
    { id: 'CLO4', text: 'الالتزام بالقواعد والمسؤوليات المهنية في التقييم والتقويم.' }
  ];

  const SECTIONS = {
    intro: {
      title: 'المقدمة',
      subtitle: 'التعريف بملف الإنجاز ومخرجات مقرر تقييم وتقويم التعلم',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a2 2 0 0 1 2 2v14.5a1.5 1.5 0 0 0-1.5-1.5H4.5A2.5 2.5 0 0 1 2 15.5v-10Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a2 2 0 0 0-2 2v14.5a1.5 1.5 0 0 1 1.5-1.5h6a2.5 2.5 0 0 0 2.5-2.5v-10Z"/></svg>`,
      render: renderIntro
    },
    cv: {
      title: 'السيرة الذاتية',
      subtitle: 'الهوية الأكاديمية، الكفايات المهنية، وأهداف التعلم المستمر',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>`,
      render: renderCV
    },
    artifacts: {
      title: 'الأعمال والشواهد',
      subtitle: 'المشاريع والتطبيقات المرتبطة بنواتج تعلم المقرر وتحليلها',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4.2l2 2.5H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/></svg>`,
      render: renderArtifacts
    },
    lectures: {
      title: 'تأملات المحاضرات',
      subtitle: 'التأملات الصفية المنظمة أثناء الدرس وبعد التعلّم',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3"/><path d="M9 4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1H9V4Z"/><path d="M8 10h4"/><path d="M8 14h3"/><path d="m14.5 16.5 4.8-4.8a1.4 1.4 0 0 0-2-2l-4.8 4.8-.5 2.5 2.5-.5Z"/></svg>`,
      render: renderLectures
    },
    finalReflection: {
      title: 'التأمل الختامي',
      subtitle: 'النمو العلمي والمهني، وأسئلة المسؤولية المهنية',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><path d="m15.5 8.5 4-4"/><path d="M17 4.5h2.5V7"/></svg>`,
      render: renderFinalReflection
    },
    selfEval: {
      title: 'التقييم الذاتي',
      subtitle: 'تقييم أداة القياس المصممة ومقارنتها قبل التعديل وبعده',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/><path d="m9 13 2 2 4-4"/></svg>`,
      render: renderSelfEval
    },
    peerEval: {
      title: 'تقييم الأقران',
      subtitle: 'الملاحظات المتبادلة وفق معايير الموضوعية والسرية والأدلة',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3"/><path d="M7.5 19a4.5 4.5 0 0 1 9 0"/><circle cx="5.5" cy="10" r="2.2"/><path d="M2.5 19a3.5 3.5 0 0 1 4.5-3.3"/><circle cx="18.5" cy="10" r="2.2"/><path d="M21.5 19a3.5 3.5 0 0 0-4.5-3.3"/></svg>`,
      render: renderPeerEval
    },
    feedback: {
      title: 'التغذية الراجعة',
      subtitle: 'أمثلة الملاحظات التطويرية وتوظيفها في تحسين أدوات القياس',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8A2.5 2.5 0 0 1 17.5 16H9l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5v-8Z"/><path d="M8 8h8"/><path d="M8 11.5h5"/></svg>`,
      render: renderFeedback
    },
    references: {
      title: 'المراجع',
      subtitle: 'المصادر والمراجع العلمية الموثقة وفق أسلوب APA المعتمد',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="4" height="15" rx="1"/><rect x="10" y="3" width="4" height="17" rx="1"/><path d="m16 6 3.5-.8 2.5 13.8-3.5.8L16 6Z"/></svg>`,
      render: renderReferences
    }
  };

  const ARTIFACTS_DATA = [
    {
      title: 'خريطة مفاهيمية مقارنة: القياس والتقييم والتقويم',
      category: 'مفاهيم وأسس',
      clo: 'CLO1',
      importance: 'توضيح الفروق الجوهرية بين القياس والتقييم والتقويم وأدوار التقويم التشخيصي والتكويني والختامي.',
      theoryLink: 'يرتبط بنموذج التقييم من أجل التعلم (Assessment for Learning) وتصنيف بلوم للأهداف المعرفية.',
      evidence: 'يعكس القدرة على التمييز الدقيق بين المفاهيم وتوظيف كل نوع في المرحلة المناسبة من التصميم التعليمي.'
    },
    {
      title: 'مصفوفة أساليب التقويم المتنوعة في البيئات الرقمية',
      category: 'أساليب التقويم',
      clo: 'CLO2',
      importance: 'مقارنة تطبيقية بين التقويم الأصيل، سلالم التقدير (Rubrics)، ملفات الإنجاز، والاختبارات التفاعلية.',
      theoryLink: 'مستند إلى نظرية المواءمة البنائية (Constructive Alignment) لبيغز في ربط النواتج بأساليب التقويم.',
      evidence: 'يُظهر القدرة على اختيار أسلوب التقويم الأنسب لطبيعة المهارة المستهدفة ودعم تعلم الطلبة.'
    },
    {
      title: 'تصميم أداة قياس هادفة (اختبار ومقياس تقدير تحليلي)',
      category: 'تصميم أدوات',
      clo: 'CLO3',
      importance: 'أداة قياس مصممة لقياس نواتج تعلم وحدة تعليمية رقمية بناءً على جدول مواصفات ومعايير صدق المحتوى.',
      theoryLink: 'مبني على خطوات بناء الاختبارات المحكية المرجع ومبادئ تصميم سلالم التقدير التحليلية.',
      evidence: 'يعكس إتقان صياغة الفقرات وربطها بنواتج التعلم، وتطويرها استناداً إلى التغذية الراجعة وبيانات التعلم.'
    },
    {
      title: 'ملف المسؤولية المهنية في التقييم والتقويم',
      category: 'المسؤولية المهنية',
      clo: 'CLO4',
      importance: 'تطبيق عملي لضوابط الموضوعية والسرية والاستناد إلى الأدلة أثناء تقييم العمل الذاتي وعمل الزميلة.',
      theoryLink: 'يجسّد ميثاق أخلاقيات التقييم التربوي ومعايير المسؤولية المهنية في التغذية الراجعة.',
      evidence: 'يثبت الالتزام بإصدار أحكام عادلة مبررة بأرقام الفقرات ومعايير واضحة بعيداً عن المجاملة.'
    }
  ];

  const SKILLS_GROUPS = [
    {
      group: 'كفايات التقييم والتقويم التربوي',
      items: [
        { name: 'التمييز بين مفاهيم وأنواع التقويم وأدوارها', level: 94 },
        { name: 'تصميم أدوات القياس وسلالم التقدير (Rubrics)', level: 91 },
        { name: 'تحليل بيانات التعلم وتوظيف التغذية الراجعة', level: 88 },
        { name: 'المسؤولية المهنية والموضوعية في تقويم الأقران', level: 95 }
      ]
    },
    {
      group: 'أدوات التصميم التعليمي والتقنية',
      items: [
        { name: 'نماذج التصميم التعليمي (ADDIE / SAM)', level: 92 },
        { name: 'أدوات التأليف والتقويم التفاعلي (Storyline / H5P)', level: 88 },
        { name: 'تطوير الويب التعليمي (HTML / CSS / JS)', level: 85 }
      ]
    }
  ];

  const STRUCTURED_REFLECTIONS = [
    {
      lessonTitle: 'المحاضرة الأولى: مدخل إلى تقييم وتقويم التعلم وأدوارهما',
      date: 'الوحدة الأولى',
      during: {
        thinkingSkills: 'التحليل والتقويم والتفكير النقدي؛ عبر مقارنة أمثلة لأدوات تقييم تقليدية وأخرى تكوينية.',
        activitiesImpact: 'ساعدتني المناقشات الصفية ودراسة الحالات على اكتشاف الفرق بين إعطاء درجة وتقديم تقويم داعم للتعلم.',
        teachingMethods: 'اعتمدت المحاضرة على التعلم النشط والعمل التعاوني، مما رسّخ المفاهيم من خلال التطبيق الفوري.'
      },
      after: {
        knowledgeGained: 'التمييز الدقيق بين القياس والتقييم والتقويم، وفهم وظائف التقويم التشخيصي والتكويني والختامي.',
        application: 'توظيف التقويم التكويني المستمر في الوحدات الرقمية التي أصممها قبل الانتقال للاختبار الختامي.',
        needMore: 'أحتاج إلى التعمق أكثر في تحليل الخصائص السيكومترية لأدوات القياس الإلكترونية.',
        feelings: 'حماس ورغبة في إعادة مراجعة أدوات التقييم السابقة التي صممتها وتطويرها.',
        advice: 'ربط كل سؤال أو نشاط أصممه بناتج تعلم محدد قبل البدء في كتابة المحتوى.'
      }
    }
  ];

  const DEFAULT_REFLECTIONS = [
    {
      id: 'ref-1',
      title: 'أثر التغذية الراجعة في إعادة بناء أداة القياس',
      date: 'نوفمبر 2026',
      body: 'تعلّمت خلال مراجعة تقويم الأقران أن الملاحظة الدقيقة المرتبطة برقم الفقرة وناتج التعلم تحوّل التقييم من حكم عام إلى خطة تحسين عملية واضحة.'
    }
  ];

  const APA_REFERENCES = [
    'زيتون، حسن حسين. (2007). أصول التقويم والقياس التربوي: المفهوم والتطبيقات. الدار الصولتية للتربية.',
    'علام، صلاح الدين محمود. (2016). القياس والتقويم التربوي في العملية التدريسية (ط. 6). دار المسيرة للنشر والتوزيع.',
    'Black, P., & Wiliam, D. (2009). Developing the theory of formative assessment. Educational Assessment, Evaluation and Accountability, 21(1), 5–31. https://doi.org/10.1007/s11092-008-9068-5',
    'Brookhart, S. M. (2013). How to create and use rubrics for formative assessment and grading. ASCD.',
    'Wiggins, G., & McTighe, J. (2005). Understanding by design (2nd ed.). ASCD.'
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

  document.querySelectorAll('.nav-card').forEach((card) => {
    card.addEventListener('click', () => {
      openSection(card.getAttribute('data-section'));
    });
  });

  closeModalBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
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
    requestAnimationFrame(() => modal.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!modal.classList.contains('is-open')) modal.hidden = true;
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
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* ==================== 9 SECTION RENDERERS ==================== */

  function renderIntro(container) {
    container.innerHTML = `
      <div class="content-card">
        <h3 class="item-title" style="margin-bottom:0.55rem;">مقدمة ملف الإنجاز الإلكتروني</h3>
        <p class="item-desc">
          يمثل هذا الملف الإلكتروني وثيقةً أكاديمية شاملة ومنظّمة تُجسّد تطور معارفي ومهاراتي في <strong>مقرر تقييم وتقويم التعلم</strong>، وتُبرز كفايتي المهنية كمصممة تعليمية قادرة على توظيف أدوات القياس والتقويم لأغراض التعلم بنقدٍ وموضوعية وفاعلية.
        </p>
        <div class="quote-box">
          "من المعرفة إلى الأثر: الانتقال من فهم مفاهيم التقويم نظرياً إلى تصميم أدوات قياس هادفة وتطويرها استناداً إلى الأدلة والتغذية الراجعة."
        </div>
      </div>

      <div class="clo-box" style="margin-top:1rem;">
        <h3 class="item-title">نواتج تعلم المقرر المستهدفة</h3>
        <ul class="clo-list">
          ${COURSE_OUTCOMES.map((c, idx) => `
            <li><span class="clo-num">${idx + 1}</span><span><strong>${c.id}:</strong> ${escapeHtml(c.text)}</span></li>
          `).join('')}
        </ul>
      </div>
    `;
  }

  function renderCV(container) {
    container.innerHTML = `
      <div class="content-card">
        <div class="about-profile">
          <div class="avatar-badge" aria-hidden="true">ت</div>
          <div class="profile-meta">
            <h3>مصممة تعليمية وباحثة في تقنيات التعليم</h3>
            <p>مقرر تقييم وتقويم التعلم — برنامج الدراسات العليا</p>
          </div>
        </div>

        <div class="stats-row">
          <div class="stat-box">
            <span class="stat-value">4</span>
            <span class="stat-label">نواتج تعلم محققة</span>
          </div>
          <div class="stat-box">
            <span class="stat-value">4</span>
            <span class="stat-label">أعمال وشواهد تحليلية</span>
          </div>
          <div class="stat-box">
            <span class="stat-value">5</span>
            <span class="stat-label">أدلة ممارسة مهنية</span>
          </div>
        </div>
      </div>

      ${SKILLS_GROUPS.map((group) => `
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
      `).join('')}

      <div class="content-card">
        <h4 class="item-title" style="margin-bottom: 0.5rem;">أهداف التعلم المستمر</h4>
        <ul class="clo-list">
          <li><span class="clo-num">1</span><span>تعميق المهارة في توظيف تحليلات التعلم (Learning Analytics) لتحسين صدق وثبات أدوات القياس.</span></li>
          <li><span class="clo-num">2</span><span>تصميم نماذج تغذية راجعة تكيفية مدعومة بالذكاء الاصطناعي تراعي الفروق الفردية.</span></li>
          <li><span class="clo-num">3</span><span>تعزيز ثقافة التقويم القائم على الأدلة والموضوعية في مشاريع التصميم التعليمي.</span></li>
        </ul>
      </div>
    `;

    requestAnimationFrame(() => {
      container.querySelectorAll('.skill-fill').forEach((bar) => {
        bar.style.width = `${bar.getAttribute('data-level')}%`;
      });
    });
  }

  function renderArtifacts(container) {
    const filters = ['الكل', 'CLO1', 'CLO2', 'CLO3', 'CLO4'];
    let selected = 'الكل';

    const wrapper = document.createElement('div');
    const filterBar = createFilterBar(filters, (val) => {
      selected = val;
      draw();
    });
    const list = document.createElement('div');

    wrapper.appendChild(filterBar);
    wrapper.appendChild(list);
    container.appendChild(wrapper);

    function draw() {
      const items = selected === 'الكل' ? ARTIFACTS_DATA : ARTIFACTS_DATA.filter((a) => a.clo === selected);
      list.innerHTML = items.map((a) => `
        <article class="content-card">
          <div class="item-top">
            <h3 class="item-title">${escapeHtml(a.title)}</h3>
            <span class="badge">${escapeHtml(a.clo)} &middot; ${escapeHtml(a.category)}</span>
          </div>
          <div class="analysis-grid">
            <div class="analysis-row"><strong>الأهمية والهدف:</strong> ${escapeHtml(a.importance)}</div>
            <div class="analysis-row"><strong>الربط بالمفاهيم والنماذج:</strong> ${escapeHtml(a.theoryLink)}</div>
            <div class="analysis-row"><strong>ما يعكسه من تعلم أو أداء:</strong> ${escapeHtml(a.evidence)}</div>
          </div>
        </article>
      `).join('');
    }
    draw();
  }

  function renderLectures(container) {
    const tabs = ['التأملات الصفية المنظمة', 'إضافة تأمل جديد'];
    let activeTab = tabs[0];

    const tabBar = createFilterBar(tabs, (val) => {
      activeTab = val;
      drawTab();
    });
    const contentArea = document.createElement('div');
    container.appendChild(tabBar);
    container.appendChild(contentArea);

    function drawTab() {
      if (activeTab === tabs[0]) {
        contentArea.innerHTML = STRUCTURED_REFLECTIONS.map((r) => `
          <article class="content-card">
            <div class="item-top">
              <h3 class="item-title">${escapeHtml(r.lessonTitle)}</h3>
              <span class="badge">${escapeHtml(r.date)}</span>
            </div>
            <h4 class="item-title" style="font-size:0.95rem; margin-top:0.75rem;">أثناء الدرس</h4>
            <div class="qa-block">
              <div class="qa-q">• ما أهم مهارات التفكير التي مارستها أثناء الدرس؟</div>
              <div class="qa-a">${escapeHtml(r.during.thinkingSkills)}</div>
            </div>
            <div class="qa-block">
              <div class="qa-q">• كيف ساعدتني أنشطة الدرس أو المناقشات في فهم الموضوع؟</div>
              <div class="qa-a">${escapeHtml(r.during.activitiesImpact)}</div>
            </div>
            <div class="qa-block">
              <div class="qa-q">• كيف عزّزت طرائق التدريس تعلّمي للدرس؟</div>
              <div class="qa-a">${escapeHtml(r.during.teachingMethods)}</div>
            </div>

            <h4 class="item-title" style="font-size:0.95rem; margin-top:1rem;">ثالثاً: بعد التعلّم</h4>
            <div class="qa-block">
              <div class="qa-q">• ما المعارف والمهارات التي اكتسبتها من هذا الدرس؟</div>
              <div class="qa-a">${escapeHtml(r.after.knowledgeGained)}</div>
            </div>
            <div class="qa-block">
              <div class="qa-q">• كيف يمكنني تطبيق هذا التعلّم في حياتي الدراسية أو المهنية؟</div>
              <div class="qa-a">${escapeHtml(r.after.application)}</div>
            </div>
            <div class="qa-block">
              <div class="qa-q">• ما الشيء الذي ما زلت بحاجة إلى فهمه أو تعلّمه أكثر؟</div>
              <div class="qa-a">${escapeHtml(r.after.needMore)}</div>
            </div>
            <div class="qa-block">
              <div class="qa-q">• ما المشاعر التي خرجت بها بعد انتهاء الدرس؟</div>
              <div class="qa-a">${escapeHtml(r.after.feelings)}</div>
            </div>
            <div class="qa-block">
              <div class="qa-q">• ما النصيحة التي أوجهها لنفسي في الدروس القادمة؟</div>
              <div class="qa-a">${escapeHtml(r.after.advice)}</div>
            </div>
          </article>
        `).join('');
      } else {
        renderCustomReflections(contentArea);
      }
    }

    drawTab();
  }

  function renderCustomReflections(container) {
    let reflections = loadReflections();

    container.innerHTML = `
      <div class="content-card">
        <h3 class="item-title" style="margin-bottom: 0.75rem;">أضف تأملاً جديداً</h3>
        <form class="reflection-form" id="reflectionForm">
          <input type="text" class="input-field" id="refTitle" placeholder="عنوان المحاضرة أو التأمل" required />
          <textarea class="textarea-field" id="refBody" placeholder="اكتب تأملك وربطه بنواتج التعلم..." required></textarea>
          <button type="submit" class="primary-btn">حفظ التأمل</button>
        </form>
      </div>
      <div id="reflectionsList"></div>
    `;

    const form = container.querySelector('#reflectionForm');
    const listEl = container.querySelector('#reflectionsList');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = container.querySelector('#refTitle').value.trim();
      const body = container.querySelector('#refBody').value.trim();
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

  function renderFinalReflection(container) {
    container.innerHTML = `
      <div class="content-card">
        <h3 class="item-title" style="margin-bottom:0.6rem;">التأمل الختامي: النمو العلمي والمهني</h3>
        <p class="item-desc" style="margin-bottom:0.75rem;">
          شكّل مقرر تقييم وتقويم التعلم نقطة تحول في ممارستي كمصممة تعليمية؛ إذ انتقلتُ من النظرة التقليدية للتقويم بوصفه إجراءً ختامياً لقياس الحفظ، إلى توظيفه كأداة تصميمية مستمرة تدعم التعلم وتوجّه قرارات التحسين (CLO1, CLO2).
        </p>
        <p class="item-desc">
          وقد انعكس ذلك عملياً في بناء أداة القياس وتطويرها استناداً إلى بيانات التعلم والتغذية الراجعة المتبادلة (CLO3)، مع الالتزام الصارم بالموضوعية والأمانة والسرية عند تقييم أعمالي وأعمال الأقران (CLO4).
        </p>
      </div>

      <div class="content-card">
        <h3 class="item-title" style="margin-bottom:0.65rem;">السؤال التأملي للمسؤولية المهنية</h3>
        <div class="quote-box" style="margin-top:0; margin-bottom:0.9rem;">
          "ما مدى التزامي بالموضوعية والمسؤولية المهنية عند تقييمي لعملي وعمل زميلتي؟ وما الدليل على ذلك؟"
        </div>
        <p class="item-desc">
          التزمتُ بالموضوعية الكاملة عبر استناد جميع أحكامي إلى معايير سلم التقدير المعتمد بعيداً عن المجاملة أو الانطباع الشخصي؛ والدليل على ذلك هو رصد نقاط التحسين في أداتي الشخصية (الفقرتان 3 و6) بنفس الدقة التي قوّمتُ بها عمل زميلتي، مع الإشارة إلى أرقام الفقرات ومسوغات التعديل وحفظ سرية العمل بترميزه.
        </p>
      </div>
    `;
  }

  function renderSelfEval(container) {
    container.innerHTML = `
      <div class="content-card">
        <div class="item-top">
          <h3 class="item-title">نموذج التقييم الذاتي لأداة القياس المصممة</h3>
          <span class="badge">معيار: الموضوعية والاستناد للأدلة</span>
        </div>
        <p class="item-desc" style="margin:0.6rem 0;">
          تقييم ذاتي موضوعي لأداة القياس استناداً إلى سلم التقدير المعتمد ومعايير المواءمة مع نواتج التعلم:
        </p>
        <div class="qa-block">
          <div class="qa-q">الفقرات (1، 2، 4، 5): ارتباط مباشر بنواتج التعلم (متحقق)</div>
          <div class="qa-a">تقيس الفهم والتطبيق الفعلي لمبادئ التصميم التعليمي بوضوح لغوي ومستوى معرفي مناسب.</div>
        </div>
        <div class="qa-block">
          <div class="qa-q">الفقرتان (3، 6): تحتاجان إلى إعادة صياغة (نقطة تحسين ذاتية)</div>
          <div class="qa-a">لوحظ أن الفقرة (3) تقيس التذكر الحرفي ولا ترتبط بناتج التعلم التحليلي (CLO3)، والفقرة (6) تحتوي على تشتت في طول البدائل.</div>
        </div>
      </div>

      <div class="content-card">
        <div class="item-top">
          <h3 class="item-title">تطوير الأداة: مقارنة قبل التعديل وبعده</h3>
          <span class="badge">أثر التقييم الذاتي</span>
        </div>
        <div class="compare-grid">
          <div class="compare-box compare-before">
            <span class="compare-label">نسخة قبل التعديل (الفقرة 3 و6)</span>
            <p class="item-desc">
              <strong>الفقرة (3):</strong> عرّفي التصميم التعليمي؟ (تقيس التذكر فقط).<br/>
              <strong>الفقرة (6):</strong> بدائل متفاوتة الطول مما يلمّح للإجابة الصحيحة.
            </p>
          </div>
          <div class="compare-box compare-after">
            <span class="compare-label">نسخة بعد التعديل</span>
            <p class="item-desc">
              <strong>الفقرة (3):</strong> في ضوء السيناريو المعطى، حددي المرحلة الأنسب في نموذج ADDIE لمعالجة فجوة الأداء مع التبرير.<br/>
              <strong>الفقرة (6):</strong> توحيد طول البدائل وصياغتها بصورة متكافئة ومرتبطة بـ CLO3.
            </p>
          </div>
        </div>
      </div>
    `;
  }

  function renderPeerEval(container) {
    container.innerHTML = `
      <div class="content-card">
        <div class="item-top">
          <h3 class="item-title">نماذج تقويم الأقران الموثّقة</h3>
          <span class="badge">الأمانة والسرية (بيانات مُرمّزة)</span>
        </div>
        <p class="item-desc" style="margin:0.55rem 0;">
          تم تبادل تقويم الأقران وفق ضوابط السرية والأمانة المهنية، مع إخفاء الأسماء والإشارة إلى مواضع محددة في الأداة:
        </p>
        <div class="qa-block">
          <div class="qa-q">التقويم المُقدَّم للزميلة (نموذج أ — مُرمّز)</div>
          <div class="qa-a">
            <strong>نقطة قوة (الفقرة 2 و4):</strong> صياغة دقيقة للسيناريو التعليمي مع مواءمة واضحة مع ناتج التعلم الثاني.<br/>
            <strong>مقترح تطويري (الفقرة 5):</strong> يُقترح تحويل السؤال من صيغة مغلقة إلى موقف تطبيقي يظهر قدرة المتعلم على التبرير.
          </div>
        </div>
        <div class="qa-block">
          <div class="qa-q">التقويم المُستلَم من الزميلة (نموذج ب — مُرمّز)</div>
          <div class="qa-a">
            تمت الإشادة بتدرج مستويات الأسئلة في القسم الأول، مع ملاحظة مهنية حول ضرورة توحيد طول البدائل في الفقرة (6) لضمان صدق الأداة.
          </div>
        </div>
      </div>
    `;
  }

  function renderFeedback(container) {
    container.innerHTML = `
      <div class="content-card">
        <div class="item-top">
          <h3 class="item-title">أمثلة مختارة من التغذية الراجعة التطويرية</h3>
          <span class="badge">مبنية على معايير بدون تجريح</span>
        </div>
        <div class="compare-grid">
          <div class="compare-box compare-before">
            <span class="compare-label">تقويم غير مهني (مرفوض)</span>
            <p class="item-desc">"الأداة ضعيفة، والأسئلة غير جيدة وتحتاج لتغيير كامل."</p>
          </div>
          <div class="compare-box compare-after">
            <span class="compare-label">تقويم مهني بنّاء (مُطبَّق)</span>
            <p class="item-desc">"تحتاج الفقرتان (3، 6) إلى إعادة صياغة لعدم ارتباطهما المباشر بنواتج التعلم المحددة، ويُقترح تعديلهما لقياس الهدف بوضوح أكبر."</p>
          </div>
        </div>
      </div>

      <div class="content-card">
        <h3 class="item-title" style="margin-bottom:0.55rem;">التعليق التأملي الموجز على توظيف التغذية الراجعة</h3>
        <p class="item-desc">
          تم الأخذ بملاحظات التقييم الذاتي وتقويم الأقران حول الفقرتين (3، 6) وتعديلهما وفق جدول المواصفات، مما رفع وضوح الأسئلة ومواءمتها لنواتج التعلم، وأكد أن التغذية الراجعة القائمة على الأدلة تُحسّن جودة أدوات القياس وتجعلها أكثر عدالة وصدقاً.
        </p>
      </div>
    `;
  }

  function renderReferences(container) {
    container.innerHTML = `
      <div class="content-card">
        <h3 class="item-title" style="margin-bottom:0.75rem;">المصادر والمراجع (وفق أسلوب APA)</h3>
        ${APA_REFERENCES.map((ref) => `<div class="apa-item" dir="auto">${escapeHtml(ref)}</div>`).join('')}
      </div>
    `;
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
