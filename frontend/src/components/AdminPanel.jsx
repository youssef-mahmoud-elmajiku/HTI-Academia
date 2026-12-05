import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserPlus, 
  FileCheck, 
  Layers, 
  DollarSign, 
  MessageSquare, 
  Newspaper, 
  Search, 
  CheckCircle, 
  XCircle, 
  Plus, 
  Sparkles,
  ArrowRight,
  TrendingUp,
  Clock,
  Printer,
  Briefcase,
  Building2,
  CheckCircle2,
  Award,
  FileText,
  CreditCard,
  Eye,
  Check,
  ShieldCheck,
  Filter
} from 'lucide-react';
import { api } from '../services/api';

export default function AdminPanel({ onBackToHome }) {
  // Tabs: overview, students, staff, finance, documents, admissions, news, messages
  const [activeTab, setActiveTab] = useState('overview');
  const [overview, setOverview] = useState(null);
  const [students, setStudents] = useState([]);
  const [admissions, setAdmissions] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filters for Students
  const [searchStudent, setSearchStudent] = useState('');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('all');
  const [selectedYearFilter, setSelectedYearFilter] = useState('all');

  // Staff & Faculty State
  const [staffMembers, setStaffMembers] = useState([
    {
      id: 1,
      name: 'أ.د. محمد عبد الرحمن خليل',
      title: 'أستاذ مساعد ورئيس قسم نظم الحاسبات',
      category: 'هيئة التدريس',
      department: 'نظم وشبكات الحاسبات',
      email: 'm.abdelrahman@hightech.edu.eg',
      phone: '01001234567',
      courses: ['CS302 تطوير الويب', 'CS101 أساسيات البرمجة', 'CS401 الحوسبة السحابية'],
      salary: 18500,
      status: 'نشط'
    },
    {
      id: 2,
      name: 'م. أحمد جمال الدين محمود',
      title: 'مدرس مساعد - هندسة الميكاترونكس',
      category: 'الهيئة المعاونة',
      department: 'الميكاترونكس والأتمتة الصناعية',
      email: 'a.gamal@hightech.edu.eg',
      phone: '01123456789',
      courses: ['MEC201 المتحكمات الدقيقة', 'MEC305 نظم الروبوتات والـ PLC'],
      salary: 12400,
      status: 'نشط'
    },
    {
      id: 3,
      name: 'د. سارة محمود مصطفى',
      title: 'مدرس - قسم الطاقة الجديدة والمتجددة',
      category: 'هيئة التدريس',
      department: 'طاقة جديدة ومتجددة',
      email: 's.mahmoud@hightech.edu.eg',
      phone: '01234567890',
      courses: ['REN202 الخلايا الكهروضوئية', 'REN301 توربينات الرياح'],
      salary: 15200,
      status: 'نشط'
    },
    {
      id: 4,
      name: 'م. نورهان خالد رضوان',
      title: 'مهندسة معمل شبكات وأمن معلومات',
      category: 'الجهاز الفني والمعامل',
      department: 'نظم وشبكات الحاسبات',
      email: 'n.khaled@hightech.edu.eg',
      phone: '01098765432',
      courses: ['NET201 معمل الراوترات وسيسكو', 'NET303 الأمن السيبراني'],
      salary: 9800,
      status: 'نشط'
    },
    {
      id: 5,
      name: 'أ. عزت فاروق منصور',
      title: 'مدير عام شؤون الطلاب والامتحانات',
      category: 'الجهاز الإداري',
      department: 'الإدارة العامة لشؤون التعليم والطلاب',
      email: 'affairs@hightech.edu.eg',
      phone: '01029337792',
      courses: ['إدارة القيد والكنترول المركزي'],
      salary: 14000,
      status: 'نشط'
    },
    {
      id: 6,
      name: 'أ. أميرة عادل سليمان',
      title: 'رئيس قسم الحسابات والخزينة الجامعية',
      category: 'الجهاز الإداري',
      department: 'الإدارة المالية والخزينة',
      email: 'finance@hightech.edu.eg',
      phone: '01200249762',
      courses: ['إدارة تحصيل الرسوم والمدفوعات الإلكترونية'],
      salary: 13500,
      status: 'نشط'
    }
  ]);
  const [showAddStaffModal, setShowAddStaffModal] = useState(false);
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffTitle, setNewStaffTitle] = useState('');
  const [newStaffCategory, setNewStaffCategory] = useState('هيئة التدريس');
  const [newStaffDept, setNewStaffDept] = useState('نظم وشبكات الحاسبات');
  const [newStaffEmail, setNewStaffEmail] = useState('');
  const [newStaffPhone, setNewStaffPhone] = useState('');
  const [newStaffSalary, setNewStaffSalary] = useState('');

  // Finance & Treasury State
  const [financeTransactions, setFinanceTransactions] = useState([
    {
      id: 'REC-2026-901',
      student_code: '202410101',
      student_name: 'أحمد محمود حسن إبراهيم',
      department: 'نظم وشبكات الحاسبات',
      amount: 6375,
      type: 'سداد القسط الثاني (الفصل الدراسي الأول)',
      method: 'دفع إلكتروني (فوري / فيزا)',
      date: '2024-11-12',
      status: 'مكتمل ومؤكد'
    },
    {
      id: 'REC-2026-899',
      student_code: '202410102',
      student_name: 'سارة علي عبد الله عثمان',
      department: 'نظم وشبكات الحاسبات',
      amount: 12750,
      type: 'سداد كامل المصروفات السنوية',
      method: 'توريد نقدي بخزينة المعهد',
      date: '2024-11-10',
      status: 'مكتمل ومؤكد'
    },
    {
      id: 'REC-2026-895',
      student_code: '202410103',
      student_name: 'يوسف مصطفى إبراهيم أحمد',
      department: 'الميكاترونكس والأتمتة الصناعية',
      amount: 6375,
      type: 'سداد القسط الأول مع رسوم الكارنيه',
      method: 'تحويل بنكي (البنك الأهلي المصري)',
      date: '2024-11-08',
      status: 'مكتمل ومؤكد'
    },
    {
      id: 'REC-2026-880',
      student_code: '202410104',
      student_name: 'مريم خالد رضوان محمود',
      department: 'طاقة جديدة ومتجددة',
      amount: 6375,
      type: 'سداد القسط الأول',
      method: 'دفع إلكتروني (فوري)',
      date: '2024-11-05',
      status: 'مكتمل ومؤكد'
    }
  ]);
  const [showAddPaymentModal, setShowAddPaymentModal] = useState(false);
  const [paymentStudentCode, setPaymentStudentCode] = useState('');
  const [paymentStudentName, setPaymentStudentName] = useState('');
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentType, setPaymentType] = useState('سداد القسط الأول للعام 2026/2027');
  const [paymentMethod, setPaymentMethod] = useState('توريد نقدي بخزينة المعهد');
  const [activeReceiptToPrint, setActiveReceiptToPrint] = useState(null);

  // Document Requests & Approvals State
  const [documentRequests, setDocumentRequests] = useState([
    {
      id: 'DOC-8821',
      student_code: '202410101',
      student_name: 'أحمد محمود حسن إبراهيم',
      department: 'نظم وشبكات الحاسبات - برمجة',
      academic_year: 'الفرقة الثالثة',
      doc_type: 'إفادة قيد رسمية موجهة لمنطقة التجنيد والتعبئة (استمارة 2 جند)',
      request_date: '2024-11-12',
      status: 'معتمد ومختوم بالنسر',
      qr_code: 'HTI-BNS-VERIFY-8821',
      approved_at: '2024-11-12 11:30'
    },
    {
      id: 'DOC-8822',
      student_code: '202410102',
      student_name: 'سارة علي عبد الله عثمان',
      department: 'نظم وشبكات الحاسبات - شبكات',
      academic_year: 'الفرقة الثالثة',
      doc_type: 'بيان درجات رسمي معتمد للمقاصة الأكاديمية ونقل القيد',
      request_date: '2024-11-11',
      status: 'بانتظار اعتماد العميد',
      qr_code: 'HTI-BNS-VERIFY-8822',
      approved_at: null
    },
    {
      id: 'DOC-8823',
      student_code: '202410103',
      student_name: 'يوسف مصطفى إبراهيم أحمد',
      department: 'الميكاترونكس والأتمتة الصناعية',
      academic_year: 'الفرقة الثانية',
      doc_type: 'شهادة حسن سير وسلوك موجهة إلى وزارة التعليم العالي',
      request_date: '2024-11-10',
      status: 'بانتظار اعتماد العميد',
      qr_code: 'HTI-BNS-VERIFY-8823',
      approved_at: null
    },
    {
      id: 'DOC-8824',
      student_code: '202410104',
      student_name: 'مريم خالد رضوان محمود',
      department: 'طاقة جديدة ومتجددة',
      academic_year: 'الفرقة الأولى',
      doc_type: 'إفادة تسجيل وتدريب ميداني صيفي معتمدة',
      request_date: '2024-11-09',
      status: 'معتمد ومختوم بالنسر',
      qr_code: 'HTI-BNS-VERIFY-8824',
      approved_at: '2024-11-10 14:15'
    }
  ]);
  const [activeDocToPreview, setActiveDocToPreview] = useState(null);

  // News Modal State
  const [showAddNews, setShowAddNews] = useState(false);
  const [newNewsTitle, setNewNewsTitle] = useState('');
  const [newNewsCategory, setNewNewsCategory] = useState('أخبار المعهد');
  const [newNewsContent, setNewNewsContent] = useState('');

  // Reply Message State
  const [replyingMessage, setReplyingMessage] = useState(null);
  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [ov, st, adm, msg] = await Promise.all([
        api.getAdminOverview(),
        api.getAdminStudents(),
        api.getAdminAdmissions(),
        api.getAdminMessages(),
      ]);

      if (ov.success) setOverview(ov);
      if (st.success) setStudents(st.students?.data || st.students || []);
      if (adm.success) setAdmissions(adm.admissions?.data || adm.admissions || []);
      if (msg.success) setMessages(msg.messages || []);
    } catch (err) {
      console.error('Error loading admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateAdmission = async (id, status, notes) => {
    try {
      const res = await api.updateAdmissionStatus(id, status, notes);
      if (res.success) {
        setAdmissions(prev => prev.map(a => a.id === id ? { ...a, status, review_notes: notes } : a));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleApproveDocument = (docId) => {
    setDocumentRequests(prev => prev.map(d => {
      if (d.id === docId) {
        return {
          ...d,
          status: 'معتمد ومختوم بالنسر',
          approved_at: new Date().toLocaleDateString('ar-EG') + ' ' + new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
        };
      }
      return d;
    }));
  };

  const handleAddStaffMember = (e) => {
    e.preventDefault();
    if (!newStaffName || !newStaffTitle) return;

    const newStaff = {
      id: Date.now(),
      name: newStaffName,
      title: newStaffTitle,
      category: newStaffCategory,
      department: newStaffDept,
      email: newStaffEmail || 'staff@hightech.edu.eg',
      phone: newStaffPhone || '01200000000',
      courses: ['تدريس المواد التخصصية'],
      salary: Number(newStaffSalary) || 12000,
      status: 'نشط'
    };

    setStaffMembers(prev => [newStaff, ...prev]);
    setShowAddStaffModal(false);
    setNewStaffName('');
    setNewStaffTitle('');
    setNewStaffEmail('');
    setNewStaffPhone('');
    setNewStaffSalary('');
  };

  const handleRecordPayment = (e) => {
    e.preventDefault();
    if (!paymentStudentName || !paymentAmount) return;

    const newRec = {
      id: `REC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      student_code: paymentStudentCode || '202410101',
      student_name: paymentStudentName,
      department: 'نظم وشبكات الحاسبات',
      amount: Number(paymentAmount),
      type: paymentType,
      method: paymentMethod,
      date: new Date().toISOString().split('T')[0],
      status: 'مكتمل ومؤكد'
    };

    setFinanceTransactions(prev => [newRec, ...prev]);
    setShowAddPaymentModal(false);
    setPaymentStudentCode('');
    setPaymentStudentName('');
    setPaymentAmount('');
    setActiveReceiptToPrint(newRec);
  };

  const handlePostNews = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/v1/admin/news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newNewsTitle,
          category: newNewsCategory,
          content: newNewsContent,
          is_pinned: false,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setShowAddNews(false);
        setNewNewsTitle('');
        setNewNewsContent('');
        loadAdminData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!replyingMessage) return;
    try {
      const res = await api.replyMessage(replyingMessage.id, replyText);
      if (res.success) {
        setMessages(prev => prev.map(m => m.id === replyingMessage.id ? { ...m, is_read: true, reply: replyText } : m));
        setReplyingMessage(null);
        setReplyText('');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Filtered Students
  const filteredStudents = students.filter(s => {
    const matchSearch = s.full_name?.toLowerCase().includes(searchStudent.toLowerCase()) ||
      s.student_code?.includes(searchStudent) ||
      s.national_id?.includes(searchStudent);

    const matchDept = selectedDeptFilter === 'all' || s.department?.name?.includes(selectedDeptFilter);
    const matchYear = selectedYearFilter === 'all' || s.academic_year === selectedYearFilter;

    return matchSearch && matchDept && matchYear;
  });

  // Calculate Total Treasury Collections
  const totalTreasuryCollected = financeTransactions.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="min-h-screen bg-slate-100/70 pb-24 font-cairo">
      {/* 1. Top Admin Header */}
      <div className="bg-[#0a2540] text-white pt-8 pb-16 px-4 sm:px-8 shadow-md border-b-4 border-[#d4af37]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md p-2 border border-white/20 flex items-center justify-center shrink-0">
              <img 
                src="/assets/images/logo.png" 
                alt="HTI Logo" 
                className="w-full h-full object-contain"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="text-xs font-bold bg-[#d4af37] text-slate-950 px-2.5 py-0.5 rounded-full shadow-xs">
                  بوابة الإدارة المركزية والتحكم الأكاديمي (ERP)
                </span>
                <span className="text-xs text-slate-300 font-medium hidden sm:inline">
                  • قرار وزاري رقم 1964 لسنة 2020
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">
                المعهد التكنولوجي العالي ببني سويف
              </h1>
              <p className="text-xs text-slate-300 mt-1">
                نظام الإدارة الجامعية المتكامل: شؤون الطلاب، أعضاء هيئة التدريس، الخزينة، التوثيق، والتنسيق الإلكتروني
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl border border-white/15 transition-all shadow-xs"
              title="طباعة التقرير العام"
            >
              <Printer className="w-4 h-4 text-[#d4af37]" />
              <span className="hidden sm:inline">طباعة التقرير</span>
            </button>

            <button
              onClick={onBackToHome}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-[#d4af37] to-[#c59b27] hover:brightness-105 text-slate-950 text-xs font-black rounded-xl shadow-md transition-all"
            >
              <span>العودة للموقع الرئيسي</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 -mt-8">
        
        {/* KPI Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold mb-1">
              <span>إجمالي الطلاب المسجلين:</span>
              <Users className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">
              {overview?.metrics?.total_students?.toLocaleString() || '1,253'}
            </div>
            <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-bold mt-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>4 أقسام تكنولوجية معتمدة</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold mb-1">
              <span>هيئة التدريس والموظفين:</span>
              <Briefcase className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-purple-800 font-mono">
              {staffMembers.length}
            </div>
            <span className="text-[11px] text-purple-700 font-bold mt-1 block">
              دكاترة، معيدين، وكادر إداري
            </span>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold mb-1">
              <span>طلبات التنسيق والقبول:</span>
              <FileCheck className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-indigo-700 font-mono">
              {overview?.metrics?.admissions_total || admissions.length}
            </div>
            <span className="text-[11px] text-blue-600 font-bold mt-1 block">
              {overview?.metrics?.pending_admissions || 2} استمارة جديدة قيد المراجعة
            </span>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold mb-1">
              <span>إجمالي إيرادات الخزينة:</span>
              <DollarSign className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-700 font-mono">
              {totalTreasuryCollected.toLocaleString()} ج.م
            </div>
            <span className="text-[11px] text-slate-500 mt-1 block">
              العام الجامعي 2026 / 2027
            </span>
          </div>
        </div>

        {/* Tab Navigation Ribbon */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-slate-200 no-scrollbar">
          {[
            { id: 'overview', label: 'المؤشرات العامة', icon: Layers },
            { id: 'students', label: 'شؤون وسجلات الطلاب', icon: Users },
            { id: 'staff', label: 'هيئة التدريس والموظفين', icon: Briefcase },
            { id: 'finance', label: 'الخزينة والمالية الجامعية', icon: DollarSign },
            { id: 'documents', label: 'توثيق واعتماد الشهادات', icon: Award },
            { id: 'admissions', label: 'طلبات التقديم والتنسيق', icon: FileCheck },
            { id: 'news', label: 'المركز الإعلامي والأخبار', icon: Newspaper },
            { id: 'messages', label: 'استفسارات الدعم الفني', icon: MessageSquare },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold rounded-2xl whitespace-nowrap transition-all shadow-xs ${
                  isActive
                    ? 'bg-[#0a2540] text-white border-2 border-[#d4af37]'
                    : 'bg-white text-slate-700 hover:bg-slate-50 hover:text-[#0a2540] border border-slate-200'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#d4af37]' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ======================================================== */}
        {/* TAB 1: OVERVIEW */}
        {/* ======================================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Department Distribution */}
              <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between pb-3 mb-6 border-b border-slate-100">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Layers className="w-5 h-5 text-blue-600" />
                    <span>توزيع الطلاب على الأقسام التكنولوجية الأربعة</span>
                  </h3>
                  <span className="text-xs font-mono font-bold text-slate-500">1,253 طالب</span>
                </div>
                <div className="space-y-4">
                  {[
                    { name: 'نظم وشبكات الحاسبات - تخصص برمجة', pct: 38, count: 476, color: 'bg-blue-600' },
                    { name: 'نظم وشبكات الحاسبات - تخصص شبكات وأمن معلومات', pct: 26, count: 325, color: 'bg-indigo-600' },
                    { name: 'الميكاترونكس والأتمتة الصناعية والروبوتات', pct: 20, count: 250, color: 'bg-emerald-600' },
                    { name: 'طاقة جديدة ومتجددة (شمسية ورياح)', pct: 16, count: 202, color: 'bg-amber-600' },
                  ].map((dept, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-bold text-slate-800">
                        <span>{dept.name}</span>
                        <span className="font-mono text-slate-600">{dept.count} طالب ({dept.pct}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                        <div className={`h-full ${dept.color} rounded-full transition-all duration-500`} style={{ width: `${dept.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Admin Actions & Institutional Summary */}
              <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 pb-3 mb-4 border-b border-slate-100 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-500" />
                    <span>إجراءات إدارية سريعة</span>
                  </h3>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <button
                      onClick={() => { setActiveTab('finance'); setShowAddPaymentModal(true); }}
                      className="p-4 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-right transition-all group"
                    >
                      <DollarSign className="w-5 h-5 text-emerald-600 mb-2 group-hover:scale-110 transition-transform" />
                      <div className="font-bold text-xs text-emerald-950">تسجيل سداد رسوم دراسية</div>
                      <div className="text-[10px] text-emerald-700 mt-0.5">إصدار وصل توريد خزينة فوري</div>
                    </button>

                    <button
                      onClick={() => { setActiveTab('documents'); }}
                      className="p-4 rounded-2xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-right transition-all group"
                    >
                      <Award className="w-5 h-5 text-blue-600 mb-2 group-hover:scale-110 transition-transform" />
                      <div className="font-bold text-xs text-blue-950">اعتماد شهادات وإفادات القيد</div>
                      <div className="text-[10px] text-blue-700 mt-0.5">استخراج أوراق التجنيد والمقاصة</div>
                    </button>

                    <button
                      onClick={() => { setActiveTab('staff'); setShowAddStaffModal(true); }}
                      className="p-4 rounded-2xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-right transition-all group"
                    >
                      <UserPlus className="w-5 h-5 text-purple-600 mb-2 group-hover:scale-110 transition-transform" />
                      <div className="font-bold text-xs text-purple-950">إضافة عضو هيئة تدريس</div>
                      <div className="text-[10px] text-purple-700 mt-0.5">تسجيل دكتور أو معيد جديد</div>
                    </button>

                    <button
                      onClick={() => { setActiveTab('news'); setShowAddNews(true); }}
                      className="p-4 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-right transition-all group"
                    >
                      <Newspaper className="w-5 h-5 text-amber-600 mb-2 group-hover:scale-110 transition-transform" />
                      <div className="font-bold text-xs text-amber-950">نشر بيان صحفي رسمي</div>
                      <div className="text-[10px] text-amber-700 mt-0.5">إعلان نتائج أو جداول امتحانات</div>
                    </button>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/90 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-slate-800">حالة الربط مع المجلس الأعلى للجامعات:</span>
                  </div>
                  <span className="font-bold text-emerald-700 bg-emerald-100/70 px-2.5 py-0.5 rounded-lg border border-emerald-200">
                    متصل ومتزامن لحظياً
                  </span>
                </div>
              </div>
            </div>

            {/* Recent Admissions & Pending Documents */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-indigo-600" />
                    <span>أحدث طلبات الالتحاق الواردة عبر الموقع</span>
                  </h3>
                  <button onClick={() => setActiveTab('admissions')} className="text-xs font-bold text-indigo-600 hover:underline">
                    عرض الكل
                  </button>
                </div>
                <div className="space-y-3">
                  {admissions.slice(0, 4).map((a, idx) => (
                    <div key={idx} className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-between gap-3">
                      <div>
                        <div className="font-bold text-xs text-slate-900">{a.full_name}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          استمارة: <span className="font-mono">{a.application_no}</span> • {a.qualification}
                        </div>
                      </div>
                      <div className="text-left">
                        <span className="text-xs font-bold text-blue-700 font-mono block">{a.percentage}%</span>
                        <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md inline-block">
                          {a.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Award className="w-5 h-5 text-[#d4af37]" />
                    <span>طلبات إفادات القيد والشهادات الطلابية</span>
                  </h3>
                  <button onClick={() => setActiveTab('documents')} className="text-xs font-bold text-[#b45309] hover:underline">
                    إدارة الاعتمادات
                  </button>
                </div>
                <div className="space-y-3">
                  {documentRequests.slice(0, 4).map((doc, idx) => (
                    <div key={idx} className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-between gap-3">
                      <div>
                        <div className="font-bold text-xs text-slate-900">{doc.student_name}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{doc.doc_type}</div>
                      </div>
                      <div className="shrink-0 text-left">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                          doc.status.includes('معتمد') 
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {doc.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: STUDENTS MANAGEMENT */}
        {/* ======================================================== */}
        {activeTab === 'students' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100 mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span>دليل وسجلات الطلاب المقيدين</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  متابعة الملفات الأكاديمية، المعدل التراكمي (GPA)، وساعات الفصل الدراسي
                </p>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>طباعة كشف الطلاب</span>
                </button>
              </div>
            </div>

            {/* Filter Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                <input
                  type="text"
                  value={searchStudent}
                  onChange={(e) => setSearchStudent(e.target.value)}
                  placeholder="بحث بالاسم أو الكود أو الرقم القومي..."
                  className="w-full pr-9 pl-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-[#0a2540]"
                />
              </div>

              <div>
                <select
                  value={selectedDeptFilter}
                  onChange={(e) => setSelectedDeptFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-hidden"
                >
                  <option value="all">جميع التخصصات والأقسام</option>
                  <option value="برمجة">نظم وشبكات الحاسبات - برمجة</option>
                  <option value="شبكات">نظم وشبكات الحاسبات - شبكات</option>
                  <option value="ميكاترونكس">الميكاترونكس والأتمتة الصناعية</option>
                  <option value="طاقة">طاقة جديدة ومتجددة</option>
                </select>
              </div>

              <div>
                <select
                  value={selectedYearFilter}
                  onChange={(e) => setSelectedYearFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-hidden"
                >
                  <option value="all">جميع الفرق الدراسية</option>
                  <option value="الفرقة الأولى">الفرقة الأولى</option>
                  <option value="الفرقة الثانية">الفرقة الثانية</option>
                  <option value="الفرقة الثالثة">الفرقة الثالثة</option>
                  <option value="الفرقة الرابعة">الفرقة الرابعة</option>
                </select>
              </div>
            </div>

            {/* Students Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="bg-slate-100/80 text-slate-700 font-bold border-b border-slate-200">
                    <th className="py-3 px-3 rounded-r-xl">كود الطالب</th>
                    <th className="py-3 px-3">اسم الطالب بالكامل</th>
                    <th className="py-3 px-2">الرقم القومي</th>
                    <th className="py-3 px-3">القسم التكنولوجي</th>
                    <th className="py-3 px-2 text-center">الفرقة</th>
                    <th className="py-3 px-2 text-center">المعدل (CGPA)</th>
                    <th className="py-3 px-2 text-center">الساعات المنجزة</th>
                    <th className="py-3 px-3 text-center">حالة القيد</th>
                    <th className="py-3 px-3 text-center rounded-l-xl">إجراءات سريعة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredStudents.map((st) => (
                    <tr key={st.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 px-3 font-mono font-bold text-blue-800">{st.student_code}</td>
                      <td className="py-3.5 px-3 font-bold text-slate-900">{st.full_name}</td>
                      <td className="py-3.5 px-2 font-mono text-slate-600">{st.national_id}</td>
                      <td className="py-3.5 px-3 text-slate-700">{st.department?.name || 'قسم البرمجة'}</td>
                      <td className="py-3.5 px-2 text-center font-bold text-slate-800">{st.academic_year}</td>
                      <td className="py-3.5 px-2 text-center font-black text-blue-700 font-mono">{st.gpa}</td>
                      <td className="py-3.5 px-2 text-center text-slate-600 font-mono">{st.total_credit_hours} س</td>
                      <td className="py-3.5 px-3 text-center">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {st.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center">
                        <button
                          onClick={() => {
                            setActiveDocToPreview({
                              id: `ST-FILE-${st.student_code}`,
                              student_code: st.student_code,
                              student_name: st.full_name,
                              department: st.department?.name || 'نظم وشبكات الحاسبات',
                              academic_year: st.academic_year,
                              doc_type: 'بيان درجات وسجل أكاديمي كامل معتمد',
                              status: 'معتمد ومختوم بالنسر',
                              qr_code: `HTI-BNS-VERIFY-${st.student_code}`,
                              approved_at: '2024-11-12'
                            });
                          }}
                          className="px-2.5 py-1 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-1"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>عرض السجل</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 3: STAFF & FACULTY MANAGEMENT */}
        {/* ======================================================== */}
        {activeTab === 'staff' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-purple-600" />
                  <span>دليل وإدارة أعضاء هيئة التدريس والجهاز الإداري</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  بيانات السادة الأساتذة، المدرسين، المعيدين، ومسؤولي الأقسام والمعامل
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowAddStaffModal(true)}
                  className="flex items-center gap-1.5 px-4 py-2.5 bg-[#0a2540] hover:bg-[#133863] text-white text-xs font-bold rounded-xl shadow-xs transition-all"
                >
                  <Plus className="w-4 h-4 text-[#d4af37]" />
                  <span>إضافة عضو جديد</span>
                </button>
              </div>
            </div>

            {/* Staff Grid Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {staffMembers.map((member) => (
                <div 
                  key={member.id} 
                  className="bg-slate-50/70 border border-slate-200 rounded-2xl p-5 hover:border-purple-300 hover:bg-purple-50/20 transition-all shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-100 text-purple-800 border border-purple-200">
                        {member.category}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {member.status}
                      </span>
                    </div>

                    <h4 className="font-bold text-sm text-slate-900 mb-1">{member.name}</h4>
                    <p className="text-xs text-purple-900 font-semibold mb-3">{member.title}</p>

                    <div className="space-y-1.5 text-xs text-slate-600 mb-4 bg-white p-3 rounded-xl border border-slate-200/80">
                      <div className="flex justify-between">
                        <span className="text-slate-400">القسم:</span>
                        <span className="font-semibold text-slate-800">{member.department}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">البريد:</span>
                        <span className="font-mono text-slate-700 text-[11px]">{member.email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">الهاتف:</span>
                        <span className="font-mono text-slate-700" dir="ltr">{member.phone}</span>
                      </div>
                      <div className="flex justify-between border-t border-slate-100 pt-1.5 mt-1.5">
                        <span className="text-slate-400">الراتب الأساسي:</span>
                        <span className="font-mono font-bold text-emerald-700">{member.salary.toLocaleString()} ج.م</span>
                      </div>
                    </div>

                    <div className="text-[11px]">
                      <span className="font-bold text-slate-700 block mb-1">المقررات والتكليفات الأكاديمية:</span>
                      <div className="flex flex-wrap gap-1">
                        {member.courses.map((c, i) => (
                          <span key={i} className="bg-slate-200/70 text-slate-800 text-[10px] font-medium px-2 py-0.5 rounded-md">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-mono">ID: STF-{member.id}</span>
                    <button
                      onClick={() => alert(`تم تحديد ملف ${member.name} للمراجعة الإدارية`)}
                      className="text-xs font-bold text-purple-700 hover:text-purple-900"
                    >
                      تعديل البيانات
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 4: FINANCE & TUITION TREASURY */}
        {/* ======================================================== */}
        {activeTab === 'finance' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-[#0a2540] to-[#133863] text-white rounded-3xl p-6 sm:p-8 shadow-sm">
                <span className="text-xs font-bold text-[#d4af37] block mb-2">إجمالي تحصيلات الخزينة الأكاديمية</span>
                <div className="text-3xl sm:text-4xl font-black font-mono text-white mb-2">
                  {totalTreasuryCollected.toLocaleString()} ج.م
                </div>
                <p className="text-xs text-slate-300">
                  تشمل المصروفات الدراسية، رسوم المقاصة، الكارنيهات، ورسوم استخراج الشهادات المعتمدة.
                </p>
                <button
                  onClick={() => setShowAddPaymentModal(true)}
                  className="w-full mt-6 py-3 bg-[#d4af37] hover:brightness-105 text-slate-950 font-black text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>تسجيل عملية سداد جديدة بخزينة المعهد</span>
                </button>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-sm text-slate-900 mb-3 flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-emerald-600" />
                    <span>توزيع طرق الدفع المعتمدة بالمعهد</span>
                  </h4>
                  <div className="space-y-3 text-xs">
                    <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
                      <span className="text-slate-600">فوري والمدفوعات الإلكترونية:</span>
                      <span className="font-bold text-slate-900 font-mono">60%</span>
                    </div>
                    <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
                      <span className="text-slate-600">توريد نقدي بخزينة المعهد:</span>
                      <span className="font-bold text-slate-900 font-mono">25%</span>
                    </div>
                    <div className="flex justify-between items-center py-1.5">
                      <span className="text-slate-600">تحويلات بنكية (الأهلي / مصر):</span>
                      <span className="font-bold text-slate-900 font-mono">15%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-50 text-emerald-800 text-[11px] p-3 rounded-xl border border-emerald-200 font-semibold mt-4">
                  جميع الرسوم مودعة في الحساب البنكي الرسمي للمعهد التكنولوجي العالي ببني سويف.
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-sm text-slate-900 mb-2 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                    <span>تقرير الاستحقاق للعام 2026 / 2027</span>
                  </h4>
                  <p className="text-xs text-slate-500 mb-4">
                    المصروفات السنوية الرسمية: 12,750 ج.م على قسطين متساويين (6,375 ج.م لكل فصل دراسي).
                  </p>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">نسبة سداد القسط الأول:</span>
                      <span className="font-bold text-emerald-700">92%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">الطلاب المستحق عليهم سداد:</span>
                      <span className="font-bold text-amber-700">102 طالب</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => window.print()}
                  className="w-full mt-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>طباعة كشف ميزانية الفصل الدراسي</span>
                </button>
              </div>
            </div>

            {/* Transactions Table */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">سجل إيصالات وتوريدات الخزينة</h3>
                  <p className="text-xs text-slate-500 mt-0.5">عمليات السداد المكتملة وإيصالات التوريد الرسمية</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                      <th className="py-3 px-3 rounded-r-xl">رقم الإيصال</th>
                      <th className="py-3 px-3">كود الطالب</th>
                      <th className="py-3 px-3">اسم الطالب</th>
                      <th className="py-3 px-3">بيان السداد</th>
                      <th className="py-3 px-3 text-center">المبلغ</th>
                      <th className="py-3 px-3">طريقة الدفع</th>
                      <th className="py-3 px-2 text-center">التاريخ</th>
                      <th className="py-3 px-3 text-center rounded-l-xl">الإجراء</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {financeTransactions.map((tx) => (
                      <tr key={tx.id} className="hover:bg-slate-50">
                        <td className="py-3.5 px-3 font-mono font-bold text-blue-800">{tx.id}</td>
                        <td className="py-3.5 px-3 font-mono text-slate-700">{tx.student_code}</td>
                        <td className="py-3.5 px-3 font-bold text-slate-900">{tx.student_name}</td>
                        <td className="py-3.5 px-3 text-slate-600">{tx.type}</td>
                        <td className="py-3.5 px-3 text-center font-black text-emerald-700 font-mono">
                          {tx.amount.toLocaleString()} ج.م
                        </td>
                        <td className="py-3.5 px-3 text-slate-600">{tx.method}</td>
                        <td className="py-3.5 px-2 text-center font-mono text-slate-500">{tx.date}</td>
                        <td className="py-3.5 px-3 text-center">
                          <button
                            onClick={() => setActiveReceiptToPrint(tx)}
                            className="px-3 py-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-1"
                          >
                            <Printer className="w-3.5 h-3.5" />
                            <span>طباعة إيصال رسمي</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 5: DOCUMENT APPROVALS & LIVE SEAL */}
        {/* ======================================================== */}
        {activeTab === 'documents' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#d4af37]" />
                  <span>اعتماد وتوثيق الشهادات وإفادات القيد الرسمية (ختم النسر)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  فحص طلبات الطلاب، التوقيع الإلكتروني لعميد المعهد، وتوليد باركود التحقق الرقمي
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <th className="py-3 px-3 rounded-r-xl">رقم الطلب</th>
                    <th className="py-3 px-3">اسم الطالب</th>
                    <th className="py-3 px-2">كود الطالب</th>
                    <th className="py-3 px-3">نوع الوثيقة المطلوبة</th>
                    <th className="py-3 px-2 text-center">تاريخ الطلب</th>
                    <th className="py-3 px-3 text-center">حالة الاعتماد</th>
                    <th className="py-3 px-4 text-center rounded-l-xl">الإجراء الإداري</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {documentRequests.map((doc) => (
                    <tr key={doc.id} className="hover:bg-slate-50">
                      <td className="py-3.5 px-3 font-mono font-bold text-blue-800">{doc.id}</td>
                      <td className="py-3.5 px-3 font-bold text-slate-900">{doc.student_name}</td>
                      <td className="py-3.5 px-2 font-mono text-slate-600">{doc.student_code}</td>
                      <td className="py-3.5 px-3 font-medium text-slate-800">{doc.doc_type}</td>
                      <td className="py-3.5 px-2 text-center font-mono text-slate-500">{doc.request_date}</td>
                      <td className="py-3.5 px-3 text-center">
                        <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                          doc.status.includes('معتمد')
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {doc.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          {!doc.status.includes('معتمد') ? (
                            <button
                              onClick={() => handleApproveDocument(doc.id)}
                              className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>اعتماد وختم</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => setActiveDocToPreview(doc)}
                              className="px-3 py-1.5 bg-[#0a2540] hover:bg-[#133863] text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1"
                            >
                              <Eye className="w-3.5 h-3.5 text-[#d4af37]" />
                              <span>معاينة وطباعة الوثيقة</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 6: ADMISSIONS PIPELINE */}
        {/* ======================================================== */}
        {activeTab === 'admissions' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-indigo-600" />
                  <span>إدارة ومراجعة طلبات التقديم والتنسيق الإلكتروني</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  فحص شهادات الثانوية العامة والدبلومات الفنية والمعاهد، واعتماد القبول النهائي
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>طباعة كشف المقبولين</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <th className="py-3 px-3 rounded-r-xl">رقم الاستمارة</th>
                    <th className="py-3 px-3">اسم المتقدم</th>
                    <th className="py-3 px-2">الرقم القومي</th>
                    <th className="py-3 px-2">الهاتف</th>
                    <th className="py-3 px-2">نوع المؤهل</th>
                    <th className="py-3 px-2 text-center">النسبة (%)</th>
                    <th className="py-3 px-3">الرغبة الأولى</th>
                    <th className="py-3 px-2 text-center">حالة القبول</th>
                    <th className="py-3 px-3 text-center rounded-l-xl">القرار الإداري</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {admissions.map((adm) => (
                    <tr key={adm.id} className="hover:bg-slate-50">
                      <td className="py-3.5 px-3 font-mono font-bold text-blue-800">{adm.application_no}</td>
                      <td className="py-3.5 px-3 font-bold text-slate-900">{adm.full_name}</td>
                      <td className="py-3.5 px-2 font-mono text-slate-600">{adm.national_id}</td>
                      <td className="py-3.5 px-2 font-mono text-slate-700" dir="ltr">{adm.phone}</td>
                      <td className="py-3.5 px-2 text-slate-600">{adm.qualification}</td>
                      <td className="py-3.5 px-2 text-center font-black text-blue-700 font-mono">{adm.percentage}%</td>
                      <td className="py-3.5 px-3 text-slate-800 font-medium">
                        {adm.first_choice?.name || 'برمجة الحاسبات'}
                      </td>
                      <td className="py-3.5 px-2 text-center">
                        <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                          adm.status.includes('مقبول')
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : adm.status.includes('مرفوض')
                            ? 'bg-rose-50 text-rose-800 border border-rose-200'
                            : 'bg-blue-50 text-blue-800 border border-blue-200'
                        }`}>
                          {adm.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => handleUpdateAdmission(adm.id, 'مقبول نهائياً', 'تم استيفاء جميع الأوراق واعتماد القيد')}
                            title="قبول نهائي واعتماد الملف"
                            className="p-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-xs font-bold transition-colors"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleUpdateAdmission(adm.id, 'مرفوض', 'عدم استيفاء الحد الأدنى للنسبة المقررة')}
                            title="رفض الطلب"
                            className="p-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg text-xs font-bold transition-colors"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 7: NEWS & MEDIA CMS */}
        {/* ======================================================== */}
        {activeTab === 'news' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Newspaper className="w-5 h-5 text-amber-600" />
                  <span>المركز الإعلامي وإدارة الأخبار الرسمية</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">نشر القرارات والفعاليات والأنشطة الطلابية بالموقع</p>
              </div>

              <button
                onClick={() => setShowAddNews(true)}
                className="flex items-center gap-1.5 px-4 py-2.5 bg-[#0a2540] hover:bg-[#133863] text-white text-xs font-bold rounded-xl shadow-xs transition-all"
              >
                <Plus className="w-4 h-4 text-[#d4af37]" />
                <span>نشر خبر جديد</span>
              </button>
            </div>

            <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-600 leading-relaxed">
              <h4 className="font-bold text-sm text-slate-900 mb-2">تعليمات النشر الإعلامي:</h4>
              <p>
                يتم نشر الأخبار والبيانات الرسمية الصادرة عن عمادة المعهد بعد التدقيق اللغوي، وتظهر مباشرة في واجهة الموقع للمجتمع والطلاب مع إمكانية تمييز الأخبار الهامة والعاجلة.
              </p>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 8: MESSAGES & SUPPORT INBOX */}
        {/* ======================================================== */}
        {activeTab === 'messages' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            <div className="pb-4 border-b border-slate-100 mb-6">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-blue-600" />
                <span>صندوق رسائل واستفسارات الدعم الفني والقبول</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">متابعة رسائل أولياء الأمور والطلاب والرد الفوري عليها</p>
            </div>

            <div className="space-y-4">
              {messages.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs">لا توجد رسائل جديدة حالياً.</div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-5 rounded-2xl border transition-colors ${
                      msg.is_read ? 'bg-slate-50 border-slate-200' : 'bg-blue-50/50 border-blue-200'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <div>
                        <span className="font-bold text-sm text-slate-900">{msg.name}</span>
                        <span className="text-xs text-slate-500 mr-2 font-mono">({msg.phone} • {msg.email})</span>
                      </div>
                      <span className="text-xs font-bold text-blue-800 bg-white px-2.5 py-0.5 rounded-lg border border-slate-200">
                        {msg.subject}
                      </span>
                    </div>

                    <p className="text-xs text-slate-700 leading-relaxed bg-white p-3.5 rounded-xl border border-slate-200/80 mb-3">
                      {msg.message}
                    </p>

                    {msg.reply && (
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-900 mb-3">
                        <span className="font-bold block mb-1">رد الإدارة المعتمد:</span>
                        {msg.reply}
                      </div>
                    )}

                    <div className="flex items-center justify-end">
                      <button
                        onClick={() => setReplyingMessage(msg)}
                        className="px-4 py-1.5 bg-[#0a2540] hover:bg-[#133863] text-white text-xs font-bold rounded-xl transition-colors"
                      >
                        {msg.reply ? 'تعديل الرد' : 'إرسال رد رسمي'}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

      </div>

      {/* ======================================================== */}
      {/* MODAL 1: ADD STAFF MEMBER */}
      {/* ======================================================== */}
      {showAddStaffModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-in fade-in">
            <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-purple-600" />
              <span>إضافة عضو جديد بالكادر الأكاديمي أو الإداري</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">أدخل بيانات العضو الجديد للربط مع جداول التدريس والمرتبات</p>

            <form onSubmit={handleAddStaffMember} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">الاسم بالكامل واللقب الأكاديمي:</label>
                <input
                  type="text"
                  required
                  value={newStaffName}
                  onChange={(e) => setNewStaffName(e.target.value)}
                  placeholder="مثال: د. حسام عبد الفتاح الشيمي"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">المسمى الوظيفي:</label>
                  <input
                    type="text"
                    required
                    value={newStaffTitle}
                    onChange={(e) => setNewStaffTitle(e.target.value)}
                    placeholder="مثال: مدرس مساعد بقسم الحاسبات"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">الفئة:</label>
                  <select
                    value={newStaffCategory}
                    onChange={(e) => setNewStaffCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  >
                    <option value="هيئة التدريس">هيئة التدريس</option>
                    <option value="الهيئة المعاونة">الهيئة المعاونة</option>
                    <option value="الجهاز الفني والمعامل">الجهاز الفني والمعامل</option>
                    <option value="الجهاز الإداري">الجهاز الإداري</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">القسم الأكاديمي / الإدارة:</label>
                <select
                  value={newStaffDept}
                  onChange={(e) => setNewStaffDept(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                >
                  <option value="نظم وشبكات الحاسبات">نظم وشبكات الحاسبات</option>
                  <option value="الميكاترونكس والأتمتة الصناعية">الميكاترونكس والأتمتة الصناعية</option>
                  <option value="طاقة جديدة ومتجددة">طاقة جديدة ومتجددة</option>
                  <option value="الإدارة العامة لشؤون التعليم والطلاب">الإدارة العامة لشؤون التعليم والطلاب</option>
                  <option value="الإدارة المالية والخزينة">الإدارة المالية والخزينة</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">البريد الإلكتروني الجامعي:</label>
                  <input
                    type="email"
                    value={newStaffEmail}
                    onChange={(e) => setNewStaffEmail(e.target.value)}
                    placeholder="name@hightech.edu.eg"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">رقم الهاتف:</label>
                  <input
                    type="text"
                    value={newStaffPhone}
                    onChange={(e) => setNewStaffPhone(e.target.value)}
                    placeholder="010XXXXXXXX"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">الراتب الأساسي (ج.م):</label>
                <input
                  type="number"
                  value={newStaffSalary}
                  onChange={(e) => setNewStaffSalary(e.target.value)}
                  placeholder="مثال: 14500"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddStaffModal(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl font-bold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#0a2540] hover:bg-[#133863] text-white font-bold rounded-xl shadow-xs"
                >
                  إضافة وتسجيل
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: ADD TREASURY PAYMENT */}
      {/* ======================================================== */}
      {showAddPaymentModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-in fade-in">
            <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-600" />
              <span>تسجيل سداد نقدي أو إلكتروني جديد</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">إصدار إيصال توريد مالي معتمد للطالب فوراً</p>

            <form onSubmit={handleRecordPayment} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">كود الطالب الأكاديمي:</label>
                  <input
                    type="text"
                    required
                    value={paymentStudentCode}
                    onChange={(e) => setPaymentStudentCode(e.target.value)}
                    placeholder="مثال: 202410101"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">اسم الطالب:</label>
                  <input
                    type="text"
                    required
                    value={paymentStudentName}
                    onChange={(e) => setPaymentStudentName(e.target.value)}
                    placeholder="اسم الطالب بالكامل"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">المبلغ المحصل (ج.م):</label>
                <input
                  type="number"
                  required
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  placeholder="مثال: 6375"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm font-bold text-emerald-700"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">بند التوريد:</label>
                <select
                  value={paymentType}
                  onChange={(e) => setPaymentType(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                >
                  <option value="سداد القسط الأول للعام 2026/2027">سداد القسط الأول للعام 2026/2027 (6,375 ج.م)</option>
                  <option value="سداد القسط الثاني للعام 2026/2027">سداد القسط الثاني للعام 2026/2027 (6,375 ج.م)</option>
                  <option value="سداد كامل المصروفات السنوية">سداد كامل المصروفات السنوية (12,750 ج.م)</option>
                  <option value="رسوم استخراج شهادات وإفادة قيد">رسوم استخراج شهادات وإفادة قيد (250 ج.م)</option>
                  <option value="رسوم المقاصة العلمية لطلاب التحويلات">رسوم المقاصة العلمية لطلاب التحويلات (1,000 ج.م)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">وسيلة التوريد:</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                >
                  <option value="توريد نقدي بخزينة المعهد">توريد نقدي بخزينة المعهد</option>
                  <option value="دفع إلكتروني (فوري / فودافون كاش)">دفع إلكتروني (فوري / فودافون كاش)</option>
                  <option value="تحويل بنكي - البنك الأهلي المصري">تحويل بنكي - البنك الأهلي المصري</option>
                  <option value="بطاقة بنكية (فيزا / ماستركارد)">بطاقة بنكية (فيزا / ماستركارد)</option>
                </select>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddPaymentModal(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl font-bold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl shadow-xs"
                >
                  تسجيل وإصدار الإيصال
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 3: OFFICIAL STAMPED CERTIFICATE PREVIEW & PRINT */}
      {/* ======================================================== */}
      {activeDocToPreview && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border-4 border-[#d4af37] animate-in zoom-in-95 my-6">
            
            {/* Action Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6 print:hidden">
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                وثيقة رسمية معتمدة ومسجلة بالسجلات المركزية
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 px-4 py-2 bg-[#0a2540] hover:bg-[#133863] text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
                >
                  <Printer className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>طباعة الوثيقة الآن</span>
                </button>
                <button
                  onClick={() => setActiveDocToPreview(null)}
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                >
                  إغلاق
                </button>
              </div>
            </div>

            {/* Document Authentic Egyptian Academic Format */}
            <div className="border-4 border-double border-slate-800 p-8 rounded-2xl bg-[#fdfdfc] text-slate-900 relative">
              
              {/* Header */}
              <div className="flex items-start justify-between border-b-2 border-slate-800 pb-4 mb-6 text-center">
                <div className="text-right text-xs space-y-0.5">
                  <p className="font-bold">جمهورية مصر العربية</p>
                  <p className="font-bold">وزارة التعليم العالي والبحث العلمي</p>
                  <p className="font-bold">المجلس الأعلى لشؤون المعاهد العليا</p>
                  <p className="font-bold text-[#0a2540]">المعهد التكنولوجي العالي ببني سويف</p>
                </div>
                
                <div className="w-16 h-16 flex items-center justify-center">
                  <img 
                    src="/assets/images/logo.png" 
                    alt="Emblem" 
                    className="max-h-full max-w-full object-contain"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </div>

                <div className="text-left text-xs space-y-0.5 font-mono">
                  <p>رقم القيد: {activeDocToPreview.student_code}</p>
                  <p>الرقم المسلسل: {activeDocToPreview.id}</p>
                  <p>التاريخ: {new Date().toLocaleDateString('ar-EG')}</p>
                </div>
              </div>

              {/* Title */}
              <div className="text-center my-6">
                <h2 className="text-xl font-black text-[#0a2540] underline decoration-[#d4af37] underline-offset-8">
                  {activeDocToPreview.doc_type}
                </h2>
              </div>

              {/* Body */}
              <div className="space-y-4 text-sm leading-loose my-6 text-justify">
                <p>
                  تشهد إدارة شؤون التعليم والطلاب بالمعهد التكنولوجي العالي ببني سويف (الصادر بإنشائه القرار الوزاري رقم 1964 لسنة 2020) بأن الطالب / <strong>{activeDocToPreview.student_name}</strong>، المقيد بالمعهد تحت رقم كودي (<strong className="font-mono">{activeDocToPreview.student_code}</strong>).
                </p>
                <p>
                  مقيد بالفرقة الدراسية: <strong>{activeDocToPreview.academic_year || 'الفرقة الثالثة'}</strong>، بقسم: <strong>{activeDocToPreview.department || 'نظم وشبكات الحاسبات'}</strong> للعام الأكاديمي <strong>2026 / 2027</strong>، وحالته الأكاديمية (<strong>مقيد ومنتظم بالدراسة</strong>).
                </p>
                <p className="text-xs text-slate-600 italic">
                  وقد أُعطيت له هذه الإفادة الرسمية بناءً على طلبه لتقديمها إلى الجهات المعنية دون أدنى مسؤولية على المعهد فيما يخالف القوانين واللوائح المنظمة.
                </p>
              </div>

              {/* Official Seal and Signatures */}
              <div className="grid grid-cols-3 gap-4 pt-8 mt-6 border-t border-slate-300 text-center text-xs">
                <div>
                  <p className="font-bold mb-8">شؤون الطلاب</p>
                  <p className="text-slate-500 font-serif">عزت فاروق منصور</p>
                </div>

                {/* Institute Seal Stamp (Authentic Egyptian Ministry Seal) */}
                <div className="flex flex-col items-center justify-center">
                  <div className="w-24 h-24 rounded-full border-4 border-dashed border-rose-700 p-1 flex items-center justify-center text-rose-700 text-[10px] font-bold text-center rotate-[-8deg] shadow-xs select-none">
                    <div className="w-full h-full rounded-full border border-rose-700 flex flex-col items-center justify-center p-1">
                      <span>وزارة التعليم العالي</span>
                      <span className="font-black text-[9px] my-0.5">خاتم شعار المعهد</span>
                      <span className="text-[8px]">HTI BNS • 1964</span>
                    </div>
                  </div>
                  <span className="text-[9px] text-rose-700 font-mono mt-1">ختم رسمي معتمد</span>
                </div>

                <div>
                  <p className="font-bold mb-8">عميد المعهد</p>
                  <p className="text-slate-500 font-serif">أ.د. حسام الشيمي</p>
                </div>
              </div>

              {/* Digital Verification Barcode */}
              <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                <span>كود التحقق الرقمي: {activeDocToPreview.qr_code}</span>
                <span>بوابة التحقق: https://hightech.edu.eg/verify</span>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 4: TREASURY OFFICIAL RECEIPT PRINT */}
      {/* ======================================================== */}
      {activeReceiptToPrint && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-2 border-emerald-500 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6 print:hidden">
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                إيصال توريد نقدية رسمي
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>طباعة الإيصال</span>
                </button>
                <button
                  onClick={() => setActiveReceiptToPrint(null)}
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                >
                  إغلاق
                </button>
              </div>
            </div>

            <div className="border-2 border-slate-800 p-6 rounded-2xl bg-slate-50 text-slate-900 text-xs">
              <div className="text-center pb-4 border-b border-slate-300 mb-4">
                <h3 className="font-black text-sm text-[#0a2540]">المعهد التكنولوجي العالي ببني سويف</h3>
                <p className="text-[11px] text-slate-500">الإدارة المالية والخزينة المركزية • إيصال سداد رقم: {activeReceiptToPrint.id}</p>
              </div>

              <div className="space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">اسم الطالب:</span>
                  <span className="font-bold text-slate-900">{activeReceiptToPrint.student_name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">كود الطالب:</span>
                  <span className="font-mono font-bold text-blue-800">{activeReceiptToPrint.student_code}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">المبلغ المدفوع:</span>
                  <span className="font-mono font-black text-base text-emerald-700">{activeReceiptToPrint.amount.toLocaleString()} ج.م</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">بيان التوريد:</span>
                  <span className="font-semibold text-slate-800">{activeReceiptToPrint.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">طريقة السداد:</span>
                  <span className="font-semibold text-slate-800">{activeReceiptToPrint.method}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">التاريخ:</span>
                  <span className="font-mono text-slate-700">{activeReceiptToPrint.date}</span>
                </div>
              </div>

              <div className="pt-6 mt-4 border-t border-slate-300 flex justify-between text-[11px] text-center">
                <div>
                  <p className="font-bold">المشرف المالي</p>
                  <p className="text-slate-500 mt-4">أميرة عادل سليمان</p>
                </div>
                <div className="w-16 h-16 rounded-full border-2 border-rose-600 text-rose-600 flex items-center justify-center text-[9px] font-bold rotate-[-12deg]">
                  خزينة المعهد
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 5: POST NEWS MODAL */}
      {/* ======================================================== */}
      {showAddNews && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-in fade-in">
            <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-amber-600" />
              <span>نشر خبر أو إعلان رسمي جديد</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">يُنشر الخبر فوراً في المركز الإعلامي والموقع الرسمي</p>

            <form onSubmit={handlePostNews} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">عنوان الخبر:</label>
                <input
                  type="text"
                  required
                  value={newNewsTitle}
                  onChange={(e) => setNewNewsTitle(e.target.value)}
                  placeholder="اكتب عنوان الخبر الرئيسي..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">التصنيف:</label>
                <select
                  value={newNewsCategory}
                  onChange={(e) => setNewNewsCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold"
                >
                  <option value="أخبار المعهد">أخبار المعهد</option>
                  <option value="التخرج والتوظيف">التخرج والتوظيف</option>
                  <option value="ابتكار ومسابقات">ابتكار ومسابقات (انطلاقة)</option>
                  <option value="شؤون الطلاب">شؤون الطلاب والامتحانات</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">نص الخبر بالتفصيل:</label>
                <textarea
                  rows={5}
                  required
                  value={newNewsContent}
                  onChange={(e) => setNewNewsContent(e.target.value)}
                  placeholder="محتوى الخبر أو الإعلان..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddNews(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl font-bold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#0a2540] hover:bg-[#133863] text-white font-bold rounded-xl"
                >
                  اعتماد ونشر
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 6: REPLY MESSAGE MODAL */}
      {/* ======================================================== */}
      {replyingMessage && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-in fade-in">
            <h3 className="text-base font-bold text-slate-900 mb-1">الرد على استفسار: {replyingMessage.name}</h3>
            <p className="text-xs text-slate-500 mb-4 bg-slate-50 p-3 rounded-xl border border-slate-100">
              {replyingMessage.message}
            </p>

            <form onSubmit={handleSendReply} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">نص الرد الرسمي:</label>
                <textarea
                  rows={4}
                  required
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="وعليكم السلام ورحمة الله..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReplyingMessage(null)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl font-bold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#0a2540] hover:bg-[#133863] text-white font-bold rounded-xl"
                >
                  إرسال الرد
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
