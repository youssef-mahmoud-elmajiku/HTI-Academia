import React, { useState } from 'react';
import { 
  GraduationCap, 
  ArrowLeft, 
  Sparkles, 
  CheckCircle2, 
  Cpu, 
  Code2, 
  SunMedium, 
  Network,
  Award,
  Layers,
  ShieldCheck,
  ChevronRight,
  Compass,
  ArrowUpRight,
  BookOpen,
  Building2,
  Users
} from 'lucide-react';

export default function Hero({ onApplyClick, onCalcClick }) {
  const [activeDeptPreview, setActiveDeptPreview] = useState(0);

  const departmentsPreview = [
    {
      id: 1,
      name: 'هندسة البرمجيات وتطبيقات الذكاء الاصطناعي',
      shortName: 'قسم البرمجة',
      code: 'CS-PROG',
      icon: Code2,
      career: 'مطور برمجيات متكامل (Full Stack) • مهندس ذكاء اصطناعي وتطبيقات سحابية',
      image: '/assets/images/dept_programming.png',
      badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      id: 2,
      name: 'نظم وشبكات الحاسبات والأمن السيبراني',
      shortName: 'قسم الشبكات',
      code: 'CS-NET',
      icon: Network,
      career: 'مهندس أمن سيبراني (SOC Analyst) • إدارة الشبكات والخوادم السحابية',
      image: '/assets/images/dept_networking.png',
      badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    },
    {
      id: 3,
      name: 'الميكاترونكس والأتمتة الصناعية والروبوتات',
      shortName: 'قسم الميكاترونكس',
      code: 'ENG-MECH',
      icon: Cpu,
      career: 'مهندس أتمتة صناعية وروبوتات • برمجة أنظمة التحكم الآلي وPLC & SCADA',
      image: '/assets/images/dept_mechatronics.png',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      id: 4,
      name: 'تكنولوجيا الطاقة الجديدة والمتجددة (شمسية ورياح)',
      shortName: 'قسم الطاقة المتجددة',
      code: 'ENG-RENEW',
      icon: SunMedium,
      career: 'تصميم وإدارة محطات الطاقة الشمسية • صيانة مزارع توربينات الرياح الحديثة',
      image: '/assets/images/dept_renewable.png',
      badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
    },
  ];

  const currentDept = departmentsPreview[activeDeptPreview];

  const qualifications = [
    {
      title: 'الثانوية العامة',
      sub: 'شعبة علمي رياضة',
      badge: 'تنسيق حكومي ومباشر'
    },
    {
      title: 'الثانوية الأزهرية',
      sub: 'الشعبة العلمية',
      badge: 'معادلة قبول رسمية'
    },
    {
      title: 'الدبلومات الفنية',
      sub: 'صناعي 3 و 5 سنوات',
      badge: 'مدارس التكنولوجيا والصنايع'
    },
    {
      title: 'المعاهد الفنية والتحويلات',
      sub: 'معاهد فنية صناعية',
      badge: 'مقاصة علمية معتمدة'
    },
  ];

  const institutionalStats = [
    { val: '4', label: 'تخصصات تكنولوجية', note: 'برمجة، شبكات، ميكاترونكس، طاقة' },
    { val: '2 + 2', label: 'نظام الدراسة الجامعي', note: 'دبلوم ثم بكالوريوس تكنولوجي' },
    { val: '60%', label: 'تطبيق عملي وميداني', note: 'معامل روبوتات وورش متطورة' },
    { val: '1964', label: 'قرار وزاري لسنة 2020', note: 'معتمد من وزارة التعليم العالي' },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/70 to-blue-50/20 text-slate-800 pt-8 pb-16 lg:pb-20 border-b border-slate-200 bg-academic-grid">
      
      {/* Soft Ambient Lights (Luminous Academic Aura) */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[450px] h-[450px] bg-amber-100/30 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Two-Column Academic Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-12">
          
          {/* RIGHT COLUMN: Authoritative Editorial & Accreditations */}
          <div className="lg:col-span-7 space-y-6 text-right">
            
            {/* Editorial Metadata Badge */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-bold text-[#0a2540] bg-blue-50 border border-blue-200/90 px-3.5 py-1.5 rounded-full flex items-center gap-2 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#d4af37]" />
                الصرح التكنولوجي الأول والرائد في صعيد مصر • بني سويف
              </span>
              <span className="text-xs font-semibold text-slate-600 border border-slate-200 px-3 py-1.5 rounded-full bg-white shadow-xs">
                دفعة الدكتور رجاء عبد الفتاح
              </span>
            </div>

            {/* Monumental Headline */}
            <div className="space-y-3.5">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0a2540] tracking-tight leading-[1.2] font-cairo">
                أول معهد عالي تكنولوجي في مصر <br />
                <span className="text-[#b45309]">
                  يمنح درجة البكالوريوس في التكنولوجيا
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl font-normal">
                صرح جامعي تكنولوجي معتمد رسمياً من <strong>وزارة التعليم العالي والمجلس الأعلى للجامعات</strong> بالقرار الوزاري رقم <strong>1964 لسنة 2020</strong>. يمنح طلابه بكالوريوس تكنولوجي معتمد في 4 سنوات (2+2) مع عضوية فورية بنقابة التكنولوجيين وتصريح مزاولة المهنة.
              </p>
            </div>

            {/* Primary Call-to-Action Bar */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={onApplyClick}
                className="flex items-center gap-2.5 px-6 sm:px-8 py-3.5 bg-gradient-to-r from-[#d4af37] via-[#c59b27] to-[#b8941e] hover:brightness-105 text-white font-bold rounded-xl shadow-[0_4px_16px_rgba(212,175,55,0.35)] transition-all duration-200 hover:scale-[1.02] active:scale-95 text-xs sm:text-sm"
              >
                <span>سجل طلب التحاقك الآن (التقديم المباشر)</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                onClick={onCalcClick}
                className="flex items-center gap-2 px-5 sm:px-6 py-3.5 bg-[#0a2540] hover:bg-[#133863] text-white font-bold rounded-xl shadow-[0_4px_16px_rgba(10,37,64,0.2)] transition-all duration-200 hover:scale-[1.02] active:scale-95 text-xs sm:text-sm"
              >
                <GraduationCap className="w-4 h-4 text-amber-300" />
                <span>احسب تنسيقك وقبولك فوراً</span>
              </button>

              <a
                href="#departments"
                className="text-xs sm:text-sm font-bold text-slate-600 hover:text-[#0a2540] transition-colors flex items-center gap-1 px-2 py-3"
              >
                <span>دليل التخصصات الأربعة</span>
                <ChevronRight className="w-4 h-4 rotate-180 text-amber-600" />
              </a>
            </div>

            {/* Accepted Qualifications Grid */}
            <div className="pt-2">
              <div className="text-xs font-bold text-slate-500 mb-2.5 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>المؤهلات المقبولة للعام الأكاديمي 2024 / 2025:</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {qualifications.map((q, idx) => (
                  <div 
                    key={idx}
                    className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs hover:border-blue-300 transition-all text-right"
                  >
                    <div className="text-xs font-black text-[#0a2540]">{q.title}</div>
                    <div className="text-[11px] text-slate-500 font-medium">{q.sub}</div>
                    <div className="text-[10px] text-amber-700 font-bold mt-1 bg-amber-50 px-1.5 py-0.5 rounded inline-block">
                      {q.badge}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Institutional Stat Rail */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-200">
              {institutionalStats.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-white border border-slate-200/90 shadow-xs">
                  <div className="text-xl sm:text-2xl font-black text-[#0a2540] font-mono">{item.val}</div>
                  <div className="text-xs font-bold text-slate-800 mt-0.5">{item.label}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5 truncate">{item.note}</div>
                </div>
              ))}
            </div>

          </div>

          {/* LEFT COLUMN: Campus Photography & Interactive Department Canvas */}
          <div className="lg:col-span-5 relative">
            
            {/* The Main Architectural Campus Card */}
            <div className="academic-card p-4 sm:p-5 relative bg-white border border-slate-200 shadow-lg">
              
              {/* Real Campus Visual */}
              <div className="relative rounded-xl overflow-hidden aspect-16/10 bg-slate-100 border border-slate-200 group">
                <img 
                  src="/assets/images/about_img.jpeg" 
                  alt="مبنى المعهد التكنولوجي العالي ببني سويف" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                
                {/* Live Campus Badge */}
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md border border-slate-200 px-3 py-1 rounded-lg text-xs font-bold text-[#0a2540] flex items-center gap-2 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>بني سويف • الحرم الجامعي</span>
                </div>

                {/* Batch Badge */}
                <div className="absolute bottom-3 right-3 bg-[#0a2540]/90 backdrop-blur-md border border-amber-400/50 px-3 py-1 rounded-lg text-xs font-bold text-amber-300 flex items-center gap-1.5 shadow-xs">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>دفعة الدكتور رجاء عبد الفتاح</span>
                </div>
              </div>

              {/* Department Quick Switcher Tabs */}
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-blue-700" />
                    معاينة سريعة للتخصصات الأكاديمية:
                  </span>
                  <span className="text-[10px] font-mono text-[#0a2540] font-bold bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                    {currentDept.code}
                  </span>
                </div>

                {/* Switcher Buttons */}
                <div className="grid grid-cols-4 gap-1.5">
                  {departmentsPreview.map((dept, idx) => {
                    const Icon = dept.icon;
                    const isActive = activeDeptPreview === idx;
                    return (
                      <button
                        key={dept.id}
                        onClick={() => setActiveDeptPreview(idx)}
                        className={`p-2 rounded-xl text-center transition-all flex flex-col items-center gap-1 ${
                          isActive 
                            ? 'bg-[#0a2540] text-white shadow-sm scale-102 font-black' 
                            : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/80 font-bold'
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-slate-500'}`} />
                        <span className="text-[10px] truncate max-w-full">{dept.shortName}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Department Spotlight Box */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3.5">
                  <div className="w-16 h-16 rounded-xl bg-white border border-slate-200 p-1 shrink-0 overflow-hidden shadow-xs">
                    <img 
                      src={currentDept.image} 
                      alt={currentDept.name} 
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 text-right min-w-0">
                    <div className="text-xs font-black text-[#0a2540] truncate">
                      {currentDept.name}
                    </div>
                    <div className="text-[11px] text-slate-600 line-clamp-2 mt-0.5 leading-relaxed font-medium">
                      {currentDept.career}
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* Floating Accreditation Stamp (Antigravity Floating) */}
            <div className="hidden sm:flex absolute -bottom-5 -right-5 bg-white border border-slate-200 shadow-xl rounded-2xl p-3 items-center gap-3 animate-soft-float">
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
                <Award className="w-5 h-5" />
              </div>
              <div className="text-right">
                <div className="text-xs font-black text-[#0a2540]">شهادة بكالوريوس معتمدة</div>
                <div className="text-[10px] text-slate-500 font-bold">بقرار وزاري رقم 1964 لسنة 2020</div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
