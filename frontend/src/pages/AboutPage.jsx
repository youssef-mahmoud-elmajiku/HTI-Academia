import React from 'react';
import { 
  Building2, 
  Target, 
  Compass, 
  Users, 
  Award, 
  ShieldCheck, 
  CheckCircle2, 
  FileCheck2, 
  ArrowLeft,
  Sparkles,
  BookOpen,
  GraduationCap,
  Layers,
  Cpu,
  SunMedium
} from 'lucide-react';

export default function AboutPage({ onBackToHome, onApplyClick }) {
  const leadership = [
    {
      name: 'أ.د. رجاء عبد الفتاح عبدالرحيم',
      role: 'مؤسس المعهد ورئيس مجلس الإدارة الفخري',
      title: 'رمز الريادة التكنولوجية بالمعهد',
      bio: 'قاد جهود تأسيس الصرح التكنولوجي بالقرار الوزاري 1964 لسنة 2020 لخدمة محافظات الصعيد بالتعليم الهندسي الحديث.'
    },
    {
      name: 'أ.د. عميد المعهد التكنولوجي العالي',
      role: 'عميد المعهد ورئيس مجلس الإدارة التنفيذي',
      title: 'أستاذ هندسة النظم والتحكم الآلي',
      bio: 'خبير دولي في التعليم التكنولوجي المزدوج وتطوير المناهج الهندسية التطبيقية طبقاً للمعايير العالمية.'
    },
    {
      name: 'د. وكيل شؤون التعليم والطلاب',
      role: 'وكيل المعهد للتعليم والطلاب',
      title: 'أستاذ مشارك هندسة البرمجيات',
      bio: 'المشرف على الامتحانات واللوائح والجداول الأكاديمية وبوابة الطالب والأنشطة الطلابية ورعاية المبتكرين.'
    },
    {
      name: 'د. وكيل خدمة المجتمع وشؤون البيئة',
      role: 'وكيل المعهد لخدمة المجتمع وتنمية البيئة',
      title: 'أستاذ مشارك تكنولوجيا الطاقة المتجددة',
      bio: 'المسؤول عن بروتوكولات التعاون مع المصانع والشركات والتدريب الصيفي الميداني للطلاب ومسابقة انطلاقة.'
    }
  ];

  const strategicGoals = [
    'توفير تعليم تكنولوجي تطبيقي حديث يوازن بين 60% تدريب عملي في المعامل والورش و 40% أساسيات نظرية متينة.',
    'سد الفجوة بين مخرجات التعليم الجامعي واحتياجات كبرى شركات البرمجة والشبكات والطاقة المتجددة والأتمتة الصناعية.',
    'منح الطالب درجتين أكاديميتين: دبلوم تكنولوجي (بعد سنتين)، وبكالوريوس تكنولوجي معتمد (بعد 4 سنوات).',
    'تمكين الخريجين من عضوية فورية بنقابة التكنولوجيين وتصريح رسمي بمزاولة المهنة في مصر وخارجها.',
    'بناء بيئة ابتكارية تحتضن أفكار ومشاريع التخرج الطلابية وتحولها إلى شركات ناشئة حقيقية تخدم رؤية مصر 2030.'
  ];

  const campusFacilities = [
    {
      title: 'معامل الحوسبة والبرمجيات المتقدمة',
      desc: 'أحدث أجهزة الكمبيوتر عالية الأداء، خوادم محلية، وشاشات تفاعلية لتعليم Full-Stack والذكاء الاصطناعي.',
      icon: Cpu,
      badge: '4 معامل بسعة 160 جهاز'
    },
    {
      title: 'مختبرات سيسكو وشبكات الأمن السيبراني',
      desc: 'مجهزة بأجهزة راوترات وسويتشات Cisco حقيقية لتدريب الطلاب على الـ Routing & Switching ومكافحة الاختراقات.',
      icon: Layers,
      badge: 'معتمد لأكاديمية سيسكو'
    },
    {
      title: 'محطة أبحاث الطاقة الشمسية والرياح',
      desc: 'محطة كهروضوئية وتوربينة رياح واقعية بالحرم الجامعي لقياس الكفاءة وتصميم شبكات التوليد الخضراء.',
      icon: SunMedium,
      badge: 'طاقة نظيفة ومستدامة'
    },
    {
      title: 'ورش الروبوتات والتحكم الآلي PLC',
      desc: 'أجهزة Siemens PLC، خطوط إنتاج مصغرة، وأذرع روبوتية لتدريب الطلاب على بيئة المصانع الواقعية.',
      icon: Target,
      badge: 'بيئة تصنيع ذكية'
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      
      {/* Page Hero Header */}
      <div className="bg-gradient-to-b from-[#0a2540] to-[#0d284c] text-white pt-10 pb-16 px-4 sm:px-8 border-b-2 border-[#d4af37] relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-amber-300 font-bold mb-3">
            <button onClick={onBackToHome} className="hover:underline text-slate-300">الرئيسية</button>
            <span className="text-slate-400">/</span>
            <span>عن المعهد</span>
          </div>

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 border border-amber-400/30 text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
              <span>القرار الوزاري رقم 1964 لسنة 2020 • وزارة التعليم العالي</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-cairo leading-tight">
              نشأة وتاريخ المعهد التكنولوجي العالي ببني سويف
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              أول صرح جامعي تكنولوجي في صعيد مصر يمنح درجة البكالوريوس التكنولوجي المعتمد في 4 تخصصات حيوية، تم تأسيسه لتأهيل جيل من الكوادر التكنولوجية المتميزة.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-12 space-y-16">
        
        {/* Section 1: History & Decree */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 text-right">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]" />
              <span className="text-xs font-bold text-[#b45309] uppercase">النشأة والسند القانوني الرسمي</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-[#0a2540] font-cairo">
              القرار الوزاري رقم 1964 لسنة 2020
            </h2>

            <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p>
                صدر القرار الوزاري رقم <strong>1964 لسنة 2020</strong> من معالي وزير التعليم العالي والبحث العلمي بعد موافقة المجلس الأعلى لشؤون المعاهد العليا الخاصة والمجلس الأعلى للجامعات، بإنشاء <strong>المعهد التكنولوجي العالي ببني سويف</strong>.
              </p>
              <p>
                جاء إنشاء المعهد استجابةً للرؤية القومية للدولة المصرية (رؤية مصر 2030) والرامية إلى إحداث نقلة نوعية في منظومة التعليم التكنولوجي والتطبيقي، وربط مخرجات المعاهد والجامعات بشكل وثيق مع متطلبات الثورة الصناعية الرابعة وسوق البرمجيات والطاقة والأتمتة.
              </p>
              <p>
                يمنح المعهد طلابه درجة <strong>البكالوريوس التكنولوجي المعتمد</strong> بنظام 4 سنوات (2 + 2)، ويحق لجميع خريجيه فور التخرج القيد بنقابة التكنولوجيين الرسمية في مصر والحصول على تصريح مزاولة المهنة.
              </p>
            </div>

            {/* Decree Highlights Box */}
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-right">
              <div>
                <span className="text-[11px] text-slate-500 block font-medium">رقم القرار الوزاري:</span>
                <strong className="text-xs font-mono font-bold text-[#0a2540]">1964 / 2020</strong>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block font-medium">جهة الاعتماد:</span>
                <strong className="text-xs font-bold text-[#0a2540]">وزارة التعليم العالي</strong>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block font-medium">النقابة المهنية:</span>
                <strong className="text-xs font-bold text-[#0a2540]">نقابة التكنولوجيين</strong>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border-2 border-slate-200 shadow-md bg-white">
              <img 
                src="/assets/images/about_img.jpeg" 
                alt="حرم المعهد التكنولوجي العالي ببني سويف" 
                className="w-full h-80 object-cover"
              />
              <div className="p-4 bg-slate-50 border-t border-slate-200 text-right">
                <span className="text-xs font-bold text-[#0a2540] block">حرم المعهد التكنولوجي العالي ببني سويف</span>
                <span className="text-[11px] text-slate-500">مبنى المعامل الهندسية والمدرجات المركزية</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Vision, Mission & Goals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="academic-card p-7 bg-white border border-slate-200 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0a2540] flex items-center justify-center mb-4 border border-blue-200">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#0a2540] mb-3 font-cairo">الرؤية الاستراتيجية</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              أن يتبوأ المعهد التكنولوجي العالي ببني سويف مكانة رائدة ومرجعية إقليمية في مجال التعليم التكنولوجي التطبيقي والبحث العلمي الموجه لحل المشكلات الصناعية، وأن يكون الخريجون الاختيار الأول لكبرى الشركات والمؤسسات الهندسية محلياً ودولياً.
            </p>
          </div>

          <div className="academic-card p-7 bg-white border border-slate-200 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#b45309] flex items-center justify-center mb-4 border border-amber-200">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#0a2540] mb-3 font-cairo">الرسالة التعليمية</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              تقديم تعليم تكنولوجي متكامل يجمع بين النظريات الأكاديمية والتطبيق العملي المكثف في المعامل والورش والشراكات الميدانية مع الصناعة، مع غرس قيم الابتكار والمسؤولية المهنية والأخلاقية، للإسهام بفاعلية في خطط التنمية المستدامة.
            </p>
          </div>
        </div>

        {/* Section 3: Strategic Goals List */}
        <div className="academic-card p-8 bg-white border border-slate-200 shadow-sm text-right">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-[#d4af37]" />
            <h3 className="text-xl font-bold text-[#0a2540] font-cairo">الأهداف الاستراتيجية الخمسة للمعهد</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {strategicGoals.map((goal, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/90">
                <span className="w-7 h-7 rounded-lg bg-[#0a2540] text-amber-300 font-bold text-xs flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">{goal}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Leadership Directory */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]" />
              <span className="text-xs font-bold text-[#b45309] uppercase">القيادة الأكاديمية ومجلس الإدارة</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0a2540] font-cairo">
              مجلس إدارة المعهد التكنولوجي العالي
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              نخبة من كبار العلماء وأساتذة الهندسة والتكنولوجيا المشرفين على مسيرة التميز
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((leader, idx) => (
              <div key={idx} className="academic-card p-6 bg-white border border-slate-200 text-center shadow-xs flex flex-col justify-between">
                <div>
                  <div className="w-20 h-20 rounded-2xl bg-slate-100 border-2 border-slate-200 mx-auto mb-4 flex items-center justify-center text-[#0a2540] font-bold text-xl shadow-inner">
                    <UserIconPlaceholder />
                  </div>
                  <h4 className="font-bold text-[#0a2540] text-sm font-cairo">{leader.name}</h4>
                  <div className="text-[11px] font-bold text-[#b45309] mt-1">{leader.role}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{leader.title}</div>
                  <p className="text-xs text-slate-600 mt-3 leading-relaxed border-t border-slate-100 pt-3">
                    {leader.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 5: Campus Facilities & Laboratories */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]" />
              <span className="text-xs font-bold text-[#b45309] uppercase">البنية التحتية التكنولوجية</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0a2540] font-cairo">
              المعامل والمختبرات الذكية بالحرم الجامعي
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              مجهزة بأحدث الوسائل التكنولوجية والبرمجية لمحاكاة كبرى بيئات العمل العالمية
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {campusFacilities.map((fac, idx) => {
              const Icon = fac.icon;
              return (
                <div key={idx} className="academic-card p-6 bg-white border border-slate-200 shadow-xs flex flex-col justify-between text-right">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0a2540] flex items-center justify-center mb-4 border border-blue-200">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 inline-block mb-2">
                      {fac.badge}
                    </span>
                    <h4 className="text-sm font-bold text-[#0a2540] mb-2 font-cairo">{fac.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">{fac.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 6: Action Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-[#0a2540] via-[#0d284c] to-[#133863] text-white p-8 sm:p-12 text-center border-2 border-[#d4af37] shadow-xl space-y-4">
          <span className="text-xs font-bold text-amber-300 bg-white/10 px-3.5 py-1 rounded-full border border-amber-300/40 inline-block">
            دفعة 2024 / 2025 مفتوحة الآن
          </span>
          <h3 className="text-2xl sm:text-3xl font-black font-cairo">
            ابدأ مستقبلك التكنولوجي معنا في المعهد التكنولوجي العالي ببني سويف
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            احجز مقعدك في أحد التخصصات الأربعة المعتمدة وانضم إلى مجتمع التكنولوجيين المحترفين
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={onApplyClick}
              className="px-8 py-3.5 bg-gradient-to-r from-[#d4af37] to-[#b8941e] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md hover:brightness-105 active:scale-95"
            >
              التقديم الإلكتروني الفوري
            </button>
            <button
              onClick={onBackToHome}
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm rounded-xl border border-white/20"
            >
              العودة للرئيسية
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}

function UserIconPlaceholder() {
  return (
    <svg className="w-10 h-10 text-slate-400" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
    </svg>
  );
}

