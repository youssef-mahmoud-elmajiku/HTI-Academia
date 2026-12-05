import React, { useState } from 'react';
import { 
  Code2, 
  Network, 
  SunMedium, 
  Cpu, 
  GraduationCap, 
  BookOpen, 
  Briefcase, 
  Layers, 
  CheckCircle2, 
  Sparkles, 
  ArrowLeft,
  ChevronDown,
  Building2,
  Award
} from 'lucide-react';

export default function DepartmentsPage({ onBackToHome, onApplyForDept }) {
  const [selectedDeptId, setSelectedDeptId] = useState(1);
  const [activeYearTab, setActiveYearTab] = useState(1);

  const departments = [
    {
      id: 1,
      name: 'نظم وشبكات الحاسبات - تخصص برمجة',
      name_en: 'Computer Systems & Networks - Software Engineering',
      code: 'CS-PROG',
      icon: Code2,
      image: '/assets/images/dept_programming.png',
      degree: 'درجة البكالوريوس التكنولوجي في تخصص برمجة الحاسبات',
      duration: '4 سنوات (2 دبلوم تكنولوجي + 2 بكالوريوس)',
      total_credits: 144,
      overview: 'يُعد هذا التخصص ركيزة الثورة الرقمية الحديثة. يؤهل المعهد الطالب ليكون مطور برمجيات متكامل (Full-Stack Developer) قادراً على هندسة وتصميم وتطوير النظم البرمجية المعقدة، وتطبيقات الهواتف الذكية، والحوسبة السحابية، والذكاء الاصطناعي، وإدارة قواعد البيانات الضخمة (Big Data).',
      labs: [
        'مختبر تطوير برمجيات الويب المتقدمة والواجهات التفاعلية',
        'مختبر هندسة البرمجيات وتطبيقات الموبايل (Flutter / React Native)',
        'مختبر الذكاء الاصطناعي وتعلم الآلة والبيانات الضخمة',
        'معمل الحوسبة السحابية وتكامل النظم وDevOps'
      ],
      careers: [
        'مطور برمجيات شامل (Full Stack Software Engineer)',
        'مهندس تطبيقات الهواتف الذكية (Mobile Application Developer)',
        'مهندس ذكاء اصطناعي وتعلم الآلة (AI / ML Engineer)',
        'مهندس بنية تحتية سحابية (Cloud & DevOps Engineer)',
        'مهندس قواعد بيانات (Database Administrator)',
        'محلل نظم ومعماري برمجيات (Software Solutions Architect)'
      ],
      grad_projects: [
        'نظام تشخيص طبي ذكي باستخدام تقنيات رؤية الحاسوب والذكاء الاصطناعي',
        'منصة تعليمية ذكية قائمة على السحابة مع محادثات تفاعلية مبرمجة',
        'نظام ERP متكامل لإدارة المصانع والمخازن وسلاسل الإمداد'
      ],
      curriculum: {
        1: [
          { code: 'CS101', name: 'أساسيات البرمجة (Python & C++)', credits: 3, type: 'تطبيقي وعملي' },
          { code: 'MATH101', name: 'رياضيات هندسية متقدمة (1)', credits: 3, type: 'نظري' },
          { code: 'PHY101', name: 'فيزياء الكهربية والإلكترونيات', credits: 3, type: 'تطبيقي' },
          { code: 'ENG101', name: 'لغة إنجليزية تخصصية هندسية', credits: 2, type: 'مهاري' },
          { code: 'CS102', name: 'مقدمة في تكنولوجيا المعلومات وأنظمة التشغيل', credits: 3, type: 'تطبيقي' },
        ],
        2: [
          { code: 'CS201', name: 'البرمجة كائنية التوجه (OOP with Java)', credits: 3, type: 'تطبيقي وعملي' },
          { code: 'CS202', name: 'تراكيب البيانات والخوارزميات (Data Structures)', credits: 3, type: 'تطبيقي' },
          { code: 'CS203', name: 'تصميم وبناء قواعد البيانات (SQL & NoSQL)', credits: 3, type: 'تطبيقي' },
          { code: 'CS204', name: 'أساسيات تطوير الويب والواجهات', credits: 3, type: 'عملي' },
          { code: 'CS205', name: 'مشروع الدبلوم التكنولوجي التطبيقي', credits: 4, type: 'مشروع عملي' },
        ],
        3: [
          { code: 'CS301', name: 'هندسة البرمجيات المتقدمة (Software Architecture)', credits: 3, type: 'تطبيقي' },
          { code: 'CS302', name: 'تطوير تطبيقات الويب المتكاملة (React / Node)', credits: 3, type: 'عملي مكثف' },
          { code: 'CS303', name: 'أساسيات الذكاء الاصطناعي وتعلم الآلة', credits: 3, type: 'تطبيقي' },
          { code: 'CS304', name: 'تطوير تطبيقات الهواتف الذكية (Mobile Apps)', credits: 3, type: 'عملي' },
          { code: 'TRN301', name: 'التدريب الميداني الصيفي بالشركات (1)', credits: 3, type: 'تدريب ميداني' },
        ],
        4: [
          { code: 'CS401', name: 'الحوسبة السحابية وهندسة الـ DevOps', credits: 3, type: 'تطبيقي' },
          { code: 'CS402', name: 'أمن البرمجيات واختبار الاختراق', credits: 3, type: 'عملي' },
          { code: 'CS403', name: 'معالجة اللغات الطبيعية ورؤية الحاسوب', credits: 3, type: 'تطبيقي' },
          { code: 'CS404', name: 'إدارة المشروعات البرمجية الرشيقة (Agile)', credits: 2, type: 'مهاري' },
          { code: 'PRJ400', name: 'مشروع التخرج التكنولوجي للبكالوريوس', credits: 6, type: 'مشروع تخرج متكامل' },
        ]
      }
    },
    {
      id: 2,
      name: 'نظم وشبكات الحاسبات - تخصص شبكات',
      name_en: 'Computer Systems & Networks - Networking & Cybersecurity',
      code: 'CS-NET',
      icon: Network,
      image: '/assets/images/dept_networking.png',
      degree: 'درجة البكالوريوس التكنولوجي في تخصص نظم وشبكات الحاسبات',
      duration: '4 سنوات (2 دبلوم تكنولوجي + 2 بكالوريوس)',
      total_credits: 144,
      overview: 'يركز هذا التخصص على تخطيط وبناء وتشغيل وحماية البنى التحتية لشبكات الاتصالات والمعلومات ومراكز البيانات الافتراضية والسحابية، فضلاً عن الأمن السيبراني والرصد الأمني والتصدي للهجمات والاختراقات.',
      labs: [
        'معمل أكاديمية سيسكو (Cisco Routers & Layer 3 Switches)',
        'معمل الأمن السيبراني ومركز العمليات الأمنية (SOC Simulation)',
        'مختبر إدارة الخوادم والأنظمة المفتوحة (Linux & Windows Servers)',
        'معمل الحوسبة السحابية والافتراضية (VMware & AWS)'
      ],
      careers: [
        'مهندس شبكات وبنية تحتية (Network Infrastructure Engineer)',
        'أخصائي ومحلل أمن سيبراني (SOC Analyst / Incident Responder)',
        'مدير أنظمة وخوادم سحابية (System & Cloud Administrator)',
        'مهندس دعم فني واتصالات سلكية ولاسلكية',
        'مستشار أمن المعلومات والامتثال الأمني'
      ],
      grad_projects: [
        'تصميم وبناء مركز بيانات سحابي مؤمن لمؤسسة حكومية مع محاكاة الاختراقات',
        'نظام مراقبة وتأمين شبكي قائم على الذكاء الاصطناعي لكشف التهديدات الفورية',
        'شبكة حرم جامعي ذكية مؤمنة بالكامل بالـ Software-Defined Networking (SDN)'
      ],
      curriculum: {
        1: [
          { code: 'NET101', name: 'مبادئ شبكات الحاسب (Network Fundamentals)', credits: 3, type: 'تطبيقي' },
          { code: 'MATH101', name: 'رياضيات هندسية متقدمة (1)', credits: 3, type: 'نظري' },
          { code: 'OS101', name: 'أنظمة تشغيل الحواسب والخوادم (Linux Basics)', credits: 3, type: 'عملي' },
          { code: 'ENG101', name: 'لغة إنجليزية تخصصية', credits: 2, type: 'مهاري' },
          { code: 'NET102', name: 'كابلات وأجهزة الاتصالات الحديثة', credits: 3, type: 'عملي' },
        ],
        2: [
          { code: 'NET201', name: 'توجيه وتحويل الشبكات المتقدم (Routing & Switching)', credits: 3, type: 'عملي سيسكو' },
          { code: 'NET202', name: 'إدارة خوادم الشبكات (Linux & Windows Servers)', credits: 3, type: 'عملي' },
          { code: 'NET203', name: 'مبادئ الأمن السيبراني وحماية النظم', credits: 3, type: 'تطبيقي' },
          { code: 'NET204', name: 'الشبكات اللاسلكية وإنترنت الأشياء (Wireless & IoT)', credits: 3, type: 'عملي' },
          { code: 'NET205', name: 'مشروع الدبلوم التكنولوجي في الشبكات', credits: 4, type: 'مشروع عملي' },
        ],
        3: [
          { code: 'NET301', name: 'أمن الشبكات وجدران الحماية (Firewalls & IDS/IPS)', credits: 3, type: 'تطبيقي وعملي' },
          { code: 'NET302', name: 'البنية التحتية للحوسبة السحابية (AWS / Azure)', credits: 3, type: 'تطبيقي' },
          { code: 'NET303', name: 'إدارة مراكز البيانات والأنظمة الافتراضية (Virtualization)', credits: 3, type: 'عملي' },
          { code: 'NET304', name: 'برمجة وأتمتة الشبكات (Python for Network Automation)', credits: 3, type: 'عملي' },
          { code: 'TRN301', name: 'التدريب الميداني الصيفي بالشركات (1)', credits: 3, type: 'تدريب ميداني' },
        ],
        4: [
          { code: 'NET401', name: 'عمليات مراكز أمن المعلومات (SOC Operations & SIEM)', credits: 3, type: 'عملي مكثف' },
          { code: 'NET402', name: 'التحقيق الجنائي الرقمي ومكافحة الاختراق', credits: 3, type: 'تطبيقي' },
          { code: 'NET403', name: 'شبكات الجيل الخامس وإنترنت الأشياء الصناعي', credits: 3, type: 'تطبيقي' },
          { code: 'PRJ400', name: 'مشروع التخرج التكنولوجي للبكالوريوس', credits: 6, type: 'مشروع تخرج متكامل' },
        ]
      }
    },
    {
      id: 3,
      name: 'طاقة جديدة ومتجددة «شمسية ورياح»',
      name_en: 'Renewable Energy - Solar & Wind Systems',
      code: 'ENG-RENEW',
      icon: SunMedium,
      image: '/assets/images/dept_renewable.png',
      degree: 'درجة البكالوريوس التكنولوجي في تخصص الطاقة الجديدة والمتجددة',
      duration: '4 سنوات (2 دبلوم تكنولوجي + 2 بكالوريوس)',
      total_credits: 144,
      overview: 'يواكب هذا التخصص المستقبلي المبادرة الوطنية للتحول نحو الاقتصاد الأخضر والطاقة النظيفة. يتعلم الطالب كيفية دراسة وتصميم وبناء وصيانة محطات الطاقة الكهروضوئية والشمسية وتوربينات الرياح وأنظمة الهيدروجين الأخضر والربط مع الشبكة القومية للكهرباء.',
      labs: [
        'محطة الطاقة الشمسية التدريبية بالحرم الجامعي (PV Station)',
        'معمل توربينات ومولدات طاقة الرياح وديناميكا الهواء',
        'مختبر أنظمة تخزين الطاقة وإدارة البطاريات الحديثة',
        'معمل الشبكات الكهربائية الذكية والقياسات البيئية (Smart Grids)'
      ],
      careers: [
        'مهندس تصميم وتركيب محطات الطاقة الشمسية (PV Systems)',
        'مهندس تشغيل وصيانة مزارع توربينات توليد طاقة الرياح',
        'استشاري ترشيد وكفاءة استهلاك الطاقة بالمصانع والمنشآت',
        'مهندس مشروعات الطاقة الخضراء والهيدروجين النظيف',
        'مهندس شبكات توزيع وتحويل الطاقة الكهربائية الذكية'
      ],
      grad_projects: [
        'تصميم محطة طاقة شمسية هجينة بقدرة 500 ك.و مع نظام تخزين ذكي للبطاريات',
        'نظام تحكم ومراقبة آلي لمزارع الرياح عبر إنترنت الأشياء والـ SCADA',
        'مشروع تحلية مياه بالطاقة الشمسية لخدمة المناطق النائية واستصلاح الأراضي'
      ],
      curriculum: {
        1: [
          { code: 'REN101', name: 'مبادئ الطاقة والبيئة والتنمية المستدامة', credits: 3, type: 'نظري' },
          { code: 'MATH101', name: 'رياضيات هندسية (1)', credits: 3, type: 'نظري' },
          { code: 'ELEC101', name: 'دوائر كهربية وأجهزة قياس', credits: 3, type: 'تطبيقي' },
          { code: 'ENG101', name: 'لغة إنجليزية تخصصية', credits: 2, type: 'مهاري' },
          { code: 'DRAW101', name: 'رسم هندسي باستخدام الحاسب (AutoCAD)', credits: 3, type: 'عملي' },
        ],
        2: [
          { code: 'REN201', name: 'تكنولوجيا الخلايا الشمسية والأنظمة الكهروضوئية', credits: 3, type: 'عملي ومحطة' },
          { code: 'REN202', name: 'أساسيات طاقة الرياح وتوربينات التوليد', credits: 3, type: 'تطبيقي' },
          { code: 'REN203', name: 'أنظمة تخزين وإدارة الطاقة الكهربائية', credits: 3, type: 'عملي' },
          { code: 'REN204', name: 'محولات القدرة والإلكترونيات الصناعية', credits: 3, type: 'تطبيقي' },
          { code: 'REN205', name: 'مشروع الدبلوم التكنولوجي في الطاقة المتجددة', credits: 4, type: 'مشروع عملي' },
        ],
        3: [
          { code: 'REN301', name: 'تصميم محطات الطاقة الشمسية الكبرى (PVsyst & AutoCAD)', credits: 3, type: 'عملي حاسوبي' },
          { code: 'REN302', name: 'مزارع الرياح المتقدمة والربط بالشبكة القومية', credits: 3, type: 'تطبيقي' },
          { code: 'REN303', name: 'الشبكات الذكية والعدادات المتقدمة (Smart Grids)', credits: 3, type: 'تطبيقي' },
          { code: 'REN304', name: 'تدقيق وكفاءة وترشيد الطاقة بالمصانع (Energy Audit)', credits: 3, type: 'ميداني' },
          { code: 'TRN301', name: 'التدريب الميداني الصيفي بمحطات الطاقة (1)', credits: 3, type: 'تدريب ميداني' },
        ],
        4: [
          { code: 'REN401', name: 'تكنولوجيا الهيدروجين الأخضر وخلايا الوقود', credits: 3, type: 'تطبيقي' },
          { code: 'REN402', name: 'أنظمة التحكم والمراقبة SCADA لمحطات الطاقة', credits: 3, type: 'عملي' },
          { code: 'REN403', name: 'دراسات الأثر البيئي والجدوى الاقتصادية لمشاريع الطاقة', credits: 2, type: 'نظري وتطبيقي' },
          { code: 'PRJ400', name: 'مشروع التخرج التكنولوجي للبكالوريوس', credits: 6, type: 'مشروع تخرج متكامل' },
        ]
      }
    },
    {
      id: 4,
      name: 'الميكاترونكس والأتمتة الصناعية',
      name_en: 'Mechatronics & Industrial Automation',
      code: 'ENG-MECH',
      icon: Cpu,
      image: '/assets/images/dept_mechatronics.png',
      degree: 'درجة البكالوريوس التكنولوجي في تخصص الميكاترونكس',
      duration: '4 سنوات (2 دبلوم تكنولوجي + 2 بكالوريوس)',
      total_credits: 144,
      overview: 'التخصص الذي يدمج بين الهندسة الميكانيكية والهندسة الإلكترونية والبرمجيات ونظم التحكم الذكي. يؤهل الطالب لقيادة وبرمجة وتشغيل خطوط الإنتاج الذكية والروبوتات الصناعية في كبرى مصانع الأغذية والسيارات والأدوية والتصنيع الثقيل.',
      labs: [
        'معمل وحدات التحكم المنطقي المبرمج (Siemens & Delta PLC)',
        'معمل الروبوتات الصناعية والأذرع الآلية ومحاكاة خطوط الإنتاج',
        'مختبر الأنظمة المدمجة والمتحكمات الدقيقة (Microcontrollers & Arduino)',
        'ورش الهيدروليك والنيوماتيك الصناعي والتصنيع الذكي'
      ],
      careers: [
        'مهندس أتمتة صناعية وتحكم آلي (Industrial Automation Engineer)',
        'مهندس برمجة وصيانة أجهزة PLC & SCADA بالمصانع',
        'مهندس روبوتات وخطوط إنتاج مؤتمتة (Robotics Engineer)',
        'مهندس أنظمة مدمجة ودوائر إلكترونية (Embedded Systems Engineer)',
        'مهندس أجهزة دقيقة وصيانة صناعية شاملة'
      ],
      grad_projects: [
        'تصميم وبناء ذراع روبوتية صناعية ذات 6 محاور لفرز المنتجات بالرؤية الحاسوبية',
        'خط إنتاج دوائي ذكي يعمل بنظام PLC مع تحكم ومراقبة SCADA سحابية',
        'عربة ذاتية القيادة لنقل الخامات داخل المصانع والمخازن الذكية (AGV)'
      ],
      curriculum: {
        1: [
          { code: 'MEC101', name: 'أساسيات الهندسة الميكانيكية والتصنيع', credits: 3, type: 'عملي ورش' },
          { code: 'MATH101', name: 'رياضيات هندسية (1)', credits: 3, type: 'نظري' },
          { code: 'ELEC101', name: 'دوائر كهربية وإلكترونيات أساسية', credits: 3, type: 'تطبيقي' },
          { code: 'ENG101', name: 'لغة إنجليزية تخصصية', credits: 2, type: 'مهاري' },
          { code: 'CAD101', name: 'التصميم الميكانيكي بالحاسب (SolidWorks)', credits: 3, type: 'عملي' },
        ],
        2: [
          { code: 'MEC201', name: 'أنظمة الهيدروليك والنيوماتيك الصناعية', credits: 3, type: 'عملي معامل' },
          { code: 'MEC202', name: 'الأنظمة المدمجة والمتحكمات الدقيقة (Microcontrollers)', credits: 3, type: 'عملي' },
          { code: 'MEC203', name: 'حساسات ومبدلات الطاقة الصناعية (Sensors & Actuators)', credits: 3, type: 'تطبيقي' },
          { code: 'MEC204', name: 'مبادئ التحكم الآلي ووحدات الـ PLC', credits: 3, type: 'عملي معامل' },
          { code: 'MEC205', name: 'مشروع الدبلوم التكنولوجي في الميكاترونكس', credits: 4, type: 'مشروع عملي' },
        ],
        3: [
          { code: 'MEC301', name: 'برمجة الـ PLC المتقدمة وتطبيقات Siemens TIA Portal', credits: 3, type: 'عملي مكثف' },
          { code: 'MEC302', name: 'أنظمة التحكم الإشرافي وتحصيل البيانات (SCADA & HMI)', credits: 3, type: 'عملي' },
          { code: 'MEC303', name: 'ديناميكا وحركات الروبوتات الصناعية (Robotics Kinematics)', credits: 3, type: 'تطبيقي' },
          { code: 'MEC304', name: 'محركات الخطوة وسيرفو درايفز (Servo Drives & Motion Control)', credits: 3, type: 'تطبيقي' },
          { code: 'TRN301', name: 'التدريب الميداني الصيفي بالمصانع (1)', credits: 3, type: 'تدريب ميداني' },
        ],
        4: [
          { code: 'MEC401', name: 'الذكاء الاصطناعي والرؤية الحاسوبية في الروبوتات', credits: 3, type: 'تطبيقي' },
          { code: 'MEC402', name: 'التصنيع المتكامل بالحاسب والمصانع الذكية (Industry 4.0)', credits: 3, type: 'تطبيقي' },
          { code: 'MEC403', name: 'إدارة الصيانة الشاملة والسلامة المهنية بالمصانع', credits: 2, type: 'نظري' },
          { code: 'PRJ400', name: 'مشروع التخرج التكنولوجي للبكالوريوس', credits: 6, type: 'مشروع تخرج متكامل' },
        ]
      }
    }
  ];

  const current = departments.find(d => d.id === selectedDeptId) || departments[0];
  const Icon = current.icon;

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      
      {/* Header */}
      <div className="bg-gradient-to-b from-[#0a2540] to-[#0d284c] text-white pt-10 pb-16 px-4 sm:px-8 border-b-2 border-[#d4af37]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-amber-300 font-bold mb-3">
            <button onClick={onBackToHome} className="hover:underline text-slate-300">الرئيسية</button>
            <span className="text-slate-400">/</span>
            <span>التخصصات الأكاديمية واللوائح الدراسية</span>
          </div>

          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-amber-300 bg-white/10 px-3 py-1 rounded-full border border-amber-300/40 inline-block">
              قرار وزاري رقم 1964 لسنة 2020 • درجة البكالوريوس التكنولوجي
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-cairo">
              التخصصات الهندسية والتكنولوجية الأربعة
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              تخصصات تطبيقية حديثة بنظام 4 سنوات (2+2) تمنح خريجيها درجة البكالوريوس التكنولوجي المعتمد وعضوية نقابة التكنولوجيين وتصريح مزاولة المهنة فور التخرج.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-10">
        
        {/* Department Selection Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {departments.map((d) => {
            const DIcon = d.icon;
            const isSelected = d.id === selectedDeptId;
            return (
              <button
                key={d.id}
                onClick={() => { setSelectedDeptId(d.id); setActiveYearTab(1); }}
                className={`p-4 rounded-xl text-right transition-all flex flex-col justify-between border ${
                  isSelected 
                    ? 'bg-[#0a2540] text-white border-[#0a2540] shadow-md scale-[1.02]' 
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                    isSelected ? 'bg-white/15 text-amber-300' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {d.code}
                  </span>
                  <DIcon className={`w-5 h-5 ${isSelected ? 'text-amber-300' : 'text-slate-400'}`} />
                </div>
                <div className="font-bold text-xs sm:text-sm font-cairo">{d.name}</div>
              </button>
            );
          })}
        </div>

        {/* Selected Department Comprehensive Profile */}
        <div className="academic-card p-6 sm:p-10 bg-white border border-slate-200 shadow-md space-y-12">
          
          {/* Top Banner of Department */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-slate-200 pb-8">
            <div className="lg:col-span-8 space-y-4 text-right">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  كود القسم: {current.code}
                </span>
                <span className="text-xs font-bold text-blue-900 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                  {current.duration}
                </span>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  {current.total_credits} ساعة معتمدة
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-[#0a2540] font-cairo">
                {current.name}
              </h2>
              <p className="text-xs text-slate-500 font-mono font-semibold">{current.name_en}</p>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                {current.overview}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onApplyForDept(current.id)}
                  className="px-6 py-3 bg-gradient-to-r from-[#d4af37] via-[#c59b27] to-[#b8941e] hover:brightness-105 text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs active:scale-95 flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>تقديم طلب التحاق مباشر في هذا القسم</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="w-56 h-56 rounded-2xl bg-slate-50 p-4 border border-slate-200 shadow-xs flex items-center justify-center">
                <img 
                  src={current.image} 
                  alt={current.name} 
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* Detailed Study Regulation (Curriculum By Year) */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-[#0a2540] font-cairo flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-700" />
                  <span>اللائحة الدراسية والمقررات الأكاديمية (4 سنوات)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  معتمدة بالقرار الوزاري رقم 1964 وموزعة وفق متطلبات الساعات المعتمدة
                </p>
              </div>

              {/* Year Selector Tabs */}
              <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
                {[1, 2, 3, 4].map((year) => (
                  <button
                    key={year}
                    onClick={() => setActiveYearTab(year)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      activeYearTab === year 
                        ? 'bg-[#0a2540] text-white shadow-xs' 
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {year === 1 && 'الفرقة الأولى'}
                    {year === 2 && 'الفرقة الثانية (دبلوم)'}
                    {year === 3 && 'الفرقة الثالثة'}
                    {year === 4 && 'الفرقة الرابعة (بكالوريوس)'}
                  </button>
                ))}
              </div>
            </div>

            {/* Courses Table for Selected Year */}
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-right text-xs">
                <thead className="bg-[#0a2540] text-white">
                  <tr>
                    <th className="py-3 px-4">كود المقرر</th>
                    <th className="py-3 px-4">اسم المادة / المقرر الأكاديمي</th>
                    <th className="py-3 px-4">الساعات المعتمدة</th>
                    <th className="py-3 px-4">طبيعة المنهج</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {current.curriculum[activeYearTab]?.map((c, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-mono font-bold text-[#b45309]">{c.code}</td>
                      <td className="py-3 px-4 font-bold text-slate-800">{c.name}</td>
                      <td className="py-3 px-4 font-mono font-bold text-[#0a2540]">{c.credits} ساعات</td>
                      <td className="py-3 px-4">
                        <span className="bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md font-medium text-[11px]">
                          {c.type}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Labs & Career Opportunities */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            
            {/* Labs */}
            <div className="space-y-4">
              <h4 className="text-base font-bold text-[#0a2540] font-cairo flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-700" />
                <span>المعامل والمختبرات التكنولوجية المتخصصة للقسم:</span>
              </h4>
              <div className="space-y-2">
                {current.labs.map((lab, i) => (
                  <div key={i} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-xs text-slate-700 font-medium">{lab}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Careers */}
            <div className="space-y-4">
              <h4 className="text-base font-bold text-[#0a2540] font-cairo flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-amber-700" />
                <span>فرص العمل والمسميات الوظيفية لخريجي القسم:</span>
              </h4>
              <div className="space-y-2">
                {current.careers.map((career, i) => (
                  <div key={i} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                    <span className="text-xs text-slate-700 font-medium">{career}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Graduation Projects Showcase */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <h4 className="text-sm font-bold text-[#0a2540] font-cairo flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-600" />
              <span>نماذج من مشاريع التخرج التطبيقية المتميزة لطلاب القسم:</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {current.grad_projects.map((proj, i) => (
                <div key={i} className="p-3.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 font-medium shadow-2xs">
                  {proj}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

