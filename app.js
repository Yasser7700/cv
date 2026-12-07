(() => {
  'use strict';

  const STORAGE_KEY_REFLECTIONS = 'shahad_portfolio_reflections_v3';
  const STORAGE_KEY_SELF_EVAL = 'shahad_portfolio_self_eval_v4';
  const STORAGE_KEY_PEER_EVAL = 'shahad_portfolio_peer_eval_v4';

  const STUDENT_INFO = {
    name: 'شهد راشد الحارثي',
    initial: 'ش',
    bachelor: 'بكالوريوس في اللغات والترجمة',
    university: 'جامعة الأميرة نورة بنت عبدالرحمن',
    college: 'كلية التربية والتنمية البشرية',
    department: 'قسم التعليم والتعلم',
    program: 'الماجستير المهني في تصميم التعليم والتكنولوجيا',
    course: 'تقييم وتقويم التعلم (تقن 813)',
    instructor: 'الدكتورة غزلاء الحويل'
  };

  const TRAINING_COURSES = [
    'مبادئ الذكاء الاصطناعي ومفاهيم الحاسبات.',
    'المهارات الأساسية للحالات الطارئة والإسعافات الأولية.',
    'تعزيز الكفاءة اللغوية والترجمة.',
    'التعامل مع المصابين في بيئة ميدانية.',
    'إدارة الجودة الشاملة الآيزو 9001.'
  ];

  const LANGUAGES = ['اللغة العربية', 'اللغة الإنجليزية'];

  const PERSONAL_GOALS = [
    'تطوير معارفي ومهاراتي في مجال التصميم التعليمي.',
    'اكتساب مهارات تصميم أدوات التقييم والتقويم وفق أسس علمية.',
    'مواكبة المستجدات والتقنيات الحديثة في التعليم.',
    'تعزيز مهارات التفكير النقدي والتحليل والتأمل الذاتي.',
    'الاستفادة من التغذية الراجعة في تطوير أدائي الأكاديمي والمهني.',
    'الربط بين المعرفة النظرية والممارسات التطبيقية.',
    'تطوير قدرتي على التعلم الذاتي المستمر.'
  ];

  const COURSE_OUTCOMES = [
    { id: 'CLO1', text: 'التمييز بين المفاهيم والأنواع والخصائص والأدوار الأساسية لتقييم وتقويم التعلم.' },
    { id: 'CLO2', text: 'شرح الطرق والنماذج والأساليب والتطبيقات الإلكترونية المختلفة وكيفية توظيفها في تقييم التعلم.' },
    { id: 'CLO3', text: 'تصميم أدوات تقييم هادفة لقياس نتائج التعلم بناءً على التغذية الراجعة وبيانات التعلم.' },
    { id: 'CLO4', text: 'الالتزام بالقواعد والمسؤوليات المهنية في التقييم والتقويم.' }
  ];

  const SECTIONS = {
    intro: {
      title: 'المقدمة',
      subtitle: 'التعريف بملف الإنجاز ونواتج تعلم مقرر تقييم وتقويم التعلم (تقن 813)',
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
      subtitle: 'التأملات الصفية المنظمة للمحاضرات العشر مع ملفات المقرر (PDF)',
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
      subtitle: 'نموذج التقييم الذاتي لملف الإنجاز بالكامل بعد تقييم الأقران وتوظيف التغذية الراجعة',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/><path d="m9 13 2 2 4-4"/></svg>`,
      render: renderSelfEval
    },
    peerEval: {
      title: 'تقييم الأقران',
      subtitle: 'نموذج تقييم الأقران لملف الإنجاز — متاح للزميلات للتعبئة والتقييم المباشر',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3"/><path d="M7.5 19a4.5 4.5 0 0 1 9 0"/><circle cx="5.5" cy="10" r="2.2"/><path d="M2.5 19a3.5 3.5 0 0 1 4.5-3.3"/><circle cx="18.5" cy="10" r="2.2"/><path d="M21.5 19a3.5 3.5 0 0 0-4.5-3.3"/></svg>`,
      render: renderPeerEval
    },
    feedback: {
      title: 'التغذية الراجعة',
      subtitle: 'عرض نتائج تقييم الأقران المستلَمة وتوظيفها في تطوير الأداء',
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
      evidencesList: ['الاختبار الإلكتروني (Microsoft Forms)', 'جدول المواصفات', 'نماذج التحكيم', 'الاختبار التجريبي'],
      pdf: 'courses/dd.pdf',
      pdfLabel: 'عرض ملف الاختبار التحصيلي (PDF)'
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

  // All 10 Lectures extracted directly from courses/lecture-1.pdf .. lecture-10.pdf
  const STRUCTURED_REFLECTIONS = [
    {
      id: 'lec-1',
      lessonTitle: 'المحاضرة 1: مقدمة في تقييم التعلم وتقويمه',
      pdf: 'courses/lecture-1.pdf',
      date: 'المحاضرة الأولى',
      during: {
        thinkingSkills: 'التحليل والمقارنة والتفكير النقدي؛ عبر دراسة حالة مادة البحوث التربوية والتمييز بين الاختبار والقياس والتقييم والتقويم.',
        activitiesImpact: 'ساعدتني دراسة الحالة والمناقشة في فهم أن القياس تقدير كمي، والتقييم وصف كيفي، بينما التقويم يشمل التشخيص والعلاج والوقاية.',
        teachingMethods: 'الربط بين المفاهيم النظرية ومنظومة التعليم (المدخلات، العمليات، المخرجات، التغذية الراجعة) رسّخ الصورة الشاملة للتقويم.'
      },
      after: {
        knowledgeGained: 'الفرق الجوهري بين الاختبار والقياس والتقييم والتقويم، وأخطاء التقويم الخمسة (العيني، التخمين، أثر الهالة، التزييف، البنية الشخصية)، وأنواع التقويم الأربعة.',
        application: 'الاعتماد على التقويم المستمر داخل منظومة التصميم التعليمي وعدم حصره في الاختبار النهائي.',
        needMore: 'التدرّب أكثر على تجنب أخطاء التحيز الشخصي وأثر الهالة عند تصحيح المهام الأدائية.',
        feelings: 'وضوح وحماس لبناء أساس علمي متين في مقرر تقييم وتقويم التعلم.',
        advice: 'التمييز الدقيق بين إصدار الحكم فقط (التقييم) واتخاذ قرار التحسين (التقويم).'
      }
    },
    {
      id: 'lec-2',
      lessonTitle: 'المحاضرة 2: شروط وخصائص التقويم الفعال ومراحله العامة',
      pdf: 'courses/lecture-2.pdf',
      date: 'المحاضرة الثانية',
      during: {
        thinkingSkills: 'التحليل والتقويم؛ من خلال مقارنة التقييم من أجل التعلم، والتقييم كتعلم، وتقييم التعلم، واستيعاب التصميم العكسي (UbD).',
        activitiesImpact: 'نشاط "فكر – زاوج – شارك" كشف لي أهمية البدء بالتفكير في التقويم قبل تصميم الأنشطة كما في نموذج ويجنز وماكتاي.',
        teachingMethods: 'عرض النماذج التطبيقية مثل النموذج الرباعي لجامعة ويستمنتر ونموذج كيركباتريك ذي المستويات الأربعة جعل التخطيط للتقويم عملياً وواضحاً.'
      },
      after: {
        knowledgeGained: 'الشروط الستة للتقويم الناجح (النفعية، القابلية للتنفيذ، الملاءمة، الدقة، الاستمرارية، الحداثة المعاصرة) وخصائص الأداة (الصدق، الثبات، الموضوعية، العملية).',
        application: 'تطبيق التصميم العكسي ومراحل زيتون للتقويم عند التخطيط لأي وحدة تعليمية رقمية.',
        needMore: 'التعمق في طرق قياس الأثر على مستوى النتائج والسلوك في نموذج كيركباتريك.',
        feelings: 'ثقة وإدراك لأهمية التخطيط المسبق للتقويم بوصفه وسيلة لا غاية.',
        advice: 'التحقق دائماً من صدق الأداة ومناسبتها للغرض قبل تطبيقها.'
      }
    },
    {
      id: 'lec-3',
      lessonTitle: 'المحاضرة 3: الأهداف ومخرجات التعلم كمحور لعملية التقويم',
      pdf: 'courses/lecture-3.pdf',
      date: 'المحاضرة الثالثة',
      during: {
        thinkingSkills: 'التصنيف والتطبيق والتحليل؛ عند صياغة الأهداف السلوكية ومواءمتها مع مستويات بلوم وتعديل أندرسون وكراثول (2001).',
        activitiesImpact: 'الأنشطة التدريبية على تصنيف الأهداف في المجالات المعرفي والمهاري (سمبسون) والوجداني (كراثول) حسّنت دقتي في اختيار الأفعال القابلة للقياس.',
        teachingMethods: 'توظيف تصنيف بلوم للأفعال الرقمية وربط كل مجال بأدوات تقويمه المناسبة وضّح كيفية بناء خطة تقويم شاملة.'
      },
      after: {
        knowledgeGained: 'مستويات الأهداف الأربعة، شروط صياغة الهدف السلوكي، وتصنيفات الأهداف المعرفية والمهارية والوجدانية وأدوات قياس كل منها.',
        application: 'كتابة نواتج تعلم واضحة وقابلة للقياس قبل تصميم أسئلة الاختبار التحصيلي في Microsoft Forms.',
        needMore: 'ممارسة صياغة أهداف ومخرجات في المجال الوجداني بحيث تكون قابلة للملاحظة.',
        feelings: 'تمكّن وإحساس بالربط المنطقي بين الأهداف وأدوات التقويم.',
        advice: 'عدم الاقتصار على المستويات الدنيا في بلوم، والتنويع لتشمل التحليل والتقويم والإبداع.'
      }
    },
    {
      id: 'lec-4',
      lessonTitle: 'المحاضرة 4: ملفات الإنجاز الإلكترونية (E-Portfolio)',
      pdf: 'courses/lecture-4.pdf',
      date: 'المحاضرة الرابعة',
      during: {
        thinkingSkills: 'التفكير التأملي والانتقائي والتقويم الذاتي؛ عبر تحليل مكونات ملف الإنجاز الإلكتروني ومعايير تقويمه.',
        activitiesImpact: 'المناقشات الافتتاحية حول عيوب الملفات الورقية والمزايا التقنية للملفات الإلكترونية وجّهتني مباشرة في بناء هذا الموقع.',
        teachingMethods: 'عرض المراحل الخمس لإعداد ملف الإنجاز (عمليات أساسية، التعزيز بالوثائق، الاستخدام، التحويل الرقمي، النشر الإلكتروني) رسم خارطة طريق واضحة.'
      },
      after: {
        knowledgeGained: 'الفرق بين الانتقائية والكم، المكونات المشتركة لملف الإنجاز (الأعمال، المعايير، التأملات، التقييم)، وصعوبات إعداده وكيفية التغلب عليها.',
        application: 'تصميم ملف الإنجاز الإلكتروني الخاص بي بالتركيز على النوع والربط التحليلي بالمعايير وليس مجرد تجميع ملفات.',
        needMore: 'تحسين توظيف الرسوم التوضيحية والأدلة الرقمية الداعمة داخل الملف.',
        feelings: 'حماس وإبداع عند تحويل الملف إلى موقع إلكتروني تفاعلي.',
        advice: 'الاحتفاظ بملاحظات تأملية مستمرة بعد كل عمل لتسهيل التوثيق الختامي.'
      }
    },
    {
      id: 'lec-5',
      lessonTitle: 'المحاضرة 5: أساليب تقييم مخرجات التعلم المعرفية (الاختبارات التحصيلية)',
      pdf: 'courses/lecture-5.pdf',
      date: 'المحاضرة الخامسة',
      during: {
        thinkingSkills: 'التطبيق والتحليل والتركيب؛ عند حساب الأوزان النسبية وبناء جدول المواصفات وصياغة أسئلة التعرف والاستدعاء.',
        activitiesImpact: 'التكليف العملي ببناء اختبار إلكتروني كان تطبيقي الأول لـ Microsoft Forms، وساعدني على اكتشاف أخطاء صياغة البدائل مبكراً.',
        teachingMethods: 'شرح الخطوات الثماني لبناء الاختبار التحصيلي مع أمثلة تطبيقية لجدول المواصفات ومفتاح التصحيح (الروبرك) جعل العملية منهجية.'
      },
      after: {
        knowledgeGained: 'ضوابط صياغة أسئلة الصواب والخطأ، الاختيار من متعدد، المطابقة، الإكمال، والمقال، وخطوات التحكيم والتجريب وحساب الصعوبة والتمييز.',
        application: 'إعداد جدول مواصفات وتحكيم الاختبار التحصيلي الإلكتروني قبل تطبيقه تجريبياً.',
        needMore: 'التوسع في التحليل الإحصائي لمعاملات الصعوبة والتمييز بعد التجريب.',
        feelings: 'فخر وإنجاز بعد إتمام تجربتي الأولى في الاختبار الإلكتروني.',
        advice: 'توحيد طول البدائل في الاختيار من متعدد والالتزام بجذر سؤال واضح ومحدد.'
      }
    },
    {
      id: 'lec-6',
      lessonTitle: 'المحاضرة 6: تصميم أدوات تقويم المجال المهاري (تقويم الأداء) والوجداني',
      pdf: 'courses/lecture-6.pdf',
      date: 'المحاضرة السادسة',
      during: {
        thinkingSkills: 'التحليل والتصميم؛ عند التمييز بين اختبارات الأداء الكتابية والتعرف والمحاكاة وعينة العمل، وبين قوائم الشطب والنماذج التحليلية.',
        activitiesImpact: 'مقارنة نماذج التقويم الكلية والتحليلية (مثل روبرك ملف الإنجاز) وضّحت لي كيف تُصاغ مستويات الأداء بدقة وموضوعية.',
        teachingMethods: 'تناول مقاييس التقرير الذاتي (طريقة ليكرت وإرشاداتها الثمانية) وأدوات الملاحظة والأدوات المبتكرة في تقرير OECD أثرى معرفتي.'
      },
      after: {
        knowledgeGained: 'الخطوات السبع لتصميم تقويم الأداء، مكونات سلم التقدير التحليلي، وأدوات تقويم الجانب الوجداني (ليكرت، الملاحظة، السجلات القصصية).',
        application: 'بناء استبياني التقييم الذاتي وتقويم الأقران في هذا الموقع وفق معايير واضحة وموضوعية.',
        needMore: 'التدرب على صياغة فقرات مقياس ليكرت الخالية من النفي المزدوج أو الازدواجية.',
        feelings: 'تقدير كبير لدور المشاعر والدافعية (المجال الوجداني) في نجاح التعلم.',
        advice: 'عدم الاكتفاء بالاختبارات التحصيلية عند قياس المهارات العملية، واستخدام قوائم التقدير التحليلية.'
      }
    },
    {
      id: 'lec-7',
      lessonTitle: 'المحاضرة 7: التقويم والاختبارات الإلكترونية (البناء والتكنولوجيا والذكاء الاصطناعي)',
      pdf: 'courses/lecture-7.pdf',
      date: 'المحاضرة السابعة',
      during: {
        thinkingSkills: 'المقارنة والتفكير المستقبلي والنقدي؛ عبر تحليل أجيال التقويم الإلكتروني الأربعة ودور المصمم التعليمي في كل جيل.',
        activitiesImpact: 'مناقشة تحديات الغش والنزاهة والأمن في الاختبارات الإلكترونية وحلول المصمم (الخلط العشوائي، الصور المتكافئة، المراقبة الذكية).',
        teachingMethods: 'استعراض أدوات عملية (TCExam, CourseLab, Quizlet) وأفضل ممارسات صياغة الأوامر (AI Prompting) لتوليد بنوك أسئلة متدرجة.'
      },
      after: {
        knowledgeGained: 'الفرق بين بنوك المفردات المفتوحة والمغلقة، معايير جودة بنوك الأسئلة (QB)، وأسس توليد الأسئلة بالذكاء الاصطناعي مع المراجعة البشرية.',
        application: 'توظيف الذكاء الاصطناعي في اقتراح صياغات أسئلة متدرجة حسب بلوم مع تدقيقها بشرياً لضمان خلوها من التحيز.',
        needMore: 'تجربة أدوات متقدمة تدعم معيار SCORM وتوليد الاختبارات التكيفية (CAT).',
        feelings: 'انبهار ومسؤولية مهنية تجاه مواكبة الجيل الرابع للتقويم الذكي.',
        advice: 'الجودة أولاً: لا قيمة للتقنيات المتقدمة دون بنوك أسئلة محكمة علمياً وإحصائياً.'
      }
    },
    {
      id: 'lec-8',
      lessonTitle: 'المحاضرة 8: التغذية الراجعة ومشاركة المتعلمين ودورها في تحسين التعلم',
      pdf: 'courses/lecture-8.pdf',
      date: 'المحاضرة الثامنة',
      during: {
        thinkingSkills: 'التحليل والتقويم النقدي؛ من خلال تطبيق نموذج فينك (FIDeLity) والمبادئ السبعة للتغذية الراجعة الجيدة.',
        activitiesImpact: 'التمييز بين التغذية الراجعة السلبية والتغذية الراجعة السقالية والتشخيصية غيّر طريقتي في كتابة ملاحظات تقويم الأقران.',
        teachingMethods: 'تحليل أسئلة النقاش حول الموازنة بين التغذية الآلية الفورية واللمسة الإنسانية (Human-in-the-Loop) والمحاذير الأخلاقية للذكاء الاصطناعي.'
      },
      after: {
        knowledgeGained: 'أشكال التغذية الراجعة، مبادئ تقييم الأقران والتقييم الذاتي (مع تجنب استخدامها في التقييمات الختامية)، ونماذج التغذية الراجعة الفورية بالذكاء الاصطناعي.',
        application: 'بناء حلقة تغذية راجعة حقيقية في ملف الإنجاز تربط استبيان تقييم الأقران مباشرة بقسم التغذية الراجعة.',
        needMore: 'تطوير مهارة كتابة تغذية راجعة مركّزة تسد الفجوة بين الأداء الحالي والمطلوب.',
        feelings: 'قناعة عميقة بأن التغذية الراجعة الفعالة هي مفتاح التعلم الناجح.',
        advice: 'التركيز في تقويم الأقران على التعلم والتحسين وليس على إصدار الأحكام.'
      }
    },
    {
      id: 'lec-9',
      lessonTitle: 'المحاضرة 9: التقويم الموجه بالبيانات وتحسين التعلم في العصر الرقمي',
      pdf: 'courses/lecture-9.pdf',
      date: 'المحاضرة التاسعة',
      during: {
        thinkingSkills: 'التحليل الإحصائي التربوي والاستنتاج؛ في تطبيق "من البيانات إلى القرار الصفي" وتحليل نسب الإجابات الصحيحة.',
        activitiesImpact: 'قصة المعلمة سارة ("لم أغيّر ما أدرّسه، فقط غيّرت كيف أقيّمهم") لخّصت لي جوهر التقويم الموجه بالبيانات.',
        teachingMethods: 'نشاط تصنيف الممارسات التقويمية وفق الأبعاد الخمسة (المعرفي، التأملي الذاتي، العاطفي والدافعية، الاجتماعي، المهاري) كان تطبيقاً ثرياً.'
      },
      after: {
        knowledgeGained: 'الأبعاد الخمسة لتأثير التقويم الجيد، ومهارات التنظيم التأملي الذاتي الثلاث (التخطيط، المراقبة، تقويم الأداء وضبطه).',
        application: 'تحليل نتائج اختباري الدوري (14/20) والقصير (5/5) لتحديد المفاهيم التي تحتاج لإعادة تعلم وتعديل استراتيجيتي.',
        needMore: 'اكتساب مهارات أعمق في قراءة لوحات بيانات التعلم واتخاذ تدخلات تصحيحية سريعة.',
        feelings: 'إيمان بأن التقويم الجيد يبني ولا يهدم، ويرشد ولا يُحبط.',
        advice: 'استخدام نتائج التقويم كخريطة عمل لتحسين التدريس والتعلم لا مجرد أرقام.'
      }
    },
    {
      id: 'lec-10',
      lessonTitle: 'المحاضرة 10: التقييم واسع النطاق والتقييمات الدولية لنتائج تعلم الطلاب',
      pdf: 'courses/lecture-10.pdf',
      date: 'المحاضرة العاشرة',
      during: {
        thinkingSkills: 'المقارنة والتحليل واتخاذ القرار؛ من خلال دراسة حالة نتائج PIRLS واقتراح قرارات للمناهج وإعداد المعلمين والتمويل والمساءلة.',
        activitiesImpact: 'المناظرة المصغّرة حول الموازنة بين أنظمة المراقبة بالذكاء الاصطناعي وخصوصية المتعلمين والقلق النفسي أثارت تفكيراً أخلاقياً عميقاً.',
        teachingMethods: 'جدول المقارنة بين التقييمات الدولية (PISA, TIMSS, PIRLS, ICILS) وتوصيات بوبام (1999) ربط التقويم بالسياسات التعليمية.'
      },
      after: {
        knowledgeGained: 'أغراض التقييم واسع النطاق، آليات ضبط الجودة السيكومترية (IRT, CAT) وحوكمة النزاهة التقنية (Stylometry, Lockdown Browsers)، وأثر التقييمات الدولية.',
        application: 'الوعي بالمعايير الدولية للمهارات الرقمية والمعلوماتية (ICILS) عند تصميم وحدات ومهام تعليمية حديثة.',
        needMore: 'الاطلاع على تقارير تطبيق التقييمات الدولية في المملكة العربية السعودية ومؤشرات التحسن.',
        feelings: 'نظرة شمولية تربط التقويم الصفي الصغير بالسياسات التعليمية الوطنية والدولية.',
        advice: 'الدمج بين جودة القياس السيكومتري وحوكمة النزاهة التقنية لتحقيق العدالة التعليمية.'
      }
    }
  ];

  const RUBRIC_LEVELS = [
    { val: 3, label: 'ممتاز (٣)', text: 'ممتاز (3)' },
    { val: 2, label: 'جيد (٢)', text: 'جيد (2)' },
    { val: 1, label: 'يحتاج إلى تحسين (١)', text: 'يحتاج إلى تحسين (1)' }
  ];

  const SELF_EVAL_CRITERIA = [
    { id: 'se1', label: 'أوضحتُ هدف ملف الإنجاز في مقدمته.' },
    { id: 'se2', label: 'اخترتُ أعمالًا تُظهر ما تعلمته في المقرر.' },
    { id: 'se3', label: 'راجعتُ أعمالي للتأكد من دقة المحتوى وسلامة اللغة.' },
    { id: 'se4', label: 'رتّبت أقسام الملف بحيث يسهل الوصول إلى الأعمال وقراءتها.' },
    { id: 'se5', label: 'وضّحتُ في تأملاتي كيف تطوّر فهمي للتقييم والتقويم خلال المقرر.' }
  ];

  const PEER_EVAL_CRITERIA = [
    { id: 'pe1', label: 'أوضحت هدف ملف الإنجاز في مقدمته.' },
    { id: 'pe2', label: 'اختارت أعمالًا تُظهر ما تعلمته في المقرر.' },
    { id: 'pe3', label: 'راجعت الأعمال للتأكد من دقة المحتوى وسلامة اللغة.' },
    { id: 'pe4', label: 'رتّبت أقسام الملف بحيث يسهل الوصول إلى الأعمال وقراءتها.' },
    { id: 'pe5', label: 'وضّحت في تأملاتها كيف تطوّر فهمها للتقييم والتقويم خلال المقرر.' }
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
    'خليل، حنان. (2017). التقويم الإلكتروني. دار المسيرة للنشر والتوزيع.',
    'الدوسري، راشد حماد. (2022). القياس والتقويم التربوي الحديث: مبادئ وتطبيقات وقضايا معاصرة (ط. 2). دار الفكر للنشر والتوزيع.',
    'زيتون، حسن حسين. (1428هـ). أصول التقويم والقياس التربوي: المفهومات والتطبيقات. الدار الصولتية للتربية.',
    'علام، صلاح الدين محمود. (2004). التقويم التربوي البديل: النظرية والمنهجية وتطبيقاته الميدانية. دار الفكر العربي.',
    'Anderson, L. W., & Krathwohl, D. R. (Eds.). (2001). A taxonomy for learning, teaching, and assessing: A revision of Bloom\'s taxonomy of educational objectives. Longman.',
    'Biggs, J., & Tang, C. (2007). Teaching for quality learning at university (3rd ed.). Open University Press.',
    'Kirkpatrick, J. D., & Kirkpatrick, W. K. (2016). Kirkpatrick\'s four levels of training evaluation. Association for Talent Development.',
    'Nicol, D. J., & Macfarlane-Dick, D. (2006). Formative assessment and self-regulated learning: A model and seven principles of good feedback practice. Studies in Higher Education, 31(2), 199–218.',
    'Organisation for Economic Co-operation and Development (OECD). (2024). Innovative tools for the direct assessment of social and emotional skills (OECD Education Working Papers No. 311). OECD Publishing. https://doi.org/10.1787/eed9bb04-en'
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

  // Handle direct URL parameters (?section=peerEval or ?import=...)
  handleUrlParams();

  function handleUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const importPayload = params.get('import');
    if (importPayload) {
      try {
        const decoded = JSON.parse(decodeURIComponent(escape(atob(importPayload))));
        if (decoded && (decoded.evaluatorName || decoded.code) && decoded.strength && decoded.improve) {
          const existing = loadStorage(STORAGE_KEY_PEER_EVAL, []);
          const merged = [decoded, ...existing];
          saveStorage(STORAGE_KEY_PEER_EVAL, merged);
          window.history.replaceState({}, '', `${window.location.pathname}?section=feedback`);
          openSection('feedback');
          showToast('تم استيراد تقييم الزميلة وإضافته إلى التغذية الراجعة');
          return;
        }
      } catch {
        // Ignore invalid import payload
      }
    }

    const sectionParam = params.get('section');
    if (sectionParam && SECTIONS[sectionParam]) {
      openSection(sectionParam);
    }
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
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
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
            <span class="stat-label">محاضرات وتأملات</span>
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
          ${a.pdf ? `
            <div style="margin-top:0.9rem;">
              <a href="${escapeHtml(a.pdf)}" target="_blank" rel="noopener noreferrer" class="pdf-link-btn">
                ${escapeHtml(a.pdfLabel || 'عرض الملف (PDF)')}
              </a>
            </div>
          ` : ''}
        </article>
      `).join('');
    }
    draw();
  }

  function renderLectures(container) {
    const tabs = ['تأملات المحاضرات (10 محاضرات)', 'إضافة تأمل جديد'];
    let activeTab = tabs[0];
    let selectedLectureId = STRUCTURED_REFLECTIONS[0].id;

    const tabBar = createFilterBar(tabs, (val) => {
      activeTab = val;
      drawTab();
    });
    const contentArea = document.createElement('div');
    container.appendChild(tabBar);
    container.appendChild(contentArea);

    function drawTab() {
      if (activeTab === tabs[0]) {
        const current = STRUCTURED_REFLECTIONS.find((r) => r.id === selectedLectureId) || STRUCTURED_REFLECTIONS[0];
        contentArea.innerHTML = `
          <select class="lecture-select" id="lectureSelect" aria-label="اختر المحاضرة">
            ${STRUCTURED_REFLECTIONS.map((r) => `
              <option value="${r.id}" ${r.id === current.id ? 'selected' : ''}>${escapeHtml(r.lessonTitle)}</option>
            `).join('')}
          </select>
          <article class="content-card">
            <div class="item-top" style="flex-wrap:wrap;">
              <h3 class="item-title">${escapeHtml(current.lessonTitle)}</h3>
              <a href="${escapeHtml(current.pdf)}" target="_blank" rel="noopener noreferrer" class="pdf-link-btn">
                عرض ملف المحاضرة (PDF)
              </a>
            </div>

            <h4 class="item-title" style="font-size:0.95rem; margin-top:0.9rem;">أثناء الدرس</h4>
            <div class="qa-block">
              <div class="qa-q">• ما أهم مهارات التفكير التي مارستها أثناء الدرس؟</div>
              <div class="qa-a">${escapeHtml(current.during.thinkingSkills)}</div>
            </div>
            <div class="qa-block">
              <div class="qa-q">• كيف ساعدتني أنشطة الدرس أو المناقشات في فهم الموضوع؟</div>
              <div class="qa-a">${escapeHtml(current.during.activitiesImpact)}</div>
            </div>
            <div class="qa-block">
              <div class="qa-q">• كيف عزّزت طرائق التدريس تعلّمي للدرس؟</div>
              <div class="qa-a">${escapeHtml(current.during.teachingMethods)}</div>
            </div>

            <h4 class="item-title" style="font-size:0.95rem; margin-top:1rem;">ثالثاً: بعد التعلّم</h4>
            <div class="qa-block">
              <div class="qa-q">• ما المعارف والمهارات التي اكتسبتها من هذا الدرس؟</div>
              <div class="qa-a">${escapeHtml(current.after.knowledgeGained)}</div>
            </div>
            <div class="qa-block">
              <div class="qa-q">• كيف يمكنني تطبيق هذا التعلّم في حياتي الدراسية أو المهنية؟</div>
              <div class="qa-a">${escapeHtml(current.after.application)}</div>
            </div>
            <div class="qa-block">
              <div class="qa-q">• ما الشيء الذي ما زلت بحاجة إلى فهمه أو تعلّمه أكثر؟</div>
              <div class="qa-a">${escapeHtml(current.after.needMore)}</div>
            </div>
            <div class="qa-block">
              <div class="qa-q">• ما المشاعر التي خرجت بها بعد انتهاء الدرس؟</div>
              <div class="qa-a">${escapeHtml(current.after.feelings)}</div>
            </div>
            <div class="qa-block">
              <div class="qa-q">• ما النصيحة التي أوجهها لنفسي في الدروس القادمة؟</div>
              <div class="qa-a">${escapeHtml(current.after.advice)}</div>
            </div>
          </article>
        `;

        contentArea.querySelector('#lectureSelect').addEventListener('change', (e) => {
          selectedLectureId = e.target.value;
          drawTab();
        });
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
          مثّل مقرر <strong>${escapeHtml(STUDENT_INFO.course)}</strong> نقلة نوعية في مسيرتي العلمية ضمن برنامج <strong>${escapeHtml(STUDENT_INFO.program)}</strong>؛ فقد انتقلتُ من الفهم النظري لمفاهيم القياس والتقييم والتقويم في المحاضرات الأولى إلى الممارسة التطبيقية عبر بناء جدول المواصفات وتصميم أول اختبار تحصيلي إلكتروني باستخدام <strong>Microsoft Forms</strong> وتحكيمه وتنفيذ الاختبار التجريبي (CLO3).
        </p>
        <p class="item-desc" style="margin-bottom:0.75rem;">
          كما أسهمت موضوعات المقرر العشرة — من التصميم العكسي وتصنيف بلوم الرقمي إلى تقويم الأداء، ملفات الإنجاز، الذكاء الاصطناعي في التقويم، والتقويم الموجه بالبيانات — مع نتائج الاختبارات الدورية والقصيرة (14/20 و5/5) في توجيه استراتيجياتي للتعلم الذاتي وتطوير أدائي الأكاديمي (CLO1, CLO2).
        </p>
        <div class="quote-box">
          <strong>رؤيتي المستقبلية للتعلم المستمر:</strong> مواصلة توظيف أدوات التقويم الرقمية وتطوير مهاراتي في تحليل بيانات الاختبارات الإلكترونية وبناء تغذية راجعة تكيفية لرفع جودة التصميم التعليمي.
        </div>
      </div>

      <div class="content-card">
        <h3 class="item-title" style="margin-bottom:0.65rem;">السؤال التأملي للمسؤولية المهنية</h3>
        <div class="quote-box" style="margin-top:0; margin-bottom:0.9rem;">
          "ما مدى التزامي بالموضوعية والمسؤولية المهنية عند تقييمي لعملي وعمل زميلتي؟ وما الدليل على ذلك؟"
        </div>
        <p class="item-desc">
          التزمتُ بالموضوعية والمسؤولية المهنية الكاملة عند تقييم أداتي القياسية وعمل زميلتي؛ إذ استندتُ في جميع أحكامي إلى معايير جدول المواصفات وتصنيف بلوم وضوابط جودة الاختبارات بعيداً عن المجاملة أو أثر الهالة. والدليل على ذلك رصدي لمواطن التحسين في اختباري الإلكتروني (إعادة صياغة الفقرتين 3 و6 بعد الاختبار التجريبي)، وتقديمي لملاحظات محددة بأرقام الفقرات لزميلتي مع الالتزام التام بسرية عملها وترميز بياناتها.
        </p>
      </div>
    `;
  }

  function getTodayDateInput() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function formatRubricLevel(val) {
    const found = RUBRIC_LEVELS.find((lvl) => lvl.val === Number(val));
    return found ? found.label : '—';
  }

  function renderEvalFlowBar(activeStep) {
    const steps = [
      { key: 'peerEval', num: 'المرحلة 1', title: 'تقييم الأقران لملف الإنجاز', action: 'فتح نموذج تقييم الأقران' },
      { key: 'feedback', num: 'المرحلة 2', title: 'استقبال التغذية الراجعة وتطوير الملف', action: 'عرض التغذية الراجعة' },
      { key: 'selfEval', num: 'المرحلة 3', title: 'التقييم الذاتي للملف كامل وأثر التغذية', action: 'فتح التقييم الذاتي' }
    ];

    return `
      <div class="content-card">
        <div class="item-top">
          <h3 class="item-title">مسار التقييم والتطوير المتكامل لملف الإنجاز</h3>
          <span class="badge">تقييم الملف كامل</span>
        </div>
        <div class="eval-flow-bar">
          ${steps.map((s) => `
            <div class="eval-flow-step${s.key === activeStep ? ' is-active' : ''}">
              <span class="eval-flow-num">${s.num}</span>
              <span class="eval-flow-title">${s.title}</span>
              ${s.key === activeStep
                ? '<span style="font-size:0.78rem; color:var(--gold); font-weight:700;">أنتِ هنا الآن</span>'
                : `<button type="button" class="eval-flow-link" data-jump-section="${s.key}">${s.action}</button>`}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function bindJumpLinks(container) {
    container.querySelectorAll('[data-jump-section]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openSection(btn.getAttribute('data-jump-section'));
      });
    });
  }

  function buildRubricTableHtml(criteria, headerColTitle, savedRatings) {
    return `
      <div class="rubric-table-wrap">
        <table class="rubric-table">
          <thead>
            <tr>
              <th>${escapeHtml(headerColTitle)}</th>
              ${RUBRIC_LEVELS.map((lvl) => `<th>${escapeHtml(lvl.label)}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${criteria.map((c) => `
              <tr>
                <td class="rubric-criterion-cell">${escapeHtml(c.label)}</td>
                ${RUBRIC_LEVELS.map((lvl) => `
                  <td class="rubric-option-cell">
                    <label class="rubric-check-label" aria-label="${escapeHtml(c.label)} - ${escapeHtml(lvl.label)}">
                      <input type="radio" name="${c.id}" value="${lvl.val}" ${Number(savedRatings?.[c.id]) === lvl.val ? 'checked' : ''} />
                      <span class="rubric-box" aria-hidden="true">✓</span>
                    </label>
                  </td>
                `).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderPeerResultCard(item, idx, allowDelete) {
    const evaluator = item.evaluatorName || item.code || 'زميلة مقيِّمة';
    const maxScore = item.maxScore || (PEER_EVAL_CRITERIA.length * 3);
    const ratings = item.ratings || {};
    const hasCriteriaRatings = PEER_EVAL_CRITERIA.some((c) => ratings[c.id] !== undefined);

    return `
      <article class="content-card" style="margin-top:1rem;">
        <div class="item-top" style="flex-wrap:wrap;">
          <div>
            <h4 class="item-title">المقيِّمة: ${escapeHtml(evaluator)}</h4>
            <p class="item-desc" style="font-size:0.82rem;">
              ${item.ownerName ? `مالكة الملف: ${escapeHtml(item.ownerName)}` : ''}
              ${item.signature ? ` &middot; التوقيع: ${escapeHtml(item.signature)}` : ''}
              ${item.date ? ` &middot; التاريخ: ${escapeHtml(item.date)}` : ''}
            </p>
          </div>
          <div class="card-actions">
            <span class="badge">الدرجة: ${escapeHtml(item.score || `${item.scoreNum || 0} / ${maxScore}`)}</span>
            ${allowDelete ? `<button type="button" class="delete-btn" data-del-peer="${idx}">حذف</button>` : ''}
          </div>
        </div>

        ${hasCriteriaRatings ? `
          <table class="saved-rubric-mini">
            <thead>
              <tr>
                <th>المعيار</th>
                <th>التقدير</th>
              </tr>
            </thead>
            <tbody>
              ${PEER_EVAL_CRITERIA.map((c) => `
                <tr>
                  <td>${escapeHtml(c.label)}</td>
                  <td>${escapeHtml(formatRubricLevel(ratings[c.id]))}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        ` : ''}

        <div class="qa-block">
          <div class="qa-q">أبرز نقطة قوة في ملف زميلتي، وما العمل الذي يُظهرها؟</div>
          <div class="qa-a">${escapeHtml(item.strength || '')}</div>
        </div>
        <div class="qa-block">
          <div class="qa-q">ما الجانب الذي تحتاج إلى تحسينه؟</div>
          <div class="qa-a">${escapeHtml(item.improve || '')}</div>
        </div>
        ${item.nextStep ? `
          <div class="qa-block">
            <div class="qa-q">ما الخطوة التي تقترحينها للتحسين؟</div>
            <div class="qa-a">${escapeHtml(item.nextStep)}</div>
          </div>
        ` : ''}
      </article>
    `;
  }

  function renderSelfEval(container) {
    const peerItems = loadStorage(STORAGE_KEY_PEER_EVAL, []);
    const saved = loadStorage(STORAGE_KEY_SELF_EVAL, {
      studentName: STUDENT_INFO.name,
      date: getTodayDateInput(),
      ratings: {},
      strength: '',
      needImprove: '',
      actionStep: '',
      feedbackImpact: ''
    });

    container.innerHTML = `
      ${renderEvalFlowBar('selfEval')}

      <div class="content-card">
        <div class="item-top" style="flex-wrap:wrap;">
          <h3 class="item-title">التغذية الراجعة المستلَمة من الأقران قبل التقييم الذاتي</h3>
          <span class="badge">${peerItems.length ? `${peerItems.length} تقييم مستلَم` : 'بانتظار تقييم الأقران'}</span>
        </div>
        ${peerItems.length ? `
          <p class="item-desc" style="margin:0.45rem 0 0.65rem;">
            استعرضي ملاحظات زميلاتك أدناه وتأكدي من تعديل ملف الإنجاز بناءً عليها قبل إتمام تقييمك الذاتي الشامل:
          </p>
          ${peerItems.map((p) => `
            <div class="qa-block">
              <div class="qa-q">${escapeHtml(p.evaluatorName || p.code || 'زميلة')} (${escapeHtml(p.score || '')})</div>
              <div class="qa-a">
                <strong>نقطة القوة:</strong> ${escapeHtml(p.strength || '')}<br/>
                <strong>الجانب الذي يحتاج إلى تحسين:</strong> ${escapeHtml(p.improve || '')}
                ${p.nextStep ? `<br/><strong>الخطوة المقترحة:</strong> ${escapeHtml(p.nextStep)}` : ''}
              </div>
            </div>
          `).join('')}
        ` : `
          <p class="item-desc" style="margin-top:0.45rem;">
            التقييم الذاتي الشامل يأتي بعد تقييم الأقران وتعديل الملف بناءً على تغذيتهن الراجعة. يمكنكِ مشاركة نموذج <strong>تقييم الأقران</strong> مع زميلتك أولاً ثم العودة لتقييم ملفك بالكامل وتوثيق أثر التغذية الراجعة.
          </p>
        `}
      </div>

      <div class="content-card">
        <div class="form-sheet-banner">
          <h3>نموذج التقييم الذاتي لملف الإنجاز</h3>
          <p>مقرر تقييم وتقويم التعلّم</p>
        </div>

        <form id="selfEvalForm">
          <div class="form-meta-grid">
            <div class="form-meta-cell">
              <label for="selfStudentName">اسم الطالبة:</label>
              <input type="text" class="input-field" id="selfStudentName" value="${escapeHtml(saved.studentName || STUDENT_INFO.name)}" required />
            </div>
            <div class="form-meta-cell">
              <label for="selfDate">التاريخ:</label>
              <input type="date" class="input-field" id="selfDate" value="${escapeHtml(saved.date || getTodayDateInput())}" required />
            </div>
          </div>

          <p class="rubric-instruction">أضع علامة (✓) أمام المستوى الذي يصف أدائي في كل معيار.</p>
          ${buildRubricTableHtml(SELF_EVAL_CRITERIA, 'معيار التقييم الذاتي', saved.ratings)}

          <div class="open-question-box">
            <label class="open-question-head" for="selfStrength">أبرز نقطة قوة في ملفي، وما العمل الذي يُظهرها؟</label>
            <textarea class="textarea-field" id="selfStrength" placeholder="اذكري أبرز نقطة قوة في ملف الإنجاز كامل مع ذكر العمل أو الشاهد الدال عليها..." required>${escapeHtml(saved.strength || '')}</textarea>
          </div>

          <div class="open-question-box">
            <label class="open-question-head" for="selfNeedImprove">ما الجانب الذي أحتاج إلى تحسينه؟</label>
            <textarea class="textarea-field" id="selfNeedImprove" placeholder="حددي الجانب الذي يحتاج إلى تطوير في ملف الإنجاز بناءً على مراجعتك وتغذية الأقران..." required>${escapeHtml(saved.needImprove || '')}</textarea>
          </div>

          <div class="open-question-box">
            <label class="open-question-head" for="selfActionStep">ما الخطوة التي سأتخذها لتحسينه؟</label>
            <textarea class="textarea-field" id="selfActionStep" placeholder="اكتبي الخطوة العملية المحددة التي ستتخذينها أو نفّذتِها للتحسين..." required>${escapeHtml(saved.actionStep || '')}</textarea>
          </div>

          <div class="open-question-box">
            <label class="open-question-head" for="selfFeedbackImpact">كيف استفدتُ من تقييم الأقران والتغذية الراجعة في تعديل وتطوير ملف الإنجاز بالكامل؟</label>
            <textarea class="textarea-field" id="selfFeedbackImpact" placeholder="وضّحي التعديلات التي أجريتِها على أقسام الملف (المقدمة، الأعمال والشواهد، التأملات، التنظيم واللغة) بعد تغذية الأقران..." required>${escapeHtml(saved.feedbackImpact || '')}</textarea>
          </div>

          <div class="score-summary">
            <span id="selfScoreText">الدرجة المحققة: 0 من 15</span>
            <div class="card-actions">
              <button type="button" class="secondary-btn" id="resetSelfEvalBtn">مسح النموذج</button>
              <button type="submit" class="primary-btn">حفظ التقييم الذاتي</button>
            </div>
          </div>
        </form>
      </div>

      <div class="content-card">
        <div class="item-top">
          <h3 class="item-title">دورة تطوير ملف الإنجاز بالكامل بناءً على التغذية الراجعة</h3>
          <span class="badge">ملف الإنجاز الشامل</span>
        </div>
        <div class="compare-grid">
          <div class="compare-box compare-before">
            <span class="compare-label">قبل تقييم الأقران والتغذية الراجعة</span>
            <p class="item-desc">
              التركيز على تجميع الشواهد والمحاضرات دون مراجعة شاملة لترابط المقدمة والأعمال والتأملات من منظور قارئة خارجية، وتقييم أداة الاختبار وحدها دون شمولية الملف.
            </p>
          </div>
          <div class="compare-box compare-after">
            <span class="compare-label">بعد التعديل والتقييم الذاتي الشامل</span>
            <p class="item-desc">
              توحيد معايير جودة الملف كاملًا (وضوح الهدف في المقدمة، شمولية الأعمال وربط ملف الاختبار، سلامة المحتوى واللغة، سهولة التصفح، وعمق التأملات) وتوثيق أثر التغذية الراجعة مباشرة.
            </p>
          </div>
        </div>
      </div>
    `;

    bindJumpLinks(container);

    const form = container.querySelector('#selfEvalForm');
    const scoreText = container.querySelector('#selfScoreText');

    function updateScore() {
      let total = 0;
      SELF_EVAL_CRITERIA.forEach((c) => {
        const checked = form.querySelector(`input[name="${c.id}"]:checked`);
        if (checked) total += Number(checked.value);
      });
      scoreText.textContent = `الدرجة المحققة: ${total} من ${SELF_EVAL_CRITERIA.length * 3}`;
      return total;
    }

    updateScore();
    form.addEventListener('change', updateScore);

    container.querySelector('#resetSelfEvalBtn').addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY_SELF_EVAL);
      renderSelfEval(container);
      showToast('تمت إعادة تعيين نموذج التقييم الذاتي');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const ratings = {};
      let missing = false;
      SELF_EVAL_CRITERIA.forEach((c) => {
        const checked = form.querySelector(`input[name="${c.id}"]:checked`);
        if (!checked) {
          missing = true;
        } else {
          ratings[c.id] = Number(checked.value);
        }
      });

      if (missing) {
        showToast('يرجى وضع علامة (✓) أمام جميع المعايير الخمسة');
        return;
      }

      const payload = {
        studentName: container.querySelector('#selfStudentName').value.trim(),
        date: container.querySelector('#selfDate').value,
        ratings,
        strength: container.querySelector('#selfStrength').value.trim(),
        needImprove: container.querySelector('#selfNeedImprove').value.trim(),
        actionStep: container.querySelector('#selfActionStep').value.trim(),
        feedbackImpact: container.querySelector('#selfFeedbackImpact').value.trim(),
        savedAt: new Date().toISOString()
      };

      saveStorage(STORAGE_KEY_SELF_EVAL, payload);
      showToast('تم حفظ نموذج التقييم الذاتي لملف الإنجاز بنجاح');
    });
  }

  function renderPeerEval(container) {
    const shareUrl = `${window.location.origin}${window.location.pathname}?section=peerEval`;
    const savedList = loadStorage(STORAGE_KEY_PEER_EVAL, []);

    container.innerHTML = `
      ${renderEvalFlowBar('peerEval')}

      <div class="share-box">
        <div class="share-box-text">
          <strong>مشاركة نموذج تقييم الأقران مع الزميلات</strong>
          انسخي هذا الرابط وأرسليه لزميلاتك لتدخل الزميلة وتعبّئ نفس الجدول المعتمد مباشرة، وتظهر نتيجتها في قسم «التغذية الراجعة».
        </div>
        <button type="button" class="secondary-btn" id="copyPeerLinkBtn">نسخ رابط النموذج</button>
      </div>

      <div class="content-card">
        <div class="form-sheet-banner">
          <h3>نموذج تقييم الأقران لملف الإنجاز</h3>
          <p>مقرر تقييم وتقويم التعلّم</p>
        </div>

        <form id="peerEvalForm">
          <div class="form-meta-grid">
            <div class="form-meta-cell">
              <label for="peerEvaluator">اسم المقيِّمة:</label>
              <input type="text" class="input-field" id="peerEvaluator" placeholder="اكتبي اسمك..." required />
            </div>
            <div class="form-meta-cell">
              <label for="peerSignature">التوقيع:</label>
              <input type="text" class="input-field" id="peerSignature" placeholder="التوقيع (الاسم أو الرمز)" />
            </div>
            <div class="form-meta-cell">
              <label for="peerOwner">اسم مالكة ملف الإنجاز:</label>
              <input type="text" class="input-field" id="peerOwner" value="${escapeHtml(STUDENT_INFO.name)}" required />
            </div>
            <div class="form-meta-cell">
              <label for="peerDate">التاريخ:</label>
              <input type="date" class="input-field" id="peerDate" value="${getTodayDateInput()}" required />
            </div>
          </div>

          <p class="rubric-instruction">أضع علامة (✓) أمام المستوى الذي يصف أداء ملف الإنجاز في كل معيار.</p>
          ${buildRubricTableHtml(PEER_EVAL_CRITERIA, 'معيار التقييم', {})}

          <div class="open-question-box">
            <label class="open-question-head" for="peerStrength">أبرز نقطة قوة في ملف زميلتي، وما العمل الذي يُظهرها؟</label>
            <textarea class="textarea-field" id="peerStrength" placeholder="اذكري أبرز نقطة قوة في الملف والعمل الذي يوضحها..." required></textarea>
          </div>

          <div class="open-question-box">
            <label class="open-question-head" for="peerImprove">ما الجانب الذي تحتاج إلى تحسينه؟</label>
            <textarea class="textarea-field" id="peerImprove" placeholder="اذكري الجانب الذي ترين أنه بحاجة إلى تحسين..." required></textarea>
          </div>

          <div class="open-question-box">
            <label class="open-question-head" for="peerNextStep">ما الخطوة التي تقترحينها للتحسين؟</label>
            <textarea class="textarea-field" id="peerNextStep" placeholder="اقترحي خطوة عملية واضحة للتحسين..." required></textarea>
          </div>

          <div class="score-summary">
            <span id="peerScoreText">درجة تقييم الأقران: 0 من 15</span>
            <button type="submit" class="primary-btn">إرسال التقييم وحفظه في التغذية الراجعة</button>
          </div>
        </form>
        <div id="latestShareResult" style="margin-top:0.85rem;"></div>
      </div>
      <div id="peerList"></div>
    `;

    bindJumpLinks(container);

    container.querySelector('#copyPeerLinkBtn').addEventListener('click', () => {
      copyText(shareUrl, 'تم نسخ رابط نموذج تقييم الأقران');
    });

    const form = container.querySelector('#peerEvalForm');
    const listEl = container.querySelector('#peerList');
    const scoreText = container.querySelector('#peerScoreText');
    const latestShareEl = container.querySelector('#latestShareResult');

    function calcScore() {
      let total = 0;
      PEER_EVAL_CRITERIA.forEach((c) => {
        const checked = form.querySelector(`input[name="${c.id}"]:checked`);
        if (checked) total += Number(checked.value);
      });
      scoreText.textContent = `درجة تقييم الأقران: ${total} من ${PEER_EVAL_CRITERIA.length * 3}`;
      return total;
    }

    function drawPeerList(items) {
      if (!items.length) {
        listEl.innerHTML = `
          <div class="content-card" style="margin-top:1rem; text-align:center;">
            <p class="item-desc">لا توجد تقييمات أقران مضافة بعد. عند إرسال النموذج أعلاه سيظهر هنا وفي قسم <strong>التغذية الراجعة</strong> تلقائياً.</p>
          </div>
        `;
        return;
      }

      listEl.innerHTML = items.map((item, idx) => renderPeerResultCard(item, idx, true)).join('');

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

    drawPeerList(savedList);
    form.addEventListener('change', calcScore);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const evaluatorName = container.querySelector('#peerEvaluator').value.trim();
      const signature = container.querySelector('#peerSignature').value.trim();
      const ownerName = container.querySelector('#peerOwner').value.trim();
      const date = container.querySelector('#peerDate').value;
      const strength = container.querySelector('#peerStrength').value.trim();
      const improve = container.querySelector('#peerImprove').value.trim();
      const nextStep = container.querySelector('#peerNextStep').value.trim();

      const ratings = {};
      let missing = false;
      PEER_EVAL_CRITERIA.forEach((c) => {
        const checked = form.querySelector(`input[name="${c.id}"]:checked`);
        if (!checked) {
          missing = true;
        } else {
          ratings[c.id] = Number(checked.value);
        }
      });

      if (missing) {
        showToast('يرجى وضع علامة (✓) أمام جميع المعايير الخمسة');
        return;
      }

      if (!evaluatorName || !ownerName || !strength || !improve || !nextStep) return;

      const total = calcScore();
      const maxScore = PEER_EVAL_CRITERIA.length * 3;
      const entry = {
        evaluatorName,
        code: evaluatorName,
        signature,
        ownerName,
        date,
        ratings,
        scoreNum: total,
        maxScore,
        score: `${total} / ${maxScore}`,
        strength,
        improve,
        nextStep
      };

      const updated = [entry, ...loadStorage(STORAGE_KEY_PEER_EVAL, [])];
      saveStorage(STORAGE_KEY_PEER_EVAL, updated);
      form.reset();
      container.querySelector('#peerOwner').value = STUDENT_INFO.name;
      container.querySelector('#peerDate').value = getTodayDateInput();
      calcScore();
      drawPeerList(updated);

      const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(entry))));
      const importUrl = `${window.location.origin}${window.location.pathname}?import=${encodeURIComponent(encoded)}`;
      latestShareEl.innerHTML = `
        <div class="share-box" style="margin-bottom:0; background:var(--cream-bg);">
          <div class="share-box-text">
            <strong>تم حفظ التقييم وإضافته للتغذية الراجعة</strong>
            إذا كنتِ زميلةً تقيّمين من جهازك، انسخي رابط النتيجة وأرسليه لشهد ليظهر في ملفها فوراً:
          </div>
          <button type="button" class="secondary-btn" id="copyResultUrlBtn">نسخ رابط النتيجة لشهد</button>
        </div>
      `;
      latestShareEl.querySelector('#copyResultUrlBtn').addEventListener('click', () => {
        copyText(importUrl, 'تم نسخ رابط النتيجة لإرساله لشهد');
      });

      showToast('تم حفظ تقييم الأقران وإظهاره في التغذية الراجعة');
    });
  }

  function renderFeedback(container) {
    const peerItems = loadStorage(STORAGE_KEY_PEER_EVAL, []);
    const count = peerItems.length;
    const avg = count
      ? (peerItems.reduce((acc, it) => acc + (Number(it.scoreNum) || 0), 0) / count).toFixed(1)
      : '—';

    container.innerHTML = `
      ${renderEvalFlowBar('feedback')}

      <div class="content-card">
        <div class="item-top" style="flex-wrap:wrap;">
          <h3 class="item-title">نتائج تقييم الأقران المستلَمة في التغذية الراجعة</h3>
          <span class="badge">مرتبط مباشرة بنموذج تقييم الأقران</span>
        </div>
        <div class="stats-row">
          <div class="stat-box">
            <span class="stat-value">${count}</span>
            <span class="stat-label">عدد تقييمات الأقران</span>
          </div>
          <div class="stat-box">
            <span class="stat-value">${avg}</span>
            <span class="stat-label">متوسط التقدير (من 15)</span>
          </div>
          <div class="stat-box">
            <span class="stat-value">${count ? 'محدّث' : 'بانتظار الردود'}</span>
            <span class="stat-label">حالة التغذية الراجعة</span>
          </div>
        </div>
      </div>

      <div id="feedbackPeerResults">
        ${count ? peerItems.map((item, idx) => renderPeerResultCard(item, idx, false)).join('') : `
          <div class="content-card" style="margin-top:1rem;">
            <p class="item-desc">ستظهر هنا جميع ردود الزميلات بمجرد تعبئة نموذج <strong>تقييم الأقران</strong> أو استيراد روابط النتائج منهن.</p>
          </div>
        `}
      </div>

      <div class="content-card" style="margin-top:1rem;">
        <div class="item-top">
          <h3 class="item-title">معيار التغذية الراجعة التطويرية المهنية</h3>
          <span class="badge">مبنية على أدلة بدون تجريح</span>
        </div>
        <div class="compare-grid">
          <div class="compare-box compare-before">
            <span class="compare-label">تقويم غير مهني (مرفوض)</span>
            <p class="item-desc">"الملف غير منظم أو غير واضح ويحتاج إلى إعادة بالكامل."</p>
          </div>
          <div class="compare-box compare-after">
            <span class="compare-label">تقويم مهني بنّاء (مُطبَّق)</span>
            <p class="item-desc">"وضحتِ هدف الملف في المقدمة ونظّمتِ الأقسام بسلاسة، ويُقترح تعزيز الربط في التأملات بمواقف تطبيقية أعمق وتوضيح ملف الاختبار التحصيلي ضمن الشواهد."</p>
          </div>
        </div>
      </div>

      <div class="content-card" style="margin-top:1rem;">
        <div class="item-top" style="flex-wrap:wrap;">
          <h3 class="item-title">توظيف التغذية الراجعة في تطوير ملف الإنجاز</h3>
          <button type="button" class="primary-btn" data-jump-section="selfEval">الانتقال إلى التقييم الذاتي</button>
        </div>
        <p class="item-desc" style="margin-top:0.6rem;">
          بعد استعراض ملاحظات الزميلات في تقييم الأقران أعلاه، أراجع أقسام الملف بالكامل (المقدمة، الأعمال والشواهد، التأملات، واللغة والتنظيم) وأُجري التحسينات اللازمة، ثم أنتقل إلى قسم <strong>التقييم الذاتي</strong> لتقييم الملف كاملًا وتوثيق كيف استفدتُ من التغذية الراجعة.
        </p>
      </div>
    `;

    bindJumpLinks(container);
  }

  function renderReferences(container) {
    container.innerHTML = `
      <div class="content-card">
        <h3 class="item-title" style="margin-bottom:0.75rem;">المصادر والمراجع المعتمدة في المقرر (وفق أسلوب APA)</h3>
        ${APA_REFERENCES.map((ref) => `<div class="apa-item" dir="auto">${escapeHtml(ref)}</div>`).join('')}
      </div>
    `;
  }

  /* ==================== HELPERS ==================== */

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch {
      showToast('تعذر النسخ التلقائي');
    }
    document.body.removeChild(ta);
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
