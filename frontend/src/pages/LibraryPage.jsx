import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Search, 
  Download, 
  FileText, 
  GraduationCap, 
  Award, 
  BookMarked, 
  Filter, 
  ArrowRight, 
  ExternalLink, 
  Sparkles, 
  Layers, 
  CheckCircle2,
  Clock,
  Eye,
  Building2,
  ChevronLeft
} from 'lucide-react';

export default function LibraryPage({ onBackToHome, onOpenAuth }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDept, setSelectedDept] = useState('all');
  const [previewBook, setPreviewBook] = useState(null);
  const [downloadSuccessToast, setDownloadSuccessToast] = useState('');

  useEffect(() => {
    fetchLibraryBooks();
  }, [selectedCategory, selectedDept]);

  const fetchLibraryBooks = async () => {
    setLoading(true);
    try {
      let url = '/api/v1/library/books?';
      if (selectedCategory !== 'all') url += `category=${encodeURIComponent(selectedCategory)}&`;
      if (selectedDept !== 'all') url += `department=${encodeURIComponent(selectedDept)}&`;
      
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) {
        setBooks(data.books || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (book) => {
    try {
      await fetch(`/api/v1/library/books/${book.id}`);
      setBooks(books.map(b => b.id === book.id ? { ...b, downloads_count: b.downloads_count + 1 } : b));
      setDownloadSuccessToast(`جاري تنزيل: ${book.title}`);
      setTimeout(() => setDownloadSuccessToast(''), 3500);
    } catch (e) {
      console.error(e);
    }
  };

  const filteredBooks = books.filter(b => 
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.summary?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100/70 pb-24 font-cairo">
      
      {/* Toast */}
      {downloadSuccessToast && (
        <div className="fixed bottom-6 left-6 z-50 bg-[#0a2540] text-white px-5 py-3 rounded-2xl shadow-2xl border border-[#d4af37] text-xs font-bold flex items-center gap-2 animate-in slide-in-from-bottom">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{downloadSuccessToast}</span>
        </div>
      )}

      {/* 1. Header Hero */}
      <div className="bg-[#0a2540] text-white pt-10 pb-16 px-4 sm:px-8 border-b-4 border-[#d4af37] shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md p-2 border border-white/20 flex items-center justify-center shrink-0">
              <BookOpen className="w-8 h-8 text-[#d4af37]" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="text-xs font-bold bg-[#d4af37] text-slate-950 px-3 py-0.5 rounded-full shadow-xs">
                  المكتبة المركزية والمستودع الرقمي (HTI Digital Library)
                </span>
                <span className="text-xs text-slate-300 font-medium hidden sm:inline">
                  • المقررات، المذكرات، رسائل التخرج، والأبحاث
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">
                المكتبة الأكاديمية والمراجع التكنولوجية
              </h1>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                المستودع العلمي الرقمي المعتمد لطلاب وأعضاء هيئة التدريس بالمعهد التكنولوجي العالي ببني سويف، يتيح الوصول الحر للمراجع العلمية، رسائل التخرج، ومذكرات المعامل.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onBackToHome}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl border border-white/15 transition-all shadow-xs"
            >
              <span>العودة للرئيسية</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 -mt-8">
        
        {/* KPI Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-500">إجمالي المراجع والكتب:</span>
            <div className="text-2xl font-black font-mono text-[#0a2540] mt-1">1,840 مرجع</div>
            <span className="text-[10px] text-emerald-600 font-bold">محدثة للفصل الدراسي الحالي</span>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-500">أرشيف مشروعات التخرج:</span>
            <div className="text-2xl font-black font-mono text-purple-700 mt-1">215 رسالة</div>
            <span className="text-[10px] text-purple-600 font-bold">للأعوام من 2021 إلى 2026</span>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-500">أبحاث أعضاء التدريس:</span>
            <div className="text-2xl font-black font-mono text-blue-700 mt-1">68 بحثاً</div>
            <span className="text-[10px] text-blue-600 font-bold">منشورة بمجلات IEEE وElsevier</span>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-500">عمليات التحميل النشطة:</span>
            <div className="text-2xl font-black font-mono text-emerald-700 mt-1">14,250 تنزيل</div>
            <span className="text-[10px] text-slate-400">وصول مجاني لجميع الطلاب</span>
          </div>
        </div>

        {/* Search & Category Filter Ribbon */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث بعنوان الكتاب، اسم الأستاذ، الموضوع، أو كود المقرر..."
                className="w-full pr-10 pl-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0a2540]"
              />
            </div>

            <div className="w-full sm:w-64">
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-hidden"
              >
                <option value="all">جميع التخصصات الأكاديمية</option>
                <option value="الحاسبات">نظم وشبكات الحاسبات</option>
                <option value="الميكاترونكس">الميكاترونكس والأتمتة الصناعية</option>
                <option value="الطاقة">طاقة جديدة ومتجددة</option>
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-slate-100 no-scrollbar">
            {[
              { id: 'all', label: 'جميع المصادر' },
              { id: 'مقررات دراسية', label: 'المقررات والكتب المعتمدة' },
              { id: 'مذكرات', label: 'مذكرات وتطبيقات المعامل' },
              { id: 'رسائل تخرج', label: 'أرشيف مشروعات التخرج السابقة' },
              { id: 'أبحاث علمية', label: 'الأبحاث المنشورة لأعضاء التدريس' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#0a2540] text-white shadow-xs'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/80'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book) => (
            <div 
              key={book.id}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200">
                    {book.category}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-slate-400">
                    {book.file_size}
                  </span>
                </div>

                <h3 className="font-black text-base text-slate-900 mb-1 leading-snug line-clamp-2">
                  {book.title}
                </h3>
                <p className="text-xs font-bold text-blue-900 mb-3">
                  المؤلف: {book.author}
                </p>

                <p className="text-xs text-slate-600 line-clamp-3 mb-4 leading-relaxed bg-slate-50 p-3 rounded-2xl border border-slate-200/80">
                  {book.summary}
                </p>

                <div className="space-y-1.5 text-xs text-slate-500 mb-4">
                  <div className="flex justify-between">
                    <span>القسم الأكاديمي:</span>
                    <strong className="text-slate-800">{book.department_name}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>المستوى:</span>
                    <strong className="text-slate-800">{book.academic_year || 'عام لجميع الفرق'}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>مرات التحميل:</span>
                    <strong className="text-emerald-700 font-mono">{book.downloads_count} تنزيل</strong>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => setPreviewBook(book)}
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>معاينة الفهرس</span>
                </button>

                <button
                  onClick={() => handleDownload(book)}
                  className="flex-1 py-2 bg-[#0a2540] hover:bg-[#133863] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>تحميل PDF</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Preview Modal */}
      {previewBook && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
              <span className="text-xs font-bold text-blue-900 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                تفاصيل المرجع الأكاديمي
              </span>
              <button onClick={() => setPreviewBook(null)} className="text-slate-400 hover:text-slate-600 font-bold text-lg">×</button>
            </div>

            <h3 className="text-lg font-black text-slate-900 mb-2 leading-snug">
              {previewBook.title}
            </h3>
            <p className="text-xs font-bold text-slate-600 mb-4">
              إعداد: {previewBook.author} • {previewBook.department_name}
            </p>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-700 leading-relaxed space-y-3 mb-6">
              <p><strong>الموجز العلمي:</strong> {previewBook.summary}</p>
              <div className="pt-2 border-t border-slate-200 flex justify-between text-[11px] text-slate-500 font-mono">
                <span>الحجم: {previewBook.file_size}</span>
                <span>التحميلات: {previewBook.downloads_count}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => { handleDownload(previewBook); setPreviewBook(null); }}
                className="w-full py-3 bg-[#0a2540] hover:bg-[#133863] text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 text-[#d4af37]" />
                <span>بدء تحميل النسخة المعتمدة كاملة (PDF)</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

