import React, { useState } from 'react';
import { 
  Calculator, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  Printer, 
  GraduationCap, 
  Sparkles, 
  ChevronRight, 
  ShieldCheck, 
  ArrowLeft,
  Calendar,
  Building2
} from 'lucide-react';
import { api } from '../services/api';

export default function AdmissionCalculator({ preselectedDeptId }) {
  const [step, setStep] = useState('calc'); // 'calc', 'form', 'receipt'
  
  // Calculator state
  const [qualification, setQualification] = useState('ثانوية عامة - علمي رياضة');
  const [percentage, setPercentage] = useState(72);
  const [isCalculated, setIsCalculated] = useState(true);

  // Form state
  const [formData, setFormData] = useState({
    full_name: '',
    national_id: '',
    phone: '',
    parent_phone: '',
    email: '',
    qualification: 'ثانوية عامة - علمي رياضة',
    total_score: 295,
    percentage: 72,
    first_choice_dept_id: preselectedDeptId || 1,
    second_choice_dept_id: 2,
    address: '',
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receiptData, setReceiptData] = useState(null);

  const departments = [
    { id: 1, name: 'نظم وشبكات الحاسبات - تخصص برمجة', min: 60, code: 'CS-PROG' },
    { id: 2, name: 'نظم وشبكات الحاسبات - تخصص شبكات', min: 58, code: 'CS-NET' },
    { id: 3, name: 'طاقة جديدة ومتجددة «شمسية ورياح»', min: 55, code: 'ENG-RENEW' },
    { id: 4, name: 'الميكاترونكس والأتمتة الصناعية', min: 62, code: 'ENG-MECH' },
  ];

  const handleCalcSubmit = (e) => {
    e.preventDefault();
    setIsCalculated(true);
    setFormData(prev => ({
      ...prev,
      percentage: Number(percentage),
      qualification: qualification,
      total_score: (Number(percentage) * 4.1).toFixed(1),
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await api.submitAdmission({
        ...formData,
        percentage: Number(formData.percentage),
        total_score: Number(formData.total_score),
        first_choice_dept_id: Number(formData.first_choice_dept_id),
        second_choice_dept_id: Number(formData.second_choice_dept_id),
      });

      if (res.success) {
        setReceiptData(res);
        setStep('receipt');
      } else {
        setErrorMsg(res.message || 'حدث خطأ أثناء إرسال الطلب. يرجى مراجعة البيانات.');
      }
    } catch (err) {
      setErrorMsg('تعذر الاتصال بالخادم. يرجى التأكد من تشغيل السيرفر والمحاولة ثانية.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="admission" className="py-20 bg-white text-slate-800 border-b border-slate-200 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]" />
            <span className="text-xs font-bold text-[#b45309] tracking-wide uppercase">
              القبول والتنسيق للعام الأكاديمي 2024 / 2025
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0a2540] tracking-tight font-cairo">
            حاسبة القبول والتنسيق واستمارة الالتحاق
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed font-medium">
            احسب نسبة قبولك المبدئي في الأقسام الهندسية والتكنولوجية وقدم طلب التحاقك الرسمي لدفعة 2024 / 2025.
          </p>
        </div>

        {/* The Instrument Container */}
        <div className="academic-card p-6 sm:p-10 border border-slate-200 shadow-lg bg-white">
          
          {/* Steps Indicator */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-8 text-xs font-bold">
            <span className={`px-4 py-2 rounded-xl transition-all ${
              step === 'calc' 
                ? 'bg-[#0a2540] text-white shadow-xs' 
                : 'bg-slate-100 text-slate-600 border border-slate-200'
            }`}>
              1. حاسبة التنسيق
            </span>
            <span className="text-slate-400">←</span>
            <span className={`px-4 py-2 rounded-xl transition-all ${
              step === 'form' 
                ? 'bg-[#0a2540] text-white shadow-xs' 
                : 'bg-slate-100 text-slate-600 border border-slate-200'
            }`}>
              2. استمارة التقديم
            </span>
            <span className="text-slate-400">←</span>
            <span className={`px-4 py-2 rounded-xl transition-all ${
              step === 'receipt' 
                ? 'bg-[#c59b27] text-white shadow-xs' 
                : 'bg-slate-100 text-slate-600 border border-slate-200'
            }`}>
              3. إيصال القبول المعتمد
            </span>
          </div>

          {/* STEP 1: CALCULATOR */}
          {step === 'calc' && (
            <div className="space-y-8">
              <form onSubmit={handleCalcSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-6">
                  <label className="block text-xs font-bold text-slate-700 mb-2">المؤهل الدراسي الحاصل عليه:</label>
                  <select
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-[#0a2540] focus:bg-white"
                  >
                    <option value="ثانوية عامة - علمي رياضة">الثانوية العامة (علمي رياضة)</option>
                    <option value="ثانوية أزهرية - علمي">الثانوية الأزهرية (الشعبة العلمية)</option>
                    <option value="دبلوم فني صناعي 3 سنوات">دبلوم المدارس الثانوية الصناعية (3 سنوات)</option>
                    <option value="دبلوم فني صناعي 5 سنوات">دبلوم المدارس الفنية المتقدمة (5 سنوات)</option>
                    <option value="معهد فني صناعي">خريجو المعاهد الفنية الصناعية والتكنولوجية</option>
                    <option value="تحويل من كلية / معهد مناظر">تحويل من جامعة أو معهد عالي مناظر</option>
                  </select>
                </div>

                <div className="md:col-span-4">
                  <label className="block text-xs font-bold text-slate-700 mb-2">النسبة المئوية للمجموع (%):</label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      min="50"
                      max="100"
                      value={percentage}
                      onChange={(e) => setPercentage(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-mono font-bold text-[#0a2540] focus:outline-hidden focus:border-[#0a2540] focus:bg-white"
                      required
                    />
                    <span className="absolute left-3 top-3.5 text-xs text-slate-400 font-mono font-bold">%</span>
                  </div>
                </div>

                <div className="md:col-span-2 flex items-end">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#0a2540] hover:bg-[#133863] text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
                  >
                    <Calculator className="w-4 h-4 text-amber-300" />
                    <span>فحص القبول</span>
                  </button>
                </div>
              </form>

              {/* Department Eligibility Cards */}
              <div className="space-y-4">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wide block">
                  نتيجة فحص القبول في التخصصات الأربعة بمجموع ({percentage}%):
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {departments.map((dept) => {
                    const isEligible = Number(percentage) >= dept.min;
                    return (
                      <div
                        key={dept.id}
                        className={`p-4 rounded-xl border transition-all ${
                          isEligible 
                            ? 'bg-emerald-50/70 border-emerald-300 text-emerald-900' 
                            : 'bg-amber-50/60 border-amber-300 text-amber-900'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-bold text-xs sm:text-sm text-[#0a2540]">{dept.name}</span>
                          {isEligible ? (
                            <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md border border-emerald-300 flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                              مؤهل للقبول الفوري
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md border border-amber-300 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3 text-amber-700" />
                              الحد الأدنى التقريبي {dept.min}%
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500">
                          كود التخصص: {dept.code} • الحد الأدنى المبدئي: {dept.min}%
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="text-center pt-4">
                  <button
                    onClick={() => setStep('form')}
                    className="px-8 py-3.5 bg-gradient-to-r from-[#d4af37] via-[#c59b27] to-[#b8941e] hover:brightness-105 text-white font-bold text-xs sm:text-sm rounded-xl shadow-[0_4px_16px_rgba(212,175,55,0.3)] transition-all hover:scale-102 active:scale-95"
                  >
                    متابعة ملء استمارة التقديم الإلكتروني الرسمية ←
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: FORM */}
          {step === 'form' && (
            <form onSubmit={handleFormSubmit} className="space-y-5 text-xs">
              {errorMsg && (
                <div className="p-4 bg-rose-50 border border-rose-300 text-rose-800 rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">الاسم رباعي (كما بالرقم القومي): *</label>
                  <input
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    placeholder="اسم الطالب كاملاً"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm focus:border-[#0a2540] focus:bg-white focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">الرقم القومي (14 رقم): *</label>
                  <input
                    type="text"
                    required
                    maxLength={14}
                    minLength={14}
                    value={formData.national_id}
                    onChange={(e) => setFormData({ ...formData, national_id: e.target.value })}
                    placeholder="الرقم القومي المكون من 14 رقماً"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm font-mono focus:border-[#0a2540] focus:bg-white focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">رقم هاتف الطالب (واتساب): *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="010..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm font-mono focus:border-[#0a2540] focus:bg-white focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">رقم هاتف ولي الأمر: *</label>
                  <input
                    type="tel"
                    required
                    value={formData.parent_phone}
                    onChange={(e) => setFormData({ ...formData, parent_phone: e.target.value })}
                    placeholder="012..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm font-mono focus:border-[#0a2540] focus:bg-white focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">الرغبة الأولى (القسم الأساسي): *</label>
                  <select
                    value={formData.first_choice_dept_id}
                    onChange={(e) => setFormData({ ...formData, first_choice_dept_id: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm focus:border-[#0a2540] focus:bg-white focus:outline-hidden font-semibold"
                  >
                    {departments.map((d) => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">الرغبة الثانية (القسم البديل):</label>
                  <select
                    value={formData.second_choice_dept_id}
                    onChange={(e) => setFormData({ ...formData, second_choice_dept_id: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm focus:border-[#0a2540] focus:bg-white focus:outline-hidden font-semibold"
                  >
                    {departments.map((d) => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 mb-1.5">العنوان بالتفصيل (المحافظة - المركز / المدينة): *</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="مثال: بني سويف - شارع عبد السلام عارف"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm focus:border-[#0a2540] focus:bg-white focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep('calc')}
                  className="px-4 py-2 text-slate-500 hover:text-[#0a2540] font-bold text-xs"
                >
                  ← العودة للحاسبة
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="px-7 py-3.5 bg-gradient-to-r from-[#d4af37] via-[#c59b27] to-[#b8941e] hover:brightness-105 text-white font-bold rounded-xl shadow-sm disabled:opacity-50 text-xs sm:text-sm active:scale-95"
                >
                  {loading ? 'جاري تسجيل الطلب...' : 'إرسال طلب الالتحاق واعتماد الرقم'}
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: RECEIPT */}
          {step === 'receipt' && receiptData && (
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-300 inline-block mb-2">
                  تم تسجيل الطلب واعتماد القبول المبدئي
                </span>
                <h3 className="text-2xl font-black text-[#0a2540] font-cairo">
                  استمارة قيد رقم: <span className="font-mono text-[#b45309]">{receiptData.application_no}</span>
                </h3>
              </div>

              <div className="max-w-md mx-auto p-5 rounded-xl bg-slate-50 border border-slate-200 text-right text-xs space-y-2.5">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500 font-medium">اسم الطالب:</span>
                  <span className="font-bold text-[#0a2540]">{receiptData.admission.full_name}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500 font-medium">الرغبة الأولى:</span>
                  <span className="font-bold text-[#b45309]">{receiptData.admission.first_choice?.name}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500 font-medium">المجموع:</span>
                  <span className="font-bold text-[#0a2540] font-mono">{receiptData.admission.percentage}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">المقر:</span>
                  <span className="font-bold text-slate-700">المعهد التكنولوجي العالي ببني سويف</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => window.print()}
                  className="px-6 py-2.5 bg-slate-100 border border-slate-300 text-[#0a2540] hover:bg-slate-200 font-bold rounded-xl text-xs flex items-center gap-2"
                >
                  <Printer className="w-4 h-4 text-slate-600" />
                  <span>طباعة إيصال القبول</span>
                </button>
                <button
                  onClick={() => setStep('calc')}
                  className="px-6 py-2.5 bg-[#0a2540] text-white hover:bg-[#133863] font-bold rounded-xl text-xs"
                >
                  تقديم طلب جديد
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
