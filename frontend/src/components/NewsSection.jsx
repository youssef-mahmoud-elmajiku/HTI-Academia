import React, { useState } from 'react';
import { 
  Calendar, 
  Eye, 
  ArrowLeft, 
  Tag, 
  X, 
  Share2, 
  ArrowUpRight,
  BookOpen
} from 'lucide-react';

export default function NewsSection() {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [activeCategory, setActiveCategory] = useState('الكل');

  const articles = [
    {
      id: 1,
      title: 'سوق العمل مش مستنيك بعد التخرج… إحنا بنجهزك له من أول يوم 🎯',
      category: 'أخبار المعهد',
      date: 'منذ 3 أيام',
      views: 1420,
      image: '/assets/news/news1.jpg',
      summary: 'برامج تدريبية متطورة وشراكات مع كبرى الشركات التكنولوجية لتأهيل طلاب المعهد التكنولوجي العالي لسوق العمل.',
      content: `يعد المعهد التكنولوجي العالي في محافظة بني سويف، من المعاهد العليا الخاصة المعتمدة من وزارة التعليم العالي والبحث العلمي والمجلس الأعلى للجامعات، إذ يضم 4 تخصصات متنوعة وحيوية.

نؤمن بأن التعليم التكنولوجي الحقيقي لا يقتصر على قاعات المحاضرات، بل يقوم على 60% تطبيق عملي في أحدث المعامل والمختبرات المجهزة بالكامل، مع دورات تدريبية مستمرة في تطوير البرمجيات والشبكات والميكاترونكس والطاقة المتجددة، وتدريب صيفي إلزامي بالتعاون مع كبرى الشركات والمصانع التكنولوجية.`
    },
    {
      id: 2,
      title: '🎓✨ من أجمل لحظات التخرج… دفعة الدكتور رجاء عبد الفتاح!',
      category: 'التخرج والتوظيف',
      date: 'منذ أسبوع',
      views: 2850,
      image: '/assets/news/news2.jpg',
      summary: 'احتفالية كبرى بتخريج دفعة جديدة من حملة البكالوريوس التكنولوجي وتكريم أوائل الخريجين.',
      content: `شهد الحرم الجامعي للمعهد التكنولوجي العالي ببني سويف احتفالية بهيجة بتخريج دفعة الدكتور رجاء عبد الفتاح عبدالرحيم، وسط أجواء من الفخر والاعتزاز بنجاح طلابنا وتأهلهم رسمياً للانضمام إلى نقابة التكنولوجيين وسوق العمل.

شهد الحفل حضور قيادات التعليم العالي والمجلس الأعلى للجامعات ونخبة من ممثلي كبرى المؤسسات الصناعية الذين قدموا عروض عمل مباشرة وتدريب متقدم للمتفوقين.`
    },
    {
      id: 3,
      title: '🏆 انطلاق الموسم الجديد من مسابقة "انطلاقة" لدعم الابتكار والبحث العلمي',
      category: 'ابتكار ومسابقات',
      date: 'منذ أسبوعين',
      views: 980,
      image: '/assets/news/news3.jpg',
      summary: 'وحدة الابتكار والبحث العلمي تعلن فتح باب التقدم لمشروعات الطلاب الابتكارية بجوائز ودعم براءات الاختراع.',
      content: `أعلنت وحدة الابتكار والبحث العلمي بالمعهد التكنولوجي العالي ببني سويف عن إطلاق الموسم الجديد من مسابقة "انطلاقة"، بهدف دعم الابتكار وتمكين الشباب من تحويل أفكارهم إلى مشروعات حقيقية تخدم المجتمع وتدعم التنمية المستدامة.

تتضمن المسابقة هذا العام مسارات متخصصة في الذكاء الاصطناعي، إنترنت الأشياء والتحكم الآلي، وتوليد الطاقة المتجددة، بإشراف نخبة من أساتذة المعهد ورجال الصناعة.`
    }
  ];

  const categories = ['الكل', 'أخبار المعهد', 'التخرج والتوظيف', 'ابتكار ومسابقات'];

  const filtered = activeCategory === 'الكل'
    ? articles
    : articles.filter(a => a.category === activeCategory);

  return (
    <section id="news" className="py-20 bg-white text-slate-800 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]" />
              <span className="text-xs font-bold text-[#b45309] tracking-wide uppercase">
                المركز الإعلامي والصحفي
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0a2540] tracking-tight font-cairo">
              أخبار وفعاليات المعهد
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap border ${
                  activeCategory === c
                    ? 'bg-[#0a2540] text-white border-[#0a2540] shadow-xs'
                    : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="academic-card overflow-hidden flex flex-col justify-between group bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all"
            >
              <div>
                <div className="aspect-16/10 relative overflow-hidden bg-slate-100 border-b border-slate-200">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-[#0a2540] text-[10px] font-bold px-2.5 py-1 rounded-full border border-slate-200 shadow-xs">
                    {item.category}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.date}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" />
                      <span>{item.views} مشاهدة</span>
                    </span>
                  </div>

                  <h3 className="font-bold text-[#0a2540] text-sm group-hover:text-blue-900 transition-colors line-clamp-2 leading-snug font-cairo">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-slate-100 mt-2">
                <button
                  onClick={() => setSelectedArticle(item)}
                  className="w-full py-2.5 mt-3 bg-slate-50 hover:bg-[#0a2540] hover:text-white text-slate-700 text-xs font-bold rounded-xl transition-all border border-slate-200 flex items-center justify-center gap-1.5"
                >
                  <span>قراءة الخبر كاملاً</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl animate-in fade-in zoom-in-95 border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
              <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                {selectedArticle.category}
              </span>
              <button
                onClick={() => setSelectedArticle(null)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden mb-6 aspect-16/9 bg-slate-100 border border-slate-200">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="text-xl font-bold text-[#0a2540] mb-3 leading-relaxed font-cairo">
              {selectedArticle.title}
            </h3>

            <div className="flex items-center gap-4 text-xs text-slate-500 pb-4 mb-4 border-b border-slate-200">
              <span>{selectedArticle.date}</span>
              <span>•</span>
              <span>{selectedArticle.views} قراءة</span>
            </div>

            <div className="text-xs sm:text-sm text-slate-700 leading-relaxed space-y-4 whitespace-pre-line">
              {selectedArticle.content}
            </div>

            <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-end">
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-6 py-2.5 bg-[#0a2540] text-white text-xs font-bold rounded-xl hover:bg-[#133863]"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
