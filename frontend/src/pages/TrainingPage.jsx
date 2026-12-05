import React, { useState } from 'react';
import { 
  Clock, 
  User, 
  Award, 
  CheckCircle, 
  BookOpen, 
  ArrowLeft, 
  X, 
  Sparkles, 
  Briefcase, 
  ShieldCheck,
  Building2,
  Calendar
} from 'lucide-react';

export default function TrainingPage({ onBackToHome }) {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [enrolledSuccess, setEnrolledSuccess] = useState(false);
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');

  const trainingCourses = [
    {
      id: 1,
      title: 'تصميم وبرمجة تطبيقات الويب المتكاملة',
      title_en: 'Full-Stack Web Development (React & Node.js)',
      code: 'TRN-WEB-01',
      category: 'برمجيات وحوسبة',
      duration: '60 ساعة تدريبية مكثفة',
      instructor: 'م. إسلام أحمد (Senior Full Stack Lead)',
      price: '1,800 ج.م',
      image: '/assets/courses/web_course.jpg',
      badge: 'الأكثر طلباً',
      certificate: 'شهادة معتمدة من وحدة التدريب وخدمة المجتمع',
      description: 'دورة تطبيقية شاملة تبدأ من الصفر وصولاً إلى بناء تطبيقات ويب حقيقية متكاملة باستخدام React و Node.js وقواعد البيانات والـ REST APIs ورفع المشاريع على السحابة.',
      topics: [
        'أساسيات الويب الحديث (HTML5, Modern CSS, Tailwind)',
        'جافاسكريبت المتقدمة ES6+ وهياكل البيانات',
        'مكتبة React وبناء الواجهات التفاعلية الحديثة',
        'تصميم وبناء الـ RESTful APIs وإدارة الجلسات والأمان',
        'ربط قواعد البيانات ونشر التطبيقات على السيرفرات السحابية'
      ]
    },
    {
      id: 2,
      title: 'الذكاء الاصطناعي وتعلم الآلة (AI & Machine Learning)',
      title_en: 'Artificial Intelligence & Machine Learning with Python',
      code: 'TRN-AI-02',
      category: 'ذكاء اصطناعي وبيانات',
      duration: '50 ساعة تدريبية',
      instructor: 'د. محمود السيد (AI Research Fellow)',
      price: '2,200 ج.م',
      image: '/assets/courses/ai_course.jpg',
      badge: 'تطبيقي متقدم',
      certificate: 'شهادة تخصصية في تطبيقات الذكاء الاصطناعي',
      description: 'تأهيل متعمق لتطبيقات الذكاء الاصطناعي، الشبكات العصبية العميقة، معالجة اللغات الطبيعية (NLP) ورؤية الحاسوب (Computer Vision) باستخدام مكتبات بايثون القياسية.',
      topics: [
        'مكتبات بايثون لعلوم البيانات (NumPy, Pandas, Matplotlib)',
        'خوارزميات تعلم الآلة الموجهة وغير الموجهة (Scikit-Learn)',
        'الشبكات العصبية والتعلم العميق (Deep Learning & PyTorch)',
        'تطبيقات رؤية الحاسوب والتعرف على الصور (OpenCV)',
        'بناء ونشر نماذج الذكاء الاصطناعي التوليدي'
      ]
    },
    {
      id: 3,
      title: 'البرمجة بلغة بايثون من الصفر للاحتراف',
      title_en: 'Python Programming Masterclass',
      code: 'TRN-PY-03',
      category: 'لغات برمجة',
      duration: '45 ساعة تدريبية',
      instructor: 'م. طارق علي (Software Engineer)',
      price: '1,400 ج.م',
      image: '/assets/courses/python_course.jpg',
      badge: 'تأسيس برمجي',
      certificate: 'شهادة إتقان لغة بايثون وتطبيقاتها',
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
      title: 'الرخصة الدولية لقيادة الكمبيوتر (ICDL الدولية)',
      title_en: 'International Computer Driving License (ICDL)',
      code: 'TRN-ICDL-04',
      category: 'مهارات الحاسب الأساسية',
      duration: '36 ساعة تدريبية',
      instructor: 'أ. هبة مصطفى (Certified Master Trainer)',
      price: '950 ج.م',
      image: '/assets/courses/icdl.jpg',
      badge: 'شهادة معتمدة دولياً',
      certificate: 'شهادة ICDL المعتمدة رسمياً',
      description: 'التأهيل الكامل لاجتياز اختبارات الشهادة الدولية المعتمدة لمهارات الحاسب الآلي وتطبيقات مايكروسوفت أوفيس وإدارة الملفات والأمن الرقمي والإنترنت.',
      topics: [
        'أساسيات الكمبيوتر ونظام التشغيل Windows',
        'معالجة النصوص وتنسيق التقارير (MS Word)',
        'الجداول الإلكترونية وتحليل البيانات (MS Excel)',
        'العروض التقديمية الاحترافية (MS PowerPoint)',
        'الإنترنت والمراسلات والأمن السيبراني للأفراد'
      ]
    },
    {
      id: 5,
      title: 'شبكات سيسكو المعتمدة (Cisco CCNA)',
      title_en: 'Cisco Certified Network Associate (CCNA 200-301)',
      code: 'TRN-NET-05',
      category: 'شبكات واتصالات',
      duration: '70 ساعة تدريبية معملية',
      instructor: 'م. أحمد توفيق (CCNP Certified Engineer)',
      price: '2,400 ج.م',
      image: '/assets/images/dept_networking.png',
      badge: 'تدريب عملي على أجهزة حقيقية',
      certificate: 'شهادة إتمام كورس CCNA المعتمد',
      description: 'دورة عملية بمعامل المعهد على راوترات وسويتشات سيسكو لتأهيل مهندسي الشبكات لاجتياز الاختبار الدولي وإدارة الشبكات المؤسسية.',
      topics: [
        'Network Fundamentals & IPv4/IPv6 Addressing',
        'Routing Protocols (OSPF) & VLANs Configuration',
        'Access Control Lists (ACLs) & NAT Security',
        'Automation & Programmability (Cisco DNA Center)'
      ]
    },
    {
      id: 6,
      title: 'تركيب وصيانة محطات الطاقة الشمسية (Solar PV)',
      title_en: 'Design & Installation of Solar PV Systems',
      code: 'TRN-SOLAR-06',
      category: 'طاقة متجددة',
      duration: '40 ساعة تدريبية وتطبيق بمحطة المعهد',
      instructor: 'د. خالد إبراهيم (استشاري الطاقة المتجددة)',
      price: '1,900 ج.م',
      image: '/assets/images/dept_renewable.png',
      badge: 'ميداني وعملي',
      certificate: 'شهادة فني / مهندس تركيب أنظمة شمسية',
      description: 'تدريب ميداني بمحطة الطاقة الشمسية الخاصة بالمعهد على حساب الأحمال واختيار الألواح والإنفرتر وتوصيل الأنظمة المنفصلة والمتصلة بالشبكة.',
      topics: [
        'مكونات الأنظمة الكهروضوئية وحساب الأحمال الكهربائية',
        'استخدام برنامج PVsyst في التصميم والمحاكاة',
        'توصيل البطاريات ومحولات القدرة (Inverters)',
        'إجراءات السلامة والصيانة الدورية للمحطات'
      ]
    }
  ];

  const handleEnrollSubmit = (e) => {
    e.preventDefault();
    setEnrolledSuccess(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      
      {/* Page Header */}
      <div className="bg-gradient-to-b from-[#0a2540] to-[#0d284c] text-white pt-10 pb-16 px-4 sm:px-8 border-b-2 border-[#d4af37]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-amber-300 font-bold mb-3">
            <button onClick={onBackToHome} className="hover:underline text-slate-300">الرئيسية</button>
            <span className="text-slate-400">/</span>
            <span>وحدة التدريب وخدمة المجتمع</span>
          </div>

          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-amber-300 bg-white/10 px-3 py-1 rounded-full border border-amber-300/40 inline-block">
              دورات تكنولوجية معتمدة • مفتوحة للطلاب والجمهور
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-cairo">
              مركز التدريب والتعليم التكنولوجي المستمر
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              برامج تدريبية احترافية يقدمها نخبة من خبراء الصناعة والأساتذة المتخصصين، بهدف رفع المهارات التطبيقية للطلاب والمجتمع المحيط بشهادات معتمدة تسهم مباشرة في التوظيف.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-10 space-y-14">
        
        {/* Features of Training Center */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="academic-card p-6 bg-white border border-slate-200 text-right shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0a2540] flex items-center justify-center mb-3 border border-blue-200">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-[#0a2540] text-sm mb-1 font-cairo">شهادات معتمدة رسمياً</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              تصدر الشهادات معتمدة بخاتم المعهد ووحدة التدريب والخدمات المجتمعية، وتعتد بها الشركات والمؤسسات.
            </p>
          </div>

          <div className="academic-card p-6 bg-white border border-slate-200 text-right shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#b45309] flex items-center justify-center mb-3 border border-amber-200">
              <Building2 className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-[#0a2540] text-sm mb-1 font-cairo">معامل ومختبرات واقعية</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              التطبيق العملي يتم داخل معامل الحاسبات وسيسكو وورش الميكاترونكس ومحطة الطاقة الشمسية بالحرم الجامعي.
            </p>
          </div>

          <div className="academic-card p-6 bg-white border border-slate-200 text-right shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-3 border border-emerald-200">
              <Briefcase className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-[#0a2540] text-sm mb-1 font-cairo">مشاريع تخرج عملية</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              ينتهي كل برنامج تدريبي ببناء مشروع عملي متكامل يضاف إلى سابقة أعمال المتدرب (Portfolio) لدعم فرص التوظيف.
            </p>
          </div>
        </div>

        {/* Courses Catalog */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]" />
              <span className="text-xs font-bold text-[#b45309] uppercase">الكتالوج التدريبي الكامل</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0a2540] font-cairo">
              البرامج والدورات التدريبية المتاحة حالياً
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              اختر الدورة المناسبة واطلع على المنهج وسجل لحجز مقعدك فوراً
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trainingCourses.map((course) => (
              <div
                key={course.id}
                className="academic-card overflow-hidden bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-16/10 relative overflow-hidden bg-slate-100 border-b border-slate-200">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-[#0a2540] text-[10px] font-bold px-2.5 py-1 rounded-full border border-slate-200 shadow-xs">
                      {course.badge}
                    </div>
                  </div>

                  <div className="p-5 space-y-3 text-right">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-slate-400">{course.code}</span>
                      <h3 className="font-bold text-[#0a2540] text-sm line-clamp-2 mt-0.5 font-cairo">
                        {course.title}
                      </h3>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">{course.title_en}</p>
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {course.description}
                    </p>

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
                    onClick={() => { setSelectedCourse(course); setEnrolledSuccess(false); }}
                    className="w-full py-2.5 bg-[#0a2540] hover:bg-[#133863] text-white text-xs font-bold rounded-xl transition-all shadow-xs"
                  >
                    تفاصيل المنهج والتسجيل
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl animate-in fade-in border border-slate-200 text-right">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
              <div>
                <span className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200">
                  {selectedCourse.code}
                </span>
                <h3 className="text-lg font-bold text-[#0a2540] mt-1 font-cairo">{selectedCourse.title}</h3>
              </div>
              <button
                onClick={() => setSelectedCourse(null)}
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
                <h4 className="text-lg font-bold text-[#0a2540] font-cairo">تم حجز مقعدك بنجاح!</h4>
                <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                  شكراً لك يا <strong>{applicantName || 'عزيزي المتدرب'}</strong>. تم تسجيل حجز مقعدك في دورة ({selectedCourse.title}). سيتواصل معك منسق وحدة التدريب عبر الهاتف والواتساب ({applicantPhone}) لتأكيد موعد بدء الدورة وجدول المحاضرات.
                </p>
                <button
                  onClick={() => setSelectedCourse(null)}
                  className="px-6 py-2.5 bg-[#0a2540] text-white text-xs font-bold rounded-xl mt-4"
                >
                  إغلاق النافذة
                </button>
              </div>
            ) : (
              <div className="space-y-6 text-xs">
                <div>
                  <h4 className="font-bold text-slate-700 mb-2">الوصف العام للدورة:</h4>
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

                {/* Quick Registration Form */}
                <form onSubmit={handleEnrollSubmit} className="space-y-3 pt-2 border-t border-slate-200">
                  <h4 className="font-bold text-slate-700">بيانات الحجز السريع:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="الاسم بالكامل"
                      className="px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-xs focus:bg-white focus:border-[#0a2540]"
                    />
                    <input
                      type="tel"
                      required
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="رقم الهاتف والواتساب (010...)"
                      className="px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-xs font-mono focus:bg-white focus:border-[#0a2540]"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCourse(null)}
                      className="px-4 py-2 text-slate-500 hover:text-slate-800 font-bold"
                    >
                      إلغاء
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-gradient-to-r from-[#d4af37] to-[#b8941e] text-white font-bold rounded-xl shadow-xs hover:brightness-105"
                    >
                      تأكيد حجز المقعد الآن
                    </button>
                  </div>
                </form>

              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

