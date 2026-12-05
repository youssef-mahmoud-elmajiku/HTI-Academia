import React, { useState } from 'react';
import { 
  FileText, 
  CheckCircle2, 
  HelpCircle, 
  DollarSign, 
  CreditCard, 
  Calendar, 
  Download, 
  Printer, 
  GraduationCap, 
  ShieldCheck, 
  AlertCircle,
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import AdmissionCalculator from '../components/AdmissionCalculator';

export default function AdmissionsPage({ onBackToHome }) {
  const [activeFaq, setActiveFaq] = useState(null);

  const requiredDocuments = [
    'أصل شهادة المؤهل الدراسي (الثانوية العامة / الأزهرية / الدبلوم الصناعي / المعهد) + 5 صور ضوئية منها.',
    'أصل شهادة الميلاد المميكنة الحديثة موضح بها الرقم القومي الثلاثي + 3 صور منها.',
    'عدد (6) صور شخصية حديثة مقاس 4×6 بخلفية بيضاء ومدون عليها اسم الطالب رباعياً.',
    'نموذج (2 جند) للطلاب الذكور (من مكتب التجنيد التابع له الطالب).',
    'البطاقة العسكرية (نموذج 6 جند أو 7 جند) لمواليد 2005 وما قبلها.',
    'صورة بطاقة الرقم القومي للطالب + صورة بطاقة الرقم القومي لولي الأمر.',
    'إيصال سداد رسوم ملف التقديم والمصروفات الدراسية المقررة.',
    'للطلاب المحولين: أصل بيان الدرجات والوصف التفصيلي للمقررات (محتوى علمي) معتمد للمقاصة.'
  ];

  const tuitionDetails = [
    {
      stage: 'المرحلة الأولى (الدبلوم التكنولوجي - السنتان الأولى والثانية)',
      total: '17,500 ج.م سنوياً',
      sem1: '9,500 ج.م',
      sem2: '8,000 ج.م',
      notes: 'شاملة الكتب والمقررات الإلكترونية واستخدام المعامل والورش وتأمين المختبرات.'
    },
    {
      stage: 'المرحلة الثانية (درجة البكالوريوس التكنولوجي - السنتان الثالثة والرابعة)',
      total: '19,500 ج.م سنوياً',
      sem1: '10,500 ج.م',
      sem2: '9,000 ج.م',
      notes: 'شاملة مشروعات التخرج، التدريب الصيفي الميداني الإلزامي، ومصاريف نقابة التكنولوجيين.'
    }
  ];

  const admissionSteps = [
    {
      num: '1',
      title: 'التسجيل الإلكتروني الأولي',
      desc: 'ملء استمارة التقديم عبر حاسبة التنسيق بالموقع الإلكتروني وتحديد الرغبات الأولى والثانية والحصول على كود القيد المؤقت.'
    },
    {
      num: '2',
      title: 'تجهيز أصول الملف والمستندات',
      desc: 'استيفاء جميع الأوراق المطلوبة (أصل المؤهل، شهادة الميلاد، الصور، والأوراق العسكرية للذكور).'
    },
    {
      num: '3',
      title: 'المقابلة بمقر المعهد في بني سويف',
      desc: 'التوجه إلى مقر المعهد التكنولوجي العالي ببني سويف لتقديم الملف، والكشف الطبي، واختبار القدرات التكنولوجية المبدئي.'
    },
    {
      num: '4',
      title: 'سداد المصروفات واستلام الكارنيه',
      desc: 'سداد القسط الأول بخزينة المعهد أو عبر البنك واستلام كارنيه الطالب الرسمي وتفعيل حساب بوابة الطالب الإلكترونية.'
    }
  ];

  const faqs = [
    {
      q: 'هل شهادة المعهد التكنولوجي العالي ببني سويف معتمدة من وزارة التعليم العالي؟',
      a: 'نعم، المعهد صادر بشأنه القرار الوزاري رقم 1964 لسنة 2020 من معالي وزير التعليم العالي والبحث العلمي، ومعتمد من المجلس الأعلى للجامعات، وتمنح شهادة البكالوريوس معادلة رسمية للجامعات المصرية.'
    },
    {
      q: 'هل يحق لخريجي المعهد الانضمام إلى نقابة التكنولوجيين الرسمية؟',
      a: 'نعم، طبقاً للقانون المنظم لنقابة التكنولوجيين، يحصل جميع خريجي المعهد في الأقسام الأربعة فور تخرجهم على عضوية نقابة التكنولوجيين الرسمية واستخراج كارنيه النقابة وتصريح مزاولة المهنة المعتمد.'
    },
    {
      q: 'هل يقبل المعهد خريجي الثانوية الأزهرية والدبلومات الفنية؟',
      a: 'نعم وبشكل رسمي؛ يقبل المعهد طلاب الثانوية الأزهرية (الشعبة العلمية)، والدبلومات الفنية الصناعية بنظاميها 3 سنوات و5 سنوات، وكذلك خريجي المعاهد الفنية الصناعية، ويتم عمل مقاصة علمية لمعادلة المقررات للفرق الأعلى.'
    },
    {
      q: 'ما هو نظام الدراسة (2 + 2) المطبق بالمعهد؟',
      a: 'نظام التعليم التكنولوجي المزدوج يتيح للطالب دراسة أول سنتين والحصول على شهادة الدبلوم التكنولوجي المعتمد، ثم استكمال السنتين التاليتين للحصول على درجة البكالوريوس التكنولوجي في التخصص.'
    },
    {
      q: 'هل يوفر المعهد فرص تدريب صيفي وتوظيف؟',
      a: 'نعم، يلزم المعهد طلابه بـ 60% تطبيق عملي وتدريب صيفي إلزامي بالتعاون مع كبرى مصانع وشركات البرمجة والشبكات والطاقة والأتمتة في بني سويف والعاشر والعبور، ويوفر ملتقى توظيفي سنوي للخريجين.'
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      
      {/* Page Header */}
      <div className="bg-gradient-to-b from-[#0a2540] to-[#0d284c] text-white pt-10 pb-16 px-4 sm:px-8 border-b-2 border-[#d4af37]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-amber-300 font-bold mb-3">
            <button onClick={onBackToHome} className="hover:underline text-slate-300">الرئيسية</button>
            <span className="text-slate-400">/</span>
            <span>دليل القبول والتنسيق والمصروفات</span>
          </div>

          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-amber-300 bg-white/10 px-3 py-1 rounded-full border border-amber-300/40 inline-block">
              تنسيق العام الأكاديمي 2024 / 2025 • باب القبول مفتوح
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-cairo">
              دليل القبول والتنسيق والمصروفات الدراسية
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              تعرف على شروط الالتحاق، الأوراق المطلوبة، نظام سداد المصروفات، وخطوات التقديم المباشر بالمعهد التكنولوجي العالي ببني سويف.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-10 space-y-16">
        
        {/* Section 1: Admission Steps */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]" />
              <span className="text-xs font-bold text-[#b45309] uppercase">إجراءات ميسرة وسريعة</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0a2540] font-cairo">
              مراحل وخطوات التقديم والالتحاق
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              4 خطوات واضحة تفصلك عن الانضمام لمجتمع المعهد التكنولوجي العالي
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {admissionSteps.map((step, idx) => (
              <div key={idx} className="academic-card p-6 bg-white border border-slate-200 text-right shadow-xs relative">
                <div className="w-10 h-10 rounded-xl bg-[#0a2540] text-amber-300 font-black text-base flex items-center justify-center mb-4">
                  {step.num}
                </div>
                <h4 className="font-bold text-[#0a2540] text-sm mb-2 font-cairo">{step.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Required Documents & Tuition Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Required Documents */}
          <div className="lg:col-span-6 space-y-4">
            <div className="academic-card p-7 bg-white border border-slate-200 shadow-xs text-right space-y-5">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-200">
                <FileText className="w-5 h-5 text-blue-700" />
                <h3 className="text-lg font-bold text-[#0a2540] font-cairo">
                  الأوراق والمستندات الرسمية المطلوبة للتقديم
                </h3>
              </div>
              <div className="space-y-3">
                {requiredDocuments.map((doc, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/90">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-700 leading-relaxed font-medium">{doc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tuition Fees & Payment Schedule */}
          <div className="lg:col-span-6 space-y-6 text-right">
            <div className="academic-card p-7 bg-white border border-slate-200 shadow-xs space-y-5">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-200">
                <CreditCard className="w-5 h-5 text-[#b45309]" />
                <h3 className="text-lg font-bold text-[#0a2540] font-cairo">
                  المصروفات والرسوم الدراسية الرسمية (أقساط ميسرة)
                </h3>
              </div>

              <div className="space-y-4">
                {tuitionDetails.map((t, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="font-bold text-xs sm:text-sm text-[#0a2540] font-cairo">{t.stage}</div>
                    <div className="flex justify-between items-center text-xs pt-1 border-t border-slate-200">
                      <span className="text-slate-500">إجمالي المصروفات السنوية:</span>
                      <strong className="text-sm font-mono text-[#b45309] font-bold">{t.total}</strong>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                      <div className="bg-white p-2 rounded-lg border border-slate-200 text-center">
                        <span className="text-slate-400 block text-[10px]">القسط الأول (ترم أول):</span>
                        <strong className="text-slate-800 font-mono font-bold">{t.sem1}</strong>
                      </div>
                      <div className="bg-white p-2 rounded-lg border border-slate-200 text-center">
                        <span className="text-slate-400 block text-[10px]">القسط الثاني (ترم ثاني):</span>
                        <strong className="text-slate-800 font-mono font-bold">{t.sem2}</strong>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-500 pt-1 leading-relaxed font-normal">{t.notes}</p>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 leading-relaxed font-medium">
                💡 <strong>طرق السداد المعتمدة:</strong> خزينة المعهد بمقر بني سويف نقداً، بطاقات الدفع الإلكتروني (Visa / Meeza / MasterCard)، أو التحويل البنكي لحساب المعهد بالبنك الأهلي المصري وبنك مصر.
              </div>
            </div>
          </div>

        </div>

        {/* Section 3: Embedded Interactive Admission Calculator */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold text-[#b45309] uppercase">التقديم المباشر الفوري</span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0a2540] font-cairo mt-1">
              حاسبة القبول واستمارة التقديم الإلكتروني
            </h2>
          </div>
          <AdmissionCalculator />
        </div>

        {/* Section 4: Frequently Asked Questions (FAQ) */}
        <div className="academic-card p-8 bg-white border border-slate-200 shadow-xs text-right">
          <div className="flex items-center gap-2 mb-6 pb-3 border-b border-slate-200">
            <HelpCircle className="w-5 h-5 text-blue-700" />
            <h3 className="text-xl font-bold text-[#0a2540] font-cairo">
              الأسئلة الشائعة حول القبول والتنسيق والمعادلات
            </h3>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full p-4 text-right bg-slate-50 hover:bg-slate-100 flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-[#0a2540]"
                  >
                    <span>{faq.q}</span>
                    <span className="text-base font-mono text-slate-500">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="p-4 bg-white text-xs text-slate-600 leading-relaxed border-t border-slate-200">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}

