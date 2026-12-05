import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Search, 
  CheckCircle2, 
  XCircle, 
  Printer, 
  ArrowRight, 
  Building2, 
  QrCode, 
  FileCheck, 
  Calendar, 
  AlertTriangle,
  Lock,
  ExternalLink,
  Sparkles
} from 'lucide-react';

export default function VerifyDocumentPage({ onBackToHome }) {
  const [queryCode, setQueryCode] = useState('HTI-BNS-VERIFY-202410101');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    // Run initial verification on load
    handleVerify('HTI-BNS-VERIFY-202410101');
  }, []);

  const handleVerify = async (codeToVerify) => {
    const code = (codeToVerify || queryCode).trim();
    if (!code) return;

    setLoading(true);
    setErrorMsg('');
    setResult(null);

    try {
      const res = await fetch(`/api/v1/verify/${encodeURIComponent(code)}`);
      const data = await res.json();
      if (data.success && data.valid) {
        setResult(data);
      } else {
        setErrorMsg(data.message || 'لم يتم العثور على وثيقة مطابقة بهذا الكود في السجلات المركزية للمعهد.');
      }
    } catch (err) {
      setErrorMsg('تعذر الاتصال بخادم التحقق المركزي. يرجى المحاولة ثانية.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100/70 pb-24 font-cairo">
      
      {/* 1. Top Header */}
      <div className="bg-[#0a2540] text-white pt-10 pb-16 px-4 sm:px-8 border-b-4 border-[#d4af37] shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md p-2 border border-white/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-8 h-8 text-[#d4af37]" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="text-xs font-bold bg-[#d4af37] text-slate-950 px-3 py-0.5 rounded-full shadow-xs">
                  بوابة التحقق الرقمي من صحة الوثائق والشهادات (Document Verification)
                </span>
                <span className="text-xs text-slate-300 font-medium hidden sm:inline">
                  • السجلات المركزية للمعهد التكنولوجي العالي ببني سويف
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">
                التحقق الفوري من إفادات القيد والشهادات الرسمية
              </h1>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                خدمة عامة مخصصة لإدارات التجنيد والتعبئة، الجامعات، والجهات الحكومية والخاصة للتحقق من مصداقية الوثائق الصادرة من المعهد التكنولوجي العالي ببني سويف عبر كود التحقق الرقمي أو باركود الـ QR.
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

      {/* 2. Main Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-8 -mt-8">
        
        {/* Verification Search Bar Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md mb-8">
          <h3 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
            <Search className="w-5 h-5 text-blue-600" />
            <span>أدخل كود التحقق الرقمي المطبوع على الوثيقة أو كود القيد:</span>
          </h3>

          <form 
            onSubmit={(e) => { e.preventDefault(); handleVerify(); }}
            className="flex flex-col sm:flex-row gap-3 mt-4"
          >
            <div className="relative flex-1">
              <QrCode className="w-5 h-5 text-slate-400 absolute right-3.5 top-3.5" />
              <input
                type="text"
                required
                value={queryCode}
                onChange={(e) => setQueryCode(e.target.value)}
                placeholder="مثال: HTI-BNS-VERIFY-202410101 أو 202410101"
                className="w-full pr-11 pl-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm font-mono font-bold text-slate-800 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0a2540]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-[#0a2540] hover:bg-[#133863] text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
            >
              <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
              <span>{loading ? 'جاري الفحص بالسجلات...' : 'التحقق من صحة الوثيقة'}</span>
            </button>
          </form>

          {/* Quick Test Buttons */}
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2 flex-wrap text-xs">
            <span className="text-slate-500 font-bold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>أكواد نموذجية للتجربة:</span>
            </span>
            <button
              onClick={() => { setQueryCode('HTI-BNS-VERIFY-202410101'); handleVerify('HTI-BNS-VERIFY-202410101'); }}
              className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-mono text-[11px]"
            >
              HTI-BNS-VERIFY-202410101 (استمارة 2 جند)
            </button>
            <button
              onClick={() => { setQueryCode('HTI-BNS-VERIFY-202410102'); handleVerify('HTI-BNS-VERIFY-202410102'); }}
              className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-mono text-[11px]"
            >
              HTI-BNS-VERIFY-202410102 (بيان درجات)
            </button>
          </div>
        </div>

        {/* Verification Result Card */}
        {result && result.document && (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-emerald-500 shadow-xl animate-in zoom-in-95 space-y-6">
            
            {/* Status Header Badge */}
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
                <div>
                  <h3 className="font-black text-sm text-emerald-950">
                    وثيقة رسمية معتمدة ومطابقة للسجلات المركزية
                  </h3>
                  <p className="text-xs text-emerald-800 mt-0.5">
                    البيانات مسجلة وموثقة رسمياً تحت إشراف وزارة التعليم العالي والبحث العلمي
                  </p>
                </div>
              </div>

              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>طباعة إفادة التحقق</span>
              </button>
            </div>

            {/* Official Academic Certificate Format */}
            <div className="border-4 border-double border-slate-800 p-8 rounded-2xl bg-[#fdfdfc] text-slate-900 text-xs">
              
              {/* Header */}
              <div className="flex items-start justify-between border-b-2 border-slate-800 pb-4 mb-6 text-center">
                <div className="text-right text-xs space-y-0.5">
                  <p className="font-bold">جمهورية مصر العربية</p>
                  <p className="font-bold">وزارة التعليم العالي والبحث العلمي</p>
                  <p className="font-bold">المجلس الأعلى للجامعات</p>
                  <p className="font-bold text-[#0a2540]">المعهد التكنولوجي العالي ببني سويف</p>
                </div>

                <div className="w-14 h-14 flex items-center justify-center">
                  <img 
                    src="/assets/images/logo.png" 
                    alt="Logo" 
                    className="max-h-full max-w-full object-contain"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </div>

                <div className="text-left font-mono text-xs space-y-0.5">
                  <p>كود التحقق: {result.document.verification_code}</p>
                  <p>تاريخ الاعتماد: {result.document.issue_date}</p>
                  <p className="text-emerald-700 font-bold">الحالة: {result.document.status}</p>
                </div>
              </div>

              {/* Title */}
              <div className="text-center my-6">
                <h2 className="text-lg font-black text-[#0a2540] underline decoration-[#d4af37] underline-offset-8">
                  {result.document.doc_type}
                </h2>
              </div>

              {/* Student Verified Record Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-200/80 my-6 text-xs leading-relaxed">
                <div>
                  <span className="text-slate-500 block">اسم الطالب بالكامل:</span>
                  <strong className="text-slate-900 text-sm font-bold">{result.document.student_name}</strong>
                </div>

                <div>
                  <span className="text-slate-500 block">كود القيد الأكاديمي:</span>
                  <strong className="font-mono text-blue-900 text-sm font-bold">{result.document.student_code}</strong>
                </div>

                <div>
                  <span className="text-slate-500 block">الرقم القومي:</span>
                  <strong className="font-mono text-slate-800">{result.document.national_id || '30305142201934'}</strong>
                </div>

                <div>
                  <span className="text-slate-500 block">التخصص والقسم الأكاديمي:</span>
                  <strong className="text-slate-900">{result.document.department_name}</strong>
                </div>

                <div>
                  <span className="text-slate-500 block">الفرقة الأكاديمية:</span>
                  <strong className="text-slate-900">{result.document.academic_year}</strong>
                </div>

                <div>
                  <span className="text-slate-500 block">الدرجة الممنوحة:</span>
                  <strong className="text-slate-900">البكالوريوس التكنولوجي في التخصص</strong>
                </div>
              </div>

              {/* Seal & Signatures */}
              <div className="grid grid-cols-3 gap-4 pt-6 mt-4 border-t border-slate-300 text-center text-xs">
                <div>
                  <p className="font-bold mb-6">مسؤول السجلات والكنترول</p>
                  <p className="text-slate-500 font-serif">عزت فاروق منصور</p>
                </div>

                {/* Eagle & Institute Seal */}
                <div className="flex flex-col items-center justify-center">
                  <div className="w-20 h-20 rounded-full border-2 border-dashed border-rose-700 text-rose-700 flex flex-col items-center justify-center text-[8px] font-bold rotate-[-8deg]">
                    <span>وزارة التعليم العالي</span>
                    <span className="text-[7px] my-0.5">خاتم شعار المعهد</span>
                    <span className="text-[6px]">HTI BNS • 1964</span>
                  </div>
                  <span className="text-[9px] text-rose-700 font-bold mt-1">خاتم رسمي معتمد</span>
                </div>

                <div>
                  <p className="font-bold mb-6">عميد المعهد</p>
                  <p className="text-slate-500 font-serif">{result.document.dean_name}</p>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* Error / Not Found Message */}
        {errorMsg && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-rose-400 shadow-lg animate-in shake">
            <div className="flex items-start gap-4">
              <XCircle className="w-8 h-8 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-black text-base text-rose-950 mb-1">
                  تنبيه: تعذر التحقق من الوثيقة
                </h3>
                <p className="text-xs text-rose-800 leading-relaxed mb-4">
                  {errorMsg}
                </p>
                <div className="p-3 bg-rose-50 rounded-xl text-xs text-rose-900 border border-rose-200">
                  يرجى التأكد من كتابة الكود بشكل صحيح بدون مسافات، أو مراجعة إدارة شؤون الطلاب بالمعهد التكنولوجي العالي ببني سويف.
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}

