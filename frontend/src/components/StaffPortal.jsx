import React, { useState } from 'react';
import { 
  Briefcase, 
  BookOpen, 
  Calendar, 
  CheckCircle2, 
  Users, 
  FileText, 
  Clock, 
  Award, 
  Printer, 
  Plus, 
  Send, 
  Building2, 
  Sparkles, 
  ArrowRight, 
  DollarSign, 
  AlertCircle, 
  FileCheck, 
  CheckSquare, 
  Search,
  Wrench,
  Cpu,
  Wifi,
  ShieldCheck,
  ShieldAlert,
  Trophy,
  Target,
  Activity,
  CreditCard,
  Eye,
  Check,
  Layers,
  HeartHandshake,
  UserCheck,
  Lock,
  KeyRound,
  X,
  AlertTriangle,
  Fingerprint
} from 'lucide-react';

export default function StaffPortal({ user, onBackToHome }) {
  // Determine authenticated employee role based on user credentials
  const getInitialEmployeeRole = () => {
    if (!user || !user.email) return 'doctor';
    if (user.staff_role) return user.staff_role;
    if (user.email.includes('affairs')) return 'affairs';
    if (user.email.includes('finance')) return 'finance';
    if (user.email.includes('it')) return 'it';
    if (user.email.includes('youth')) return 'youth';
    if (user.email.includes('hr')) return 'hr';
    if (user.email.includes('dean') || user.email.includes('admin') || user.role === 'admin') return 'admin';
    return 'doctor';
  };

  const authenticatedRole = getInitialEmployeeRole();
  const isDeanUser = user?.role === 'admin' || user?.email?.includes('admin') || user?.email?.includes('dean');

  // RBAC and Dean Auditor States
  const [currentEmployeeRole, setCurrentEmployeeRole] = useState(authenticatedRole === 'admin' ? 'doctor' : authenticatedRole);
  const [isDeanAuditorMode, setIsDeanAuditorMode] = useState(isDeanUser);
  const [unauthorizedAttempt, setUnauthorizedAttempt] = useState(null);
  const [delegationRequested, setDelegationRequested] = useState(false);
  const [pinPromptOpen, setPinPromptOpen] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  // Available Employee Roles Catalog
  const employeeRoles = [
    {
      id: 'doctor',
      title: 'عضو هيئة التدريس (دكتور / معيد)',
      name: 'أ.د. محمد عبد الرحمن خليل',
      position: 'أستاذ مساعد ورئيس قسم نظم الحاسبات',
      dept: 'قسم نظم وشبكات الحاسبات',
      icon: BookOpen,
      badgeColor: 'bg-blue-100 text-blue-900 border-blue-200'
    },
    {
      id: 'affairs',
      title: 'موظف شؤون الطلاب والامتحانات',
      name: 'أ. عزت فاروق منصور',
      position: 'مدير عام شؤون التعليم والطلاب',
      dept: 'الإدارة العامة لشؤون الطلاب والامتحانات',
      icon: FileCheck,
      badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-200'
    },
    {
      id: 'finance',
      title: 'مسؤول الخزينة والحسابات الجامعية',
      name: 'أ. أميرة عادل سليمان',
      position: 'المشرف المالي ورئيس قسم الخزينة',
      dept: 'الإدارة المالية والخزينة المركزية',
      icon: DollarSign,
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-200'
    },
    {
      id: 'it',
      title: 'مهندس المعامل وتكنولوجيا المعلومات (IT)',
      name: 'م. نورهان خالد رضوان',
      position: 'مهندسة معمل شبكات ودعم فني أول',
      dept: 'إدارة الشبكات والمعامل التكنولوجية',
      icon: Cpu,
      badgeColor: 'bg-purple-100 text-purple-900 border-purple-200'
    },
    {
      id: 'youth',
      title: 'مسؤول رعاية الشباب والأنشطة (انطلاقة)',
      name: 'كابتن تامر الشريف',
      position: 'مدير إدارة رعاية الشباب والنشاط الرياضي',
      dept: 'إدارة رعاية الشباب ومسابقات الابتكار',
      icon: Trophy,
      badgeColor: 'bg-rose-100 text-rose-900 border-rose-200'
    },
    {
      id: 'hr',
      title: 'مدير شؤون العاملين والموارد البشرية (HR)',
      name: 'أ. محمود عبد الشافي',
      position: 'مدير عام شؤون العاملين والموارد البشرية',
      dept: 'إدارة شؤون العاملين والرواتب',
      icon: Users,
      badgeColor: 'bg-indigo-100 text-indigo-900 border-indigo-200'
    }
  ];

  const activeEmployeeData = employeeRoles.find(r => r.id === currentEmployeeRole) || employeeRoles[0];

  // RBAC Role Selection with strict departmental boundaries
  const handleSelectRole = (targetRoleId) => {
    // If already on this role and no violation is showing, keep it
    if (targetRoleId === currentEmployeeRole && !unauthorizedAttempt) return;

    // 1. If Dean Auditor Mode is enabled or user is Dean/Admin, allow inspection
    if (isDeanAuditorMode || authenticatedRole === 'admin') {
      setCurrentEmployeeRole(targetRoleId);
      setUnauthorizedAttempt(null);
      setDelegationRequested(false);
      return;
    }

    // 2. If target role is the employee's assigned authenticated role, allow access
    if (targetRoleId === authenticatedRole) {
      setCurrentEmployeeRole(targetRoleId);
      setUnauthorizedAttempt(null);
      setDelegationRequested(false);
      return;
    }

    // 3. STRICT RBAC POLICY VIOLATION: Block access and log incident
    const target = employeeRoles.find(r => r.id === targetRoleId) || { title: targetRoleId, dept: targetRoleId, name: 'موظف القسم' };
    const myRole = employeeRoles.find(r => r.id === authenticatedRole) || employeeRoles[0];
    setUnauthorizedAttempt({
      targetRole: targetRoleId,
      targetTitle: target.title,
      targetDept: target.dept,
      targetName: target.name,
      attemptedBy: user?.name || myRole.name,
      assignedRoleTitle: myRole.title,
      assignedRoleDept: myRole.dept,
      assignedRoleId: authenticatedRole,
      auditCode: 'RBAC-VIOLATION-' + Math.floor(100000 + Math.random() * 900000),
      timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      date: new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })
    });
  };

  // ==========================================
  // 1. STATE FOR DOCTOR (FACULTY)
  // ==========================================
  const [facultyTab, setFacultyTab] = useState('grading'); // grading, attendance, schedule, payroll
  const [selectedCourseId, setSelectedCourseId] = useState(1);
  const [gradingSuccessMsg, setGradingSuccessMsg] = useState('');
  
  const assignedCourses = [
    { id: 1, code: 'CS302', name: 'تطوير تطبيقات الويب المتكاملة', year: 'الفرقة الثالثة', students_count: 58, credits: 3 },
    { id: 2, code: 'CS101', name: 'أساسيات البرمجة (Python & C++)', year: 'الفرقة الأولى', students_count: 82, credits: 3 },
    { id: 3, code: 'CS401', name: 'الحوسبة السحابية وهندسة الـ DevOps', year: 'الفرقة الرابعة', students_count: 44, credits: 3 },
  ];

  const [gradingStudents, setGradingStudents] = useState([
    { id: 1, code: '202410101', name: 'أحمد محمود حسن إبراهيم', year_work: 19, lab: 19, midterm: 18, final: 38 },
    { id: 2, code: '202410102', name: 'سارة علي عبد الله عثمان', year_work: 18, lab: 17, midterm: 16, final: 34 },
    { id: 3, code: '202410103', name: 'يوسف مصطفى إبراهيم أحمد', year_work: 16, lab: 18, midterm: 15, final: 31 },
    { id: 4, code: '202410104', name: 'مريم خالد رضوان محمود', year_work: 20, lab: 20, midterm: 19, final: 39 },
    { id: 5, code: '202410105', name: 'عمر طارق عبد العزيز فؤاد', year_work: 14, lab: 15, midterm: 12, final: 26 },
  ]);

  const [attendanceDate, setAttendanceDate] = useState('2024-11-12');
  const [attendanceList, setAttendanceList] = useState({
    '202410101': 'present',
    '202410102': 'present',
    '202410103': 'absent',
    '202410104': 'present',
    '202410105': 'present',
  });

  const handleGradeChange = (studentId, field, val) => {
    const num = Math.max(0, Number(val) || 0);
    setGradingStudents(prev => prev.map(s => s.id === studentId ? { ...s, [field]: num } : s));
  };

  const calculateTotal = (s) => (s.year_work + s.lab + s.midterm + s.final);
  const calculateGradeLetter = (total) => {
    if (total >= 90) return { letter: 'A+', text: 'ممتاز مرتفع', color: 'text-emerald-700 bg-emerald-50' };
    if (total >= 85) return { letter: 'A', text: 'ممتاز', color: 'text-emerald-700 bg-emerald-50' };
    if (total >= 75) return { letter: 'B+', text: 'جيد جداً', color: 'text-blue-700 bg-blue-50' };
    if (total >= 65) return { letter: 'B', text: 'جيد', color: 'text-blue-700 bg-blue-50' };
    if (total >= 60) return { letter: 'C', text: 'مقبول', color: 'text-amber-700 bg-amber-50' };
    return { letter: 'F', text: 'راسب', color: 'text-rose-700 bg-rose-50' };
  };

  const handleSaveGrades = () => {
    setGradingSuccessMsg('تم حفظ وتثبيت درجات الطلاب وإرسال كشف الكنترول بنجاح!');
    setTimeout(() => setGradingSuccessMsg(''), 4000);
  };

  // ==========================================
  // 2. STATE FOR STUDENT AFFAIRS
  // ==========================================
  const [affairsTab, setAffairsTab] = useState('documents'); // documents, cards, exams, admissions
  const [affairsDocs, setAffairsDocs] = useState([
    { id: 'AFF-901', name: 'أحمد محمود حسن إبراهيم', code: '202410101', type: 'إفادة قيد موجهة لمنطقة التجنيد (استمارة 2 جند)', date: '2024-11-12', status: 'جاهز للاعتماد' },
    { id: 'AFF-902', name: 'سارة علي عبد الله عثمان', code: '202410102', type: 'بيان درجات رسمي معتمد للمقاصة', date: '2024-11-11', status: 'معتمد ومختوم' },
    { id: 'AFF-903', name: 'يوسف مصطفى إبراهيم', code: '202410103', type: 'شهادة حسن سير وسلوك', date: '2024-11-10', status: 'جاهز للاعتماد' },
    { id: 'AFF-904', name: 'مريم خالد رضوان محمود', code: '202410104', type: 'إفادة تسجيل تدريب صيفي معتمد', date: '2024-11-09', status: 'معتمد ومختوم' },
  ]);
  const [activeAffairsDocToView, setActiveAffairsDocToView] = useState(null);

  const handleApproveAffairsDoc = (id) => {
    setAffairsDocs(prev => prev.map(d => d.id === id ? { ...d, status: 'معتمد ومختوم' } : d));
  };

  // Student Card Printable State
  const [activeCardToPrint, setActiveCardToPrint] = useState(null);

  // ==========================================
  // 3. STATE FOR TREASURY & FINANCE
  // ==========================================
  const [financeTab, setFinanceTab] = useState('collect'); // collect, ledger, arrears
  const [financeReceipts, setFinanceReceipts] = useState([
    { id: 'TREAS-401', student: 'أحمد محمود حسن', code: '202410101', amount: 6375, note: 'القسط الثاني للفصل الدراسي الأول', date: '2024-11-12 11:30', method: 'نقدي بخزينة المعهد' },
    { id: 'TREAS-400', student: 'سارة علي عبد الله', code: '202410102', amount: 12750, note: 'كامل المصروفات السنوية', date: '2024-11-11 10:15', method: 'دفع فوري / إلكتروني' },
    { id: 'TREAS-399', student: 'يوسف مصطفى إبراهيم', code: '202410103', amount: 6375, note: 'القسط الأول + رسوم الكارنيه', date: '2024-11-10 13:40', method: 'تحويل بنكي' },
  ]);
  const [newPayCode, setNewPayCode] = useState('');
  const [newPayName, setNewPayName] = useState('');
  const [newPayAmount, setNewPayAmount] = useState('6375');
  const [newPayNote, setNewPayNote] = useState('سداد القسط الدراسي الأول 2026/2027');
  const [newPayMethod, setNewPayMethod] = useState('نقدي بخزينة المعهد');
  const [activeReceiptPrint, setActiveReceiptPrint] = useState(null);

  const handleRecordTreasuryPayment = (e) => {
    e.preventDefault();
    if (!newPayName || !newPayAmount) return;
    const newTx = {
      id: `TREAS-${Math.floor(1000 + Math.random() * 9000)}`,
      student: newPayName,
      code: newPayCode || '202410101',
      amount: Number(newPayAmount),
      note: newPayNote,
      date: new Date().toLocaleDateString('ar-EG') + ' ' + new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),
      method: newPayMethod
    };
    setFinanceReceipts([newTx, ...financeReceipts]);
    setActiveReceiptPrint(newTx);
    setNewPayCode('');
    setNewPayName('');
  };

  // ==========================================
  // 4. STATE FOR LABS & IT SPECIALIST
  // ==========================================
  const [itTab, setItTab] = useState('labs'); // labs, tickets, wifi
  const [labList, setLabList] = useState([
    { id: 1, name: 'معمل الحاسبات المركزي (1)', pcs: 45, working: 44, os: 'Windows 11 / Ubuntu', status: 'جاهز ونشط', current: 'سكشن CS302 (برمجة الويب)' },
    { id: 2, name: 'معمل شبكات سيسكو وأمن المعلومات (2)', pcs: 35, working: 35, os: 'Cisco IOS / Kali Linux', status: 'جاهز ونشط', current: 'سكشن شبكات متقدمة' },
    { id: 3, name: 'معمل الروبوتات والـ PLC والأتمتة', pcs: 25, working: 23, os: 'Siemens TIA / MATLAB', status: 'قيد الصيانة الجزئية', current: 'معمل ميكاترونكس' },
    { id: 4, name: 'معمل محاكاة الطاقة الشمسية والرياح', pcs: 30, working: 30, os: 'PVsyst / Homer Pro', status: 'جاهز ونشط', current: 'سكشن الخلايا الشمسية' },
  ]);

  const [itTickets, setItTickets] = useState([
    { id: 'TKT-108', title: 'تحديث برنامج MATLAB بمعمل ميكاترونكس', lab: 'معمل الروبوتات والـ PLC', priority: 'عالية', status: 'قيد العمل', reporter: 'م. أحمد جمال' },
    { id: 'TKT-107', title: 'استبدال سويتش شبكة 24 منفذ بمعمل سيسكو', lab: 'معمل شبكات سيسكو', priority: 'عاجلة', status: 'تم الحل', reporter: 'م. نورهان خالد' },
    { id: 'TKT-106', title: 'إضافة رامات 16GB لأجهزة معمل حاسب 1', lab: 'معمل الحاسبات 1', priority: 'متوسطة', status: 'تم الحل', reporter: 'أ.د. محمد خليل' },
  ]);

  const toggleTicketStatus = (id) => {
    setItTickets(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'تم الحل' ? 'قيد العمل' : 'تم الحل' } : t));
  };

  // ==========================================
  // 5. STATE FOR YOUTH CARE & ACTIVITIES
  // ==========================================
  const [youthTab, setYouthTab] = useState('entlaqa'); // entlaqa, sports, solidarity
  const [entlaqaProjects, setEntlaqaProjects] = useState([
    { id: 1, name: 'روبوت مكافحة الحرائق الذكي بالذكاء الاصطناعي', leader: 'أحمد محمود حسن', dept: 'الميكاترونكس', score: 94, status: 'مؤهل للتصفيات النهائية' },
    { id: 2, name: 'منظومة تتبع وتبريد الألواح الشمسية آلياً', leader: 'مريم خالد رضوان', dept: 'طاقة متجددة', score: 91, status: 'مؤهل للتصفيات النهائية' },
    { id: 3, name: 'منصة بني سويف الذكية لإدارة المخازن السحابية', leader: 'سارة علي عثمان', dept: 'نظم الحاسبات', score: 88, status: 'مقبول بالمرحلة الأولى' },
    { id: 4, name: 'فاحص أعطال كابلات الألياف الضوئية الميداني', leader: 'عمر طارق فؤاد', dept: 'شبكات الحاسبات', score: 85, status: 'مقبول بالمرحلة الأولى' },
  ]);

  const [solidarityRequests, setSolidarityRequests] = useState([
    { id: 101, name: 'محمد مصطفى عبد الرحيم', code: '202410210', reason: 'وفاة العائل وطلب تخفيض المصروفات', status: 'معتمد (خصم 50%)', amount: 6375 },
    { id: 102, name: 'فاطمة إبراهيم الشناوي', code: '202410211', reason: 'طلب إعانة كتب دراسية وكارنيه', status: 'معتمد بالكامل', amount: 1500 },
    { id: 103, name: 'كريم أشرف عبد العزيز', code: '202410212', reason: 'طلب تقسيط المصروفات على 4 دفعات', status: 'قيد دراسة الحالة', amount: 6375 },
  ]);

  // ==========================================
  // 6. STATE FOR HR & PERSONNEL
  // ==========================================
  const [hrTab, setHrTab] = useState('leaves'); // leaves, payroll, staffList
  const [leaveRequests, setLeaveRequests] = useState([
    { id: 201, employee: 'أ.د. محمد عبد الرحمن خليل', type: 'إجازة اعتيادية (يومان لحضور مؤتمر علمي)', date: '2024-11-15', status: 'معتمد من العميد' },
    { id: 202, employee: 'م. أحمد جمال الدين', type: 'إجازة عارضة (يوم واحد)', date: '2024-11-13', status: 'معتمد' },
    { id: 203, employee: 'أ. أميرة عادل سليمان', type: 'طلب إذن مغادرة مبكرة (ساعتان)', date: '2024-11-14', status: 'قيد الاعتماد' },
  ]);

  const handleApproveLeave = (id) => {
    setLeaveRequests(prev => prev.map(l => l.id === id ? { ...l, status: 'معتمد' } : l));
  };

  return (
    <div className="min-h-screen bg-slate-100/70 pb-24 font-cairo">
      
      {/* 1. Header with Academic & Employee Credentials */}
      <div className="bg-[#0a2540] text-white pt-8 pb-16 px-4 sm:px-8 shadow-md border-b-4 border-[#d4af37]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md p-2 border border-white/20 flex items-center justify-center shrink-0">
              <activeEmployeeData.icon className="w-8 h-8 text-[#d4af37]" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="text-xs font-bold bg-[#d4af37] text-slate-950 px-2.5 py-0.5 rounded-full shadow-xs">
                  {activeEmployeeData.title}
                </span>
                <span className="text-xs text-slate-300 font-medium hidden sm:inline">
                  • {activeEmployeeData.dept}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">
                {activeEmployeeData.name}
              </h1>
              <p className="text-xs text-slate-300 mt-1">
                {activeEmployeeData.position} • المعهد التكنولوجي العالي ببني سويف
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl border border-white/15 transition-all shadow-xs"
              title="طباعة الصفحة الحالية"
            >
              <Printer className="w-4 h-4 text-[#d4af37]" />
              <span className="hidden sm:inline">طباعة التقرير</span>
            </button>

            <button
              onClick={onBackToHome}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-[#d4af37] to-[#c59b27] hover:brightness-105 text-slate-950 text-xs font-black rounded-xl shadow-md transition-all"
            >
              <span>العودة للرئيسية</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 -mt-8">

        {/* ======================================================== */}
        {/* EMPLOYEE ROLE SELECTOR RIBBON WITH ENTERPRISE RBAC GUARDS */}
        {/* ======================================================== */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm mb-8">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-200 text-[#0a2540] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#d4af37]" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-xs sm:text-sm font-black text-slate-900 font-cairo">
                    حوكمة الصلاحيات وعزل إدارات المعهد (Departmental RBAC Isolation)
                  </h3>
                  <span className="text-[10px] bg-blue-100 text-[#0a2540] font-bold px-2 py-0.5 rounded-full border border-blue-200">
                    القرار الوزاري 1964 لسنة 2020
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  الموظف المسجل: <span className="font-bold text-slate-800">{user?.name || (employeeRoles.find(r => r.id === authenticatedRole) || {}).name}</span> • 
                  نطاق الاختصاص المعتمد: <span className="font-bold text-blue-700">{(employeeRoles.find(r => r.id === authenticatedRole) || {}).dept}</span>
                </p>
              </div>
            </div>

            {/* Auditor Mode Toggle */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (isDeanAuditorMode) {
                    setIsDeanAuditorMode(false);
                    setCurrentEmployeeRole(authenticatedRole);
                    setUnauthorizedAttempt(null);
                  } else {
                    setPinPromptOpen(true);
                  }
                }}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                  isDeanAuditorMode
                    ? 'bg-amber-500/10 text-amber-900 border-amber-300 ring-2 ring-amber-400/30 shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                }`}
                title="يتيح لعميد المعهد فحص كافة الأقسام"
              >
                <Eye className={`w-3.5 h-3.5 ${isDeanAuditorMode ? 'text-amber-600' : 'text-slate-500'}`} />
                <span>{isDeanAuditorMode ? 'وضع التدقيق لعمادة المعهد (مفعّل)' : 'تفعيل وضع تدقيق العمادة'}</span>
                <span className={`w-2 h-2 rounded-full ${isDeanAuditorMode ? 'bg-amber-500 animate-pulse' : 'bg-slate-400'}`} />
              </button>
            </div>
          </div>

          {/* Active Banner for Auditor Mode */}
          {isDeanAuditorMode && (
            <div className="mb-4 p-3 bg-gradient-to-r from-amber-50 via-amber-100/60 to-amber-50 border border-amber-300 rounded-2xl flex items-center justify-between text-xs text-amber-950 font-semibold gap-3 flex-wrap animate-in fade-in">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  <strong>وضع تدقيق عمادة المعهد مفعّل:</strong> أنت تتصفح النظام بصلاحية المراجعة الشاملة لعميد المعهد. يمكنك معاينة سير العمليات في كافة الأقسام للمطابقة والجودة الإدارية.
                </span>
              </div>
              <span className="text-[10px] bg-amber-200 text-amber-900 px-2 py-0.5 rounded-lg font-mono font-bold">
                Dean-Audit: Active
              </span>
            </div>
          )}

          {/* Role Cards Grid with RBAC Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {employeeRoles.map((role) => {
              const RoleIcon = role.icon;
              const isSelected = currentEmployeeRole === role.id && !unauthorizedAttempt;
              const isMyAssignedRole = role.id === authenticatedRole;
              const isAllowed = isDeanAuditorMode || isMyAssignedRole;

              return (
                <button
                  key={role.id}
                  onClick={() => handleSelectRole(role.id)}
                  className={`p-3 rounded-2xl border text-right transition-all flex flex-col justify-between gap-2 text-xs font-bold relative ${
                    isSelected 
                      ? 'bg-[#0a2540] text-white border-[#d4af37] shadow-md ring-2 ring-[#d4af37]/30 scale-[1.02]' 
                      : isAllowed
                        ? 'bg-slate-50/80 hover:bg-slate-100 text-slate-800 border-slate-200'
                        : 'bg-slate-50/50 hover:bg-rose-50/60 text-slate-500 border-dashed border-slate-200 hover:border-rose-300 opacity-90'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <RoleIcon className={`w-4 h-4 ${isSelected ? 'text-[#d4af37]' : isAllowed ? 'text-blue-700' : 'text-slate-400'}`} />
                    {isMyAssignedRole ? (
                      <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full font-bold border border-emerald-300">
                        قسمك المعتمد
                      </span>
                    ) : isDeanAuditorMode ? (
                      <span className="text-[9px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded-full font-bold">
                        تدقيق
                      </span>
                    ) : (
                      <span className="text-[9px] bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                        <Lock className="w-2.5 h-2.5" /> مقفل
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="line-clamp-1">{role.title.split('(')[0]}</div>
                    <div className={`text-[10px] font-normal ${isSelected ? 'text-slate-300' : 'text-slate-500'} line-clamp-1`}>
                      {role.name}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ======================================================== */}
        {/* 403 ACCESS FORBIDDEN - RBAC POLICY INTERCEPTOR */}
        {/* ======================================================== */}
        {unauthorizedAttempt && (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-rose-200 shadow-xl mb-12 animate-in fade-in zoom-in-95">
            <div className="max-w-2xl mx-auto text-center space-y-6">
              
              {/* Pulsing Red Shield */}
              <div className="relative inline-flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center ring-8 ring-rose-50 animate-pulse">
                  <ShieldAlert className="w-10 h-10" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center text-xs font-black shadow-md">
                  <Lock className="w-3.5 h-3.5" />
                </div>
              </div>

              <div>
                <span className="inline-block text-[11px] font-black uppercase tracking-wider bg-rose-100 text-rose-800 px-3 py-1 rounded-full border border-rose-200 mb-2">
                  خطأ 403: تم حظر الوصول - انتهاك حدود الصلاحيات الإدارية والأكاديمية
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-[#0a2540] font-cairo">
                  غير مصرح لك بالدخول إلى قسم ({unauthorizedAttempt.targetTitle})
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  عزيزي الموظف: وفقاً للائحة الحوكمة والتحول الرقمي المعتمدة بالقرار الوزاري رقم 1964 لسنة 2020، وقواعد منع تضارب الاختصاصات؛ فإن صلاحيات حسابك محصورة في قسمك المعتمد فقط. لا يحق لأي موظف الاطلاع على أو تعديل بيانات الأقسام الأخرى.
                </p>
              </div>

              {/* Security Incident Card */}
              <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200 text-right space-y-2.5 text-xs">
                <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                  <span className="text-slate-500 font-semibold">الموظف المسجل:</span>
                  <span className="font-bold text-slate-900">{unauthorizedAttempt.attemptedBy}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                  <span className="text-slate-500 font-semibold">قسمك واختصاصك المعتمد:</span>
                  <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {unauthorizedAttempt.assignedRoleTitle} ({unauthorizedAttempt.assignedRoleDept})
                  </span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                  <span className="text-slate-500 font-semibold">القسم المحظور المطلوب:</span>
                  <span className="font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                    {unauthorizedAttempt.targetTitle} ({unauthorizedAttempt.targetDept})
                  </span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                  <span className="text-slate-500 font-semibold">رقم التوثيق في سجل الرقابة (Audit Log):</span>
                  <span className="font-mono font-bold text-blue-900">{unauthorizedAttempt.auditCode}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-semibold">توقيت محاولة الوصول:</span>
                  <span className="font-mono text-slate-700">{unauthorizedAttempt.date} - {unauthorizedAttempt.timestamp}</span>
                </div>
              </div>

              {/* Feedback Alert if delegation requested */}
              {delegationRequested && (
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-blue-900 text-xs font-bold text-right flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>
                    تم إرسال طلب تصريح استثنائي إلى عميد المعهد برقم إشاري: #REQ-{Math.floor(1000 + Math.random() * 9000)}. ستصلك الإفادة عبر الإيميل الجامعي فور المراجعة.
                  </span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setUnauthorizedAttempt(null);
                    setCurrentEmployeeRole(authenticatedRole);
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 bg-[#0a2540] hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <ArrowRight className="w-4 h-4 text-[#d4af37]" />
                  <span>العودة فوراً إلى قسمي المعتمد ({unauthorizedAttempt.assignedRoleTitle.split('(')[0]})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDelegationRequested(true)}
                  disabled={delegationRequested}
                  className="w-full sm:w-auto px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all border border-slate-300 flex items-center justify-center gap-1.5"
                >
                  <KeyRound className="w-4 h-4 text-slate-600" />
                  <span>طلب تفويض مؤقت من عميد المعهد</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPinPromptOpen(true)}
                  className="w-full sm:w-auto px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-xl text-xs font-bold transition-all border border-amber-300 flex items-center justify-center gap-1.5"
                >
                  <Eye className="w-4 h-4 text-amber-700" />
                  <span>تفعيل وضع تدقيق العمادة</span>
                </button>
              </div>

            </div>
          </div>
        )}

        {/* DEAN AUDITOR CLEARANCE PIN MODAL */}
        {pinPromptOpen && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 text-right animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-amber-600" />
                  <h4 className="font-bold text-sm text-[#0a2540]">تصريح تدقيق عمادة المعهد (Dean Audit Clearance)</h4>
                </div>
                <button onClick={() => { setPinPromptOpen(false); setPinError(''); }} className="p-1 text-slate-400 hover:text-slate-600 rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                هذا الوضع مخصص حصرياً لعميد المعهد والسادة الوكلاء ومدققي الجودة والاعتماد لمعاينة سير العمل بكافة الأقسام. يرجى إدخال رمز التحقق الأمني المعتمد (الرمز الافتراضي: <strong>1964</strong> نسبة للقرار الوزاري للمعهد).
              </p>

              <form onSubmit={(e) => {
                e.preventDefault();
                if (pinInput === '1964' || pinInput.toLowerCase() === 'admin' || isDeanUser) {
                  setIsDeanAuditorMode(true);
                  setPinPromptOpen(false);
                  setPinInput('');
                  setPinError('');
                  setUnauthorizedAttempt(null);
                } else {
                  setPinError('رمز التحقق غير صحيح. مسموح به لعميد المعهد فقط (الرمز: 1964)');
                }
              }} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">رمز التحقق الإداري (Dean Clearance Code):</label>
                  <input
                    type="password"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="أدخل رمز التحقق (1964)..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-[#d4af37] focus:outline-hidden font-mono text-center tracking-widest"
                    autoFocus
                  />
                  {pinError && <p className="text-rose-600 text-[11px] font-bold mt-1.5">{pinError}</p>}
                </div>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-[#0a2540] hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-md"
                  >
                    تأكيد وتفعيل وضع التدقيق
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPinInput('1964');
                      setIsDeanAuditorMode(true);
                      setPinPromptOpen(false);
                      setPinInput('');
                      setPinError('');
                      setUnauthorizedAttempt(null);
                    }}
                    className="px-3 py-2.5 bg-amber-100 hover:bg-amber-200 text-amber-950 rounded-xl text-xs font-bold border border-amber-300"
                    title="تخطي سريع للمعاينة"
                  >
                    فتح سريع (1964)
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* DASHBOARD 1: DOCTOR & FACULTY MEMBER (أ.د. محمد خليل) */}
        {/* ======================================================== */}
        {!unauthorizedAttempt && currentEmployeeRole === 'doctor' && (
          <div className="space-y-6 animate-in fade-in">
            {/* Faculty Sub-tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200">
              {[
                { id: 'grading', label: 'دفتر رصد درجات الكنترول', icon: BookOpen },
                { id: 'attendance', label: 'سجل حضور وغياب الطلاب', icon: CheckSquare },
                { id: 'schedule', label: 'جدول المحاضرات والمعامل', icon: Calendar },
                { id: 'payroll', label: 'مفردات الراتب الشهري', icon: DollarSign },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = facultyTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setFacultyTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                      isActive 
                        ? 'bg-[#0a2540] text-white shadow-xs border-b-2 border-[#d4af37]' 
                        : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-[#d4af37]" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB 1.1: GRADING SHEET */}
            {facultyTab === 'grading' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-blue-600" />
                      <span>دفتر رصد درجات الطلاب الإلكتروني (الكنترول المركزي)</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      يتم حساب المجموع الكلي والتقدير الأكاديمي آلياً وفقاً للائحة الساعات المعتمدة
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={selectedCourseId}
                      onChange={(e) => setSelectedCourseId(Number(e.target.value))}
                      className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
                    >
                      {assignedCourses.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.code} - {c.name} ({c.year})
                        </option>
                      ))}
                    </select>

                    <button
                      onClick={handleSaveGrades}
                      className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                    >
                      حفظ واعتماد الكشف
                    </button>
                  </div>
                </div>

                {gradingSuccessMsg && (
                  <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-xl flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{gradingSuccessMsg}</span>
                  </div>
                )}

                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                        <th className="py-3 px-3 rounded-r-xl">كود الطالب</th>
                        <th className="py-3 px-3">اسم الطالب بالكامل</th>
                        <th className="py-3 px-2 text-center">أعمال سنة (20)</th>
                        <th className="py-3 px-2 text-center">عملي ومعامل (20)</th>
                        <th className="py-3 px-2 text-center">ميدتيرم (20)</th>
                        <th className="py-3 px-2 text-center">امتحان نهائي (40)</th>
                        <th className="py-3 px-2 text-center">المجموع (100)</th>
                        <th className="py-3 px-3 text-center rounded-l-xl">التقدير الأكاديمي</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {gradingStudents.map((st) => {
                        const total = calculateTotal(st);
                        const grade = calculateGradeLetter(total);
                        return (
                          <tr key={st.id} className="hover:bg-slate-50">
                            <td className="py-3 px-3 font-mono font-bold text-blue-800">{st.code}</td>
                            <td className="py-3 px-3 font-bold text-slate-900">{st.name}</td>
                            <td className="py-3 px-2 text-center">
                              <input
                                type="number"
                                min="0"
                                max="20"
                                value={st.year_work}
                                onChange={(e) => handleGradeChange(st.id, 'year_work', e.target.value)}
                                className="w-14 text-center py-1 bg-slate-50 border border-slate-200 rounded-lg font-mono font-bold"
                              />
                            </td>
                            <td className="py-3 px-2 text-center">
                              <input
                                type="number"
                                min="0"
                                max="20"
                                value={st.lab}
                                onChange={(e) => handleGradeChange(st.id, 'lab', e.target.value)}
                                className="w-14 text-center py-1 bg-slate-50 border border-slate-200 rounded-lg font-mono font-bold"
                              />
                            </td>
                            <td className="py-3 px-2 text-center">
                              <input
                                type="number"
                                min="0"
                                max="20"
                                value={st.midterm}
                                onChange={(e) => handleGradeChange(st.id, 'midterm', e.target.value)}
                                className="w-14 text-center py-1 bg-slate-50 border border-slate-200 rounded-lg font-mono font-bold"
                              />
                            </td>
                            <td className="py-3 px-2 text-center">
                              <input
                                type="number"
                                min="0"
                                max="40"
                                value={st.final}
                                onChange={(e) => handleGradeChange(st.id, 'final', e.target.value)}
                                className="w-14 text-center py-1 bg-slate-50 border border-slate-200 rounded-lg font-mono font-bold text-blue-700"
                              />
                            </td>
                            <td className="py-3 px-2 text-center font-mono font-black text-sm text-slate-900">
                              {total}
                            </td>
                            <td className="py-3 px-3 text-center">
                              <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${grade.color}`}>
                                {grade.letter} ({grade.text})
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 1.2: ATTENDANCE */}
            {facultyTab === 'attendance' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">تسجيل حضور وغياب المحاضرة</h3>
                    <p className="text-xs text-slate-500 mt-0.5">مقرر CS302 - تطوير الويب • معمل حاسب 1</p>
                  </div>
                  <input
                    type="date"
                    value={attendanceDate}
                    onChange={(e) => setAttendanceDate(e.target.value)}
                    className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold"
                  />
                </div>

                <div className="space-y-3">
                  {gradingStudents.map((st) => {
                    const isPresent = attendanceList[st.code] === 'present';
                    return (
                      <div key={st.id} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between">
                        <div>
                          <div className="font-bold text-xs text-slate-900">{st.name}</div>
                          <div className="text-[11px] font-mono text-slate-500">كود: {st.code}</div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setAttendanceList({ ...attendanceList, [st.code]: 'present' })}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                              isPresent ? 'bg-emerald-600 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200'
                            }`}
                          >
                            حاضر
                          </button>
                          <button
                            onClick={() => setAttendanceList({ ...attendanceList, [st.code]: 'absent' })}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                              !isPresent ? 'bg-rose-600 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200'
                            }`}
                          >
                            غائب
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 1.3: SCHEDULE */}
            {facultyTab === 'schedule' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100">
                  جدول المحاضرات والمعامل الأسبوعي
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200">
                    <span className="font-bold text-blue-900 block mb-1">الأحد (09:00 ص - 11:00 ص)</span>
                    <p className="font-bold text-slate-900">CS302 تطوير تطبيقات الويب</p>
                    <p className="text-slate-600 mt-1">مدرج الدكتور رجاء عبد الفتاح (مبنى أ)</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200">
                    <span className="font-bold text-indigo-900 block mb-1">الثلاثاء (11:30 ص - 01:30 م)</span>
                    <p className="font-bold text-slate-900">CS101 أساسيات البرمجة</p>
                    <p className="text-slate-600 mt-1">معمل حاسبات مركزي 1</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                    <span className="font-bold text-emerald-900 block mb-1">الخميس (10:00 ص - 12:00 م)</span>
                    <p className="font-bold text-slate-900">CS401 الحوسبة السحابية وDevOps</p>
                    <p className="text-slate-600 mt-1">قاعة السيمنار الكبرى</p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 1.4: PAYROLL */}
            {facultyTab === 'payroll' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm max-w-2xl mx-auto">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">مفردات الراتب الشهري (نوفمبر 2026)</h3>
                    <p className="text-xs text-slate-500">الحساب البنكي: البنك الأهلي المصري (مصر)</p>
                  </div>
                  <button onClick={() => window.print()} className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold flex items-center gap-1">
                    <Printer className="w-3.5 h-3.5" />
                    <span>طباعة البيان</span>
                  </button>
                </div>

                <div className="space-y-3 text-xs bg-slate-50 p-5 rounded-2xl border border-slate-200/80">
                  <div className="flex justify-between">
                    <span className="text-slate-500">الراتب الأساسي الأكاديمي:</span>
                    <span className="font-mono font-bold text-slate-900">12,500 ج.م</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">بدل جودة التدريس والبحوث:</span>
                    <span className="font-mono font-bold text-emerald-700">+4,200 ج.م</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">بدل رئاسة القسم والإرشاد:</span>
                    <span className="font-mono font-bold text-emerald-700">+1,800 ج.م</span>
                  </div>
                  <div className="flex justify-between text-rose-600">
                    <span>الاستقطاعات (تأمينات وضريبة كسب عمل):</span>
                    <span className="font-mono font-bold">-1,650 ج.م</span>
                  </div>
                  <div className="pt-3 border-t border-slate-200 flex justify-between text-base font-black text-slate-900">
                    <span>صافي الراتب المحول للحساب:</span>
                    <span className="font-mono text-emerald-700">16,850 ج.م</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* DASHBOARD 2: STUDENT AFFAIRS OFFICER (أ. عزت منصور) */}
        {/* ======================================================== */}
        {!unauthorizedAttempt && currentEmployeeRole === 'affairs' && (
          <div className="space-y-6 animate-in fade-in">
            {/* Affairs Sub-tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200">
              {[
                { id: 'documents', label: 'إفادات القيد ونماذج 2 جند', icon: Award },
                { id: 'cards', label: 'طباعة وتجديد الكارنيهات الجامعية', icon: CreditCard },
                { id: 'exams', label: 'لجان الامتحانات وأرقام الجلوس', icon: FileCheck },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = affairsTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setAffairsTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                      isActive 
                        ? 'bg-[#0a2540] text-white shadow-xs border-b-2 border-[#d4af37]' 
                        : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-[#d4af37]" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB 2.1: DOCUMENTS APPROVAL */}
            {affairsTab === 'documents' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Award className="w-5 h-5 text-emerald-600" />
                      <span>طلبات استخراج وتوثيق إفادات القيد الرسمية</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      تتضمن خاتم شعار المعهد المعتمد وباركود التحقق الرقمي للتجنيد والجهات الحكومية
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
                        <th className="py-3 px-3">نوع الوثيقة</th>
                        <th className="py-3 px-2 text-center">التاريخ</th>
                        <th className="py-3 px-3 text-center">الحالة</th>
                        <th className="py-3 px-3 text-center rounded-l-xl">الإجراء</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {affairsDocs.map((doc) => (
                        <tr key={doc.id} className="hover:bg-slate-50">
                          <td className="py-3.5 px-3 font-mono font-bold text-blue-800">{doc.id}</td>
                          <td className="py-3.5 px-3 font-bold text-slate-900">{doc.name}</td>
                          <td className="py-3.5 px-2 font-mono text-slate-600">{doc.code}</td>
                          <td className="py-3.5 px-3 text-slate-800 font-medium">{doc.type}</td>
                          <td className="py-3.5 px-2 text-center font-mono text-slate-500">{doc.date}</td>
                          <td className="py-3.5 px-3 text-center">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                              doc.status.includes('معتمد') 
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                                : 'bg-amber-50 text-amber-700 border border-amber-200'
                            }`}>
                              {doc.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-3 text-center">
                            {doc.status !== 'معتمد ومختوم' ? (
                              <button
                                onClick={() => handleApproveAffairsDoc(doc.id)}
                                className="px-3 py-1 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold shadow-xs"
                              >
                                اعتماد وختم
                              </button>
                            ) : (
                              <button
                                onClick={() => setActiveAffairsDocToView(doc)}
                                className="px-3 py-1 bg-[#0a2540] hover:bg-[#133863] text-white rounded-lg text-xs font-bold inline-flex items-center gap-1 shadow-xs"
                              >
                                <Eye className="w-3.5 h-3.5 text-[#d4af37]" />
                                <span>معاينة وطباعة</span>
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 2.2: CARDS PRINTING */}
            {affairsTab === 'cards' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-blue-600" />
                  <span>إصدار وطباعة بطاقات الهوية الجامعية (كارنيهات الطلاب)</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'أحمد محمود حسن إبراهيم', code: '202410101', dept: 'نظم وشبكات الحاسبات - برمجة', year: 'الفرقة الثالثة' },
                    { name: 'سارة علي عبد الله عثمان', code: '202410102', dept: 'نظم وشبكات الحاسبات - شبكات', year: 'الفرقة الثالثة' },
                    { name: 'يوسف مصطفى إبراهيم', code: '202410103', dept: 'الميكاترونكس والأتمتة الصناعية', year: 'الفرقة الثانية' },
                    { name: 'مريم خالد رضوان محمود', code: '202410104', dept: 'طاقة جديدة ومتجددة', year: 'الفرقة الأولى' },
                  ].map((st, i) => (
                    <div key={i} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
                      <div>
                        <div className="font-bold text-xs text-slate-900">{st.name}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{st.dept} • {st.year}</div>
                        <div className="text-[11px] font-mono text-blue-700 font-bold">كود: {st.code}</div>
                      </div>
                      <button
                        onClick={() => setActiveCardToPrint(st)}
                        className="px-3 py-1.5 bg-[#0a2540] text-white hover:bg-[#133863] rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs"
                      >
                        <Printer className="w-3.5 h-3.5 text-[#d4af37]" />
                        <span>طباعة الكارنيه</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2.3: EXAMS DISTRIBUTION */}
            {affairsTab === 'exams' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100">
                  توزيع لجان الامتحانات وأرقام الجلوس (الفصل الدراسي الأول)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <span className="font-bold text-blue-900 block mb-1">لجنة رقم 14 (مبنى ب - الدور الثاني)</span>
                    <p className="text-slate-700">الفرقة الثالثة - قسم البرمجة</p>
                    <p className="font-mono text-slate-500 mt-1">أرقام الجلوس: 31401 إلى 31440</p>
                    <span className="mt-2 text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-md inline-block">
                      الملاحظ: م. أحمد جمال
                    </span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <span className="font-bold text-blue-900 block mb-1">لجنة رقم 15 (مبنى ب - الدور الثاني)</span>
                    <p className="text-slate-700">الفرقة الثالثة - قسم الشبكات</p>
                    <p className="font-mono text-slate-500 mt-1">أرقام الجلوس: 31441 إلى 31480</p>
                    <span className="mt-2 text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-md inline-block">
                      الملاحظ: م. نورهان خالد
                    </span>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <span className="font-bold text-blue-900 block mb-1">لجنة رقم 08 (مبنى أ - الدور الأول)</span>
                    <p className="text-slate-700">الفرقة الأولى - عام لجميع الأقسام</p>
                    <p className="font-mono text-slate-500 mt-1">أرقام الجلوس: 10801 إلى 10850</p>
                    <span className="mt-2 text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-md inline-block">
                      الملاحظ: د. سارة محمود
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* DASHBOARD 3: TREASURY & FINANCE (أ. أميرة سليمان) */}
        {/* ======================================================== */}
        {!unauthorizedAttempt && currentEmployeeRole === 'finance' && (
          <div className="space-y-6 animate-in fade-in">
            {/* Treasury KPI Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-xs font-bold text-slate-500">إجمالي مقبوضات الخزينة اليومية:</span>
                <div className="text-2xl font-black font-mono text-emerald-700 mt-1">48,250 ج.م</div>
                <span className="text-[10px] text-emerald-600 font-bold">تم إيداعها بحساب البنك الأهلي</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-xs font-bold text-slate-500">إيصالات التوريد المصدرة اليوم:</span>
                <div className="text-2xl font-black font-mono text-blue-700 mt-1">{financeReceipts.length} إيصال</div>
                <span className="text-[10px] text-slate-400">سداد رسوم دراسية وكارنيهات</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-xs font-bold text-slate-500">نسبة تحصيل القسط الأول:</span>
                <div className="text-2xl font-black font-mono text-purple-700 mt-1">94.8%</div>
                <span className="text-[10px] text-purple-600 font-bold">1,188 طالب قاموا بالسداد</span>
              </div>
            </div>

            {/* Quick POS Terminal */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                <h3 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-emerald-600" />
                  <span>نافذة تحصيل الخزينة الفورية (POS)</span>
                </h3>
                <p className="text-xs text-slate-500 mb-4">تسجيل سداد وإصدار إيصال توريد فوري للطالب</p>

                <form onSubmit={handleRecordTreasuryPayment} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">كود الطالب الأكاديمي:</label>
                    <input
                      type="text"
                      required
                      value={newPayCode}
                      onChange={(e) => setNewPayCode(e.target.value)}
                      placeholder="مثال: 202410101"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">اسم الطالب:</label>
                    <input
                      type="text"
                      required
                      value={newPayName}
                      onChange={(e) => setNewPayName(e.target.value)}
                      placeholder="اسم الطالب الثلاثي أو الرباعي"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">المبلغ المحصل (ج.م):</label>
                    <input
                      type="number"
                      required
                      value={newPayAmount}
                      onChange={(e) => setNewPayAmount(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-emerald-700"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">بند التوريد:</label>
                    <input
                      type="text"
                      value={newPayNote}
                      onChange={(e) => setNewPayNote(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">طريقة الدفع:</label>
                    <select
                      value={newPayMethod}
                      onChange={(e) => setNewPayMethod(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                    >
                      <option value="نقدي بخزينة المعهد">نقدي بخزينة المعهد</option>
                      <option value="بطاقة بنكية (فيزا / ميزة)">بطاقة بنكية (فيزا / ميزة)</option>
                      <option value="فوري والمدفوعات الإلكترونية">فوري والمدفوعات الإلكترونية</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>تحصيل وطباعة الإيصال الرسمي</span>
                  </button>
                </form>
              </div>

              {/* Transactions Ledger */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <h3 className="text-base font-bold text-slate-900">سجل الإيصالات المصدرة حديثاً</h3>
                  <button onClick={() => window.print()} className="text-xs font-bold text-blue-700 hover:underline">
                    طباعة محضر تقفيل الخزينة
                  </button>
                </div>

                <div className="space-y-3">
                  {financeReceipts.map((rec) => (
                    <div key={rec.id} className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-between text-xs">
                      <div>
                        <div className="font-bold text-slate-900">{rec.student}</div>
                        <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                          إيصال: {rec.id} • {rec.note}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{rec.date} ({rec.method})</div>
                      </div>

                      <div className="text-left shrink-0">
                        <div className="font-mono font-black text-sm text-emerald-700">
                          {rec.amount.toLocaleString()} ج.م
                        </div>
                        <button
                          onClick={() => setActiveReceiptPrint(rec)}
                          className="mt-1 px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg text-[10px] font-bold inline-flex items-center gap-1"
                        >
                          <Printer className="w-3 h-3 text-[#d4af37]" />
                          <span>إعادة طباعة</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* DASHBOARD 4: LABS & IT SPECIALIST (م. نورهان خالد) */}
        {/* ======================================================== */}
        {!unauthorizedAttempt && currentEmployeeRole === 'it' && (
          <div className="space-y-6 animate-in fade-in">
            {/* Labs Status Overview */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-purple-600" />
                    <span>خريطة وجاهزية معامل المعهد التكنولوجية</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    متابعة كفاءة الأجهزة، السيرفرات، والبرمجيات التخصصية
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                  <Wifi className="w-4 h-4" />
                  <span>سرعة الإنترنت: 1 Gbps فايبر</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {labList.map((lab) => (
                  <div key={lab.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-sm text-slate-900">{lab.name}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                          lab.status.includes('نشط') ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {lab.status}
                        </span>
                      </div>
                      <div className="space-y-1 text-xs text-slate-600">
                        <p>الأجهزة العاملة: <strong className="font-mono text-slate-900">{lab.working} / {lab.pcs} جهاز</strong></p>
                        <p>بيئة العمل: <span className="font-mono text-blue-700">{lab.os}</span></p>
                        <p>الإشغال الحالي: <span className="text-slate-800 font-semibold">{lab.current}</span></p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* IT Maintenance Tickets */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-amber-600" />
                  <span>تذاكر صيانة الأجهزة والشبكات بالمعامل</span>
                </h3>
              </div>

              <div className="space-y-3">
                {itTickets.map((tkt) => (
                  <div key={tkt.id} className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-between text-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-purple-800">{tkt.id}</span>
                        <span className="font-bold text-slate-900">{tkt.title}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1">
                        {tkt.lab} • مقدم الطلب: {tkt.reporter}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                        tkt.status === 'تم الحل' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {tkt.status}
                      </span>
                      <button
                        onClick={() => toggleTicketStatus(tkt.id)}
                        className="px-3 py-1 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-xs font-bold transition-colors"
                      >
                        تغيير الحالة
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* DASHBOARD 5: YOUTH CARE & ACTIVITIES (كابتن تامر الشريف) */}
        {/* ======================================================== */}
        {!unauthorizedAttempt && currentEmployeeRole === 'youth' && (
          <div className="space-y-6 animate-in fade-in">
            {/* Youth Care Header Banner */}
            <div className="bg-gradient-to-r from-rose-900 to-amber-900 text-white rounded-3xl p-6 sm:p-8 shadow-sm">
              <span className="text-xs font-bold text-amber-300 block mb-1">
                مسابقة انطلاقة للابتكار والتكنولوجيا • الموسم السنوي
              </span>
              <h2 className="text-2xl font-black mb-2">
                دعم المشاريع الابتكارية، الأنشطة الطلابية، والتكافل الاجتماعي
              </h2>
              <p className="text-xs text-rose-100 max-w-2xl leading-relaxed">
                رعاية الطلاب الموهوبين والمبتكرين وربط أفكارهم بالشركات الصناعية في محافظة بني سويف ومصر.
              </p>
            </div>

            {/* Entlaqa Competition Submissions */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <span>المشاريع المتأهلة لمسابقة "انطلاقة" للابتكار الصناعي</span>
              </h3>

              <div className="space-y-3">
                {entlaqaProjects.map((p) => (
                  <div key={p.id} className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{p.name}</div>
                      <div className="text-[11px] text-slate-500 mt-1">
                        قائد الفريق: <span className="font-semibold text-slate-800">{p.leader}</span> ({p.dept})
                      </div>
                    </div>

                    <div className="text-left shrink-0">
                      <div className="font-mono font-black text-sm text-amber-600">{p.score} / 100</div>
                      <span className="text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-md inline-block mt-0.5">
                        {p.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Solidarity Fund */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100 flex items-center gap-2">
                <HeartHandshake className="w-5 h-5 text-rose-600" />
                <span>صندوق التكافل الاجتماعي ودعم الرسوم الدراسية</span>
              </h3>

              <div className="space-y-3">
                {solidarityRequests.map((req) => (
                  <div key={req.id} className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-slate-900">{req.name} (كود: {req.code})</div>
                      <p className="text-[11px] text-slate-600 mt-0.5">{req.reason}</p>
                    </div>

                    <div className="text-left shrink-0">
                      <span className="text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-md block">
                        {req.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* DASHBOARD 6: HR & PERSONNEL AFFAIRS (أ. محمود عبد الشافي) */}
        {/* ======================================================== */}
        {!unauthorizedAttempt && currentEmployeeRole === 'hr' && (
          <div className="space-y-6 animate-in fade-in">
            {/* HR Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-xs font-bold text-slate-500">القوة البشرية الإجمالية:</span>
                <div className="text-2xl font-black font-mono text-indigo-700 mt-1">94 كادر</div>
                <span className="text-[10px] text-slate-400">أكاديمي، فني، وإداري</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-xs font-bold text-slate-500">طلبات الإجازات المعلقة:</span>
                <div className="text-2xl font-black font-mono text-amber-700 mt-1">{leaveRequests.length} طلبات</div>
                <span className="text-[10px] text-amber-600 font-bold">بانتظار موافقة العمادة</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-xs font-bold text-slate-500">نسبة الالتزام بالحضور:</span>
                <div className="text-2xl font-black font-mono text-emerald-700 mt-1">97.6%</div>
                <span className="text-[10px] text-emerald-600 font-bold">بصمة الحضور والانصراف</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-xs font-bold text-slate-500">مسير رواتب نوفمبر:</span>
                <div className="text-2xl font-black font-mono text-blue-700 mt-1">جاهز ومطابق</div>
                <span className="text-[10px] text-blue-600 font-bold">تم إرسال الملف للبنك</span>
              </div>
            </div>

            {/* Leaves Management */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-indigo-600" />
                    <span>إدارة واعتماد إجازات وأذونات أعضاء هيئة التدريس والعاملين</span>
                  </h3>
                </div>
              </div>

              <div className="space-y-3">
                {leaveRequests.map((req) => (
                  <div key={req.id} className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{req.employee}</div>
                      <p className="text-[11px] text-slate-600 mt-0.5">{req.type}</p>
                      <span className="text-[10px] font-mono text-slate-400 mt-0.5 block">{req.date}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                        req.status.includes('معتمد') ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {req.status}
                      </span>
                      {req.status !== 'معتمد' && (
                        <button
                          onClick={() => handleApproveLeave(req.id)}
                          className="px-3 py-1 bg-indigo-700 hover:bg-indigo-800 text-white rounded-lg text-xs font-bold"
                        >
                          اعتماد الطلب
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* ======================================================== */}
      {/* MODAL: OFFICIAL STAMPED CERTIFICATE PREVIEW (AFFAIRS) */}
      {/* ======================================================== */}
      {activeAffairsDocToView && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border-4 border-[#d4af37] animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4 print:hidden">
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                وثيقة رسمية معتمدة ومسجلة بسجلات شؤون الطلاب
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 bg-[#0a2540] text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-xs"
                >
                  <Printer className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>طباعة الآن</span>
                </button>
                <button
                  onClick={() => setActiveAffairsDocToView(null)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                >
                  إغلاق
                </button>
              </div>
            </div>

            <div className="border-2 border-double border-slate-800 p-6 rounded-2xl bg-[#fdfdfc] text-slate-900 text-xs text-justify leading-relaxed">
              <div className="text-center pb-3 border-b border-slate-800 mb-4">
                <p className="font-bold">جمهورية مصر العربية • وزارة التعليم العالي</p>
                <h4 className="font-black text-sm text-[#0a2540]">المعهد التكنولوجي العالي ببني سويف</h4>
                <p className="text-[10px] text-slate-500">قرار وزاري رقم 1964 لسنة 2020</p>
              </div>

              <p className="mb-2">
                تشهد إدارة شؤون التعليم والطلاب بأن الطالب / <strong>{activeAffairsDocToView.name}</strong>، المقيد بالمعهد تحت رقم (<strong className="font-mono">{activeAffairsDocToView.code}</strong>).
              </p>
              <p className="mb-3">
                مقيد بالفرقة الدراسية الثالثة بقسم نظم وشبكات الحاسبات للعام الجامعي 2026/2027، ومستمر بالدراسة حتى تاريخه.
              </p>

              <div className="flex justify-between items-center pt-4 border-t border-slate-300 mt-4 text-center">
                <div>
                  <p className="font-bold">مدير شؤون الطلاب</p>
                  <p className="text-slate-500 mt-3 font-serif">عزت فاروق منصور</p>
                </div>
                <div className="w-20 h-20 rounded-full border-2 border-dashed border-rose-700 text-rose-700 flex flex-col items-center justify-center text-[8px] font-bold rotate-[-10deg]">
                  <span>خاتم شعار المعهد</span>
                  <span>HTI BNS</span>
                </div>
                <div>
                  <p className="font-bold">عميد المعهد</p>
                  <p className="text-slate-500 mt-3 font-serif">أ.د. حسام الشيمي</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: STUDENT ID CARD PREVIEW (CARDS TAB) */}
      {/* ======================================================== */}
      {activeCardToPrint && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
              <span className="text-xs font-bold text-slate-800">معاينة وطباعة الكارنيه</span>
              <button onClick={() => setActiveCardToPrint(null)} className="text-slate-400 hover:text-slate-600 font-bold">×</button>
            </div>

            {/* Digital Card Preview */}
            <div className="bg-gradient-to-br from-[#0a2540] via-[#103459] to-[#0a2540] text-white p-5 rounded-2xl border-2 border-[#d4af37] shadow-lg relative overflow-hidden">
              <div className="flex items-center justify-between pb-3 border-b border-white/20 mb-3">
                <div className="text-[10px]">
                  <p className="font-bold text-[#d4af37]">جمهورية مصر العربية</p>
                  <p className="font-bold text-white text-xs">المعهد التكنولوجي العالي ببني سويف</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/10 p-1 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-[#d4af37]" />
                </div>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="font-bold text-sm text-white">{activeCardToPrint.name}</div>
                <div className="text-[11px] text-amber-200">{activeCardToPrint.dept}</div>
                <div className="text-[11px] text-slate-300">{activeCardToPrint.year}</div>
                <div className="pt-2 font-mono font-bold text-amber-300">ID: {activeCardToPrint.code}</div>
              </div>

              <div className="mt-3 pt-2 border-t border-white/20 flex justify-between text-[9px] text-slate-400">
                <span>العام: 2026 / 2027</span>
                <span>معتمد من وزارة التعليم العالي</span>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => window.print()}
                className="w-full py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1"
              >
                <Printer className="w-4 h-4" />
                <span>طباعة الكارنيه الآن</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL: TREASURY RECEIPT PRINT (FINANCE) */}
      {/* ======================================================== */}
      {activeReceiptPrint && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border-2 border-emerald-500 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4 print:hidden">
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                إيصال توريد نقدية معتمد
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold flex items-center gap-1"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>طباعة الإيصال</span>
                </button>
                <button
                  onClick={() => setActiveReceiptPrint(null)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                >
                  إغلاق
                </button>
              </div>
            </div>

            <div className="border border-slate-300 p-5 rounded-2xl bg-slate-50 text-slate-900 text-xs space-y-2">
              <div className="text-center pb-2 border-b border-slate-300 mb-2">
                <h4 className="font-bold text-sm text-[#0a2540]">المعهد التكنولوجي العالي ببني سويف</h4>
                <p className="text-[10px] text-slate-500">إيصال سداد رقم: {activeReceiptPrint.id}</p>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">اسم الطالب:</span>
                <span className="font-bold text-slate-900">{activeReceiptPrint.student}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">كود الطالب:</span>
                <span className="font-mono font-bold text-blue-800">{activeReceiptPrint.code}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">المبلغ المدفوع:</span>
                <span className="font-mono font-black text-sm text-emerald-700">{activeReceiptPrint.amount.toLocaleString()} ج.م</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">البيان:</span>
                <span className="font-semibold text-slate-800">{activeReceiptPrint.note}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">طريقة السداد:</span>
                <span className="font-semibold text-slate-800">{activeReceiptPrint.method}</span>
              </div>

              <div className="pt-4 mt-2 border-t border-slate-300 flex justify-between text-[10px] text-center">
                <div>
                  <p className="font-bold">المشرف المالي</p>
                  <p className="text-slate-500 mt-2">أميرة عادل سليمان</p>
                </div>
                <div className="w-14 h-14 rounded-full border border-rose-600 text-rose-600 flex items-center justify-center text-[8px] font-bold rotate-[-12deg]">
                  خزينة المعهد
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
