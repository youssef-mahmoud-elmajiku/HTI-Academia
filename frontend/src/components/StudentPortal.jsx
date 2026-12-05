import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  Calendar, 
  BookOpen, 
  CreditCard, 
  FileText, 
  Clock, 
  User, 
  Award, 
  CheckCircle2, 
  AlertCircle, 
  Printer, 
  Plus, 
  Send,
  Building2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Download,
  Eye,
  X,
  QrCode,
  CheckSquare,
  FolderGit2
} from 'lucide-react';
import { api } from '../services/api';

export default function StudentPortal({ user, onBackToHome }) {
  // Tabs: 'overview', 'grades', 'schedule', 'fees', 'documents', 'registration', 'exams'
  const [activeTab, setActiveTab] = useState('overview');
  const [dashboardData, setDashboardData] = useState(null);
  const [gradesData, setGradesData] = useState(null);
  const [scheduleData, setScheduleData] = useState(null);
  const [feesData, setFeesData] = useState(null);
  const [docsData, setDocsData] = useState(null);
  const [loading, setLoading] = useState(true);

  // New Document Request State
  const [newDocType, setNewDocType] = useState('إفادة قيد موجهة إلى منطقة التجنيد (نموذج 2 جند)');
  const [newDocNotes, setNewDocNotes] = useState('');
  const [submittingDoc, setSubmittingDoc] = useState(false);
  const [docSuccessMsg, setDocSuccessMsg] = useState('');

  // Payment Modal State
  const [showPayModal, setShowPayModal] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [payAmount, setPayAmount] = useState(4250);
  const [paidReceipt, setPaidReceipt] = useState(null);

  // Official Certificate Preview State
  const [previewingDoc, setPreviewingDoc] = useState(null);

  // Course Registration State (Next Semester)
  const [selectedRegCourses, setSelectedRegCourses] = useState([1, 2]);
  const [regSubmitted, setRegSubmitted] = useState(false);

  const availableElectives = [
    { id: 1, code: 'CS305', name: 'تطوير تطبيقات الهواتف الذكية (Flutter)', credits: 3, mandatory: true },
    { id: 2, code: 'CS306', name: 'أمن البرمجيات واختبار الاختراق', credits: 3, mandatory: true },
    { id: 3, code: 'CS307', name: 'معالجة اللغات الطبيعية (NLP)', credits: 3, mandatory: false },
    { id: 4, code: 'CS308', name: 'هندسة الحوسبة السحابية المؤسسية', credits: 3, mandatory: false },
    { id: 5, code: 'CS309', name: 'إدارة مشروعات البرمجيات الرشيقة (Agile)', credits: 2, mandatory: false },
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [dash, grades, sched, fees, docs] = await Promise.all([
        api.getStudentDashboard(),
        api.getStudentGrades(),
        api.getStudentSchedule(),
        api.getStudentFees(),
        api.getDocumentRequests(),
      ]);

      if (dash.success) setDashboardData(dash);
      if (grades.success) setGradesData(grades);
      if (sched.success) setScheduleData(sched);
      if (fees.success) setFeesData(fees);
      if (docs.success) setDocsData(docs);
    } catch (err) {
      console.error('Error fetching student data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateDocument = async (e) => {
    e.preventDefault();
    setSubmittingDoc(true);
    setDocSuccessMsg('');
    try {
      const res = await api.requestDocument({
        request_type: newDocType,
        notes: newDocNotes,
      });
      if (res.success) {
        setDocSuccessMsg('تم تقديم طلبك بنجاح وجاري إعداد الوثيقة الرسمية من شؤون الطلاب.');
        setNewDocNotes('');
        const updatedDocs = await api.getDocumentRequests();
        if (updatedDocs.success) setDocsData(updatedDocs);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingDoc(false);
    }
  };

  const handleProcessPayment = (e) => {
    e.preventDefault();
    const receipt = {
      receipt_no: 'REC-2024-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString('ar-EG'),
      amount: payAmount,
      student_name: student.full_name,
      student_code: student.student_code,
      term: 'القسط الثاني - العام الأكاديمي 2024 / 2025',
    };
    setPaidReceipt(receipt);
    setPaymentSuccess(true);
  };

  const toggleCourseReg = (id) => {
    if (selectedRegCourses.includes(id)) {
      setSelectedRegCourses(selectedRegCourses.filter(c => c !== id));
    } else {
      setSelectedRegCourses([...selectedRegCourses, id]);
    }
  };

  const student = dashboardData?.student || {
    full_name: 'أحمد محمود حسن إبراهيم',
    student_code: '202410101',
    national_id: '30305142201948',
    department: { name: 'نظم وشبكات الحاسبات - تخصص برمجة' },
    academic_year: 3,
    academic_phase: 'البكالوريوس التكنولوجي',
    gpa: 3.78,
    total_credit_hours: 74,
    status: 'منتظم',
  };

  const metrics = dashboardData?.metrics || {
    gpa: 3.78,
    total_credit_hours: 74,
    academic_year: 3,
    status: 'منتظم',
    total_fees: 17000,
    paid_fees: 12750,
    remaining_fees: 4250,
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-center">
        <div className="space-y-3">
          <div className="w-12 h-12 border-4 border-[#0a2540] border-t-amber-400 rounded-full animate-spin mx-auto" />
          <p className="text-sm font-bold text-slate-700">جاري تحميل بيانات الطالب الأكاديمية والخدمات...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100/70 pb-20 text-right">
      
      {/* Top Student Header */}
      <div className="bg-gradient-to-r from-[#0a2540] via-[#0d284c] to-[#133863] text-white pt-8 pb-14 px-4 sm:px-8 shadow-md border-b-2 border-[#d4af37]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/10 border-2 border-white/20 flex items-center justify-center font-black text-2xl text-amber-300 shadow-inner">
              {student.full_name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold bg-amber-400/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-300/30">
                  كود الطالب: {student.student_code}
                </span>
                <span className="text-xs font-bold bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-400/30">
                  {student.status}
                </span>
              </div>
              <h1 className="text-2xl font-black text-white font-cairo">{student.full_name}</h1>
              <p className="text-xs text-slate-300 mt-0.5">
                {student.department?.name} • السنة الدراسية: {student.academic_year} ({student.academic_phase})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onBackToHome}
              className="flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/15 text-white text-xs font-bold rounded-xl border border-white/10 transition-colors"
            >
              <span>العودة للموقع الرئيسي</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 -mt-7">
        
        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl p-2 border border-slate-200 shadow-sm flex items-center gap-1.5 overflow-x-auto mb-8 text-xs font-bold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2.5 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'overview' ? 'bg-[#0a2540] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <User className="w-4 h-4 text-amber-300" />
            <span>نظرة عامة والكارنيه</span>
          </button>

          <button
            onClick={() => setActiveTab('grades')}
            className={`px-4 py-2.5 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'grades' ? 'bg-[#0a2540] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Award className="w-4 h-4 text-amber-300" />
            <span>النتائج وبيان الدرجات</span>
          </button>

          <button
            onClick={() => setActiveTab('schedule')}
            className={`px-4 py-2.5 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'schedule' ? 'bg-[#0a2540] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Calendar className="w-4 h-4 text-amber-300" />
            <span>الجدول الدراسي الأسبوعي</span>
          </button>

          <button
            onClick={() => setActiveTab('fees')}
            className={`px-4 py-2.5 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'fees' ? 'bg-[#0a2540] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <CreditCard className="w-4 h-4 text-amber-300" />
            <span>المصروفات والسداد الإلكتروني</span>
          </button>

          <button
            onClick={() => setActiveTab('documents')}
            className={`px-4 py-2.5 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'documents' ? 'bg-[#0a2540] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <FileText className="w-4 h-4 text-amber-300" />
            <span>استخراج الشهادات والإفادات</span>
          </button>

          <button
            onClick={() => setActiveTab('registration')}
            className={`px-4 py-2.5 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'registration' ? 'bg-[#0a2540] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-300" />
            <span>تسجيل المقررات</span>
          </button>

          <button
            onClick={() => setActiveTab('exams')}
            className={`px-4 py-2.5 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'exams' ? 'bg-[#0a2540] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Clock className="w-4 h-4 text-amber-300" />
            <span>رقم الجلوس والامتحانات</span>
          </button>

          <button
            onClick={() => setActiveTab('projects')}
            className={`px-4 py-2.5 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'projects' ? 'bg-[#0a2540] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <FolderGit2 className="w-4 h-4 text-amber-300" />
            <span>مشروع التخرج والابتكار</span>
          </button>

          <button
            onClick={() => setActiveTab('attendance')}
            className={`px-4 py-2.5 rounded-xl transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'attendance' ? 'bg-[#0a2540] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <QrCode className="w-4 h-4 text-amber-300" />
            <span>حضور المحاضرات (QR)</span>
          </button>
        </div>

        {/* TAB 1: OVERVIEW & DIGITAL ID CARD */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            
            {/* Quick Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="academic-card p-5 bg-white border border-slate-200 shadow-xs">
                <span className="text-xs text-slate-500 font-medium block">المعدل التراكمي (CGPA):</span>
                <div className="text-2xl font-black text-[#0a2540] font-mono mt-1">3.78 / 4.00</div>
                <div className="text-[11px] text-emerald-700 font-bold mt-0.5">تقدير ممتاز مرتفع (A+)</div>
              </div>

              <div className="academic-card p-5 bg-white border border-slate-200 shadow-xs">
                <span className="text-xs text-slate-500 font-medium block">الساعات المعتمدة المجتازة:</span>
                <div className="text-2xl font-black text-[#b45309] font-mono mt-1">74 ساعة</div>
                <div className="text-[11px] text-slate-400 mt-0.5">من إجمالي 144 ساعة للبكالوريوس</div>
              </div>

              <div className="academic-card p-5 bg-white border border-slate-200 shadow-xs">
                <span className="text-xs text-slate-500 font-medium block">السنة الدراسية الحالية:</span>
                <div className="text-2xl font-black text-slate-800 font-mono mt-1">الفرقة 3</div>
                <div className="text-[11px] text-blue-800 font-bold mt-0.5">مرحلة البكالوريوس التكنولوجي</div>
              </div>

              <div className="academic-card p-5 bg-white border border-slate-200 shadow-xs">
                <span className="text-xs text-slate-500 font-medium block">المصروفات المتبقية:</span>
                <div className="text-2xl font-black text-rose-700 font-mono mt-1">4,250 ج.م</div>
                <div className="text-[11px] text-slate-400 mt-0.5">مستحق بنهاية الفصل الحالي</div>
              </div>
            </div>

            {/* Student ID Card (Digital Official Card) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-7 space-y-4">
                <div className="academic-card p-6 bg-white border border-slate-200 shadow-sm space-y-3">
                  <h3 className="text-base font-bold text-[#0a2540] font-cairo">بيانات القيد والتسجيل الرسمي</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                      <span className="text-slate-400 block text-[10px]">الاسم الكامل:</span>
                      <strong className="text-slate-800">{student.full_name}</strong>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                      <span className="text-slate-400 block text-[10px]">كود الطالب الجامعي:</span>
                      <strong className="text-[#b45309] font-mono font-bold">{student.student_code}</strong>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                      <span className="text-slate-400 block text-[10px]">الرقم القومي:</span>
                      <strong className="text-slate-800 font-mono">{student.national_id}</strong>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                      <span className="text-slate-400 block text-[10px]">التخصص المعتمد:</span>
                      <strong className="text-slate-800">{student.department?.name}</strong>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                      <span className="text-slate-400 block text-[10px]">النقابة التابع لها:</span>
                      <strong className="text-emerald-700 font-bold">نقابة التكنولوجيين</strong>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                      <span className="text-slate-400 block text-[10px]">حالة القيد:</span>
                      <strong className="text-emerald-700 font-bold">مقيد ومنتظم (قرار 1964)</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Graphical Student ID Badge */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-sm rounded-2xl bg-gradient-to-br from-[#0a2540] to-[#133863] text-white p-5 border-2 border-[#d4af37] shadow-xl relative overflow-hidden">
                  <div className="flex items-center justify-between pb-3 border-b border-white/20 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-lg bg-white p-0.5">
                        <img src="/assets/images/logo.png" alt="HTI BNS" className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <div className="text-[11px] font-bold text-white font-cairo">المعهد التكنولوجي العالي</div>
                        <div className="text-[9px] text-amber-300">ببني سويف • HTI BNS</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold bg-amber-400 text-[#0a2540] px-2 py-0.5 rounded">
                      كارنيه طالب
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-20 h-24 rounded-xl bg-slate-200 border-2 border-white/40 flex items-center justify-center text-[#0a2540] font-black text-2xl shrink-0">
                      أ
                    </div>
                    <div className="space-y-1 text-xs">
                      <div className="font-bold text-sm text-white">{student.full_name}</div>
                      <div className="text-[11px] text-amber-200 font-mono font-bold">ID: {student.student_code}</div>
                      <div className="text-[10px] text-slate-300">{student.department?.name}</div>
                      <div className="text-[10px] text-emerald-300">السنة الثالثة • بكالوريوس</div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-[10px] text-slate-300">
                    <div>صالح حتى: 2026/2027</div>
                    <div className="font-mono text-amber-300">قرار وزاري 1964</div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: GRADES & TRANSCRIPT */}
        {activeTab === 'grades' && (
          <div className="academic-card p-6 sm:p-8 bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div>
                <h3 className="text-xl font-bold text-[#0a2540] font-cairo">السجل الأكاديمي والنتائج التفصيلية</h3>
                <p className="text-xs text-slate-500 mt-0.5">كشف الدرجات والتقديرات الفصلي والتراكمي</p>
              </div>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-1.5 border border-slate-300"
              >
                <Printer className="w-4 h-4 text-slate-600" />
                <span>طباعة بيان الدرجات</span>
              </button>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-right text-xs">
                <thead className="bg-[#0a2540] text-white">
                  <tr>
                    <th className="py-3 px-3">كود المادة</th>
                    <th className="py-3 px-3">اسم المقرر الأكاديمي</th>
                    <th className="py-3 px-3">الساعات</th>
                    <th className="py-3 px-2 text-center">أعمال السنة</th>
                    <th className="py-3 px-2 text-center">العملي</th>
                    <th className="py-3 px-2 text-center">التحريري</th>
                    <th className="py-3 px-3 text-center">المجموع</th>
                    <th className="py-3 px-3 text-center">التقدير</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  <tr className="hover:bg-slate-50">
                    <td className="py-3 px-3 font-mono font-bold text-[#b45309]">CS301</td>
                    <td className="py-3 px-3 font-bold text-slate-800">هندسة البرمجيات وتصميم النظم</td>
                    <td className="py-3 px-3 font-mono">3</td>
                    <td className="py-3 px-2 text-center font-mono">19</td>
                    <td className="py-3 px-2 text-center font-mono">18</td>
                    <td className="py-3 px-2 text-center font-mono">57</td>
                    <td className="py-3 px-3 text-center font-mono font-bold text-[#0a2540]">94</td>
                    <td className="py-3 px-3 text-center"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded">A+ ممتاز</span></td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="py-3 px-3 font-mono font-bold text-[#b45309]">CS302</td>
                    <td className="py-3 px-3 font-bold text-slate-800">تطوير تطبيقات الويب والسحابية (React/Node)</td>
                    <td className="py-3 px-3 font-mono">3</td>
                    <td className="py-3 px-2 text-center font-mono">20</td>
                    <td className="py-3 px-2 text-center font-mono">19</td>
                    <td className="py-3 px-2 text-center font-mono">56</td>
                    <td className="py-3 px-3 text-center font-mono font-bold text-[#0a2540]">95</td>
                    <td className="py-3 px-3 text-center"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded">A+ ممتاز</span></td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="py-3 px-3 font-mono font-bold text-[#b45309]">CS303</td>
                    <td className="py-3 px-3 font-bold text-slate-800">أساسيات الذكاء الاصطناعي وتعلم الآلة</td>
                    <td className="py-3 px-3 font-mono">3</td>
                    <td className="py-3 px-2 text-center font-mono">18</td>
                    <td className="py-3 px-2 text-center font-mono">17</td>
                    <td className="py-3 px-2 text-center font-mono">52</td>
                    <td className="py-3 px-3 text-center font-mono font-bold text-[#0a2540]">87</td>
                    <td className="py-3 px-3 text-center"><span className="px-2 py-0.5 bg-blue-50 text-blue-700 font-bold rounded">A ممتاز</span></td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="py-3 px-3 font-mono font-bold text-[#b45309]">CS304</td>
                    <td className="py-3 px-3 font-bold text-slate-800">قواعد البيانات المتقدمة وإدارة البيانات</td>
                    <td className="py-3 px-3 font-mono">3</td>
                    <td className="py-3 px-2 text-center font-mono">17</td>
                    <td className="py-3 px-2 text-center font-mono">18</td>
                    <td className="py-3 px-2 text-center font-mono">54</td>
                    <td className="py-3 px-3 text-center font-mono font-bold text-[#0a2540]">89</td>
                    <td className="py-3 px-3 text-center"><span className="px-2 py-0.5 bg-blue-50 text-blue-700 font-bold rounded">A ممتاز</span></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
              <div>المعدل الفصلي (SGPA): <strong className="text-[#0a2540] font-mono font-bold text-sm">3.88</strong></div>
              <div>المعدل التراكمي العام (CGPA): <strong className="text-[#b45309] font-mono font-bold text-sm">3.78</strong></div>
              <div>التقدير العام: <strong className="text-emerald-700 font-bold">ممتاز مع مرتبة الشرف</strong></div>
            </div>
          </div>
        )}

        {/* TAB 3: SCHEDULE */}
        {activeTab === 'schedule' && (
          <div className="academic-card p-6 sm:p-8 bg-white border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-[#0a2540] font-cairo">
              الجدول الدراسي الأسبوعي (المحاضرات والمعامل)
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <span className="text-[11px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  الأحد • 9:00 ص - 11:00 ص
                </span>
                <h4 className="font-bold text-sm text-[#0a2540]">تطوير تطبيقات الويب (CS302)</h4>
                <p className="text-xs text-slate-500">محاضرة • مدرج 2 المركزي</p>
                <div className="text-[11px] text-slate-600 font-medium">أ.د. رجاء عبد الفتاح</div>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <span className="text-[11px] font-bold text-blue-800 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  الإثنين • 11:30 ص - 1:30 م
                </span>
                <h4 className="font-bold text-sm text-[#0a2540]">هندسة البرمجيات (CS301)</h4>
                <p className="text-xs text-slate-500">محاضرة • قاعة 104</p>
                <div className="text-[11px] text-slate-600 font-medium">د. محمد عبد الرحمن</div>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  الثلاثاء • 10:00 ص - 1:00 م
                </span>
                <h4 className="font-bold text-sm text-[#0a2540]">معمل الويب والتطبيقات السحابية</h4>
                <p className="text-xs text-slate-500">معمل عملي • معمل حاسب 3</p>
                <div className="text-[11px] text-slate-600 font-medium">م. إسلام أحمد</div>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <span className="text-[11px] font-bold text-purple-800 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                  الأربعاء • 12:00 ظ - 2:00 م
                </span>
                <h4 className="font-bold text-sm text-[#0a2540]">الذكاء الاصطناعي (CS303)</h4>
                <p className="text-xs text-slate-500">محاضرة • مدرج 1</p>
                <div className="text-[11px] text-slate-600 font-medium">د. محمود السيد</div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: FEES & ELECTRONIC PAYMENT */}
        {activeTab === 'fees' && (
          <div className="space-y-6">
            <div className="academic-card p-6 sm:p-8 bg-white border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                  <h3 className="text-xl font-bold text-[#0a2540] font-cairo">المصروفات والرسوم الدراسية</h3>
                  <p className="text-xs text-slate-500 mt-0.5">متابعة الأقساط وسداد الرسوم إلكترونياً واستخراج الإيصال المعتمد</p>
                </div>

                <button
                  onClick={() => setShowPayModal(true)}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#d4af37] via-[#c59b27] to-[#b8941e] text-white text-xs font-bold rounded-xl shadow-xs hover:brightness-105 active:scale-95 flex items-center gap-1.5"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>سداد القسط المتبقي إلكترونياً</span>
                </button>
              </div>

              {/* Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center">
                  <span className="text-slate-500 block mb-1">إجمالي المصروفات المقررة:</span>
                  <strong className="text-lg font-mono text-[#0a2540]">{metrics.total_fees} ج.م</strong>
                </div>
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                  <span className="text-emerald-700 block mb-1">المبلغ المسدد بخزينة المعهد:</span>
                  <strong className="text-lg font-mono text-emerald-800">{metrics.paid_fees} ج.م</strong>
                </div>
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-center">
                  <span className="text-amber-800 block mb-1">المبلغ المتبقي (القسط الثاني):</span>
                  <strong className="text-lg font-mono text-[#b45309]">{metrics.remaining_fees} ج.م</strong>
                </div>
              </div>

              {/* Paid Receipts History */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-[#0a2540] font-cairo">سجل إيصالات السداد المعتمدة:</h4>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-slate-800">إيصال سداد القسط الأول (العام الأكاديمي 2024 / 2025)</div>
                    <div className="text-[11px] text-slate-400 font-mono">رقم الإيصال: REC-2024-918234 • التاريخ: 2024-09-18</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-emerald-700">12,750 ج.م</span>
                    <button
                      onClick={() => window.print()}
                      className="p-2 text-slate-600 hover:text-[#0a2540] rounded-lg border border-slate-300 bg-white"
                      title="طباعة الإيصال"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: OFFICIAL CERTIFICATES & DOCUMENTS (WITH LIVE DOCUMENT VIEWER) */}
        {activeTab === 'documents' && (
          <div className="space-y-8">
            
            {/* New Request Form */}
            <div className="academic-card p-6 sm:p-8 bg-white border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-[#0a2540] font-cairo">
                طلب استخراج إفادة قيد أو شهادة معتمدة
              </h3>

              {docSuccessMsg && (
                <div className="p-3.5 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>{docSuccessMsg}</span>
                </div>
              )}

              <form onSubmit={handleCreateDocument} className="space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">نوع الوثيقة الرسمية المطلوبة:</label>
                    <select
                      value={newDocType}
                      onChange={(e) => setNewDocType(e.target.value)}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 font-semibold"
                    >
                      <option value="إفادة قيد موجهة إلى منطقة التجنيد (نموذج 2 جند)">إفادة قيد موجهة لمنطقة التجنيد (تأجيل 2 جند)</option>
                      <option value="بيان درجات رسمي معتمد للمقاصة الأكاديمية">بيان درجات رسمي معتمد</option>
                      <option value="إفادة قيد موجهة إلى التأمين الصحي">إفادة قيد للتأمين الصحي</option>
                      <option value="طلب استخراج كارنيه طالب بدل فاقد">طلب استخراج كارنيه بدل فاقد</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">الجهة الموجه إليها المستند / ملاحظات:</label>
                    <input
                      type="text"
                      value={newDocNotes}
                      onChange={(e) => setNewDocNotes(e.target.value)}
                      placeholder="مثال: منطقة تجنيد وتعبئة بني سويف"
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={submittingDoc}
                    className="px-6 py-2.5 bg-[#0a2540] hover:bg-[#133863] text-white text-xs font-bold rounded-xl shadow-xs"
                  >
                    {submittingDoc ? 'جاري الإرسال...' : 'تقديم طلب الاستخراج'}
                  </button>
                </div>
              </form>
            </div>

            {/* Issued Documents List with View & Print */}
            <div className="academic-card p-6 sm:p-8 bg-white border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-[#0a2540] font-cairo">
                الوثائق والإفادات الصادرة الجاهزة للطباعة والمعاينة:
              </h3>

              <div className="space-y-3">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-300 inline-block">
                      معتمد ومختوم إلكترونياً
                    </span>
                    <h4 className="font-bold text-sm text-[#0a2540]">إفادة قيد موجهة إلى منطقة التجنيد والتعبئة</h4>
                    <p className="text-slate-500">تاريخ الإصدار: 10 نوفمبر 2024 • كود التوثيق: HTI-DOC-98124</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setPreviewingDoc('military')}
                      className="px-4 py-2 bg-[#0a2540] hover:bg-[#133863] text-white font-bold rounded-xl flex items-center gap-1.5 shadow-xs"
                    >
                      <Eye className="w-4 h-4 text-amber-300" />
                      <span>عرض وطباعة الوثيقة الرسمية</span>
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-300 inline-block">
                      معتمد ومختوم
                    </span>
                    <h4 className="font-bold text-sm text-[#0a2540]">بيان درجات وتقديرات معتمد (Transcript)</h4>
                    <p className="text-slate-500">تاريخ الإصدار: 12 نوفمبر 2024 • كود التوثيق: HTI-TRN-77412</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setPreviewingDoc('transcript')}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 font-bold rounded-xl flex items-center gap-1.5"
                    >
                      <Eye className="w-4 h-4 text-blue-700" />
                      <span>معاينة البيان</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 6: COURSE REGISTRATION (تسجيل المقررات) */}
        {activeTab === 'registration' && (
          <div className="academic-card p-6 sm:p-8 bg-white border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div>
                <h3 className="text-xl font-bold text-[#0a2540] font-cairo">تسجيل مقررات الفصل الدراسي القادم</h3>
                <p className="text-xs text-slate-500 mt-0.5">الحد الأقصى للتسجيل: 18 ساعة معتمدة (معدل 3.78 يتيح لك تسجيل عبء إضافي)</p>
              </div>
              <span className="text-xs font-bold text-blue-900 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                مجموع الساعات المختارة: {selectedRegCourses.length * 3} ساعات
              </span>
            </div>

            {regSubmitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-300 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-base text-[#0a2540]">تم اعتماد تسجيل المقررات بنجاح!</h4>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  تم تسجيل المقررات المختارة في شيت الإرشاد الأكاديمي لشعبتك واعتمادها من المرشد الأكاديمي.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  {availableElectives.map(c => {
                    const isChecked = selectedRegCourses.includes(c.id);
                    return (
                      <div
                        key={c.id}
                        onClick={() => toggleCourseReg(c.id)}
                        className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between text-xs ${
                          isChecked ? 'bg-blue-50/70 border-blue-300 shadow-xs' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {}}
                            className="w-4 h-4 text-[#0a2540] rounded"
                          />
                          <div>
                            <span className="font-mono font-bold text-amber-800 text-[11px] block">{c.code}</span>
                            <strong className="text-slate-800 text-sm">{c.name}</strong>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold text-slate-600">{c.credits} ساعات</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${c.mandatory ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-700'}`}>
                            {c.mandatory ? 'إجباري' : 'اختياري'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => setRegSubmitted(true)}
                    className="px-7 py-3 bg-[#0a2540] hover:bg-[#133863] text-white text-xs font-bold rounded-xl shadow-xs"
                  >
                    تأكيد واعتماد التسجيل الأكاديمي
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 7: EXAMS & SEATING (أرقام الجلوس والامتحانات) */}
        {activeTab === 'exams' && (
          <div className="academic-card p-6 sm:p-8 bg-white border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-[#0a2540] font-cairo">
              بيانات لجان الامتحانات وأرقام الجلوس
            </h3>

            {/* Exam Card */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center">
                <span className="text-slate-400 block mb-1">رقم الجلوس الرسمي:</span>
                <strong className="text-2xl font-mono text-[#0a2540] font-black">31405</strong>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center">
                <span className="text-slate-400 block mb-1">مقر اللجنة:</span>
                <strong className="text-lg font-bold text-[#0a2540]">مدرج 2 - الدور الأرضي</strong>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center">
                <span className="text-slate-400 block mb-1">رقم اللجنة الفرعية:</span>
                <strong className="text-2xl font-mono text-[#b45309] font-black">لجنة (B-14)</strong>
              </div>
            </div>

            {/* Exam Timetable */}
            <div className="space-y-3">
              <h4 className="font-bold text-sm text-[#0a2540] font-cairo">جدول امتحانات الفصل الدراسي الأول:</h4>
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-right text-xs">
                  <thead className="bg-[#0a2540] text-white">
                    <tr>
                      <th className="py-2.5 px-3">اليوم والتاريخ</th>
                      <th className="py-2.5 px-3">المقرر</th>
                      <th className="py-2.5 px-3">التوقيت</th>
                      <th className="py-2.5 px-3">المكان</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="py-3 px-3 font-bold text-slate-800">الأحد 22 ديسمبر 2024</td>
                      <td className="py-3 px-3 font-bold text-[#0a2540]">هندسة البرمجيات (CS301)</td>
                      <td className="py-3 px-3 font-mono">10:00 ص - 12:00 ظ</td>
                      <td className="py-3 px-3">مدرج 2</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 font-bold text-slate-800">الأربعاء 25 ديسمبر 2024</td>
                      <td className="py-3 px-3 font-bold text-[#0a2540]">تطوير تطبيقات الويب (CS302)</td>
                      <td className="py-3 px-3 font-mono">10:00 ص - 12:00 ظ</td>
                      <td className="py-3 px-3">مدرج 2</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 font-bold text-slate-800">الأحد 29 ديسمبر 2024</td>
                      <td className="py-3 px-3 font-bold text-[#0a2540]">الذكاء الاصطناعي (CS303)</td>
                      <td className="py-3 px-3 font-mono">10:00 ص - 12:00 ظ</td>
                      <td className="py-3 px-3">مدرج 2</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 8: GRADUATION & INNOVATION PROJECT */}
        {activeTab === 'projects' && (
          <div className="space-y-6 animate-in fade-in">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm border-r-4 border-r-amber-500">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-amber-100 text-amber-900 text-xs font-bold px-3 py-0.5 rounded-full">
                      تعديلات مطلوبة على المقترح الهندسي
                    </span>
                    <span className="text-xs text-slate-400 font-mono">كود: GP-026</span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900">
                    نبض — منصة ذكية لدعم الإرشاد الأكاديمي والتحصيل
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    قسم نظم وشبكات الحاسبات • إشراف: أ.د. أحمد حسن مصطفى
                  </p>
                </div>

                <div className="text-left">
                  <span className="text-xs text-slate-400 block font-semibold">نسبة إنجاز المشروع:</span>
                  <span className="text-2xl font-black font-mono text-blue-700">35%</span>
                </div>
              </div>

              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-xs text-amber-950 leading-relaxed mb-6">
                <span className="font-bold block mb-1">توجيهات المشرف الأكاديمي (أ.د. أحمد حسن):</span>
                "يرجى توثيق موافقة المعهد على البيانات التجريبية المجهلة، وفصل شاشة توصيات المرشد قبل تاريخ 22 أكتوبر."
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                  <h4 className="font-bold text-slate-900">أعضاء الفريق (فريق نبض):</h4>
                  <ul className="space-y-1 text-slate-600">
                    <li>• مريم أحمد محمود (قائدة الفريق • تحليل المتطلبات)</li>
                    <li>• يوسف علي إبراهيم (تطوير الواجهات وتجربة المستخدم)</li>
                    <li>• سارة محمود عبد الله (مخططات الـ UML والتصميم)</li>
                    <li>• عمر خالد رضوان (الخدمات الخلفية وقواعد البيانات)</li>
                  </ul>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                  <h4 className="font-bold text-slate-900">السكشن والمراجعة القادمة:</h4>
                  <p className="text-slate-700 font-semibold">الأحد القادم · 11:30 ص</p>
                  <p className="text-slate-500">معمل الحاسبات المركزي 1 • مبنى ب</p>
                  <p className="text-emerald-700 font-bold mt-2">تسليم وثيقة المتطلبات SRS V2</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 9: STUDENT QR ATTENDANCE */}
        {activeTab === 'attendance' && (
          <div className="space-y-6 animate-in fade-in">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 mb-6">
                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <QrCode className="w-5 h-5 text-[#d4af37]" />
                    <span>تسجيل حضور المحاضرات والسكاشن بالـ QR Code</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    امسح رمز الـ QR المعروض على شاشة المحاضرة أو أظهر باركود الكارنيه للمشرف لتسجيل حضورك الفوري.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    نسبة الالتزام الأكاديمي: 92% (آمن)
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Student Digital Attendance QR Card */}
                <div className="md:col-span-5 bg-gradient-to-br from-[#0a2540] to-[#133863] text-white rounded-2xl p-6 border-2 border-[#d4af37]/40 flex flex-col items-center text-center justify-between shadow-lg">
                  <div className="w-full">
                    <span className="text-[10px] text-amber-300 font-bold block mb-1 uppercase tracking-wider">
                      المعهد التكنولوجي العالي ببني سويف
                    </span>
                    <h4 className="text-base font-black text-white">{student.full_name}</h4>
                    <p className="text-xs text-slate-300 font-mono mt-0.5">{student.student_code} • {student.department?.name}</p>
                  </div>

                  <div className="bg-white p-3 rounded-2xl my-4 shadow-xl border-2 border-amber-300">
                    <div className="w-36 h-36 bg-slate-900 rounded-xl flex items-center justify-center p-2 text-white">
                      <QrCode className="w-28 h-28 text-amber-400" />
                    </div>
                  </div>

                  <div className="space-y-1 text-center">
                    <p className="text-[11px] text-amber-300 font-mono font-bold">HTI-STU-{student.student_code}</p>
                    <p className="text-[10px] text-slate-300">صالح للبوابات المركزية والمعامل وقاعات الامتحانات</p>
                  </div>
                </div>

                {/* Scan Lecturer QR Simulation & History */}
                <div className="md:col-span-7 space-y-5">
                  <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                    <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#0a2540]" />
                      <span>المحاضرة الحالية المتاحة لتسجيل الحضور:</span>
                    </h4>
                    <div className="flex items-center justify-between bg-white p-3.5 rounded-xl border border-slate-200">
                      <div>
                        <strong className="text-xs text-slate-900 block">هندسة البرمجيات المتقدمة وتطوير النظم</strong>
                        <span className="text-[11px] text-slate-500 font-mono">أ.د. حسام الشيمي • مدرج 1 • 09:00 - 11:00</span>
                      </div>
                      <button
                        onClick={() => alert("تم مسح رمز QR المحاضرة بنجاح! تم تسجيل حضورك في قاعدة البيانات المركزية الساعة " + new Date().toLocaleTimeString('ar-EG'))}
                        className="px-4 py-2 bg-[#0a2540] hover:bg-[#133863] text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1.5"
                      >
                        <QrCode className="w-3.5 h-3.5 text-amber-300" />
                        <span>مسح الكود الآن</span>
                      </button>
                    </div>
                  </div>

                  {/* Recent Attendance Scans */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-700 mb-2">سجل المحاضرات والسكاشن المسجلة مؤخراً:</h4>
                    <div className="border border-slate-200 rounded-2xl overflow-hidden text-xs">
                      <table className="w-full text-right">
                        <thead className="bg-slate-100 text-slate-500 font-bold border-b border-slate-200">
                          <tr>
                            <th className="p-2.5">المقرر الدراسي</th>
                            <th className="p-2.5">التاريخ والوقت</th>
                            <th className="p-2.5">طريقة البصمة</th>
                            <th className="p-2.5">الحالة</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 font-medium">
                          <tr>
                            <td className="p-2.5 font-bold text-slate-900">هندسة البرمجيات المتقدمة</td>
                            <td className="p-2.5 font-mono text-slate-500">اليوم · 09:12 ص</td>
                            <td className="p-2.5 text-slate-600">QR المحاضرة الديناميكي</td>
                            <td className="p-2.5"><span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">حاضر</span></td>
                          </tr>
                          <tr>
                            <td className="p-2.5 font-bold text-slate-900">تأمين الشبكات والاختراق الأخلاقي</td>
                            <td className="p-2.5 font-mono text-slate-500">أمس · 11:35 ص</td>
                            <td className="p-2.5 text-slate-600">مسح كارنيه الطالب</td>
                            <td className="p-2.5"><span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">حاضر</span></td>
                          </tr>
                          <tr>
                            <td className="p-2.5 font-bold text-slate-900">الحوسبة السحابية ونظم المؤسسات</td>
                            <td className="p-2.5 font-mono text-slate-500">الأحد · 01:40 م</td>
                            <td className="p-2.5 text-slate-600">QR المحاضرة الديناميكي</td>
                            <td className="p-2.5"><span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">حاضر</span></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* MODAL 1: ELECTRONIC PAYMENT SIMULATION */}
      {showPayModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl animate-in fade-in border border-slate-200 text-right">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-5">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-[#d4af37]" />
                <h3 className="text-base font-bold text-[#0a2540] font-cairo">سداد المصروفات إلكترونياً</h3>
              </div>
              <button onClick={() => { setShowPayModal(false); setPaymentSuccess(false); }} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            {paymentSuccess && paidReceipt ? (
              <div className="text-center py-4 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-base text-[#0a2540]">تم سداد المصروفات بنجاح!</h4>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1.5 text-right font-medium">
                  <div className="flex justify-between"><span>رقم الإيصال:</span><strong className="font-mono text-[#b45309]">{paidReceipt.receipt_no}</strong></div>
                  <div className="flex justify-between"><span>المبلغ المسدد:</span><strong className="font-mono text-emerald-700">{paidReceipt.amount} ج.م</strong></div>
                  <div className="flex justify-between"><span>الطالب:</span><strong>{paidReceipt.student_name}</strong></div>
                  <div className="flex justify-between"><span>التاريخ:</span><strong>{paidReceipt.date}</strong></div>
                </div>
                <button
                  onClick={() => window.print()}
                  className="w-full py-2.5 bg-[#0a2540] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  <span>طباعة إيصال السداد المعتمد</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleProcessPayment} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">المبلغ المطلوب سداده (ج.م):</label>
                  <input
                    type="number"
                    value={payAmount}
                    onChange={(e) => setPayAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono font-bold text-base text-[#0a2540]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">رقم بطاقة الدفع (Visa / Meeza):</label>
                  <input
                    type="text"
                    required
                    placeholder="•••• •••• •••• ••••"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">تاريخ الانتهاء:</label>
                    <input type="text" required placeholder="MM/YY" className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">رمز الأمان (CVV):</label>
                    <input type="password" required placeholder="•••" maxLength={3} className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-[#d4af37] via-[#c59b27] to-[#b8941e] text-white font-bold rounded-xl shadow-xs hover:brightness-105 mt-2"
                >
                  تأكيد خصم المبلغ وإصدار الإيصال
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* MODAL 2: LIVE OFFICIAL CERTIFICATE DOCUMENT VIEWER */}
      {previewingDoc && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-10 shadow-2xl border-4 border-[#0a2540] text-right relative">
            <button
              onClick={() => setPreviewingDoc(null)}
              className="absolute top-4 left-4 p-2 text-slate-400 hover:text-slate-800 rounded-full hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Document Header */}
            <div className="border-b-2 border-[#0a2540] pb-6 mb-6">
              <div className="flex items-center justify-between">
                <div className="text-right">
                  <div className="text-xs font-black text-[#0a2540]">جمهورية مصر العربية</div>
                  <div className="text-xs font-bold text-slate-700">وزارة التعليم العالي والبحث العلمي</div>
                  <div className="text-[11px] font-bold text-amber-800">المعهد التكنولوجي العالي ببني سويف</div>
                  <div className="text-[9px] text-slate-500 font-mono">قرار وزاري رقم 1964 لسنة 2020</div>
                </div>

                <div className="w-16 h-16 rounded-xl bg-white p-1 border border-slate-300 flex items-center justify-center shadow-xs">
                  <img src="/assets/images/logo.png" alt="شعار المعهد" className="w-full h-full object-contain" />
                </div>

                <div className="text-left font-mono text-xs">
                  <div>التاريخ: {new Date().toLocaleDateString('ar-EG')}</div>
                  <div className="text-[10px] text-slate-500">كود الوثيقة: HTI-2024-DOC</div>
                </div>
              </div>

              <div className="text-center mt-6">
                <h2 className="text-xl font-black text-[#0a2540] font-cairo underline decoration-2 decoration-[#d4af37] underline-offset-8">
                  {previewingDoc === 'military' ? 'إفـادة قيـد رسميـة (نمـوذج 2 جنـد)' : 'بيـان درجات أصلـي معتمـد'}
                </h2>
              </div>
            </div>

            {/* Document Body */}
            <div className="space-y-4 text-xs sm:text-sm text-slate-800 leading-loose">
              <p>
                يشهد <strong>المعهد التكنولوجي العالي بمحافظة بني سويف</strong> (المعتمد رسمياً بقرار وزير التعليم العالي رقم <strong>1964 لسنة 2020</strong> والخاضع لإشراف المجلس الأعلى للجامعات) بأن الطالب:
              </p>

              <div className="p-4 bg-slate-50 border border-slate-300 rounded-xl space-y-1.5 font-medium">
                <div>الاسم رباعياً: <strong className="text-base text-[#0a2540] font-bold">{student.full_name}</strong></div>
                <div>الرقم القومي: <strong className="font-mono">{student.national_id}</strong></div>
                <div>كود الطالب الجامعي: <strong className="font-mono text-[#b45309]">{student.student_code}</strong></div>
                <div>القسم الأكاديمي: <strong>{student.department?.name}</strong></div>
                <div>السنة الدراسية المقيد بها: <strong>الفرقة الثالثة (مرحلة البكالوريوس التكنولوجي)</strong></div>
                <div>العام الأكاديمي: <strong>2024 / 2025</strong></div>
                <div>الموقف من المصروفات: <strong className="text-emerald-700">مسدد لجميع الرسوم المقررة</strong></div>
              </div>

              <p>
                وهو طالب <strong>مقيد ومنتظم بالدراسة بالمعهد</strong> حتى تاريخه، وقد أعطيت له هذه الإفادة الرسمية بناءً على طلبه لتقديمها إلى <strong>منطقة التجنيد والتعبئة المختصة لإنهاء إجراءات تأجيل التجنيد الدراسي طبقاً للقانون</strong>، دون أدنى مسؤولية على المعهد تجاه حقوق الغير.
              </p>
            </div>

            {/* Signatures & Stamps */}
            <div className="grid grid-cols-3 gap-4 pt-10 mt-8 border-t border-slate-200 text-center text-xs">
              <div>
                <span className="text-slate-500 block mb-1">الموظف المختص</span>
                <strong className="text-slate-800">أ. نورهان سعيد</strong>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-slate-500 block mb-1">خاتم شعار المعهد</span>
                <div className="w-16 h-16 rounded-full border-2 border-red-700 flex items-center justify-center text-red-700 font-bold text-[9px] rotate-[-12deg] shadow-xs">
                  خاتم شعار المعهد<br />معتمد 1964
                </div>
              </div>
              <div>
                <span className="text-slate-500 block mb-1">عميد المعهد</span>
                <strong className="text-slate-800">أ.د. عميد المعهد</strong>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between">
              <span className="text-[10px] text-slate-400 font-mono">وثيقة مؤمنة إلكترونياً بباركود جامعي</span>
              <button
                onClick={() => window.print()}
                className="px-6 py-2.5 bg-[#0a2540] hover:bg-[#133863] text-white font-bold text-xs rounded-xl flex items-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>طباعة الوثيقة الرسمية فوراً</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
