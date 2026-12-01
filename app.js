(() => {
  'use strict';

  const STORAGE_KEY_REFLECTIONS = 'shahad_portfolio_reflections_v3';
  const STORAGE_KEY_SELF_EVAL = 'shahad_portfolio_self_eval_v3';
  const STORAGE_KEY_PEER_EVAL = 'shahad_portfolio_peer_eval_v3';

  // ضع رابط Google Apps Script Web App هنا لجمع ردود الزميلات سحابياً وعرضها في التغذية الراجعة
  const CLOUD_SYNC_URL = '';

  const STUDENT_INFO = {
    name: 'شهد راشد الحارثي',
    initial: 'ش',
    bachelor: 'بكالوريوس في اللغات والترجمة',
    university: 'جامعة الأميرة نورة بنت عبدالرحمن',
    college: 'كلية التربية والتنمية البشرية',
    department: 'قسم التعليم والتعلم',
    program: 'الماجستير المهني في تصميم التعليم والتكنولوجيا',
    course: 'تقييم وتقويم التعلم (تقن 813)',
    instructor: 'الدكتورة غزلاء محمد الحويل'
  };

  const PERSONAL_GOALS = [
    'تطوير معارفي ومهاراتي في مجال التصميم التعليمي.',
    'اكتساب مهارات تصميم أدوات التقييم والتقويم وفق أسس علمية.',
    'مواكبة المستجدات والتقنيات الحديثة في التعليم.',
    'تعزيز مهارات التفكير النقدي والتحليل والتأمل الذاتي.',
    'الاستفادة من التغذية الراجعة في تطوير أدائي الأكاديمي والمهني.',
    'الربط بين المعرفة النظرية والممارسات التطبيقية.',
    'تطوير قدرتي على التعلم الذاتي المستمر.'
  ];

  const TRAINING_COURSES = [
    'مبادئ الذكاء الاصطناعي ومفاهيم الحاسبات.',
    'المهارات الأساسية للحالات الطارئة والإسعافات الأولية.',
    'تعزيز الكفاءة اللغوية والترجمة.',
    'التعامل مع المصابين في بيئة ميدانية.',
    'إدارة الجودة الشاملة الآيزو 9001.'
  ];

  const LANGUAGES = ['اللغة العربية', 'اللغة الإنجليزية'];

  const COURSE_OUTCOMES = [
    { id: 'CLO1', text: 'التمييز بين المفاهيم والأنواع والخصائص والأدوار الأساسية لتقييم وتقويم التعلم.' },
    { id: 'CLO2', text: 'شرح الطرق والنماذج والأساليب والتطبيقات الإلكترونية المختلفة وكيفية توظيفها في تقييم التعلم.' },
    { id: 'CLO3', text: 'تصميم أدوات تقييم هادفة لقياس نتائج التعلم بناءً على التغذية الراجعة وبيانات التعلم.' },
    { id: 'CLO4', text: 'الالتزام بالقواعد والمسؤوليات المهنية في التقييم والتقويم.' }
  ];

  const LECTURE_FILES = [
    { num: 1, title: 'مقدمة في تقييم التعلم وتقويمه', file: 'courses/lecture-1.pdf' },
    { num: 2, title: 'شروط وخصائص التقويم الفعال ومراحله العامة', file: 'courses/lecture-2.pdf' },
    { num: 3, title: 'الأهداف ومخرجات التعلم كمحور لعملية التقويم', file: 'courses/lecture-3.pdf' },
    { num: 4, title: 'ملفات الإنجاز الإلكترونية (E-Portfolio)', file: 'courses/lecture-4.pdf' },
    { num: 5, title: 'تقييم المخرجات المعرفية: الاختبارات التحصيلية', file: 'courses/lecture-5.pdf' },
    { num: 6, title: 'تصميم أدوات تقويم المجال المهاري والوجداني', file: 'courses/lecture-6.pdf' },
    { num: 7, title: 'التقويم والاختبارات الإلكترونية والذكاء الاصطناعي', file: 'courses/lecture-7.pdf' },
    { num: 8, title: 'التغذية الراجعة ومشاركة المتعلمين في تحسين التعلم', file: 'courses/lecture-8.pdf' },
    { num: 9, title: 'التقويم الموجه بالبيانات وتحسين التعلم', file: 'courses/lecture-9.pdf' },
    { num: 10, title: 'التقييم واسع النطاق والتقييمات الدولية', file: 'courses/lecture-10.pdf' }
  ];

  const SECTIONS = {
    intro: {
      title: 'المقدمة',
      subtitle: 'التعريف بملف الإنجاز، نواتج تعلم المقرر، ومكتبة المحاضرات',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a2 2 0 0 1 2 2v14.5a1.5 1.5 0 0 0-1.5-1.5H4.5A2.5 2.5 0 0 1 2 15.5v-10Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a2 2 0 0 0-2 2v14.5a1.5 1.5 0 0 1 1.5-1.5h6a2.5 2.5 0 0 0 2.5-2.5v-10Z"/></svg>`,
      render: renderIntro
    },
    cv: {
      title: 'السيرة الذاتية',
      subtitle: 'البيانات الأكاديمية، الدورات، اللغات، وأهداف التعلم المستمر',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>`,
      render: renderCV
    },
    artifacts: {
      title: 'الأعمال والشواهد',
      subtitle: 'الأعمال التطبيقية المرتبطة بنواتج تعلم المقرر وتحليلها',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4.2l2 2.5H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/></svg>`,
      render: renderArtifacts
    },
    lectures: {
      title: 'تأملات المحاضرات',
      subtitle: 'التأملات الصفية المنظمة لجميع محاضرات المقرر (1 – 10)',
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
      subtitle: 'استبيان التقييم الذاتي لأداة القياس ومقارنة قبل التعديل وبعده',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/><path d="m9 13 2 2 4-4"/></svg>`,
      render: renderSelfEval
    },
    peerEval: {
      title: 'تقييم الأقران',
      subtitle: 'استبيان تقييم الأقران التفاعلي القابل للمشاركة مع الزميلات',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3"/><path d="M7.5 19a4.5 4.5 0 0 1 9 0"/><circle cx="5.5" cy="10" r="2.2"/><path d="M2.5 19a3.5 3.5 0 0 1 4.5-3.3"/><circle cx="18.5" cy="10" r="2.2"/><path d="M21.5 19a3.5 3.5 0 0 0-4.5-3.3"/></svg>`,
      render: renderPeerEval
    },
    feedback: {
      title: 'التغذية الراجعة',
      subtitle: 'نتائج تقييم الأقران، أمثلة التغذية الراجعة البنّاءة، والتعليق التأملي',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8A2.5 2.5 0 0 1 17.5 16H9l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5v-8Z"/><path d="M8 8h8"/><path d="M8 11.5h5"/></svg>`,
      render: renderFeedback
    },
    references: {
      title: 'المراجع',
      subtitle: 'المصادر والمراجع العلمية المعتمدة في المقرر وفق أسلوب APA',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="4" height="15" rx="1"/><rect x="10" y="3" width="4" height="17" rx="1"/><path d="m16 6 3.5-.8 2.5 13.8-3.5.8L16 6Z"/></svg>`,
      render: renderReferences
    }
  };

  const ARTIFACTS_DATA = [
    {
      title: 'العمل الأول: تصميم اختبار تحصيلي إلكتروني',
      clos: ['CLO3'],
      category: 'تصميم أدوات القياس',
      importance: 'تطوير مهاراتي في بناء الاختبارات التحصيلية وفق معايير علمية، وتوظيف الأدوات الرقمية في قياس نواتج التعلم.',
      theoryLink: 'تصنيف بلوم للأهداف التعليمية، وجدول المواصفات، وخصائص التقويم الفعال.',
      evidence: 'كانت هذه تجربتي الأولى في إعداد اختبار إلكتروني باستخدام Microsoft Forms، حيث أسهمت في إنشاء الاختبار وإدخال الأسئلة وتحديد الدرجات وتنفيذ الاختبار التجريبي، مما ساعدني على اكتساب مهارات جديدة وفهم مراحل بناء الاختبارات التحصيلية بصورة تطبيقية.',
      evidencesList: ['الاختبار الإلكتروني (Microsoft Forms)', 'جدول المواصفات', 'نماذج التحكيم', 'الاختبار التجريبي']
    },
    {
      title: 'العمل الثاني: تصميم ملف الإنجاز الإلكتروني',
      clos: ['CLO3', 'CLO4'],
      category: 'التقويم البديل',
      importance: 'توثيق رحلتي التعليمية وإبراز تطوري المعرفي والمهاري والمهني من خلال الأعمال والشواهد والتأملات الذاتية.',
      theoryLink: 'التقويم البديل، والتقييم الذاتي، والتقويم من أجل التعلم.',
      evidence: 'ساعدني إعداد ملف الإنجاز على مراجعة أعمالي بصورة أكثر عمقًا، وتنظيم شواهد تعلمي، وتحديد جوانب تطوري، والاستفادة من التغذية الراجعة في تحسين جودة أدائي.',
      evidencesList: ['ملف الإنجاز الإلكتروني التفاعلي']
    },
    {
      title: 'العمل الثالث: الاختبارات الدورية والقصيرة',
      clos: ['CLO1', 'CLO2'],
      category: 'التقويم التحصيلي',
      importance: 'قياس مدى استيعابي للمفاهيم والمعارف التي تناولها المقرر، وتحديد الجوانب التي تحتاج إلى مزيد من المراجعة.',
      theoryLink: 'التقويم التحصيلي والتغذية الراجعة.',
      evidence: 'ساعدتني الاختبارات على التعرف على مستوى فهمي للمحتوى العلمي، ومراجعة المفاهيم التي تحتاج إلى مزيد من التعمق، وتحسين استراتيجياتي في التعلم والاستعداد للاختبارات.',
      evidencesList: ['الاختبار الدوري: 14 من 20', 'الاختبار القصير: 5 من 5']
    }
  ];

  const SKILLS_GROUPS = [
    {
      group: 'كفايات التقييم والتقويم التربوي',
      items: [
        { name: 'بناء الاختبارات التحصيلية وجداول المواصفات', level: 92 },
        { name: 'توظيف Microsoft Forms في التقويم الإلكتروني', level: 94 },
        { name: 'التقويم البديل وتصميم ملفات الإنجاز الإلكترونية', level: 93 },
        { name: 'الالتزام بالموضوعية والمسؤولية المهنية في التقويم', level: 95 }
      ]
    },
    {
      group: 'كفايات تصميم التعليم والتفكير التأملي',
      items: [
        { name: 'ربط أهداف التعلم بمستويات تصنيف بلوم', level: 90 },
        { name: 'توظيف التغذية الراجعة في تطوير أدوات القياس', level: 91 },
        { name: 'التأمل الذاتي والتحليل النقدي للأداء الأكاديمي', level: 89 }
      ]
    }
  ];

  const STRUCTURED_REFLECTIONS = [
    {
      lessonTitle: 'المحاضرة 1: مقدمة في تقييم التعلم وتقويمه',
      file: 'courses/lecture-1.pdf',
      during: {
        thinkingSkills: 'مهارات الفهم والتحليل والمقارنة؛ عند التمييز بين الاختبار والقياس (كمي) والتقييم (كيفي) والتقويم (تشخيص، علاج، وقاية، واتخاذ قرار).',
        activitiesImpact: 'ساعدتني دراسة حالة الدكتورة أمل في مقرر البحوث التربوية على ربط كل ممارسة صفية بمفهومها الدقيق واكتشاف أخطاء التقويم المحتملة.',
        teachingMethods: 'الربط بين مدخل النظم في التعليم والتقويم (المدخلات، العمليات، المخرجات، التغذية الراجعة) جعل الصورة الشاملة واضحة ومترسخة.'
      },
      after: {
        knowledgeGained: 'التمييز الدقيق بين المفاهيم الأربعة، ومعرفة وظائف تقييم التعلم وتقويمه، وأنواع التقويم (القبلي، البنائي، التشخيصي، الختامي).',
        application: 'الانتقال في تصميمي التعليمي من التركيز على المنتج النهائي إلى التقويم المستمر كجزء لا يتجزأ من عملية التصميم.',
        needMore: 'التعمق في أمثلة عملية للحد من أخطاء التحيز الشخصي وأثر الهالة عند تصحيح المهام المفتوحة.',
        feelings: 'حماس ووضوح معرفي لبداية المقرر.',
        advice: 'التمييز دائماً بين جمع الدرجات واتخاذ القرارات التطويرية لتحسين التعلم.'
      }
    },
    {
      lessonTitle: 'المحاضرة 2: شروط وخصائص التقويم الفعال ومراحله العامة',
      file: 'courses/lecture-2.pdf',
      during: {
        thinkingSkills: 'التحليل والتقويم والتفكير التأملي؛ عبر مقارنة التقييم من أجل التعلم والتقييم كتعلم وتقييم التعلم، وتطبيق نموذج التصميم العكسي (UbD).',
        activitiesImpact: 'نشاط "فكر – زاوج – شارك" وتأمل سبب عدم الحصول على الدرجة المستحقة فتحا نقاشاً عميقاً حول الصدق والثبات والموضوعية والعملية.',
        teachingMethods: 'عرض الشروط الستة للتقويم الناجح (النفعية، القابلية للتنفيذ، الملائمة، الدقة، الاستمرارية، الحداثة) والنموذج الرباعي ونموذج كيركباتريك.'
      },
      after: {
        knowledgeGained: 'إدراك أن التصميم الفعال يبدأ بالتفكير في التقويم أولاً (التصميم العكسي)، ومعرفة مستويات كيركباتريك الأربعة (رد الفعل، التعلم، السلوك، النتائج).',
        application: 'اعتماد التصميم العكسي عند التخطيط لأي وحدة تدريبية أو تعليمية جديدة.',
        needMore: 'التطبيق العملي لمستوى "السلوك والنتائج" في نموذج كيركباتريك داخل بيئات التدريب الإلكتروني.',
        feelings: 'ثقة وإدراك أعمق لمسؤولية المصمم التعليمي في اختيار أداة التقويم المناسبة للغرض.',
        advice: 'تطبيق سؤال النموذج الرباعي دائماً: هل تم تحقيق نتائجي؟ وكيف أستخدم ما تعلمته؟'
      }
    },
    {
      lessonTitle: 'المحاضرة 3: الأهداف ومخرجات التعلم كمحور لعملية التقويم',
      file: 'courses/lecture-3.pdf',
      during: {
        thinkingSkills: 'التصنيف والتطبيق والتحليل؛ عند تصنيف الأهداف إلى عامة وتربوية وخاصة وسلوكية، وصياغة أفعال سلوكية في المجالات المعرفي والمهاري والوجداني.',
        activitiesImpact: 'الأنشطة التطبيقية على تصنيف الأهداف الـ 15 وتحديد المجال والمستوى وأسلوب التقويم المناسب رسّخت مهارة المواءمة.',
        teachingMethods: 'توظيف هرم بلوم المعدل لأندرسون وكراثول، وتصنيف بلوم الرقمي، وهرم سمبسون المهاري، وتصنيف كراثول الوجداني.'
      },
      after: {
        knowledgeGained: 'ضوابط صياغة الهدف السلوكي القابل للقياس، وأساليب تقويم كل مجال (الاختبارات والمشاريع للمعرفي، الملاحظة وملف الإنجاز للمهاري، مقاييس الاتجاهات للوجداني).',
        application: 'استخدام أفعال تصنيف بلوم الرقمي عند بناء أهداف الوحدات الإلكترونية واختباراتها.',
        needMore: 'مزيد من التدريب على صياغة نواتج تعلم وجدانية قابلة للملاحظة والقياس بدقة.',
        feelings: 'تمكّن ورضا من القدرة على ربط الهدف مباشرة بأداة التقويم المناسبة.',
        advice: 'ألا يشمل الهدف السلوكي الواحد أكثر من فعل أو فكرة لضمان دقة قياسه.'
      }
    },
    {
      lessonTitle: 'المحاضرة 4: ملفات الإنجاز الإلكترونية (E-Portfolio)',
      file: 'courses/lecture-4.pdf',
      during: {
        thinkingSkills: 'التأمل الذاتي والانتقاء النقدي؛ عند دراسة صفتي "الانتقائية والتأمل" (التركيز على النوع لا الكم) ومقارنة ملف الإنجاز الورقي بالإلكتروني.',
        activitiesImpact: 'المناقشة حول المكونات المشتركة (المعايير، أعمال صاحب الملف، التأملات الفكرية، التقييم) أوضحت لي خارطة بناء هذا الموقع.',
        teachingMethods: 'عرض مراحل الإعداد الخمس ومعايير التقويم الثمانية وصعوبات البناء وكيفية التغلب عليها.'
      },
      after: {
        knowledgeGained: 'فهم ملف الإنجاز الإلكتروني كمنصة لعرض التطور والتفكير التأملي وليس مجرد أرشيف ملفات، ومعرفة معايير جودته.',
        application: 'توظيف هذه المعايير مباشرة في بناء ملف الإنجاز الإلكتروني الخاص بي وربطه بـ CLO3 وCLO4.',
        needMore: 'استكشاف طرق توثيق الشواهد متعددة الوسائط بصورة أكثر تفاعلية.',
        feelings: 'حماس وإحساس بالملكية الفكرية تجاه توثيق رحلتي الأكاديمية.',
        advice: 'التركيز على جودة الشاهد ووضوح التفسير والتأمل بدلاً من كثرة الملفات.'
      }
    },
    {
      lessonTitle: 'المحاضرة 5: أساليب تقييم المخرجات المعرفية (الاختبارات التحصيلية)',
      file: 'courses/lecture-5.pdf',
      during: {
        thinkingSkills: 'التطبيق والتحليل والإبداع؛ عند بناء جدول المواصفات، وحساب الوزن النسبي، وصياغة أسئلة الاستدعاء والإكمال والتعرف.',
        activitiesImpact: 'التكليف العملي لبناء اختبار إلكتروني وتحكيمه وتجريبه كان نقطة التحول التطبيقية الأهم لي في المقرر.',
        teachingMethods: 'تفصيل خطوات تصميم الاختبار السبعة وممارسات صياغة الاختيار من متعدد ومفتاح التصحيح والروبرك.'
      },
      after: {
        knowledgeGained: 'إتقان إعداد جدول المواصفات وضمان تمثيل المحتوى، وبناء اختبار إلكتروني متكامل عبر Microsoft Forms وتحكيمه.',
        application: 'الالتزام بتوحيد طول البدائل وتجنب النفي المربك وتنفيذ اختبار تجريبي قبل اعتماد أي اختبار.',
        needMore: 'حساب معاملات الصعوبة والتمييز ومعامل كرونباخ ألفا إحصائياً بعد التجريب.',
        feelings: 'فخر وتحدٍ إيجابي بعد خوض تجربتي الأولى في بناء اختبار إلكتروني متكامل.',
        advice: 'إعداد نموذج الإجابة ومعايير التصحيح بالتوازي مع كتابة الأسئلة.'
      }
    },
    {
      lessonTitle: 'المحاضرة 6: تصميم أدوات تقويم المجال المهاري والوجداني',
      file: 'courses/lecture-6.pdf',
      during: {
        thinkingSkills: 'التحليل والتصميم؛ عند التمييز بين قوائم الشطب وسلالم التقدير الكلية والتحليلية، وفهم خطوات إيرازيان السبعة لبناء مقاييس الأداء.',
        activitiesImpact: 'نموذج التقويم التحليلي لملف الإنجاز الإلكتروني وإرشادات مقياس ليكرت الثمانية ساعدتني في ضبط صياغة استبيانات التقييم.',
        teachingMethods: 'الربط بين الأدوات التقليدية (الملاحظة، السجلات القصصية) والأدوات المبتكرة في تقرير OECD.'
      },
      after: {
        knowledgeGained: 'الفرق الدقيق بين قوائم الشطب (الوجود/العدم) ومقاييس التقدير (درجة التكرار/الجودة)، وإرشادات صياغة فقرات مقياس ليكرت.',
        application: 'تصميم سلالم تقدير تحليلية للمهام الأدائية وتطبيق ضوابط ليكرت في بناء الاستبيانات.',
        needMore: 'التمرس على بناء السجلات القصصية وتطبيق الملاحظة الموضوعية دون تداخل في تفسير السلوك.',
        feelings: 'توسّع في النظرة لأدوات التقويم لتشمل الأداء العملي والجوانب الوجدانية.',
        advice: 'تأجيل تفسير السلوك إلى ما بعد جمع البيانات للحفاظ على موضوعية الملاحظة.'
      }
    },
    {
      lessonTitle: 'المحاضرة 7: التقويم والاختبارات الإلكترونية والذكاء الاصطناعي',
      file: 'courses/lecture-7.pdf',
      during: {
        thinkingSkills: 'التحليل والمقارنة والإبداع؛ عند مقارنة أجيال التقويم الإلكتروني الأربعة (الأساسي، المتكيف، المستمر، الذكي) ومناقشة تحديات النزاهة.',
        activitiesImpact: 'النشاط حول أمن الأسئلة والغش وحلول المصمم التعليمي أوضح أهمية بنوك الأسئلة والمراقبة الذكية.',
        teachingMethods: 'عرض معايير جودة بنوك الأسئلة الثمانية وأفضل ممارسات صياغة الأوامر (AI Prompting) لتوليد أسئلة متدرجة وفق بلوم.'
      },
      after: {
        knowledgeGained: 'تصنيف بنوك الأسئلة (المفتوح للتكويني والمغلق للنهائي)، ومعرفة أدوات مثل TcExam وCourseLab وQuizlet، ودور المراجعة البشرية لمخرجات AI.',
        application: 'توظيف الذكاء الاصطناعي كمساعد في توليد مسودات أسئلة متدرجة مع إخضاعها دائماً للتحكيم البشري وجدول المواصفات.',
        needMore: 'التجريب العملي لأنظمة الاختبارات التكيفية الكاملة (CAT).',
        feelings: 'حماس لمواكبة الجيل الرابع من التقويم الذكي مع وعي بضوابط الجودة.',
        advice: 'لا قيمة للتقنيات المتقدمة دون بنوك أسئلة قوية ومحكمة إحصائياً.'
      }
    },
    {
      lessonTitle: 'المحاضرة 8: التغذية الراجعة ومشاركة المتعلمين في تحسين التعلم',
      file: 'courses/lecture-8.pdf',
      during: {
        thinkingSkills: 'التفكير النقدي والتأملي؛ عند تحليل نموذج فينك (FIDeLity: متكررة، فورية، مميزة، بمحبة) ومبادئ التغذية الراجعة السبعة.',
        activitiesImpact: 'مناقشة الموازنة بين التغذية الراجعة الآلية بالذكاء الاصطناعي واللمسة الإنسانية (التكامل الهجين ونقاط التصعيد الذكي).',
        teachingMethods: 'توضيح مبادئ التقييم الذاتي وتقييم الأقران وقاعدة تجنبهما في التقييمات الختامية للحفاظ على الأمانة والثقة.'
      },
      after: {
        knowledgeGained: 'أن التغذية الراجعة الفعالة تزيح منحنى التحصيل نحو الإتقان (حجم الأثر 0.79 وفق هاتي)، ومعرفة نماذج AI السقالية والتنبؤية.',
        application: 'تخصيص التغذية الراجعة لتكون محددة وبنّاءة وموجهة نحو سد الفجوة بين الأداء الحالي والمطلوب.',
        needMore: 'ممارسة تقديم تغذية راجعة متعددة الوسائط (صوتية/نصية) في البيئات الرقمية.',
        feelings: 'تقدير كبير لدور تقييم الأقران والتقييم الذاتي في تعميق التعلم وتنمية ما وراء المعرفة.',
        advice: 'تقديم التغذية الراجعة بصيغة بنّاءة تشرح الجيد والمطلوب تحسينه دون تجريح.'
      }
    },
    {
      lessonTitle: 'المحاضرة 9: التقويم الموجه بالبيانات وتحسين التعلم',
      file: 'courses/lecture-9.pdf',
      during: {
        thinkingSkills: 'التحليل والاستنتاج واتخاذ القرار؛ عند تحليل بيانات اختبار قصير افتراضي (نسب الإجابات من 93% في التذكر إلى 33% في التقييم).',
        activitiesImpact: 'قصة المعلمة سارة ("لم أغير ما أدرّسه، فقط غيرت كيف أقيّمهم") ونشاط تصنيف الممارسات وفق أبعاد التأثير الخمسة.',
        teachingMethods: 'توظيف بطاقة الخروج (3–2–1) وربط مهارات التنظيم التأملي الذاتي (التخطيط، المراقبة، ضبط الأداء) بنتائج التقويم.'
      },
      after: {
        knowledgeGained: 'فهم أبعاد تأثير التقويم الجيد الخمسة (المعرفي، التأملي الذاتي، العاطفي والدافعية، الاجتماعي، المهاري) وكيفية تحويل البيانات لقرار صفي.',
        application: 'قراءة نسب إجابات المتعلمين في Microsoft Forms لتحديد المفاهيم التي تحتاج إعادة تدريس وتصميم تدخل علاجي.',
        needMore: 'التوسع في أدوات تحليل بيانات التعلم المرئية (Learning Analytics Dashboards).',
        feelings: 'إيمان بأن التقويم الجيد يبني ولا يهدم، ويرشد ولا يُحبط.',
        advice: 'الانتقال من سؤال "هل أجبتُ صح؟" إلى "لماذا؟ وكيف أتحسن؟".'
      }
    },
    {
      lessonTitle: 'المحاضرة 10: التقييم واسع النطاق والتقييمات الدولية',
      file: 'courses/lecture-10.pdf',
      during: {
        thinkingSkills: 'المقارنة والتحليل النقدي؛ عند المقارنة بين الاختبار الصفي والاختبار الوطني/الدولي، ودراسة PISA وTIMSS وPIRLS وICILS.',
        activitiesImpact: 'دراسة حالة نتائج PIRLS وتحديد المشكلات واقتراح قرارات للمناهج وإعداد المعلمين والتمويل والمساءلة.',
        teachingMethods: 'مناقشة توصيات بوبام، وحوكمة النزاهة التقنية (IRT, CAT, Stylometry)، والموازنة بين الأمن الصارم وخصوصية المتعلمين.'
      },
      after: {
        knowledgeGained: 'الفرق بين أغراض التقييمات الدولية وتأثيرها الستة على السياسات التعليمية وإصلاح المناهج نحو الكفاءات ومهارات القرن 21.',
        application: 'مواءمة التصاميم التعليمية والاختبارات الصفية مع مهارات التفكير العليا التي تقيسها الاختبارات الدولية والوطنية.',
        needMore: 'دراسة تقارير الأداء الوطنية في اختبارات PISA وTIMSS لتحليل فجوات المهارات الرقمية والقرائية.',
        feelings: 'اتساع الأفق التربوي من مستوى الصف الدراسي إلى مستوى السياسات التعليمية العالمية.',
        advice: 'الدمج بين جودة القياس السيكومتري وحوكمة النزاهة والعدالة التعليمية.'
      }
    }
  ];

  const SELF_EVAL_CRITERIA = [
    { id: 'se1', label: 'ارتباط فقرات الاختبار التحصيلي مباشرة بنواتج التعلم (CLO3) وجدول المواصفات' },
    { id: 'se2', label: 'تنوع المستويات المعرفية وفق تصنيف بلوم وعدم الاقتصار على التذكر' },
    { id: 'se3', label: 'وضوح الصياغة اللغوية للأسئلة وخلوها من الغموض أو التلميح للإجابة' },
    { id: 'se4', label: 'تكافؤ البدائل في أسئلة الاختيار من متعدد وسلامة توزيع الدرجات في Microsoft Forms' },
    { id: 'se5', label: 'الاستفادة من نتائج التحكيم والاختبار التجريبي في تعديل الفقرات وتطويرها' }
  ];

  const PEER_EVAL_CRITERIA = [
    { id: 'pe1', label: 'الموضوعية: استند التقييم إلى معايير واضحة بعيداً عن المجاملة أو التحيز الشخصي' },
    { id: 'pe2', label: 'الاستناد إلى الأدلة: دعمت الملاحظات بموضع محدد (رقم الفقرة أو ناتج التعلم)' },
    { id: 'pe3', label: 'الأمانة والسرية: حفظ سرية عمل الزميلة وعدم مشاركة بياناتها الشخصية' },
    { id: 'pe4', label: 'مهنية التغذية الراجعة: إبراز جوانب القوة ومقترحات التحسين بأسلوب بنّاء دون تجريح' }
  ];

  const DEFAULT_REFLECTIONS = [
    {
      id: 'ref-1',
      title: 'تأملي بعد الاختبار الدوري والقصير',
      date: 'نوفمبر 2026',
      body: 'حصولي على 5 من 5 في الاختبار القصير ثم 14 من 20 في الاختبار الدوري كشف لي بدقة المفاهيم التي أتقنتها والجوانب التي تحتاج إلى مراجعة أعمق، مما دفعني لتطوير استراتيجياتي في المذاكرة والربط التطبيقي.'
    }
  ];

  const APA_REFERENCES = [
    'أبو علام، رجاء محمود. (2024). تقويم التعلم. دار المسيرة للنشر والتوزيع.',
    'بروكهارت، سوزان. (2015). استراتيجيات التقويم التكويني لكل صف دراسي: أدوات عمل (ترجمة عبدالله الكيلاني). مكتب التربية العربي لدول الخليج.',
    'خليل، حنان. (2017). التقويم الإلكتروني (ط. 1). دار المسيرة للنشر والتوزيع.',
    'الدوسري، راشد حماد. (2022). القياس والتقويم التربوي الحديث: مبادئ وتطبيقات وقضايا معاصرة (ط. 2). دار الفكر للنشر والتوزيع.',
    'زيتون، حسن حسين. (1428هـ). أصول التقويم والقياس التربوي: المفهومات والتطبيقات. الدار الصولتية للتربية.',
    'علام، صلاح الدين محمود. (2004). التقويم التربوي البديل: النظرية والمنهجية وتطبيقاته الميدانية. دار الفكر العربي.',
    'Anderson, L. W., & Krathwohl, D. R. (Eds.). (2001). A taxonomy for learning, teaching, and assessing: A revision of Bloom\'s taxonomy of educational objectives. Longman.',
    'Biggs, J., & Tang, C. (2007). Teaching for quality learning at university (3rd ed.). Open University Press.',
    'Black, P., & Wiliam, D. (2009). Developing the theory of formative assessment. Educational Assessment, Evaluation and Accountability, 21(1), 5–31. https://doi.org/10.1007/s11092-008-9068-5',
    'Kirkpatrick, J. D., & Kirkpatrick, W. K. (2016). Kirkpatrick\'s four levels of training evaluation. Association for Talent Development.',
    'Nicol, D. J., & Macfarlane-Dick, D. (2006). Formative assessment and self-regulated learning: A model and seven principles of good feedback practice. Studies in Higher Education, 31(2), 199–218.',
    'Organisation for Economic Co-operation and Development (OECD). (2024). Innovative tools for the direct assessment of social and emotional skills (OECD Education Working Papers No. 311). OECD Publishing. https://doi.org/10.1787/eed9bb04-en',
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

  // Support direct link to any section, e.g. ?section=peerEval
  const params = new URLSearchParams(window.location.search);
  const initialSection = params.get('section');
  if (initialSection && SECTIONS[initialSection]) {
    openSection(initialSection);
  }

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
          يمثل هذا الملف الإلكتروني توثيقاً علمياً منظماً لرحلة الطالبة <strong>${escapeHtml(STUDENT_INFO.name)}</strong> في مقرر <strong>${escapeHtml(STUDENT_INFO.course)}</strong> بإشراف <strong>${escapeHtml(STUDENT_INFO.instructor)}</strong>، ضمن برنامج <strong>${escapeHtml(STUDENT_INFO.program)}</strong> في ${escapeHtml(STUDENT_INFO.university)}.
        </p>
        <div class="quote-box">
          "من المعرفة إلى الأثر: يجسّد هذا الملف تطور معارفي ومهاراتي في التقييم والتقويم، ويبرز كفايتي المهنية كمصممة تعليمية قادرة على توظيف أدوات القياس والتقويم لأغراض التعلم بنقدٍ وفاعلية."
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

      <div class="content-card">
        <h3 class="item-title" style="margin-bottom:0.65rem;">بوابة محاضرات المقرر (PDF)</h3>
        <div class="inner-grid">
          ${LECTURE_FILES.map((lec) => `
            <a href="${escapeHtml(lec.file)}" target="_blank" rel="noopener" class="item-card" style="text-decoration:none; color:inherit;">
              <div class="item-top">
                <span class="item-title" style="font-size:0.95rem;">${escapeHtml(lec.title)}</span>
                <span class="badge">محاضرة ${lec.num}</span>
              </div>
              <span class="item-desc" style="font-size:0.82rem; color:var(--gold); font-weight:700;">فتح ملف PDF &larr;</span>
            </a>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderCV(container) {
    container.innerHTML = `
      <div class="content-card">
        <div class="about-profile">
          <div class="avatar-badge" aria-hidden="true">${escapeHtml(STUDENT_INFO.initial)}</div>
          <div class="profile-meta">
            <h3>${escapeHtml(STUDENT_INFO.name)}</h3>
            <p>${escapeHtml(STUDENT_INFO.program)}</p>
            <p>${escapeHtml(STUDENT_INFO.bachelor)}</p>
            <p>${escapeHtml(STUDENT_INFO.university)} — ${escapeHtml(STUDENT_INFO.college)} (${escapeHtml(STUDENT_INFO.department)})</p>
            <p style="margin-top:0.2rem; color:var(--navy); font-weight:600;">المقرر: ${escapeHtml(STUDENT_INFO.course)} | أستاذة المقرر: ${escapeHtml(STUDENT_INFO.instructor)}</p>
          </div>
        </div>

        <div class="stats-row">
          <div class="stat-box">
            <span class="stat-value">10</span>
            <span class="stat-label">محاضرات موثقة بالتأملات</span>
          </div>
          <div class="stat-box">
            <span class="stat-value">3</span>
            <span class="stat-label">أعمال وشواهد رئيسية</span>
          </div>
          <div class="stat-box">
            <span class="stat-value">7</span>
            <span class="stat-label">أهداف للتعلم المستمر</span>
          </div>
        </div>
      </div>

      <div class="content-card">
        <h4 class="item-title" style="margin-bottom: 0.65rem;">أهدافي الشخصية للتعلم المستمر</h4>
        <ul class="clo-list">
          ${PERSONAL_GOALS.map((g, i) => `
            <li><span class="clo-num">${i + 1}</span><span>${escapeHtml(g)}</span></li>
          `).join('')}
        </ul>
      </div>

      <div class="content-card">
        <h4 class="item-title" style="margin-bottom: 0.65rem;">الدورات التدريبية</h4>
        <ul class="clo-list">
          ${TRAINING_COURSES.map((course, i) => `
            <li><span class="clo-num">${i + 1}</span><span>${escapeHtml(course)}</span></li>
          `).join('')}
        </ul>
      </div>

      <div class="content-card">
        <h4 class="item-title" style="margin-bottom: 0.65rem;">اللغات</h4>
        <div class="tags-list">
          ${LANGUAGES.map((lang) => `<span class="tag">${escapeHtml(lang)}</span>`).join('')}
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
      const items = selected === 'الكل'
        ? ARTIFACTS_DATA
        : ARTIFACTS_DATA.filter((a) => a.clos.includes(selected));

      list.innerHTML = items.map((a) => `
        <article class="content-card">
          <div class="item-top">
            <h3 class="item-title">${escapeHtml(a.title)}</h3>
            <span class="badge">${escapeHtml(a.clos.join(' و '))} &middot; ${escapeHtml(a.category)}</span>
          </div>
          <div class="analysis-grid">
            <div class="analysis-row"><strong>الهدف والأهمية:</strong> ${escapeHtml(a.importance)}</div>
            <div class="analysis-row"><strong>المفهوم النظري المرتبط:</strong> ${escapeHtml(a.theoryLink)}</div>
            <div class="analysis-row"><strong>ما يعكسه من تعلم:</strong> ${escapeHtml(a.evidence)}</div>
          </div>
          <div class="tags-list" style="margin-top:0.75rem;">
            ${a.evidencesList.map((ev) => `<span class="tag">${escapeHtml(ev)}</span>`).join('')}
          </div>
        </article>
      `).join('');
    }
    draw();
  }

  function renderLectures(container) {
    const tabs = ['تأملات المحاضرات (1 – 10)', 'إضافة تأمل جديد'];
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
        contentArea.innerHTML = STRUCTURED_REFLECTIONS.map((r, idx) => `
          <article class="content-card">
            <div class="item-top">
              <h3 class="item-title">${escapeHtml(r.lessonTitle)}</h3>
              <a href="${escapeHtml(r.file)}" target="_blank" rel="noopener" class="badge" style="text-decoration:none;">ملف المحاضرة ${idx + 1} (PDF)</a>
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
    let reflections = loadStorage(STORAGE_KEY_REFLECTIONS, DEFAULT_REFLECTIONS);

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
      saveStorage(STORAGE_KEY_REFLECTIONS, reflections);
      form.reset();
      drawList();
      showToast('تم حفظ التأمل بنجاح');
    });

    function drawList() {
      listEl.innerHTML = reflections.map((r, idx) => `
        <article class="content-card" style="margin-top: 1rem;">
          <div class="item-top" style="margin-bottom: 0.4rem;">
            <h4 class="item-title">${escapeHtml(r.title)}</h4>
            <div class="card-actions">
              <span class="badge">${escapeHtml(r.date)}</span>
              <button type="button" class="delete-btn" data-del-ref="${idx}">حذف</button>
            </div>
          </div>
          <p class="item-desc">${escapeHtml(r.body)}</p>
        </article>
      `).join('');

      listEl.querySelectorAll('[data-del-ref]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-del-ref'));
          reflections = reflections.filter((_, i) => i !== idx);
          saveStorage(STORAGE_KEY_REFLECTIONS, reflections);
          drawList();
          showToast('تم حذف التأمل');
        });
      });
    }
    drawList();
  }

  function renderFinalReflection(container) {
    container.innerHTML = `
      <div class="content-card">
        <h3 class="item-title" style="margin-bottom:0.6rem;">التأمل الختامي: النمو العلمي والمهني</h3>
        <p class="item-desc" style="margin-bottom:0.75rem;">
          مثّل مقرر <strong>${escapeHtml(STUDENT_INFO.course)}</strong> رحلة تحول معرفي ومهني عميقة في مساري ببرنامج <strong>${escapeHtml(STUDENT_INFO.program)}</strong>؛ إذ انتقلتُ من الفهم النظري للتقييم والتقويم (المحاضرات 1–3) إلى التصميم التطبيقي لأول اختبار تحصيلي إلكتروني عبر <strong>Microsoft Forms</strong> وفق جدول المواصفات وتصنيف بلوم، ثم تحكيمه وتنفيذ الاختبار التجريبي (المحاضرة 5 – CLO3).
        </p>
        <p class="item-desc" style="margin-bottom:0.75rem;">
          كما وسّعت المحاضرات (6–10) رؤيتي لتشمل تقويم الأداء والمجال الوجداني، وأجيال التقويم الذكي بالذكاء الاصطناعي، والتقويم الموجه بالبيانات، والتقييمات الدولية. وقد أسهمت الاختبارات الدورية والقصيرة (14/20 و5/5) وبناء ملف الإنجاز الإلكتروني في ترسيخ التنظيم التأملي الذاتي وتوظيف التغذية الراجعة لتطوير أدائي (CLO1, CLO2, CLO4).
        </p>
        <div class="quote-box">
          <strong>رؤيتي المستقبلية للتعلم المستمر:</strong> الاستمرار في توظيف التقويم البنائي الموجه بالبيانات وبناء أدوات قياس إلكترونية صادقة وعادلة في مشاريع التصميم التعليمي.
        </div>
      </div>

      <div class="content-card">
        <h3 class="item-title" style="margin-bottom:0.65rem;">السؤال التأملي للمسؤولية المهنية</h3>
        <div class="quote-box" style="margin-top:0; margin-bottom:0.9rem;">
          "ما مدى التزامي بالموضوعية والمسؤولية المهنية عند تقييمي لعملي وعمل زميلتي؟ وما الدليل على ذلك؟"
        </div>
        <p class="item-desc">
          التزمتُ بالموضوعية والمسؤولية المهنية الكاملة عند تقييم أداتي القياسية وعمل زميلتي؛ إذ استندتُ في جميع أحكامي إلى معايير جدول المواصفات وتصنيف بلوم وإرشادات صياغة الفقرات بعيداً عن المجاملة أو الانطباع الشخصي. والدليل على ذلك رصدي لمواطن التحسين في اختباري الإلكتروني (تعديل صياغة الفقرتين 3 و6 بعد الاختبار التجريبي)، وتقديمي لملاحظات محددة بأرقام الفقرات لزميلتي مع الالتزام التام بسرية عملها وترميز بياناتها.
        </p>
      </div>
    `;
  }

  function renderSelfEval(container) {
    const saved = loadStorage(STORAGE_KEY_SELF_EVAL, {
      ratings: { se1: 2, se2: 2, se3: 1, se4: 2, se5: 2 },
      notes: 'في تجربتي الأولى لبناء الاختبار التحصيلي عبر Microsoft Forms، حققت مواءمة عالية مع جدول المواصفات، واكتشفت عبر المراجعة الذاتية والاختبار التجريبي حاجة الفقرتين (3 و6) إلى إعادة صياغة.'
    });

    container.innerHTML = `
      <div class="content-card">
        <div class="item-top">
          <h3 class="item-title">استبيان التقييم الذاتي لأداة القياس (الاختبار الإلكتروني)</h3>
          <span class="badge">تقييم تفاعلي</span>
        </div>
        <p class="item-desc" style="margin:0.5rem 0 0.9rem;">
          قيّمي أداة القياس المصممة وفق المعايير التالية (متقن = 2، متحقق = 1، يحتاج إلى تطوير = 0):
        </p>
        <form id="selfEvalForm">
          ${SELF_EVAL_CRITERIA.map((c) => `
            <div class="survey-row">
              <div class="survey-criterion">${escapeHtml(c.label)}</div>
              <div class="rating-options">
                ${[
                  { val: 2, text: 'متقن (2)' },
                  { val: 1, text: 'متحقق (1)' },
                  { val: 0, text: 'يحتاج إلى تطوير (0)' }
                ].map((opt) => `
                  <label class="rating-pill">
                    <input type="radio" name="${c.id}" value="${opt.val}" ${saved.ratings[c.id] === opt.val ? 'checked' : ''} />
                    <span>${opt.text}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          `).join('')}
          <textarea class="textarea-field" id="selfEvalNotes" placeholder="ملاحظات التقييم الذاتي والأدلة...">${escapeHtml(saved.notes)}</textarea>
          <div class="score-summary">
            <span id="selfScoreText">الدرجة المحققة: 9 من 10</span>
            <button type="submit" class="primary-btn">حفظ التقييم الذاتي</button>
          </div>
        </form>
      </div>

      <div class="content-card">
        <div class="item-top">
          <h3 class="item-title">تطوير الأداة: مقارنة قبل التعديل وبعده</h3>
          <span class="badge">الاختبار التحصيلي (Microsoft Forms)</span>
        </div>
        <div class="compare-grid">
          <div class="compare-box compare-before">
            <span class="compare-label">نسخة قبل التعديل (الفقرة 3 و6)</span>
            <p class="item-desc">
              <strong>الفقرة (3):</strong> سؤال تذكّر مباشر لا يرتبط بمستوى التطبيق في جدول المواصفات.<br/>
              <strong>الفقرة (6):</strong> تفاوت طول البدائل مما يلمّح للإجابة الصحيحة.
            </p>
          </div>
          <div class="compare-box compare-after">
            <span class="compare-label">نسخة بعد التعديل</span>
            <p class="item-desc">
              <strong>الفقرة (3):</strong> إعادة الصياغة لموقف تطبيقي يقيس التحليل وفق تصنيف بلوم وCLO3.<br/>
              <strong>الفقرة (6):</strong> توحيد طول البدائل وصياغتها بدقة بعد الاختبار التجريبي.
            </p>
          </div>
        </div>
      </div>
    `;

    const form = container.querySelector('#selfEvalForm');
    const scoreText = container.querySelector('#selfScoreText');

    function updateScore() {
      let total = 0;
      SELF_EVAL_CRITERIA.forEach((c) => {
        const checked = form.querySelector(`input[name="${c.id}"]:checked`);
        if (checked) total += Number(checked.value);
      });
      scoreText.textContent = `الدرجة المحققة: ${total} من ${SELF_EVAL_CRITERIA.length * 2}`;
      return total;
    }

    updateScore();
    form.addEventListener('change', updateScore);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const ratings = {};
      SELF_EVAL_CRITERIA.forEach((c) => {
        const checked = form.querySelector(`input[name="${c.id}"]:checked`);
        ratings[c.id] = checked ? Number(checked.value) : 0;
      });
      const notes = container.querySelector('#selfEvalNotes').value.trim();
      saveStorage(STORAGE_KEY_SELF_EVAL, { ratings, notes });
      showToast('تم حفظ استبيان التقييم الذاتي بنجاح');
    });
  }

  async function renderPeerEval(container) {
    const shareUrl = `${window.location.origin}${window.location.pathname}?section=peerEval`;

    container.innerHTML = `
      <div class="content-card">
        <div class="item-top">
          <h3 class="item-title">مشاركة استبيان تقييم الأقران مع الزميلات</h3>
          <span class="badge">${CLOUD_SYNC_URL ? 'متصل بالسحابة' : 'حفظ محلي'}</span>
        </div>
        <p class="item-desc" style="margin:0.45rem 0 0.75rem;">
          انسخي الرابط التالي وأرسليه للزميلات لتعبئة الاستبيان، وتظهر النتائج مباشرة في قسم <strong>التغذية الراجعة</strong>.
        </p>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap; align-items:center;">
          <input type="text" class="input-field" id="sharePeerLink" value="${escapeHtml(shareUrl)}" readonly style="flex:1; min-width:220px;" dir="ltr" />
          <button type="button" class="primary-btn" id="copyPeerLinkBtn">نسخ الرابط</button>
        </div>
      </div>

      <div class="content-card">
        <div class="item-top">
          <h3 class="item-title">استبيان تقويم الأقران (الموضوعية والأمانة والسرية)</h3>
          <span class="badge">نموذج تفاعلي</span>
        </div>
        <form id="peerEvalForm" style="margin-top:0.75rem;">
          <input type="text" class="input-field" id="peerCode" placeholder="رمز المُقيِّمة أو العمل (بدون أسماء حفاظاً على السرية، مثال: زميلة 1)" required style="margin-bottom:0.75rem;" />
          ${PEER_EVAL_CRITERIA.map((c) => `
            <div class="survey-row">
              <div class="survey-criterion">${escapeHtml(c.label)}</div>
              <div class="rating-options">
                ${[
                  { val: 2, text: 'متقن (2)' },
                  { val: 1, text: 'متحقق (1)' },
                  { val: 0, text: 'يحتاج إلى تطوير (0)' }
                ].map((opt, idx) => `
                  <label class="rating-pill">
                    <input type="radio" name="${c.id}" value="${opt.val}" ${idx === 0 ? 'checked' : ''} />
                    <span>${opt.text}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          `).join('')}
          <input type="text" class="input-field" id="peerStrength" placeholder="نقطة قوة مستندة إلى رقم الفقرة أو ناتج التعلم" required style="margin-bottom:0.65rem;" />
          <textarea class="textarea-field" id="peerImprove" placeholder="مقترح تطويري بنّاء ومحدد برقم الفقرة..." required></textarea>
          <div class="score-summary">
            <span id="peerScoreText">درجة تقويم الأقران: 8 من 8</span>
            <button type="submit" class="primary-btn">إرسال التقييم</button>
          </div>
        </form>
      </div>
      <div id="peerList"></div>
    `;

    container.querySelector('#copyPeerLinkBtn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast('تم نسخ رابط استبيان تقييم الأقران');
      } catch {
        const input = container.querySelector('#sharePeerLink');
        input.select();
        document.execCommand('copy');
        showToast('تم نسخ الرابط');
      }
    });

    const form = container.querySelector('#peerEvalForm');
    const listEl = container.querySelector('#peerList');
    const scoreText = container.querySelector('#peerScoreText');

    function calcScore() {
      let total = 0;
      PEER_EVAL_CRITERIA.forEach((c) => {
        const checked = form.querySelector(`input[name="${c.id}"]:checked`);
        if (checked) total += Number(checked.value);
      });
      scoreText.textContent = `درجة تقويم الأقران: ${total} من ${PEER_EVAL_CRITERIA.length * 2}`;
      return total;
    }

    function drawPeerList(items) {
      if (!items.length) {
        listEl.innerHTML = `<div class="content-card" style="margin-top:1rem;"><p class="item-desc">لا توجد تقييمات أقران مضافة بعد. عبّئي الاستبيان أعلاه لإضافة التقييم.</p></div>`;
        return;
      }
      listEl.innerHTML = items.map((item, idx) => `
        <article class="content-card" style="margin-top:1rem;">
          <div class="item-top">
            <h4 class="item-title">${escapeHtml(item.code)}</h4>
            <div class="card-actions">
              <span class="badge">التقدير: ${escapeHtml(item.score)}</span>
              <button type="button" class="delete-btn" data-del-peer="${idx}">حذف</button>
            </div>
          </div>
          <div class="qa-block">
            <div class="qa-q">جانب القوة:</div>
            <div class="qa-a">${escapeHtml(item.strength)}</div>
          </div>
          <div class="qa-block">
            <div class="qa-q">مقترح التحسين المهني:</div>
            <div class="qa-a">${escapeHtml(item.improve)}</div>
          </div>
        </article>
      `).join('');

      listEl.querySelectorAll('[data-del-peer]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-del-peer'));
          const current = loadStorage(STORAGE_KEY_PEER_EVAL, []);
          const updated = current.filter((_, i) => i !== idx);
          saveStorage(STORAGE_KEY_PEER_EVAL, updated);
          drawPeerList(updated);
          showToast('تم حذف التقييم');
        });
      });
    }

    const items = await fetchPeerEvaluations();
    drawPeerList(items);

    form.addEventListener('change', calcScore);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const code = container.querySelector('#peerCode').value.trim();
      const strength = container.querySelector('#peerStrength').value.trim();
      const improve = container.querySelector('#peerImprove').value.trim();
      if (!code || !strength || !improve) return;

      const total = calcScore();
      const newEntry = {
        code,
        score: `${total} / ${PEER_EVAL_CRITERIA.length * 2}`,
        strength,
        improve,
        createdAt: new Date().toISOString()
      };

      const updated = [newEntry, ...loadStorage(STORAGE_KEY_PEER_EVAL, [])];
      saveStorage(STORAGE_KEY_PEER_EVAL, updated);
      await pushPeerEvaluationToCloud(newEntry);

      form.reset();
      calcScore();
      drawPeerList(updated);
      showToast('تم إرسال التقييم وظهوره في التغذية الراجعة');
    });
  }

  async function renderFeedback(container) {
    const peerResults = await fetchPeerEvaluations();

    const peerHtml = peerResults.length
      ? peerResults.map((item) => `
          <div class="qa-block">
            <div class="item-top">
              <div class="qa-q">${escapeHtml(item.code)}</div>
              <span class="badge">${escapeHtml(item.score)}</span>
            </div>
            <div class="qa-a"><strong>نقطة القوة:</strong> ${escapeHtml(item.strength)}</div>
            <div class="qa-a" style="margin-top:0.25rem;"><strong>التحسين المقترح:</strong> ${escapeHtml(item.improve)}</div>
          </div>
        `).join('')
      : `<p class="item-desc">ستظهر هنا تلقائياً نتائج استبيان تقييم الأقران فور إرسالها من قِبل الزميلات.</p>`;

    container.innerHTML = `
      <div class="content-card">
        <div class="item-top">
          <h3 class="item-title">نتائج تقييم الأقران المستلمة</h3>
          <span class="badge">تحديث تلقائي</span>
        </div>
        <div style="margin-top:0.6rem;">${peerHtml}</div>
      </div>

      <div class="content-card">
        <div class="item-top">
          <h3 class="item-title">أمثلة مختارة من التغذية الراجعة التطويرية</h3>
          <span class="badge">مبنية على معايير بدون تجريح</span>
        </div>
        <div class="compare-grid">
          <div class="compare-box compare-before">
            <span class="compare-label">تقويم غير مهني (مرفوض)</span>
            <p class="item-desc">"الاختبار ضعيف، والأسئلة غير جيدة وتحتاج لتغيير كامل."</p>
          </div>
          <div class="compare-box compare-after">
            <span class="compare-label">تقويم مهني بنّاء (مُطبَّق)</span>
            <p class="item-desc">"تحتاج الفقرتان (3، 6) في الاختبار الإلكتروني إلى إعادة صياغة لعدم ارتباطهما المباشر بمستوى التطبيق في جدول المواصفات، ويُقترح توحيد طول البدائل في الفقرة (6)."</p>
          </div>
        </div>
      </div>

      <div class="content-card">
        <h3 class="item-title" style="margin-bottom:0.55rem;">التعليق التأملي الموجز على توظيف التغذية الراجعة</h3>
        <p class="item-desc">
          استفدتُ من ملاحظات التحكيم وتقويم الأقران ونتائج الاختبار التجريبي في Microsoft Forms؛ حيث أعدتُ صياغة الفقرتين (3، 6) وراجعتُ أوزان جدول المواصفات، مما رفع وضوح الأسئلة ومواءمتها لنواتج التعلم، كما انعكس ذلك في متابعة أدائي في الاختبارات الدورية والقصيرة وتحسين استراتيجياتي في التعلم.
        </p>
      </div>
    `;
  }

  function renderReferences(container) {
    container.innerHTML = `
      <div class="content-card">
        <h3 class="item-title" style="margin-bottom:0.75rem;">المصادر والمراجع المعتمدة (وفق أسلوب APA)</h3>
        ${APA_REFERENCES.map((ref) => `<div class="apa-item" dir="auto">${escapeHtml(ref)}</div>`).join('')}
      </div>
    `;
  }

  /* ==================== CLOUD & STORAGE HELPERS ==================== */

  async function fetchPeerEvaluations() {
    const localItems = loadStorage(STORAGE_KEY_PEER_EVAL, []);
    if (!CLOUD_SYNC_URL) return localItems;
    try {
      const res = await fetch(CLOUD_SYNC_URL, { method: 'GET' });
      if (!res.ok) return localItems;
      const cloudItems = await res.json();
      if (Array.isArray(cloudItems)) {
        saveStorage(STORAGE_KEY_PEER_EVAL, cloudItems);
        return cloudItems;
      }
      return localItems;
    } catch {
      return localItems;
    }
  }

  async function pushPeerEvaluationToCloud(entry) {
    if (!CLOUD_SYNC_URL) return;
    try {
      await fetch(CLOUD_SYNC_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry)
      });
    } catch {
      // Fallback safely to local storage
    }
  }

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

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return Array.isArray(fallback) ? [...fallback] : { ...fallback };
      return JSON.parse(raw);
    } catch {
      return Array.isArray(fallback) ? [...fallback] : { ...fallback };
    }
  }

  function saveStorage(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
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
