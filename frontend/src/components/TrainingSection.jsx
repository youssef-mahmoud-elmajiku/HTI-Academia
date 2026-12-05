import React, { useState } from 'react';
import { 
  Clock, 
  User, 
  Award, 
  CheckCircle, 
  Sparkles, 
  BookOpen, 
  ArrowLeft,
  X,
  ArrowUpRight
} from 'lucide-react';

export default function TrainingSection() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [enrolledSuccess, setEnrolledSuccess] = useState(false);

  const courses = [
    {
      id: 1,
      title: 'تصميم وبرمجة تطبيقات الويب المتكاملة',
      title_en: 'Full-Stack Web Development',
      code: 'TRN-WEB-01',
      duration: '60 ساعة تدريبية مكثفة',
      instructor: 'م. إسلام أحمد (Senior Full Stack Lead)',
      price: '1,800 ج.م',
      image: '/assets/courses/web_course.jpg',
      badge: 'الأكثر طلباً',
      description: 'دورة عملية شاملة تبدأ من الصفر وصولاً إلى بناء تطبيقات ويب حقيقية متكاملة باستخدام React و Node.js وقواعد البيانات والـ REST APIs ورفع المشاريع على السحابة.',
      topics: [
        'أساسيات الويب الحديث (HTML5, Modern CSS, Tailwind)',
        'جافاسكريبت المتقدمة ES6+ وهياكل البيانات',
        'مكتبة React وبناء الواجهات التفاعلية الحديثة',
        'تصميم وبناء الـ RESTful APIs وإدارة الجلسات والأمان',
        'ربط قواعد البيانات ونشر التطبيقات على السيرفرات'
      ]
    },
    {
      id: 2,
      title: 'الذكاء الاصطناعي وتعلم الآلة',
      title_en: 'Artificial Intelligence & Machine Learning',
      code: 'TRN-AI-02',
      duration: '50 ساعة تدريبية',
      instructor: 'د. محمود السيد (AI Research Fellow)',
      price: '2,200 ج.م',
      image: '/assets/courses/ai_course.jpg',
      badge: 'تطبيقي متقدم',
      description: 'تأهيل متعمق لتطبيقات الذكاء الاصطناعي، الشبكات العصبية العميقة، معالجة اللغات الطبيعية (NLP) ورؤية الحاسوب (Computer Vision) باستخدام مكتبات بايثون القياسية.',
      topics: [
        'مكتبات بايثون لعلوم البيانات (NumPy, Pandas, Matplotlib)',
        'خوارزميات تعلم الآلة الموجهة وغير الموجهة (Scikit-Learn)',
        'الشبكات العصبية والتعلم العميق (Deep Learning)',
        'تطبيقات رؤية الحاسوب والتعرف على الصور (OpenCV)',
        'بناء ونشر نماذج الذكاء الاصطناعي التوليدي'
      ]
    },
    {
      id: 3,
      title: 'البرمجة بلغة بايثون من الصفر للاحتراف',
      title_en: 'Python Programming Masterclass',
      code: 'TRN-PY-03',
      duration: '45 ساعة تدريبية',
      instructor: 'م. طارق علي (Software Engineer)',
      price: '1,400 ج.م',
      image: '/assets/courses/python_course.jpg',
      badge: 'أساسي للمبرمجين',
      description: 'تأسيس برمجي رصين يغطي مفاهيم البرمجة كائنية التوجه (OOP)، والتعامل مع الملفات وقواعد البيانات وتطوير سكريبتات الأتمتة وجلب البيانات من الويب (Web Scraping).',
      topics: [
        'بناء المنطق البرمجي وتراكيب البيانات الأساسية',
        'البرمجة كائنية التوجه (Object-Oriented Programming)',
        'التعامل مع قواعد البيانات وملفات JSON و CSV',
        'استخراج البيانات وأتمتة المهام المكتبية والهندسية',
        'مشروع عملي تطبيقي تخرجي متكامل'
      ]
    },
    {
      id: 4,
      title: 'الرخصة الدولية لقيادة الكمبيوتر (ICDL)',
      title_en: 'International Computer Driving License',
      code: 'TRN-ICDL-04',
      duration: '36 ساعة تدريبية',
      instructor: 'أ. هبة مصطفى (Certified Trainer)',
      price: '950 ج.م',
      image: '/assets/courses/icdl.jpg',
      badge: 'شهادة معتمدة',
      description: 'التأهيل الكامل لاجتياز اختبارات الشهادة الدولية المعتمدة لمهارات الحاسب الآلي وتطبيقات مايكروسوفت أوفيس وإدارة الملفات والأمن الرقمي والإنترنت.',
      topics: [
        'أساسيات الكمبيوتر ونظام التشغيل Windows',
        'معالجة النصوص وتنسيق التقارير (MS Word)',
        'الجداول الإلكترونية وتحليل البيانات (MS Excel)',
        'العروض التقديمية الاحترافية (MS PowerPoint)',
        'الإنترنت والمراسلات والأمن السيبراني للأفراد'
      ]
    }
  ];

  return (
    <section id="training" className="py-20 bg-slate-50 text-slate-800 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]" />
              <span className="text-xs font-bold text-[#b45309] tracking-wide uppercase">
                مركز التدريب وخدمة المجتمع
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0a2540] tracking-tight font-cairo">
              الدورات والبرامج التدريبية المعتمدة
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed font-medium">
            برامج تدريبية احترافية يقدمها مركز التميز لطلاب المعهد والكوادر الخارجية بشهادات معتمدة تسهم في رفع التنافسية بسوق العمل.
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="academic-card overflow-hidden flex flex-col justify-between group bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all"
            >
              <div>
                <div className="aspect-4/3 relative overflow-hidden bg-slate-100 border-b border-slate-200">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-[#0a2540] text-[10px] font-bold px-2.5 py-1 rounded-full border border-slate-200 shadow-xs">
                    {course.badge}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 font-bold">{course.code}</span>
                    <h3 className="font-bold text-[#0a2540] text-sm group-hover:text-blue-900 transition-colors line-clamp-2 mt-1 font-cairo">
                      {course.title}
                    </h3>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-500 border-t border-slate-100 pt-3">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      <span className="truncate">{course.instructor}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-slate-100 mt-2">
                <div className="flex items-center justify-between mb-3 pt-3">
                  <span className="text-xs text-slate-500 font-medium">الرسوم المقررة:</span>
                  <span className="text-sm font-black text-[#b45309] font-mono">{course.price}</span>
                </div>

                <button
                  onClick={() => setSelectedCourse(course)}
                  className="w-full py-2.5 bg-[#0a2540] hover:bg-[#133863] text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-xs active:scale-95"
                >
                  <span>التفاصيل والتسجيل</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Course Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl animate-in fade-in zoom-in-95 border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
              <div>
                <span className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                  {selectedCourse.code}
                </span>
                <h3 className="text-lg font-bold text-[#0a2540] mt-1.5 font-cairo">{selectedCourse.title}</h3>
              </div>
              <button
                onClick={() => { setSelectedCourse(null); setEnrolledSuccess(false); }}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {enrolledSuccess ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-xs">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-[#0a2540] font-cairo">تم تسجيل طلب الالتحاق بالدورة بنجاح!</h4>
                <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                  تم تسجيل حجز مقعدك في دورة ({selectedCourse.title}). سيتواصل معك منسق وحدة التدريب عبر الهاتف والواتساب لتأكيد المواعيد وبدء المحاضرات.
                </p>
                <button
                  onClick={() => { setSelectedCourse(null); setEnrolledSuccess(false); }}
                  className="px-6 py-2.5 bg-[#0a2540] text-white text-xs font-bold rounded-xl mt-4"
                >
                  إغلاق النافذة
                </button>
              </div>
            ) : (
              <div className="space-y-6 text-xs">
                <div>
                  <h4 className="font-bold text-slate-700 mb-2">الوصف العام للدورة التدريبية:</h4>
                  <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                    {selectedCourse.description}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-slate-700 mb-2">محاور المنهج التدريبي:</h4>
                  <div className="space-y-2">
                    {selectedCourse.topics.map((t, i) => (
                      <div key={i} className="flex items-center gap-2 text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200/90 font-medium">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div>
                    <span className="text-xs text-slate-500 block">المدة الزمنية:</span>
                    <strong className="text-[#0a2540] text-xs font-mono">{selectedCourse.duration}</strong>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">رسوم الدورة:</span>
                    <strong className="text-[#b45309] text-sm font-mono">{selectedCourse.price}</strong>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                  <button
                    onClick={() => setSelectedCourse(null)}
                    className="px-4 py-2 text-slate-500 hover:text-slate-800 font-bold"
                  >
                    إلغاء
                  </button>
                  <button
                    onClick={() => setEnrolledSuccess(true)}
                    className="px-6 py-2.5 bg-[#0a2540] hover:bg-[#133863] text-white font-bold rounded-xl shadow-xs"
                  >
                    تأكيد حجز مقعد في الدورة
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
