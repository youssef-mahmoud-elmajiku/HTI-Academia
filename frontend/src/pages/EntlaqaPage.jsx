import React, { useState } from 'react';
import { 
  Rocket, 
  Lightbulb, 
  Trophy, 
  Target, 
  Sparkles, 
  CheckCircle2, 
  ArrowLeft, 
  Calendar,
  Send,
  Building2,
  Users
} from 'lucide-react';

export default function EntlaqaPage({ onBackToHome }) {
  const [submitted, setSubmitted] = useState(false);
  const [projectForm, setProjectForm] = useState({
    team_lead: '',
    phone: '',
    email: '',
    dept: 'برمجة',
    project_title: '',
    project_summary: '',
  });

  const seasons = [
    {
      season: 'انطلاقة 1 (الموسم الأول)',
      year: '2021',
      focus: 'مشروعات الروبوتات والتحكم الآلي المبكر وحلول إنترنت الأشياء (IoT)',
      winner: 'مشروع ذراع روبوتية لفرز المنتجات الصناعية بالرؤية الحاسوبية (المركز الأول)',
      impact: 'تم تبني النموذج الأولي من إحدى الشركات الصناعية بمنطقة بياض العرب الصناعية ببني سويف.'
    },
    {
      season: 'انطلاقة 2 (الموسم الثاني)',
      year: '2022',
      focus: 'تطبيقات الطاقة الشمسية الذكية وأنظمة توفير استهلاك الطاقة للمصانع',
      winner: 'مشروع وحدة تتبع شمسي ذكية ثنائية المحور ترفع كفاءة الألواح بنسبة 35%',
      impact: 'حصل الفريق على منحة تمويلية لتسجيل براءة اختراع ونموذج صناعي مصغر بالحرم الجامعي.'
    },
    {
      season: 'انطلاقة 3 (الموسم الثالث)',
      year: '2023',
      focus: 'منصات الذكاء الاصطناعي الطبية وتطبيقات الويب السحابية المتطورة',
      winner: 'تطبيق ذكاء اصطناعي لتشخيص أمراض العيون وقراءة الأشعات الطبية فورياً',
      impact: 'تأهل المشروع للمشاركة في ملتقى الابتكار التكنولوجي على مستوى الجامعات المصرية.'
    },
    {
      season: 'انطلاقة 4 (الموسم الرابع - الحالي)',
      year: '2024 / 2025',
      focus: 'مشروعات التنمية المستدامة، الهيدروجين الأخضر، ورؤية مصر 2030 ودعم الشركات الناشئة',
      winner: 'المنافسة جارية حالياً بين 24 فريقاً طلابياً في الأقسام الأربعة للمعهد',
      impact: 'تخصيص جوائز مالية قدرها 100,000 ج.م واحتضان المشروعات الفائزة في حاضنة المعهد.'
    }
  ];

  const pillars = [
    { title: 'دعم وتمويل الابتكار', desc: 'تحويل الأفكار الإبداعية إلى نماذج أولية صناعية قابلة للتطبيق والإنتاج التجاري.', icon: Lightbulb },
    { title: 'جوائز وتكريمات مالية', desc: 'مكافآت سنوية كبرى للفرق الفائزة ورعاية رسمية من كبرى الشركات الراعية.', icon: Trophy },
    { title: 'حماية الملكية الفكرية', desc: 'مساعدة الطلاب المبتكرين في تسجيل براءات الاختراع وحقوق الملكية الفكرية بأكاديمية البحث العلمي.', icon: Target },
    { title: 'حاضنة أعمال تكنولوجية', desc: 'احتضان المشروعات الناشئة وربطها بالمستثمرين ورجال الأعمال في مصر.', icon: Rocket },
  ];

  const handleSubmitProject = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      
      {/* Page Header */}
      <div className="bg-gradient-to-b from-[#0a2540] to-[#0d284c] text-white pt-10 pb-16 px-4 sm:px-8 border-b-2 border-[#d4af37]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-amber-300 font-bold mb-3">
            <button onClick={onBackToHome} className="hover:underline text-slate-300">الرئيسية</button>
            <span className="text-slate-400">/</span>
            <span>وحدة الابتكار والبحث العلمي • مسابقة انطلاقة</span>
          </div>

          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-amber-300 bg-white/10 px-3 py-1 rounded-full border border-amber-300/40 inline-block">
              حاضنة الابتكار وريادة الأعمال التكنولوجية
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-cairo">
              مسابقة "انطلاقة" السنوية للابتكار والتميز
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              المبادرة الوطنية التي يتبناها المعهد التكنولوجي العالي ببني سويف لدعم وتمويل أفكار ومشاريع الطلاب، وتحويلها من مجرد مشروعات تخرج إلى شركات تكنولوجية ناشئة تخدم الاقتصاد القومي.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-10 space-y-16">
        
        {/* Four Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div key={idx} className="academic-card p-6 bg-white border border-slate-200 text-right shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#b45309] flex items-center justify-center mb-3 border border-amber-200">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[#0a2540] text-sm mb-1.5 font-cairo">{p.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">{p.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Seasons Archive Timeline */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]" />
              <span className="text-xs font-bold text-[#b45309] uppercase">سجل الإنجاز والتميز</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0a2540] font-cairo">
              مواسم ونجاحات مسابقة "انطلاقة" (1 - 4)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              رحلة مستمرة من رعاية العقول المبتكرة وبناء المشروعات الهندسية الرائدة
            </p>
          </div>

          <div className="space-y-4">
            {seasons.map((s, idx) => (
              <div
                key={idx}
                className="academic-card p-6 sm:p-7 bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6 text-right"
              >
                <div className="space-y-2 max-w-3xl">
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-black text-[#0a2540] font-cairo">{s.season}</span>
                    <span className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                      {s.year}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-medium">{s.focus}</p>
                  <div className="text-xs text-slate-500 flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-[#d4af37] shrink-0" />
                    <span><strong>المشروع الفائز:</strong> {s.winner}</span>
                  </div>
                  <div className="text-[11px] text-emerald-700 bg-emerald-50 p-2 rounded-lg border border-emerald-200">
                    <strong>أثر المشروع:</strong> {s.impact}
                  </div>
                </div>

                <div className="shrink-0">
                  <span className="px-4 py-2 bg-blue-50 text-[#0a2540] font-bold text-xs rounded-xl border border-blue-200 inline-block">
                    موسم معتمد
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Idea Submission Form for Entlaqa Season 4 */}
        <div className="academic-card p-8 sm:p-10 bg-white border border-slate-200 shadow-md max-w-3xl mx-auto text-right">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-200 mb-6">
            <Rocket className="w-6 h-6 text-[#d4af37]" />
            <div>
              <h3 className="text-xl font-bold text-[#0a2540] font-cairo">
                تقديم فكرة مشروع للموسم الجديد (انطلاقة 4)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                مفتوح لفرق طلاب المعهد التكنولوجي العالي وخريجي الدفعات السابقة
              </p>
            </div>
          </div>

          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-[#0a2540] font-cairo">تم استلام فكرة المشروع بنجاح!</h4>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                شكراً لمشاركتك. ستقوم لجنة تحكيم وحدة الابتكار والبحث العلمي بمراجعة ملخص المشروع والتواصل مع قائد الفريق لتحديد موعد العرض التقديمي (Pitching Day).
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 bg-[#0a2540] text-white text-xs font-bold rounded-xl"
              >
                تقديم فكرة أخرى
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitProject} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">اسم قائد الفريق / الطالب: *</label>
                  <input
                    type="text"
                    required
                    value={projectForm.team_lead}
                    onChange={(e) => setProjectForm({ ...projectForm, team_lead: e.target.value })}
                    placeholder="اسم الطالب كاملاً"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm focus:border-[#0a2540] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">رقم الهاتف والواتساب: *</label>
                  <input
                    type="tel"
                    required
                    value={projectForm.phone}
                    onChange={(e) => setProjectForm({ ...projectForm, phone: e.target.value })}
                    placeholder="010..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm font-mono focus:border-[#0a2540] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">البريد الإلكتروني: *</label>
                  <input
                    type="email"
                    required
                    value={projectForm.email}
                    onChange={(e) => setProjectForm({ ...projectForm, email: e.target.value })}
                    placeholder="student@domain.com"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm font-mono focus:border-[#0a2540] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">القسم الأكاديمي: *</label>
                  <select
                    value={projectForm.dept}
                    onChange={(e) => setProjectForm({ ...projectForm, dept: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm font-semibold focus:border-[#0a2540] focus:bg-white"
                  >
                    <option value="برمجة">نظم وشبكات الحاسبات - تخصص برمجة</option>
                    <option value="شبكات">نظم وشبكات الحاسبات - تخصص شبكات</option>
                    <option value="طاقة">طاقة جديدة ومتجددة (شمسية ورياح)</option>
                    <option value="ميكاترونكس">الميكاترونكس والأتمتة الصناعية</option>
                    <option value="فريق مشترك">فريق مشترك من أكثر من تخصص</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">عنوان فكرة المشروع: *</label>
                <input
                  type="text"
                  required
                  value={projectForm.project_title}
                  onChange={(e) => setProjectForm({ ...projectForm, project_title: e.target.value })}
                  placeholder="مثال: نظام ذكي للري بالتنقيط ومحطة طاقة شمسية متحركة"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm focus:border-[#0a2540] focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">ملخص الفكرة والقيمة المضافة: *</label>
                <textarea
                  required
                  rows={4}
                  value={projectForm.project_summary}
                  onChange={(e) => setProjectForm({ ...projectForm, project_summary: e.target.value })}
                  placeholder="اشرح المشكلة التي يحلها المشروع، التقنيات المستخدمة، وكيف يخدم البيئة أو الصناعة..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm focus:border-[#0a2540] focus:bg-white"
                />
              </div>

              <div className="pt-2 flex items-center justify-end">
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-gradient-to-r from-[#d4af37] via-[#c59b27] to-[#b8941e] hover:brightness-105 text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs active:scale-95 flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>إرسال فكرة المشروع للجنة التحكيم</span>
                </button>
              </div>
            </form>
          )}

        </div>

      </div>

    </div>
  );
}

