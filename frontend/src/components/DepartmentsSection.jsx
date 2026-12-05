import React, { useState } from 'react';
import { 
  Code2, 
  Network, 
  SunMedium, 
  Cpu, 
  ArrowLeft, 
  CheckCircle2, 
  Briefcase, 
  GraduationCap, 
  Sparkles, 
  BookOpen,
  Layers,
  ArrowUpRight
} from 'lucide-react';

export default function DepartmentsSection({ onSelectDeptForAdmission }) {
  const [activeTab, setActiveTab] = useState(0);

  const departments = [
    {
      id: 1,
      name: 'نظم وشبكات الحاسبات - تخصص برمجة',
      name_en: 'Computer Systems & Networks - Software Engineering',
      slug: 'programming',
      code: 'CS-PROG',
      icon: Code2,
      image: '/assets/images/dept_programming.png',
      summary: 'تطوير البرمجيات والأنظمة الذكية، تطبيقات الويب والموبايل والذكاء الاصطناعي وهندسة الحوسبة السحابية.',
      description: 'يهدف هذا التخصص الرائد إلى تأهيل مهندسي ومطوري برمجيات محترفين قادرين على تحليل وتصميم وتنفيذ الحلول البرمجية المتكاملة للشركات والمؤسسات. يتعلم الطالب أحدث لغات البرمجة (Python, Java, TypeScript, C++) وتطوير تطبيقات الويب المتكاملة وتطبيقات الهواتف الذكية وتكامل قواعد البيانات والذكاء الاصطناعي.',
      careers: [
        'مطور برمجيات متكامل (Full Stack Developer)',
        'مهندس تطبيقات الهواتف الذكية (Mobile App Engineer)',
        'مهندس ذكاء اصطناعي وتعلم الآلة (AI / ML Engineer)',
        'مهندس حوسبة سحابية وبنية تحتية (DevOps & Cloud)',
        'محلل نظم ومعماري برمجيات (Software Architect)'
      ],
      degree: 'درجة البكالوريوس التكنولوجي في تخصص برمجة الحاسبات',
      subjects: [
        'هندسة البرمجيات المتقدمة وتصميم النظم',
        'تطوير تطبيقات الويب والسحابية (Cloud Systems)',
        'خوارزميات وهياكل بيانات متقدمة',
        'الذكاء الاصطناعي وشبكات الأعصاب الاصطناعية',
        'أمن البرمجيات وقواعد البيانات المتقدمة',
        'مشروع التخرج التكنولوجي التطبيقي'
      ]
    },
    {
      id: 2,
      name: 'نظم وشبكات الحاسبات - تخصص شبكات',
      name_en: 'Computer Systems & Networks - Networking & Cybersecurity',
      slug: 'networks',
      code: 'CS-NET',
      icon: Network,
      image: '/assets/images/dept_networking.png',
      summary: 'بناء وإدارة البنية التحتية للشبكات المؤسسية، مراكز البيانات، والأمن السيبراني وحماية النظم.',
      description: 'يركز تخصص الشبكات على إعداد كوادر تقنية متخصصة في إدارة وتأمين شبكات المعلومات السلكية واللاسلكية، إدارة خوادم وأنظمة تشغيل الشبكات (Linux / Windows Server)، وتطبيق معايير الأمن السيبراني ومكافحة الاختراقات، فضلاً عن إدارة البنى التحتية الافتراضية والسحابية.',
      careers: [
        'مهندس شبكات وبنية تحتية (Network Infrastructure Engineer)',
        'أخصائي أمن سيبراني واختبار اختراق (Cybersecurity Analyst)',
        'مدير خوادم ومراكز بيانات (Data Center / Systems Admin)',
        'مهندس حلول الحوسبة السحابية (Cloud Solutions Engineer)',
        'مهندس دعم فني واتصالات متقدمة'
      ],
      degree: 'درجة البكالوريوس التكنولوجي في تخصص نظم وشبكات الحاسبات',
      subjects: [
        'توجيه وتحويل الشبكات المتقدم (Routing & Switching)',
        'الأمن السيبراني والدفاع الرقمي (SOC Operations)',
        'إدارة خوادم Linux والسحابة المؤسسية',
        'الشبكات اللاسلكية وإنترنت الأشياء (IoT)',
        'تصميم وإدارة مراكز البيانات الافتراضية',
        'مشروع التخرج في البنية التحتية والأمان'
      ]
    },
    {
      id: 3,
      name: 'طاقة جديدة ومتجددة «شمسية ورياح»',
      name_en: 'Renewable Energy - Solar & Wind Systems',
      slug: 'renewable-energy',
      code: 'ENG-RENEW',
      icon: SunMedium,
      image: '/assets/images/dept_renewable.png',
      summary: 'تصميم وتشغيل وصيانة محطات الطاقة الشمسية ومزارع توربينات الرياح وشبكات الطاقة المستدامة.',
      description: 'أحد أهم تخصصات المستقبل التي تلبي التوجه القومي والعالمي نحو الاقتصاد الأخضر والتحول الطاقي. يكتسب الطالب خبرة عملية معمقة في تصميم وتركيب واختبار محطات الطاقة الكهروضوئية والشمسية الحرارية، توربينات الرياح، أنظمة تخزين الطاقة بالبطاريات الحديثة، والربط مع الشبكة القومية للكهرباء.',
      careers: [
        'مهندس تصميم وتركيب محطات الطاقة الشمسية (PV Systems)',
        'مهندس تشغيل وصيانة مزارع توربينات الرياح',
        'استشاري كفاءة وترشيد استهلاك الطاقة بالمصانع',
        'مهندس مشروعات الطاقة الخضراء والهيدروجين النظيف',
        'مهندس شبكات توزيع الطاقة الذكية (Smart Grids)'
      ],
      degree: 'درجة البكالوريوس التكنولوجي في تخصص الطاقة الجديدة والمتجددة',
      subjects: [
        'تكنولوجيا الخلايا والأنظمة الكهروضوئية (PV)',
        'ديناميكا وتوربينات توليد طاقة الرياح',
        'أنظمة تخزين وإدارة الطاقة الكهربائية',
        'الشبكات الكهربائية الذكية (Smart Grids)',
        'دراسات الأثر البيئي وجدوى مشاريع الطاقة',
        'مشروع التخرج في تصميم محطة طاقة متجددة'
      ]
    },
    {
      id: 4,
      name: 'الميكاترونكس والأتمتة الصناعية',
      name_en: 'Mechatronics & Industrial Automation',
      slug: 'mechatronics',
      code: 'ENG-MECH',
      icon: Cpu,
      image: '/assets/images/dept_mechatronics.png',
      summary: 'التحكم الآلي، خطوط الإنتاج الذكية، برمجة الروبوتات الصناعية وأنظمة الميكاترونيك المتكاملة.',
      description: 'تخصص يدمج بين الهندسة الميكانيكية والهندسة الإلكترونية وهندسة البرمجيات والتحكم الآلي. يؤهل الطالب لتشغيل وصيانة وبرمجة خطوط الإنتاج المؤتمتة بالمصانع الكبرى، وبرمجة وحدات التحكم المنطقي (PLC)، وتطوير الروبوتات الصناعية وأنظمة القيادة المؤازرة.',
      careers: [
        'مهندس أتمتة صناعية وتحكم آلي (Automation Engineer)',
        'مهندس برمجة وصيانة أجهزة PLC & SCADA',
        'مهندس روبوتات وخطوط إنتاج ذكية بالمصانع',
        'مهندس أنظمة مدمجة ومتحكمات دقيقة (Embedded Systems)',
        'مهندس أجهزة دقيقة وصيانة صناعية متقدمة'
      ],
      degree: 'درجة البكالوريوس التكنولوجي في تخصص الميكاترونكس',
      subjects: [
        'برمجة وتطبيقات وحدات التحكم المنطقي (PLC)',
        'الأنظمة المدمجة والمتحكمات الدقيقة (Microcontrollers)',
        'الروبوتات الصناعية والأنظمة الذاتية',
        'أنظمة الهيدروليك والنيوماتيك الصناعية',
        'التحكم الآلي الرقمي ونظم الـ SCADA',
        'مشروع التخرج لبناء نظام ميكاترونيك تطبيقي'
      ]
    }
  ];

  const current = departments[activeTab];
  const Icon = current.icon;

  return (
    <section id="departments" className="py-20 bg-slate-50 text-slate-800 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]" />
              <span className="text-xs font-bold text-[#b45309] tracking-wide uppercase">
                الأقسام الأكاديمية والتخصصات
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0a2540] tracking-tight font-cairo">
              التخصصات التكنولوجية الأربعة المعتمدة
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed font-medium">
            تخصصات نوعية صُممت لمعادلة متطلبات كبرى شركات التكنولوجيا والطاقة والأتمتة الصناعية في مصر والشرق الأوسط.
          </p>
        </div>

        {/* Department Switcher Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {departments.map((dept, idx) => {
            const DeptIcon = dept.icon;
            const isActive = activeTab === idx;
            return (
              <button
                key={dept.id}
                onClick={() => setActiveTab(idx)}
                className={`p-4 rounded-xl text-right transition-all duration-200 border flex flex-col justify-between ${
                  isActive
                    ? 'bg-[#0a2540] border-[#0a2540] text-white shadow-md'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-100/50 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                    isActive ? 'bg-white/10 text-amber-300' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {dept.code}
                  </span>
                  <DeptIcon className={`w-5 h-5 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
                </div>
                <div className="font-bold text-xs sm:text-sm">{dept.name}</div>
              </button>
            );
          })}
        </div>

        {/* Selected Department Spotlight Card */}
        <div className="academic-card p-6 sm:p-10 relative bg-white border border-slate-200 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Main Content Column */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="text-xs font-mono font-bold text-[#b45309] bg-amber-50 border border-amber-200 px-3 py-1 rounded-full inline-block mb-2">
                  كود التخصص: {current.code}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-[#0a2540] font-cairo">{current.name}</h3>
                <p className="text-xs text-slate-500 font-mono mt-1 font-semibold">{current.name_en}</p>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                {current.description}
              </p>

              {/* Degree Awarded */}
              <div className="p-4 rounded-xl bg-blue-50/80 border border-blue-200 flex items-center gap-3">
                <GraduationCap className="w-5 h-5 text-[#0a2540] shrink-0" />
                <div className="text-xs">
                  <span className="text-slate-500 block font-medium">الدرجة الجامعية الممنوحة:</span>
                  <strong className="text-[#0a2540] font-black">{current.degree}</strong> (معتمدة رسمياً بقرار وزاري 1964)
                </div>
              </div>

              {/* Subjects */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold text-slate-700 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-800" />
                  أبرز المقررات والمختبرات التطبيقية:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {current.subjects.map((sub, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200/90 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] shrink-0" />
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Future Careers */}
              <div className="space-y-2.5 pt-2">
                <h4 className="text-xs font-bold text-slate-700 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-amber-700" />
                  المجالات الوظيفية وفرص العمل للخريج:
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {current.careers.map((career, i) => (
                    <span 
                      key={i} 
                      className="text-xs font-medium text-slate-700 bg-white border border-slate-200 px-3 py-1 rounded-full shadow-2xs"
                    >
                      {career}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onSelectDeptForAdmission(current.id)}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#c59b27] to-[#b8941e] text-white text-xs font-bold shadow-sm hover:brightness-105 active:scale-95 transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>تقديم طلب التحاق في هذا التخصص</span>
                </button>
              </div>

            </div>

            {/* Department Visual Art & Badge Column */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-sm rounded-2xl bg-slate-50 border-2 border-slate-200 p-6 flex flex-col items-center shadow-xs">
                <div className="w-44 h-44 mb-6 rounded-2xl bg-white p-3 border border-slate-200 shadow-sm flex items-center justify-center">
                  <img 
                    src={current.image} 
                    alt={current.name} 
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-center w-full">
                  <span className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                    كود: {current.code}
                  </span>
                  <div className="text-sm font-black text-[#0a2540] mt-2 font-cairo">{current.name}</div>
                  <div className="text-xs text-slate-500 mt-1 font-medium">{current.summary}</div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
