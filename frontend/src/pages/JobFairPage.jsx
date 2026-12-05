import React, { useState } from 'react';
import { 
  Briefcase, 
  Building2, 
  CheckCircle2, 
  MapPin, 
  Users, 
  Award, 
  ArrowLeft, 
  Sparkles, 
  Send,
  Calendar,
  ExternalLink
} from 'lucide-react';

export default function JobFairPage({ onBackToHome }) {
  const [partnerSubmitted, setPartnerSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState('graduates'); // 'graduates', 'companies'

  const partnerSectors = [
    {
      title: 'شركات البرمجيات والذكاء الاصطناعي',
      desc: 'شراكات مع كبرى بيوت البرمجيات لتوفير فرص عمل لمهندسي الـ Full-Stack وتطبيقات الهاتف والسحابة.',
      count: '+18 شركة تكنولوجية'
    },
    {
      title: 'شركات الشبكات والأمن السيبراني',
      desc: 'فرص تدريب وتوظيف معتمدة لمراكز البيانات والـ SOC Operations وإدارة البنية التحتية.',
      count: '+12 شركة اتصالات وشبكات'
    },
    {
      title: 'شركات الطاقة المتجددة والمحطات الشمسية',
      desc: 'تعاون مباشر مع شركات تصميم وتنفيذ مزارع الطاقة الشمسية ومحطات الرياح في صعيد ومصر.',
      count: '+14 شركة طاقة'
    },
    {
      title: 'مصانع الأتمتة الصناعية والروبوتات',
      desc: 'شراكات توظيفية بمصانع المناطق الصناعية ببني سويف والعاشر والعبور لمهندسي الـ PLC والميكاترونكس.',
      count: '+25 مصنع ومؤسسة كبرى'
    }
  ];

  const currentOpenings = [
    {
      title: 'مهندس برمجيات وتطبيقات سحابية (Junior Full-Stack Developer)',
      company: 'إحدى كبرى شركات الحلول الرقمية بالقاهرة وبني سويف',
      type: 'دوام كامل',
      dept: 'برمجة',
      location: 'بني سويف / هجين'
    },
    {
      title: 'مهندس أمن سيبراني ومراقبة شبكات (Junior SOC Analyst)',
      company: 'مركز عمليات أمنية معتمد',
      type: 'دوام كامل',
      dept: 'شبكات',
      location: 'القاهرة'
    },
    {
      title: 'مهندس موقع لمحطات الطاقة الشمسية الكهروضوئية (Site Engineer)',
      company: 'شركة وطنية متخصصة في مقاولات الطاقة الشمسية',
      type: 'دوام كامل',
      dept: 'طاقة متجددة',
      location: 'محافظة بني سويف والمنيا'
    },
    {
      title: 'مهندس أتمتة وتحكم صناعي PLC & SCADA',
      company: 'مجموعة مصانع أغذية بمنطقة بياض العرب الصناعية',
      type: 'دوام كامل',
      dept: 'ميكاترونكس',
      location: 'بني سويف'
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      
      {/* Page Header */}
      <div className="bg-gradient-to-b from-[#0a2540] to-[#0d284c] text-white pt-10 pb-16 px-4 sm:px-8 border-b-2 border-[#d4af37]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-amber-300 font-bold mb-3">
            <button onClick={onBackToHome} className="hover:underline text-slate-300">الرئيسية</button>
            <span className="text-slate-400">/</span>
            <span>الملتقى التوظيفي وشراكات الصناعة</span>
          </div>

          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-amber-300 bg-white/10 px-3 py-1 rounded-full border border-amber-300/40 inline-block">
              جسر العبور لسوق العمل الهندسي والتكنولوجي
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-cairo">
              الملتقى التوظيفي السنوي لخريجي المعهد
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              منصة سنوية تجمع طلاب وخريجي المعهد التكنولوجي العالي ببني سويف مع كبرى الشركات والمؤسسات الصناعية، لتوفير عقود توظيف فورية وفرص تدريب صيفي ميداني.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-10 space-y-16">
        
        {/* Statistics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="academic-card p-5 bg-white border border-slate-200 text-center shadow-xs">
            <div className="text-2xl sm:text-3xl font-black text-[#0a2540] font-mono">94%</div>
            <div className="text-xs font-bold text-slate-800 mt-1">معدل توظيف الخريجين</div>
            <div className="text-[10px] text-slate-500 mt-0.5">خلال 6 أشهر من التخرج</div>
          </div>
          <div className="academic-card p-5 bg-white border border-slate-200 text-center shadow-xs">
            <div className="text-2xl sm:text-3xl font-black text-[#b45309] font-mono">+60</div>
            <div className="text-xs font-bold text-slate-800 mt-1">شركة ومصنع شريك</div>
            <div className="text-[10px] text-slate-500 mt-0.5">في بني سويف ومحافظات مصر</div>
          </div>
          <div className="academic-card p-5 bg-white border border-slate-200 text-center shadow-xs">
            <div className="text-2xl sm:text-3xl font-black text-emerald-700 font-mono">60%</div>
            <div className="text-xs font-bold text-slate-800 mt-1">تدريب عملي وميداني</div>
            <div className="text-[10px] text-slate-500 mt-0.5">بالمعامل والورش والمواقع</div>
          </div>
          <div className="academic-card p-5 bg-white border border-slate-200 text-center shadow-xs">
            <div className="text-2xl sm:text-3xl font-black text-[#0a2540] font-mono">100%</div>
            <div className="text-xs font-bold text-slate-800 mt-1">عضوية نقابة التكنولوجيين</div>
            <div className="text-[10px] text-slate-500 mt-0.5">وتصريح مزاولة المهنة المعتمد</div>
          </div>
        </div>

        {/* Partner Sectors */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]" />
              <span className="text-xs font-bold text-[#b45309] uppercase">التحالفات الصناعية والتكنولوجية</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0a2540] font-cairo">
              القطاعات التوظيفية الشريكة
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              بروتوكولات تعاون رسمية مع كبرى الكيانات لتأمين مستقبل خريجي المعهد
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {partnerSectors.map((sec, idx) => (
              <div key={idx} className="academic-card p-6 bg-white border border-slate-200 text-right shadow-xs flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0a2540] flex items-center justify-center mb-3 border border-blue-200">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200 inline-block mb-2">
                    {sec.count}
                  </span>
                  <h4 className="font-bold text-[#0a2540] text-sm mb-2 font-cairo">{sec.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">{sec.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Current Job Openings for HTI BNS Graduates */}
        <div className="academic-card p-8 bg-white border border-slate-200 shadow-sm text-right">
          <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
            <div>
              <h3 className="text-xl font-bold text-[#0a2540] font-cairo">
                أحدث الفرص الوظيفية المخصصة لخريجي المعهد
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                وظائف مباشرة معلنة من قبل الشركاء الصناعيين لدفعة 2024
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              توظيف مباشر
            </span>
          </div>

          <div className="space-y-3.5">
            {currentOpenings.map((job, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold bg-[#0a2540] text-amber-300 px-2 py-0.5 rounded">
                      قسم {job.dept}
                    </span>
                    <span className="text-[10px] font-bold bg-white text-slate-600 border border-slate-200 px-2 py-0.5 rounded">
                      {job.type}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-[#0a2540]">{job.title}</h4>
                  <p className="text-xs text-slate-500 flex items-center gap-2">
                    <span>{job.company}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {job.location}
                    </span>
                  </p>
                </div>

                <div className="shrink-0">
                  <a
                    href="mailto:careers@hightech.edu.eg?subject=التقديم على وظيفة للخريجين"
                    className="px-4 py-2 bg-[#0a2540] hover:bg-[#133863] text-white text-xs font-bold rounded-xl transition-all inline-block shadow-xs"
                  >
                    التقديم عبر المعهد
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Partner Registration Form for Companies */}
        <div className="academic-card p-8 sm:p-10 bg-slate-100/70 border border-slate-200 text-right max-w-2xl mx-auto shadow-xs">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-200 mb-6">
            <Building2 className="w-6 h-6 text-blue-700" />
            <div>
              <h3 className="text-lg font-bold text-[#0a2540] font-cairo">
                تسجيل الشركات والمصانع الراغبة في توظيف خريجينا
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                انضم إلى شبكة شركاء التدريب والتوظيف بالمعهد التكنولوجي العالي
              </p>
            </div>
          </div>

          {partnerSubmitted ? (
            <div className="text-center py-6 space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h4 className="font-bold text-sm text-[#0a2540]">تم تسجيل بيانات الشركة بنجاح</h4>
              <p className="text-xs text-slate-600">سيتواصل معكم مكتب العلاقات الصناعية والتوظيف بالمعهد لتنسيق بروتوكول التعاون.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setPartnerSubmitted(true); }} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">اسم الشركة أو المصنع: *</label>
                <input
                  type="text"
                  required
                  placeholder="شركة..."
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-slate-800 text-sm focus:border-[#0a2540]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">مسؤول التوظيف (HR): *</label>
                  <input
                    type="text"
                    required
                    placeholder="الاسم"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-slate-800 text-sm focus:border-[#0a2540]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">رقم الهاتف / واتساب: *</label>
                  <input
                    type="tel"
                    required
                    placeholder="010..."
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-slate-800 text-sm font-mono focus:border-[#0a2540]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">التخصصات المطلوبة: *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: مهندسي برمجة، فنيي طاقة شمسية، مهندسي PLC"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-slate-800 text-sm focus:border-[#0a2540]"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#0a2540] hover:bg-[#133863] text-white font-bold rounded-xl shadow-xs"
                >
                  إرسال طلب الشراكة
                </button>
              </div>
            </form>
          )}
        </div>

      </div>

    </div>
  );
}

