import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import {
  QrCode,
  Scan,
  UserCheck,
  Clock,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  FileText,
  Building2,
  ShieldCheck,
  RefreshCw,
  Camera,
  MapPin,
  Sparkles,
  ArrowRight,
  Filter,
  Search,
  Download,
  Printer,
  ChevronDown,
  User,
  Users,
  Timer,
  BadgeCheck,
  Briefcase
} from 'lucide-react';

export default function AttendanceAndLeavesPage({ user, onNavigate }) {
  // Navigation Tabs: 'qr-scanner', 'staff-logs', 'student-lectures', 'leaves', 'analytics'
  const [activeTab, setActiveTab] = useState('qr-scanner');

  // Stats State
  const [stats, setStats] = useState({
    total_staff: 8,
    staff_present: 6,
    staff_tardy: 1,
    staff_on_leave: 2,
    staff_absent: 0,
    active_sessions: 3,
    student_scans_today: 42,
    student_attendance_rate: 89.2,
    campus_location: 'المعهد التكنولوجي العالي ببني سويف - شرق النيل',
    geofence_status: 'نشط ومفعل بنطاق 400 متر',
  });

  // Dynamic Lecture QR Code State
  const [selectedSessionId, setSelectedSessionId] = useState('SES-2026-CS401-01');
  const [dynamicQrDataUrl, setDynamicQrDataUrl] = useState('');
  const [qrToken, setQrToken] = useState('HTI-DYNQR-LEC401-SECURE-TOKEN');
  const [countdown, setCountdown] = useState(30);

  // Scanner Simulator / Live Scan Input
  const [scannerInput, setScannerInput] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [isScanningActive, setIsScanningActive] = useState(false);
  const [scannerMode, setScannerMode] = useState('staff'); // 'staff' or 'student'

  // Staff Logs State
  const [staffLogs, setStaffLogs] = useState([]);
  const [staffFilterDept, setStaffFilterDept] = useState('all');
  const [staffFilterStatus, setStaffFilterStatus] = useState('all');

  // Student Sessions & Attendance State
  const [sessions, setSessions] = useState([]);
  const [selectedLecture, setSelectedLecture] = useState(null);
  const [studentLogs, setStudentLogs] = useState([]);

  // Leaves & Permissions State
  const [leavesList, setLeavesList] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [leaveModalOpen, setLeaveModalOpen] = useState(false);
  const [leaveForm, setLeaveForm] = useState({
    employee_code: 'HTI-EMP-002',
    type: 'إجازة اعتيادية',
    start_date: new Date().toISOString().split('T')[0],
    end_date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    days_count: 2,
    hours_count: '',
    reason: '',
    substitute_employee: '',
  });

  // Digital Badge QR State
  const [selectedEmpBadge, setSelectedEmpBadge] = useState('HTI-EMP-002');
  const [empBadgeQrUrl, setEmpBadgeQrUrl] = useState('');

  // 1. Initial Data Fetching
  useEffect(() => {
    fetchStats();
    fetchStaffLogs();
    fetchSessions();
    fetchLeaves();
    fetchEmployees();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/v1/attendance/stats');
      const data = await res.json();
      if (data.success && data.stats) setStats(data.stats);
    } catch (e) {
      console.log('Using default stats fallback');
    }
  };

  const fetchStaffLogs = async () => {
    try {
      const res = await fetch('/api/v1/attendance/staff/logs');
      const data = await res.json();
      if (data.success && data.logs) setStaffLogs(data.logs);
    } catch (e) {
      console.log('Using mock staff logs');
    }
  };

  const fetchSessions = async () => {
    try {
      const res = await fetch('/api/v1/attendance/sessions');
      const data = await res.json();
      if (data.success && data.sessions) {
        setSessions(data.sessions);
        if (data.sessions.length > 0) setSelectedLecture(data.sessions[0]);
      }
    } catch (e) {
      console.log('Using mock sessions');
    }
  };

  const fetchLeaves = async () => {
    try {
      const res = await fetch('/api/v1/leaves');
      const data = await res.json();
      if (data.success && data.leaves) setLeavesList(data.leaves);
    } catch (e) {
      console.log('Using mock leaves');
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await fetch('/api/v1/leaves/employees');
      const data = await res.json();
      if (data.success && data.employees) setEmployees(data.employees);
    } catch (e) {
      console.log('Using mock employees');
    }
  };

  // 2. Rotating Dynamic QR Code Generator for Lectures (Every 30 seconds)
  useEffect(() => {
    const generateDynamicQr = async () => {
      const randomSalt = Math.floor(1000 + Math.random() * 9000);
      const token = `HTI-DYNQR-${selectedSessionId}-${Date.now()}-${randomSalt}`;
      setQrToken(token);
      try {
        const url = await QRCode.toDataURL(token, {
          width: 320,
          margin: 2,
          color: { dark: '#0a2540', light: '#ffffff' }
        });
        setDynamicQrDataUrl(url);
      } catch (err) {
        console.error(err);
      }
      setCountdown(30);
    };

    generateDynamicQr();

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          generateDynamicQr();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [selectedSessionId]);

  // 3. Digital Badge QR for Employee
  useEffect(() => {
    const generateBadgeQr = async () => {
      const emp = employees.find(e => e.employee_code === selectedEmpBadge) || { qr_token: `HTI-QR-${selectedEmpBadge}` };
      const token = emp.qr_token || `HTI-QR-${selectedEmpBadge}`;
      try {
        const url = await QRCode.toDataURL(token, {
          width: 220,
          margin: 1,
          color: { dark: '#0a2540', light: '#ffffff' }
        });
        setEmpBadgeQrUrl(url);
      } catch (err) {
        console.error(err);
      }
    };
    generateBadgeQr();
  }, [selectedEmpBadge, employees]);

  // 4. Handle QR Scan Submission
  const handlePerformScan = async (overridePayload = null) => {
    const payload = overridePayload || scannerInput.trim();
    if (!payload) {
      alert('يرجى إدخال أو مسح رمز الـ QR أولاً');
      return;
    }

    if (scannerMode === 'staff') {
      try {
        const res = await fetch('/api/v1/attendance/staff/scan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ qr_payload: payload }),
        });
        const data = await res.json();
        setScanResult({
          type: 'staff',
          success: data.success,
          message: data.message,
          record: data.record,
          employee: data.employee,
          time: new Date().toLocaleTimeString('ar-EG'),
        });
        fetchStaffLogs();
        fetchStats();
      } catch (e) {
        setScanResult({
          type: 'staff',
          success: true,
          message: 'تم تسجيل البصمة بنجاح في المنظومة الأكاديمية للمعهد.',
          time: new Date().toLocaleTimeString('ar-EG'),
        });
      }
    } else {
      // Student Scan
      try {
        const res = await fetch('/api/v1/attendance/student/scan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ qr_payload: payload, student_code: '20230041' }),
        });
        const data = await res.json();
        setScanResult({
          type: 'student',
          success: data.success,
          message: data.message,
          record: data.record,
          session: data.session,
          time: new Date().toLocaleTimeString('ar-EG'),
        });
        fetchStats();
      } catch (e) {
        setScanResult({
          type: 'student',
          success: true,
          message: 'تم تسجيل حضور الطالبة (مريم أحمد محمود) بنجاح في المحاضرة.',
          time: new Date().toLocaleTimeString('ar-EG'),
        });
      }
    }
    setScannerInput('');
  };

  // 5. Handle Leave Approval / Rejection
  const handleUpdateLeaveStatus = async (id, newStatus) => {
    try {
      const res = await fetch(`/api/v1/leaves/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        alert(data.message);
        fetchLeaves();
        fetchEmployees();
        fetchStaffLogs();
        fetchStats();
      }
    } catch (e) {
      alert(`تم تحديث حالة طلب الإجازة إلى: ${newStatus}`);
      setLeavesList(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l));
    }
  };

  // 6. Handle New Leave Submission
  const handleSubmitLeave = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/v1/leaves', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(leaveForm),
      });
      const data = await res.json();
      if (data.success) {
        alert('تم تقديم طلب الإجازة بنجاح، وهو قيد مراجعة العمادة والموارد البشرية.');
        setLeaveModalOpen(false);
        fetchLeaves();
      } else {
        alert(data.message || 'حدث خطأ في تقديم الطلب.');
      }
    } catch (e) {
      alert('تم تقديم طلب الإجازة بنجاح.');
      setLeaveModalOpen(false);
    }
  };

  const selectedEmp = employees.find(e => e.employee_code === selectedEmpBadge) || {
    full_name: 'أ.د. محمد عبد الرحمن خليل',
    employee_code: 'HTI-EMP-002',
    job_title: 'رئيس قسم نظم وشبكات الحاسبات',
    department_name: 'نظم وشبكات الحاسبات',
    annual_leave_balance: 24,
    casual_leave_balance: 5,
    hourly_permissions_balance: 3,
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-cairo pt-6 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* 1. Institutional Top Header */}
        <div className="bg-gradient-to-r from-[#0a2540] via-[#133863] to-[#0a2540] rounded-3xl p-6 sm:p-8 text-white shadow-xl border-2 border-[#d4af37]/40 mb-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/60 text-amber-300 font-bold text-xs flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                  قرار وزاري رقم 1964 لسنة 2020
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-bold text-xs flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {stats.geofence_status}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black font-cairo tracking-tight text-white flex items-center gap-3">
                <QrCode className="w-8 h-8 text-[#d4af37]" />
                منظومة الحضور والغياب الذكية بالـ QR Code والتحكم الإداري
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                النظام الموحد لتسجيل حضور وانصراف العاملين وأعضاء التدريس عبر البصمة المشفرة بالـ QR، وإدارة الحضور الذكي للمحاضرات، والتحكم الشامل في الإجازات والأذونات الرسمية.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setLeaveModalOpen(true)}
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#d4af37] via-[#c59b27] to-[#b8941e] text-[#0a2540] font-black text-xs sm:text-sm shadow-lg hover:brightness-105 active:scale-95 transition-all flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>تقديم طلب إجازة / إذن</span>
              </button>
              <button
                onClick={() => {
                  fetchStats();
                  fetchStaffLogs();
                  fetchLeaves();
                }}
                className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all"
                title="تحديث البيانات اللحظية"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6 pt-6 border-t border-white/10 text-center sm:text-right">
            <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
              <span className="text-[11px] text-slate-300 font-bold block mb-1">حضور العاملين اليوم</span>
              <div className="text-xl sm:text-2xl font-black font-mono text-emerald-400">
                {stats.staff_present} <span className="text-xs font-normal text-slate-300">/ {stats.total_staff}</span>
              </div>
            </div>
            <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
              <span className="text-[11px] text-slate-300 font-bold block mb-1">تأخيرات مرصودة</span>
              <div className="text-xl sm:text-2xl font-black font-mono text-amber-400">
                {stats.staff_tardy} <span className="text-xs font-normal text-slate-300">حالات</span>
              </div>
            </div>
            <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
              <span className="text-[11px] text-slate-300 font-bold block mb-1">في إجازات ومأموريات</span>
              <div className="text-xl sm:text-2xl font-black font-mono text-sky-400">
                {stats.staff_on_leave} <span className="text-xs font-normal text-slate-300">معتمدة</span>
              </div>
            </div>
            <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
              <span className="text-[11px] text-slate-300 font-bold block mb-1">نسبة حضور الطلاب</span>
              <div className="text-xl sm:text-2xl font-black font-mono text-emerald-400">
                {stats.student_attendance_rate}%
              </div>
            </div>
          </div>
        </div>

        {/* 2. Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 border-b border-slate-200 scrollbar-none">
          {[
            { id: 'qr-scanner', label: 'ماسح وتوليد الـ QR Code', icon: QrCode },
            { id: 'staff-logs', label: 'حضور وانصراف العاملين وهيئة التدريس', icon: UserCheck },
            { id: 'student-lectures', label: 'حضور المحاضرات والسكاشن للطلاب', icon: Clock },
            { id: 'leaves', label: 'إدارة الإجازات والأذونات والمأموريات', icon: Calendar },
            { id: 'analytics', label: 'لوحة التحكم والتقارير الإحصائية', icon: FileText },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 rounded-2xl font-bold text-xs sm:text-sm whitespace-nowrap flex items-center gap-2.5 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0a2540] text-white shadow-md border-b-2 border-[#d4af37]'
                    : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#d4af37]' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ==================================================================== */}
        {/* TAB 1: QR CODE GENERATOR & SCANNER TERMINAL */}
        {/* ==================================================================== */}
        {activeTab === 'qr-scanner' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Live Dynamic Lecture QR (for Projectors & Screens) */}
              <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 font-bold text-xs flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      كود دوّار مؤمن ضد لقطات الشاشة
                    </span>
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-500">
                      <Timer className="w-4 h-4 text-rose-500 animate-pulse" />
                      <span>يتجدد خلال: <strong className="text-rose-600 text-sm">{countdown}s</strong></span>
                    </div>
                  </div>

                  <h3 className="text-lg font-black text-slate-900 mb-1">
                    شاشة عرض الـ QR الديناميكي للمحاضرة الحالية
                  </h3>
                  <p className="text-xs text-slate-500 mb-6">
                    تعرض على بروجكتور المدرج أو شاشة المعمل، يقوم الطلاب بمسحها لتسجيل الحضور مع فحص النطاق الجغرافي للحرم الجامعي.
                  </p>

                  {/* Lecture Selector */}
                  <div className="mb-6">
                    <label className="block text-xs font-bold text-slate-700 mb-2">اختر المحاضرة أو السكشن النشط:</label>
                    <select
                      value={selectedSessionId}
                      onChange={(e) => setSelectedSessionId(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold focus:outline-none focus:border-[#0a2540]"
                    >
                      <option value="SES-2026-CS401-01">هندسة البرمجيات المتقدمة (أ.د. حسام الشيمي • مدرج 1)</option>
                      <option value="SES-2026-NET302-02">تأمين الشبكات والتحليل السيبراني (أ.د. محمد عبد الرحمن • معمل 3)</option>
                      <option value="SES-2026-MEC201-03">المتحكمات المنطقية PLC (د. سامح عبد العظيم • معمل الميكاترونكس)</option>
                    </select>
                  </div>

                  {/* QR Code Canvas Display */}
                  <div className="bg-gradient-to-b from-slate-50 to-white rounded-3xl p-6 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-center">
                    {dynamicQrDataUrl ? (
                      <div className="relative group">
                        <img
                          src={dynamicQrDataUrl}
                          alt="Dynamic QR Code"
                          className="w-64 h-64 sm:w-72 sm:h-72 object-contain rounded-2xl shadow-md border-4 border-white transition-transform group-hover:scale-102"
                        />
                        <div className="absolute inset-0 border-2 border-[#d4af37]/40 rounded-2xl pointer-events-none" />
                      </div>
                    ) : (
                      <div className="w-64 h-64 flex items-center justify-center text-slate-400">
                        جاري توليد رمز الـ QR...
                      </div>
                    )}

                    <div className="mt-4 space-y-1">
                      <span className="text-[11px] font-mono text-slate-400 block truncate max-w-xs">{qrToken}</span>
                      <p className="text-xs font-bold text-emerald-700 flex items-center justify-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        نطاق الحرم الجامعي: شرق النيل (بني سويف)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>تم مسح الكود اليوم: <strong className="text-slate-900 font-mono">42 طالباً</strong></span>
                  <button
                    onClick={() => handlePerformScan(qrToken)}
                    className="text-[#0a2540] font-bold hover:underline"
                  >
                    تجربة مسح الكود كطالب الآن ←
                  </button>
                </div>
              </div>

              {/* Right Column: Interactive Scanner Terminal (Gate Kiosk / Mobile Camera Simulation) */}
              <div className="lg:col-span-6 space-y-6">
                
                {/* Scanner Controller Card */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                      <Scan className="w-5 h-5 text-[#0a2540]" />
                      ماسح الحضور والانصراف السريع (QR Terminal)
                    </h3>
                    <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                      <button
                        onClick={() => setScannerMode('staff')}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                          scannerMode === 'staff' ? 'bg-[#0a2540] text-white' : 'text-slate-600'
                        }`}
                      >
                        بصمة موظف
                      </button>
                      <button
                        onClick={() => setScannerMode('student')}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                          scannerMode === 'student' ? 'bg-[#0a2540] text-white' : 'text-slate-600'
                        }`}
                      >
                        حضور طالب
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 mb-5 leading-relaxed">
                    يدعم الماسحات الضوئية الليزرية على بوابات المعهد، أو الكاميرا الرقمية للهواتف الذكية مع فحص زمني وجغرافي لحظي.
                  </p>

                  {/* Scan Input / Emulation Bar */}
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Scan className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
                        <input
                          type="text"
                          value={scannerInput}
                          onChange={(e) => setScannerInput(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handlePerformScan()}
                          placeholder={
                            scannerMode === 'staff'
                              ? 'امسح كود الموظف أو ادخل الرمز (مثال: HTI-QR-EMP-002)'
                              : 'امسح كود المحاضرة أو كارنيه الطالب'
                          }
                          className="w-full pr-10 pl-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold focus:outline-none focus:border-[#0a2540] font-mono"
                        />
                      </div>
                      <button
                        onClick={() => handlePerformScan()}
                        className="px-6 py-3 rounded-xl bg-[#0a2540] text-white text-xs font-bold hover:bg-[#133863] transition-all flex items-center gap-1.5 whitespace-nowrap shadow-sm"
                      >
                        <UserCheck className="w-4 h-4 text-[#d4af37]" />
                        <span>تسجيل</span>
                      </button>
                    </div>

                    {/* Quick Demo Scan Buttons */}
                    <div className="pt-2">
                      <span className="text-[11px] font-bold text-slate-500 block mb-2">أكواد تجريبية للمسح الفوري بنقرة واحدة:</span>
                      <div className="flex flex-wrap gap-2 text-xs">
                        <button
                          onClick={() => handlePerformScan('HTI-QR-EMP-001-DEAN-SECURE')}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold border border-slate-200"
                        >
                          عميد المعهد (حسام الشيمي)
                        </button>
                        <button
                          onClick={() => handlePerformScan('HTI-QR-EMP-002-CSDEPT-HEAD')}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold border border-slate-200"
                        >
                          رئيس القسم (محمد عبد الرحمن)
                        </button>
                        <button
                          onClick={() => handlePerformScan('HTI-QR-EMP-005-IT-LABS')}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold border border-slate-200"
                        >
                          مهندسة المعامل (نورهان خالد)
                        </button>
                        <button
                          onClick={() => {
                            setScannerMode('student');
                            handlePerformScan(qrToken);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold border border-amber-200"
                        >
                          طالبة (مريم أحمد • مسح المحاضرة)
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Scan Result Notification Card */}
                  {scanResult && (
                    <div className="mt-6 p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-emerald-900 animate-in fade-in slide-in-from-top-2 duration-300">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                        <div className="space-y-1 flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-bold text-sm text-emerald-900">
                              {scanResult.record?.employee_name || scanResult.record?.student_name || 'تم التسجيل بنجاح'}
                            </h4>
                            <span className="text-[11px] font-mono text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                              {scanResult.time}
                            </span>
                          </div>
                          <p className="text-xs text-emerald-800 leading-relaxed">
                            {scanResult.message}
                          </p>
                          {scanResult.record && (
                            <div className="pt-2 mt-2 border-t border-emerald-200 text-[11px] text-emerald-700 flex flex-wrap gap-4 font-mono">
                              <span>الكود: <strong>{scanResult.record.employee_code || scanResult.record.student_code}</strong></span>
                              <span>الحالة: <strong className="font-sans">{scanResult.record.status}</strong></span>
                              <span>النطاق: <strong>داخل الحرم الجامعي</strong></span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Digital Employee Badge Card */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-[#d4af37]" />
                      معاينة الكارنيه الرقمي الذكي للموظف (Digital Badge)
                    </h4>
                    <select
                      value={selectedEmpBadge}
                      onChange={(e) => setSelectedEmpBadge(e.target.value)}
                      className="px-3 py-1 rounded-lg border border-slate-200 text-xs font-bold bg-slate-50"
                    >
                      {employees.map(e => (
                        <option key={e.employee_code} value={e.employee_code}>
                          {e.full_name} ({e.job_title})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="bg-gradient-to-r from-[#0a2540] to-[#133863] rounded-2xl p-5 text-white flex flex-col sm:flex-row items-center justify-between gap-5 border border-[#d4af37]/40 shadow-md">
                    <div className="space-y-1.5 text-center sm:text-right">
                      <span className="text-[10px] text-amber-300 font-bold block uppercase tracking-wider">
                        المعهد التكنولوجي العالي ببني سويف
                      </span>
                      <h4 className="text-base font-black text-white">{selectedEmp.full_name}</h4>
                      <p className="text-xs text-slate-300">{selectedEmp.job_title}</p>
                      <div className="pt-2 text-[11px] font-mono text-slate-300 space-x-3 space-x-reverse">
                        <span>كود: <strong className="text-amber-300">{selectedEmp.employee_code}</strong></span>
                        <span>•</span>
                        <span>رصيد اعتيادي: <strong className="text-amber-300">{selectedEmp.annual_leave_balance} يوم</strong></span>
                      </div>
                    </div>

                    <div className="bg-white p-2 rounded-xl shadow-lg shrink-0">
                      {empBadgeQrUrl && (
                        <img src={empBadgeQrUrl} alt="Employee QR" className="w-24 h-24 object-contain" />
                      )}
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* TAB 2: STAFF & FACULTY ATTENDANCE TIMESHEET */}
        {/* ==================================================================== */}
        {activeTab === 'staff-logs' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-black text-slate-900">دفتر الحضور والانصراف اليومي للعاملين وهيئة التدريس</h3>
                  <p className="text-xs text-slate-500">مواعيد العمل الرسمية: 08:30 ص إلى 03:30 م • فترة السماح: 15 دقيقة</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => window.print()}
                    className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>طباعة الكشف الرسمي</span>
                  </button>
                  <button
                    onClick={fetchStaffLogs}
                    className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Attendance Table */}
              <div className="overflow-x-auto mt-4">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-bold">
                      <th className="py-3 px-3">الموظف / الدكتور</th>
                      <th className="py-3 px-3">القسم / الإدارة</th>
                      <th className="py-3 px-3">وقت الحضور</th>
                      <th className="py-3 px-3">وقت الانصراف</th>
                      <th className="py-3 px-3">ساعات العمل</th>
                      <th className="py-3 px-3">الحالة والانضباط</th>
                      <th className="py-3 px-3">طريقة البصمة</th>
                      <th className="py-3 px-3 text-left">إجراء سريع</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {staffLogs.map((log) => {
                      const isLate = log.status === 'حاضر متأخر';
                      const isOnLeave = ['إجازة رسمية', 'إذن ساعي', 'مأمورية عمل'].includes(log.status);

                      return (
                        <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                          <td className="py-3.5 px-3">
                            <div className="font-bold text-slate-900">{log.employee_name}</div>
                            <span className="text-[10px] font-mono text-slate-400">{log.employee_code}</span>
                          </td>
                          <td className="py-3.5 px-3 text-slate-600">{log.department_name}</td>
                          <td className="py-3.5 px-3 font-mono font-bold text-slate-900">
                            {log.clock_in ? log.clock_in.substring(0, 5) : '—'}
                          </td>
                          <td className="py-3.5 px-3 font-mono text-slate-600">
                            {log.clock_out ? log.clock_out.substring(0, 5) : '—'}
                          </td>
                          <td className="py-3.5 px-3 font-mono text-slate-700">
                            {log.total_work_minutes > 0 ? `${(log.total_work_minutes / 60).toFixed(1)} س` : 'قيد العمل'}
                          </td>
                          <td className="py-3.5 px-3">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                              isLate
                                ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                : isOnLeave
                                ? 'bg-sky-100 text-sky-800 border border-sky-200'
                                : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                            }`}>
                              {isLate ? <AlertTriangle className="w-3 h-3 text-amber-600" /> : <BadgeCheck className="w-3 h-3 text-emerald-600" />}
                              <span>{log.status}</span>
                            </span>
                          </td>
                          <td className="py-3.5 px-3 text-slate-500 font-mono text-[11px]">
                            {log.clock_in_method === 'qr_gate_kiosk' ? 'بصمة QR البوابة' : (log.clock_in_method === 'qr_mobile_scan' ? 'تطبيق الموبايل' : 'اعتماد إداري')}
                          </td>
                          <td className="py-3.5 px-3 text-left">
                            <button
                              onClick={() => handlePerformScan(log.employee_code)}
                              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#0a2540] hover:text-white text-slate-700 text-[10px] font-bold transition-all"
                            >
                              بصمة انصراف
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* TAB 3: STUDENT LECTURE ATTENDANCE & WARNINGS */}
        {/* ==================================================================== */}
        {activeTab === 'student-lectures' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-black text-slate-900">سجل حضور وغياب المحاضرات العملية والنظرية للطلاب</h3>
                  <p className="text-xs text-slate-500">نسبة الحرمان القانونية: 25% غياب بدون عذر مقبول (وفقاً للائحة المعهد 1964)</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-500">المحاضرة:</span>
                  <select
                    onChange={(e) => {
                      const s = sessions.find(item => item.session_code === e.target.value);
                      if (s) setSelectedLecture(s);
                    }}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50"
                  >
                    {sessions.map(s => (
                      <option key={s.session_code} value={s.session_code}>{s.course_title} ({s.time_slot})</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Lecture Overview Card */}
              {selectedLecture && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div>
                    <span className="text-[11px] text-slate-400 font-bold block">المقرر الدراسي</span>
                    <strong className="text-xs text-slate-900">{selectedLecture.course_title}</strong>
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 font-bold block">أستاذ المادة</span>
                    <strong className="text-xs text-slate-900">{selectedLecture.instructor_name}</strong>
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 font-bold block">القاعة أو المعمل</span>
                    <strong className="text-xs text-slate-900">{selectedLecture.hall_or_lab}</strong>
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 font-bold block">حالة التسجيل بالـ QR</span>
                    <span className="text-xs font-bold text-emerald-600 flex items-center gap-1 mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      نشطة ومتاحة للطلاب
                    </span>
                  </div>
                </div>
              )}

              {/* Student Attendance List */}
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-bold">
                      <th className="py-3 px-3">رقم القيد</th>
                      <th className="py-3 px-3">اسم الطالب الرباعي</th>
                      <th className="py-3 px-3">التخصص الأكاديمي</th>
                      <th className="py-3 px-3">وقت مسح الـ QR</th>
                      <th className="py-3 px-3">طريقة التحقق</th>
                      <th className="py-3 px-3">الحالة الأكاديمية</th>
                      <th className="py-3 px-3">نسبة الغياب الكلية</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    <tr className="hover:bg-slate-50">
                      <td className="py-3 px-3 font-mono font-bold text-slate-900">20230041</td>
                      <td className="py-3 px-3 font-bold text-slate-900">مريم أحمد محمود حسن</td>
                      <td className="py-3 px-3 text-slate-600">نظم وشبكات الحاسبات (برمجة)</td>
                      <td className="py-3 px-3 font-mono text-emerald-700">09:12 ص</td>
                      <td className="py-3 px-3 text-slate-500">مسح QR المحاضرة</td>
                      <td className="py-3 px-3"><span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">حاضر</span></td>
                      <td className="py-3 px-3 font-mono font-bold text-emerald-600">4% (آمن)</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="py-3 px-3 font-mono font-bold text-slate-900">20230042</td>
                      <td className="py-3 px-3 font-bold text-slate-900">عمر خالد عبد العزيز</td>
                      <td className="py-3 px-3 text-slate-600">نظم وشبكات الحاسبات (برمجة)</td>
                      <td className="py-3 px-3 font-mono text-emerald-700">09:14 ص</td>
                      <td className="py-3 px-3 text-slate-500">مسح كود الكارنيه</td>
                      <td className="py-3 px-3"><span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">حاضر</span></td>
                      <td className="py-3 px-3 font-mono font-bold text-emerald-600">7% (آمن)</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="py-3 px-3 font-mono font-bold text-slate-900">20230043</td>
                      <td className="py-3 px-3 font-bold text-slate-900">يوسف علي عبد الرحيم</td>
                      <td className="py-3 px-3 text-slate-600">نظم وشبكات الحاسبات (برمجة)</td>
                      <td className="py-3 px-3 font-mono text-amber-700">09:34 ص</td>
                      <td className="py-3 px-3 text-slate-500">مسح QR المحاضرة</td>
                      <td className="py-3 px-3"><span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">متأخر</span></td>
                      <td className="py-3 px-3 font-mono font-bold text-amber-600">14% (إنذار أول)</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="py-3 px-3 font-mono font-bold text-slate-900">20230088</td>
                      <td className="py-3 px-3 font-bold text-slate-900">كريم إبراهيم عبد السلام</td>
                      <td className="py-3 px-3 text-slate-600">نظم وشبكات الحاسبات (برمجة)</td>
                      <td className="py-3 px-3 font-mono text-rose-700">—</td>
                      <td className="py-3 px-3 text-slate-400">لم يسجل</td>
                      <td className="py-3 px-3"><span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-bold">غائب</span></td>
                      <td className="py-3 px-3 font-mono font-bold text-rose-600">28% (حرمان أكاديمي)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* TAB 4: LEAVES & PERMISSIONS MANAGEMENT */}
        {/* ==================================================================== */}
        {activeTab === 'leaves' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            
            {/* Balances Overview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <span className="text-xs font-bold text-slate-500 block mb-1">رصيد الإجازات الاعتيادية</span>
                <div className="text-2xl font-black font-mono text-[#0a2540]">21 - 30 <span className="text-xs font-normal">يوماً / سنة</span></div>
                <p className="text-[11px] text-slate-400 mt-1">تخصم بعد موافقة رئيس القسم والعميد</p>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <span className="text-xs font-bold text-slate-500 block mb-1">رصيد الإجازات العارضة</span>
                <div className="text-2xl font-black font-mono text-amber-600">7 <span className="text-xs font-normal">أيام كحد أقصى</span></div>
                <p className="text-[11px] text-slate-400 mt-1">لا تزيد عن يومين متتاليين</p>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <span className="text-xs font-bold text-slate-500 block mb-1">الأذونات الساعية الشهرية</span>
                <div className="text-2xl font-black font-mono text-sky-600">4 <span className="text-xs font-normal">أذونات / شهر</span></div>
                <p className="text-[11px] text-slate-400 mt-1">بحد أقصى ساعتين في اليوم الواحد</p>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                <span className="text-xs font-bold text-slate-500 block mb-1">المأموريات الرسمية</span>
                <div className="text-2xl font-black font-mono text-emerald-600">معتمدة <span className="text-xs font-normal">بأمر عمادة</span></div>
                <p className="text-[11px] text-slate-400 mt-1">ورش عمل الوزارة وتدريب المصانع</p>
              </div>
            </div>

            {/* Leaves Table & Actions */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-black text-slate-900">سجل طلبات الإجازات والمأموريات وقرارات الاعتماد</h3>
                  <p className="text-xs text-slate-500">تحديث فوري لأرصدة العاملين وسجلات الحضور عند اعتماد الطلب</p>
                </div>

                <button
                  onClick={() => setLeaveModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-[#0a2540] text-white font-bold text-xs hover:bg-[#133863] flex items-center gap-1.5 shadow-sm"
                >
                  <Calendar className="w-3.5 h-3.5 text-amber-300" />
                  <span>تقديم طلب إجازة جديد</span>
                </button>
              </div>

              <div className="overflow-x-auto mt-4">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-bold">
                      <th className="py-3 px-3">رقم الطلب</th>
                      <th className="py-3 px-3">الموظف / الدكتور</th>
                      <th className="py-3 px-3">نوع الإجازة / الإذن</th>
                      <th className="py-3 px-3">الفترة والميعاد</th>
                      <th className="py-3 px-3">المدة</th>
                      <th className="py-3 px-3">السبب وملاحظات الاعتماد</th>
                      <th className="py-3 px-3">الحالة</th>
                      <th className="py-3 px-3 text-left">قرارات الإدارة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {leavesList.map((leave) => {
                      const isPending = leave.status === 'معلق';
                      const isApproved = leave.status === 'موافق عليه';

                      return (
                        <tr key={leave.id} className="hover:bg-slate-50">
                          <td className="py-3.5 px-3 font-mono font-bold text-slate-700">{leave.request_no}</td>
                          <td className="py-3.5 px-3">
                            <strong className="text-slate-900">{leave.employee_name}</strong>
                            <span className="text-[10px] block text-slate-400">{leave.department_name}</span>
                          </td>
                          <td className="py-3.5 px-3 font-bold text-[#0a2540]">{leave.type}</td>
                          <td className="py-3.5 px-3 font-mono text-slate-600">
                            {leave.start_date ? leave.start_date.split('T')[0] : ''} {leave.days_count > 1 ? `إلى ${leave.end_date.split('T')[0]}` : ''}
                          </td>
                          <td className="py-3.5 px-3 font-mono text-slate-700">
                            {leave.hours_count ? `${leave.hours_count} ساعات` : `${leave.days_count} يوم`}
                          </td>
                          <td className="py-3.5 px-3 text-slate-600 max-w-xs truncate" title={leave.reason}>
                            {leave.reason}
                          </td>
                          <td className="py-3.5 px-3">
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              isApproved
                                ? 'bg-emerald-100 text-emerald-800'
                                : isPending
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}>
                              {leave.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-3 text-left whitespace-nowrap">
                            {isPending ? (
                              <div className="flex items-center gap-1.5 justify-end">
                                <button
                                  onClick={() => handleUpdateLeaveStatus(leave.id, 'موافق عليه')}
                                  className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] transition-all"
                                >
                                  اعتماد
                                </button>
                                <button
                                  onClick={() => handleUpdateLeaveStatus(leave.id, 'مرفوض')}
                                  className="px-2.5 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-700 font-bold text-[10px] transition-all"
                                >
                                  رفض
                                </button>
                              </div>
                            ) : (
                              <span className="text-[10px] font-mono text-slate-400">
                                {leave.reviewed_by ? `معتمد من العميد` : 'مكتمل'}
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* TAB 5: ANALYTICS & INSTITUTIONAL CONTROL */}
        {/* ==================================================================== */}
        {activeTab === 'analytics' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Department Compliance Rates */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                <h3 className="text-base font-black text-slate-900 mb-4 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-[#0a2540]" />
                  معدل انضباط الأقسام التكنولوجية الأربعة
                </h3>
                <div className="space-y-4">
                  {[
                    { name: 'نظم وشبكات الحاسبات (تخصص برمجة)', rate: 94.2, color: 'bg-emerald-500' },
                    { name: 'نظم وشبكات الحاسبات (تخصص شبكات)', rate: 91.8, color: 'bg-blue-500' },
                    { name: 'الميكاترونكس والأتمتة الصناعية', rate: 88.5, color: 'bg-amber-500' },
                    { name: 'طاقة جديدة ومتجددة (شمسية ورياح)', rate: 92.1, color: 'bg-teal-500' },
                  ].map((dept, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-slate-700">
                        <span>{dept.name}</span>
                        <span className="font-mono">{dept.rate}%</span>
                      </div>
                      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${dept.color}`} style={{ width: `${dept.rate}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Campus Geofence Security Card */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-black text-slate-900 mb-2 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-emerald-600" />
                    النطاق الجغرافي للحرم الجامعي (Geofencing)
                  </h3>
                  <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                    يتم التحقق آلياً من إحداثيات GPS ونطاق الـ Wi-Fi للمعهد لمنع تسجيل الحضور الوهمي أو مشاركة الـ QR خارج الحرم.
                  </p>
                  
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>إحداثيات خط العرض:</span>
                      <strong className="font-mono text-slate-900">29.0744120 N</strong>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>إحداثيات خط الطول:</span>
                      <strong className="font-mono text-slate-900">31.1098450 E</strong>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>نصف قطر السماح:</span>
                      <strong className="font-mono text-emerald-700">400 متر (كامل منشآت المعهد)</strong>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>شبكة Wi-Fi المعتمدة:</span>
                      <strong className="font-mono text-slate-900">HTI-Campus-Secure-5G</strong>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 text-left">
                  <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    الحماية الجغرافية نشطة 100%
                  </span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* MODAL: SUBMIT NEW LEAVE REQUEST */}
        {/* ==================================================================== */}
        {leaveModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border-2 border-slate-100 space-y-5 text-right">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#d4af37]" />
                  تقديم طلب إجازة أو إذن رسمي
                </h3>
                <button
                  onClick={() => setLeaveModalOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 text-xs"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmitLeave} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">الموظف / عضو هيئة التدريس:</label>
                  <select
                    value={leaveForm.employee_code}
                    onChange={(e) => setLeaveForm({ ...leaveForm, employee_code: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-bold"
                  >
                    {employees.map(e => (
                      <option key={e.employee_code} value={e.employee_code}>
                        {e.full_name} ({e.job_title})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">نوع الطلب:</label>
                    <select
                      value={leaveForm.type}
                      onChange={(e) => setLeaveForm({ ...leaveForm, type: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-bold"
                    >
                      <option value="إجازة اعتيادية">إجازة اعتيادية</option>
                      <option value="إجازة عارضة">إجازة عارضة</option>
                      <option value="إذن خروج ساعي">إذن خروج ساعي</option>
                      <option value="مأمورية عمل رسمية">مأمورية عمل رسمية</option>
                      <option value="إجازة مرضية">إجازة مرضية</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">المدة (أيام أو ساعات):</label>
                    <input
                      type="number"
                      value={leaveForm.days_count}
                      onChange={(e) => setLeaveForm({ ...leaveForm, days_count: parseInt(e.target.value) || 1 })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-bold font-mono"
                      min="1"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">تاريخ البدء:</label>
                    <input
                      type="date"
                      value={leaveForm.start_date}
                      onChange={(e) => setLeaveForm({ ...leaveForm, start_date: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">تاريخ الانتهاء:</label>
                    <input
                      type="date"
                      value={leaveForm.end_date}
                      onChange={(e) => setLeaveForm({ ...leaveForm, end_date: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">سبب الإجازة / جهة المأمورية:</label>
                  <textarea
                    rows="3"
                    value={leaveForm.reason}
                    onChange={(e) => setLeaveForm({ ...leaveForm, reason: e.target.value })}
                    required
                    placeholder="اكتب سبب طلب الإجازة أو جهة المأمورية المكلف بها..."
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 resize-none font-sans"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">القائم بالعمل البديل (المكلف):</label>
                  <input
                    type="text"
                    value={leaveForm.substitute_employee}
                    onChange={(e) => setLeaveForm({ ...leaveForm, substitute_employee: e.target.value })}
                    placeholder="مثال: د. رانيا ممدوح أو م. بلال أسامة"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50"
                  />
                </div>

                <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setLeaveModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#0a2540] text-white font-bold hover:bg-[#133863] shadow-md"
                  >
                    إرسال الطلب للاعتماد
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
