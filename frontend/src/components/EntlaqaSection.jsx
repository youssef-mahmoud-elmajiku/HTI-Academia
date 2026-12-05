import React from 'react';
import { 
  Rocket, 
  Lightbulb, 
  Trophy, 
  Target, 
  Sparkles, 
  CheckCircle2, 
  ArrowLeft 
} from 'lucide-react';

export default function EntlaqaSection({ onContactClick }) {
  const seasons = [
    { season: 'انطلاقة 1', desc: 'مشروعات الروبوتات والتحكم الآلي المبكر وحلول إنترنت الأشياء (IoT).' },
    { season: 'انطلاقة 2', desc: 'تطبيقات الطاقة الشمسية الذكية وأنظمة توفير استهلاك الطاقة للمصانع.' },
    { season: 'انطلاقة 3', desc: 'منصات الذكاء الاصطناعي وتطبيقات الويب السحابية المتطورة.' },
    { season: 'انطلاقة 4', desc: 'الموسم الحالي: مشروعات التنمية المستدامة ورؤية مصر 2030 ودعم الشركات التكنولوجية الناشئة.' },
  ];

  const pillars = [
    { title: 'دعم وتمويل الابتكار', desc: 'تحويل الأفكار الإبداعية إلى نماذج أولية صناعية قابلة للتطبيق والإنتاج.', icon: Lightbulb },
    { title: 'جوائز وتكريمات مالية', desc: 'مكافآت مالية سنوية للفرق الفائزة ورعاية رسمية من كبرى الشركات الصناعية.', icon: Trophy },
    { title: 'حماية الملكية الفكرية', desc: 'مساعدة الطلاب المبتكرين في تسجيل براءات الاختراع وحقوق الملكية الفكرية.', icon: Target },
    { title: 'حاضنة أعمال تكنولوجية', desc: 'احتضان المشروعات الناشئة وربطها بالمستثمرين ورجال الأعمال في مصر.', icon: Rocket },
  ];

  return (
    <section id="entlaqa" className="py-20 bg-[#0a2540] text-white relative overflow-hidden border-b border-slate-200">
      {/* Background Soft Lighting */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left/Main Text */}
          <div className="lg:col-span-6 space-y-6 text-right">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>وحدة الابتكار والبحث العلمي بالمعهد</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight font-cairo">
              مسابقة <span className="text-[#d4af37]">"انطلاقة"</span> <br />
              لريادة الأعمال والابتكار الطلابي
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              مبادرة رائدة يتبناها المعهد التكنولوجي العالي ببني سويف بهدف دعم الابتكار وتمكين الشباب والطلاب من تحويل أفكارهم البحثية إلى مشروعات تكنولوجية حقيقية تخدم المجتمع وتدعم التنمية المستدامة ورؤية مصر 2030.
            </p>

            {/* Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {pillars.map((p, idx) => {
                const Icon = p.icon;
                return (
                  <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-xs text-right">
                    <div className="w-8 h-8 rounded-lg bg-amber-400/20 text-amber-300 flex items-center justify-center mb-2.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-bold text-white mb-1 font-cairo">{p.title}</h4>
                    <p className="text-[11px] text-slate-300 leading-relaxed font-normal">{p.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                onClick={onContactClick}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#d4af37] to-[#b8941e] hover:brightness-105 text-white text-xs font-bold rounded-xl transition-all shadow-md active:scale-95"
              >
                <span>تقديم فكرة مشروع للمسابقة</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Seasons Cards */}
          <div className="lg:col-span-6 space-y-3">
            <h3 className="text-xs font-bold text-amber-200 uppercase tracking-wide mb-2 text-right">
              سجل مواسم ونجاحات مسابقة انطلاقة:
            </h3>

            {seasons.map((item, idx) => (
              <div
                key={idx}
                className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-4.5 transition-all text-right"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-amber-300 flex items-center gap-2 font-cairo">
                    <Rocket className="w-4 h-4 text-[#d4af37]" />
                    {item.season}
                  </span>
                  <span className="text-[10px] font-bold bg-white/10 px-2.5 py-0.5 rounded-full text-slate-200">
                    مشاريع طلابية معتمدة
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
