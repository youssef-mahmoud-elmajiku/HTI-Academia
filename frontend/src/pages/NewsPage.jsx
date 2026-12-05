import React, { useState } from 'react';
import { 
  Calendar, 
  Eye, 
  Search, 
  Tag, 
  X, 
  Share2, 
  ArrowLeft, 
  ChevronRight,
  BookOpen,
  Newspaper
} from 'lucide-react';

export default function NewsPage({ onBackToHome }) {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [searchTerm, setSearchTerm] = useState('');

  const articles = [
    {
      id: 1,
      title: 'سوق العمل مش مستنيك بعد التخرج… إحنا بنجهزك له من أول يوم 🎯',
      category: 'أخبار المعهد',
      date: '10 نوفمبر 2024',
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
      date: '2 نوفمبر 2024',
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
      date: '24 أكتوبر 2024',
      views: 980,
      image: '/assets/news/news3.jpg',
      summary: 'وحدة الابتكار والبحث العلمي تعلن فتح باب التقدم لمشروعات الطلاب الابتكارية بجوائز ودعم براءات الاختراع.',
      content: `أعلنت وحدة الابتكار والبحث العلمي بالمعهد التكنولوجي العالي ببني سويف عن إطلاق الموسم الجديد من مسابقة "انطلاقة"، بهدف دعم الابتكار وتمكين الشباب من تحويل أفكارهم إلى مشروعات حقيقية تخدم المجتمع وتدعم التنمية المستدامة.

تتضمن المسابقة هذا العام مسارات متخصصة في الذكاء الاصطناعي، إنترنت الأشياء والتحكم الآلي، وتوليد الطاقة المتجددة، بإشراف نخبة من أساتذة المعهد ورجال الصناعة.`
    },
    {
      id: 4,
      title: 'ندوة تعريفية حول متطلبات القيد بنقابة التكنولوجيين وتصريح مزاولة المهنة',
      category: 'ندوات وفعاليات',
      date: '15 أكتوبر 2024',
      views: 1120,
      image: '/assets/images/about_img.jpeg',
      summary: 'استضاف المعهد ممثلي مجلس نقابة التكنولوجيين للتعريف بمزايا العضوية المهنية وفرص العمل للخريجين.',
      content: `في إطار حرص إدارة المعهد على مستقبل خريجيه، نظمت وكالة شؤون التعليم والطلاب ندوة موسعة بحضور ممثلي نقابة التكنولوجيين لشرح إجراءات استخراج كارنيه النقابة وتصريح مزاولة المهنة فور اعتماد شهادة البكالوريوس التكنولوجي.`
    }
  ];

  const categories = ['الكل', 'أخبار المعهد', 'التخرج والتوظيف', 'ابتكار ومسابقات', 'ندوات وفعاليات'];

  const filtered = articles.filter(a => {
    const matchesCat = activeCategory === 'الكل' || a.category === activeCategory;
    const matchesSearch = a.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          a.summary.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      
      {/* Header */}
      <div className="bg-gradient-to-b from-[#0a2540] to-[#0d284c] text-white pt-10 pb-16 px-4 sm:px-8 border-b-2 border-[#d4af37]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-amber-300 font-bold mb-3">
            <button onClick={onBackToHome} className="hover:underline text-slate-300">الرئيسية</button>
            <span className="text-slate-400">/</span>
            <span>المركز الإعلامي والأخبار</span>
          </div>

          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-amber-300 bg-white/10 px-3 py-1 rounded-full border border-amber-300/40 inline-block">
              المركز الصحفي والفعاليات الرسمية
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-cairo">
              أخبار وفعاليات المعهد التكنولوجي العالي
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              تغطية شاملة لكافة الأنشطة الأكاديمية، حفلات التخرج، الاتفاقيات الصناعية، والندوات والفعاليات داخل وخارج الحرم الجامعي.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-10 space-y-10">
        
        {/* Filter and Search Bar */}
        <div className="academic-card p-4 bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                  activeCategory === c
                    ? 'bg-[#0a2540] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="بحث في الأخبار..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-[#0a2540]"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="academic-card overflow-hidden bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="aspect-16/10 relative overflow-hidden bg-slate-100 border-b border-slate-200">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-[#0a2540] text-[10px] font-bold px-2.5 py-1 rounded-full border border-slate-200 shadow-xs">
                    {item.category}
                  </div>
                </div>

                <div className="p-5 space-y-3 text-right">
                  <div className="flex items-center gap-3 text-xs text-slate-400 font-medium">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.date}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" />
                      <span>{item.views} قراءة</span>
                    </span>
                  </div>

                  <h3 className="font-bold text-[#0a2540] text-sm leading-snug line-clamp-2 font-cairo">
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
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl animate-in fade-in border border-slate-200 text-right">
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

            <div className="text-xs sm:text-sm text-slate-700 leading-relaxed space-y-4 whitespace-pre-line font-medium">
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

    </div>
  );
}

