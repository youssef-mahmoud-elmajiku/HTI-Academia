import React, { useState } from 'react';
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Send, 
  X, 
  FileCheck, 
  ArrowUpRight,
  GraduationCap
} from 'lucide-react';

export default function CareersSection() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const jobs = [
    {
      id: 1,
      title: 'أعضاء هيئة تدريس - دكتوراه هندسة (قسم ميكاترونكس)',
      department: 'قسم الميكاترونكس والأتمتة الصناعية',
      type: 'دوام كامل',
      vacancies: 2,
      category: 'هيئة تدريس',
      requirements: [
        'الحصول على درجة الدكتوراه في الهندسة الميكانيكية أو الميكاترونكس أو التحكم الآلي.',
        'خبرة موثقة في التدريس الجامعي والإشراف على المعامل والمشاريع التطبيقية.',
        'سجل بحثي ونشر علمي في مجلات دولية محكمة (Scopus / Clarivate).',
        'إجادة متقدمة للغة الإنجليزية والحاسب الآلي والبرمجيات الهندسية.'
      ]
    },
    {
      id: 2,
      title: 'مدرس مساعد / معيد - تخصص نظم وشبكات وبرمجة الحاسبات',
      department: 'قسم نظم وشبكات الحاسبات',
      type: 'دوام كامل',
      vacancies: 3,
      category: 'هيئة معاونة',
      requirements: [
        'الحصول على بكالوريوس الحاسبات والمعلومات أو هندسة الحاسبات بتقدير عام جيد جداً على الأقل.',
        'إتقان لغات البرمجة (Python, Java, JavaScript) وأطر العمل الحديثة (React, Node, Laravel).',
        'شهادات تخصصية في الشبكات (CCNA) أو الأمن السيبراني تعتبر ميزة تنافسية كبرى.',
        'القدرة على إدارة وتدريب الطلاب في المعامل والمختبرات البرمجية.'
      ]
    }
  ];

  return (
    <section id="careers" className="py-20 bg-slate-50 text-slate-800 border-b border-slate-200 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]" />
            <span className="text-xs font-bold text-[#b45309] tracking-wide uppercase">
              التوظيف الأكاديمي والهيئة المعاونة
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0a2540] tracking-tight font-cairo">
            الوظائف الأكاديمية الشاغرة
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed font-medium">
            انضم إلى الكادر الأكاديمي والهيئة المعاونة بالمعهد التكنولوجي العالي ببني سويف وساهم في بناء جيل المهندسين التكنولوجيين.
          </p>
        </div>

        <div className="space-y-4">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="academic-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0a2540] border border-blue-200">
                    {job.category}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                    {job.type}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    مطلوب ({job.vacancies}) مقاعد
                  </span>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#0a2540] mb-0.5 font-cairo">{job.title}</h3>
                  <p className="text-xs text-slate-500 font-medium">{job.department}</p>
                </div>

                <div className="space-y-1.5 pt-1">
                  {job.requirements.slice(0, 2).map((r, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{r}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="shrink-0">
                <button
                  onClick={() => setSelectedJob(job)}
                  className="w-full sm:w-auto px-6 py-3 bg-[#0a2540] hover:bg-[#133863] text-white text-xs font-bold rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 active:scale-95"
                >
                  <span>تقديم السيرة الذاتية</span>
                  <ArrowUpRight className="w-4 h-4 text-amber-300" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl animate-in fade-in border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
              <div>
                <span className="text-xs font-bold text-[#b45309] bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                  طلب انضمام للكادر الأكاديمي
                </span>
                <h3 className="text-base font-bold text-[#0a2540] mt-1 font-cairo">{selectedJob.title}</h3>
              </div>
              <button
                onClick={() => { setSelectedJob(null); setSubmitted(false); }}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="text-center py-6 space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-xs">
                  <FileCheck className="w-7 h-7" />
                </div>
                <h4 className="text-base font-bold text-[#0a2540] font-cairo">تم استلام طلب التوظيف بنجاح!</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  شكراً لاهتمامك بالانضمام للمعهد التكنولوجي العالي ببني سويف. ستقوم لجنة شؤون أعضاء هيئة التدريس بمراجعة أوراقك والتواصل معك عبر البريد والهاتف لتحديد موعد المقابلة.
                </p>
                <button
                  onClick={() => { setSelectedJob(null); setSubmitted(false); }}
                  className="px-6 py-2.5 bg-[#0a2540] text-white text-xs font-bold rounded-xl mt-2"
                >
                  إغلاق
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">الاسم رباعي:</label>
                  <input
                    type="text"
                    required
                    placeholder="د. / أ. ..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm focus:border-[#0a2540] focus:bg-white focus:outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">رقم الهاتف:</label>
                    <input
                      type="tel"
                      required
                      placeholder="010..."
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm font-mono focus:border-[#0a2540] focus:bg-white focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">البريد الإلكتروني:</label>
                    <input
                      type="email"
                      required
                      placeholder="name@domain.com"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm font-mono focus:border-[#0a2540] focus:bg-white focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">الدرجة العلمية والجامعة المانحة:</label>
                  <input
                    type="text"
                    required
                    placeholder="دكتوراه في الهندسة - جامعة..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm focus:border-[#0a2540] focus:bg-white focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">رابط السيرة الذاتية (Google Drive / LinkedIn):</label>
                  <input
                    type="url"
                    required
                    placeholder="https://..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm font-mono focus:border-[#0a2540] focus:bg-white focus:outline-hidden"
                  />
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedJob(null)}
                    className="px-4 py-2 text-slate-500 hover:text-slate-800 font-bold"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#0a2540] hover:bg-[#133863] text-white font-bold rounded-xl shadow-xs"
                  >
                    إرسال السيرة الذاتية
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
