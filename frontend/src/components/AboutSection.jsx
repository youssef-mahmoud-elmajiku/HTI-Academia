import React from 'react';
import { 
  Building2, 
  Target, 
  Compass, 
  Users, 
  CheckCircle2, 
  Award,
  Layers,
  GraduationCap,
  ShieldCheck,
  FileCheck2,
  ChevronLeft,
  BookOpen
} from 'lucide-react';

export default function AboutSection() {
  const milestones = [
    {
      year: '2020',
      title: 'القرار الوزاري رقم 1964 لسنة 2020',
      desc: 'صدور القرار الوزاري من وزارة التعليم العالي والبحث العلمي بإنشاء المعهد التكنولوجي العالي ببني سويف كصرح تعليمي وبحثي متقدم.',
    },
    {
      year: '2+2',
      title: 'نظام التعليم التكنولوجي المتطور',
      desc: 'منح الطالب الدبلوم التكنولوجي بالمرحلة الأولى، ثم استكمال درجة البكالوريوس التكنولوجي في التخصص بالمرحلة الثانية.',
    },
    {
      year: 'نقابة',
      title: 'القيد الرسمي بنقابة التكنولوجيين',
      desc: 'حصول خريجي المعهد على عضوية نقابة التكنولوجيين الرسمية فور التخرج وتصريح مزاولة المهنة المعتمد.',
    },
    {
      year: '60%',
      title: 'التعليم التطبيقي والمختبرات الذكية',
      desc: 'تجهيز أحدث المعامل والورش الهندسية للروبوتات، شبكات السيسكو، الطاقة الشمسية، ومحطات توربينات الرياح.',
    }
  ];

  return (
    <section id="about" className="py-20 bg-white text-slate-800 border-b border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]" />
              <span className="text-xs font-bold text-[#b45309] tracking-wide uppercase">
                الصرح الأكاديمي والتاريخي
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0a2540] tracking-tight font-cairo">
              عن المعهد التكنولوجي العالي ببني سويف
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed font-medium">
            مؤسسة تعليمية وبحثية معتمدة من وزارة التعليم العالي والمجلس الأعلى للجامعات، صُممت لتلبي احتياجات الثورة الصناعية وسوق العمل التكنولوجي في صعيد مصر.
          </p>
        </div>

        {/* Two-Column Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
          
          {/* Real Campus Visual Framing */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl overflow-hidden border-2 border-slate-200 shadow-md relative group">
              <img 
                src="/assets/images/about_img.jpeg" 
                alt="المعهد التكنولوجي العالي ببني سويف"
                className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a2540]/90 via-[#0a2540]/30 to-transparent" />
              
              <div className="absolute bottom-5 right-5 left-5 text-white">
                <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-[#d4af37] text-[#0a2540] inline-block mb-1.5 shadow-xs">
                  بني سويف • جمهورية مصر العربية
                </span>
                <h4 className="text-lg font-black text-white font-cairo">
                  دفعة الدكتور رجاء عبد الفتاح
                </h4>
                <p className="text-xs text-slate-200 mt-1 font-medium">
                  الحرم الجامعي المتكامل والمعامل التكنولوجية المعتمدة
                </p>
              </div>
            </div>
          </div>

          {/* Institutional Milestones Timeline */}
          <div className="lg:col-span-7 space-y-3.5">
            {milestones.map((item, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-300 hover:bg-white shadow-xs transition-all flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0a2540] text-amber-300 flex items-center justify-center font-mono font-black text-sm shrink-0 shadow-xs">
                  {item.year}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0a2540] mb-1 font-cairo">{item.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs hover:border-[#d4af37] transition-all">
            <div className="w-10 h-10 rounded-xl bg-blue-100/70 text-[#0a2540] flex items-center justify-center mb-4">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#0a2540] mb-2 font-cairo">الرؤية الاستراتيجية</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              أن يكون المعهد التكنولوجي العالي ببني سويف مركزاً إقليمياً متميزاً في التعليم والبحث التكنولوجي التطبيقي، منافساً على المستويين القومي والدولي.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs hover:border-[#d4af37] transition-all">
            <div className="w-10 h-10 rounded-xl bg-amber-100/70 text-[#b45309] flex items-center justify-center mb-4">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#0a2540] mb-2 font-cairo">الرسالة التعليمية</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              إعداد كوادر تكنولوجية متخصصة تمتلك المهارات العلمية والعملية اللازمة لتشغيل وتطوير النظم الحديثة، والمساهمة الفاعلة في خطط التنمية المستدامة للدولة المصرية.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs hover:border-[#d4af37] transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-100/70 text-emerald-800 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#0a2540] mb-2 font-cairo">الجودة والاعتماد</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              الالتزام الصارم بمعايير الهيئة القومية لضمان جودة التعليم والاعتماد، وتحديث اللوائح الدراسية دورياً لمواكبة متطلبات التحول الرقمي والصناعي.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
