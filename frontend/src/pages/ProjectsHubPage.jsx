import React, { useState } from 'react';
import { 
  FolderGit2, 
  BookOpen, 
  PlusCircle, 
  Users, 
  ListTodo, 
  MessageSquare, 
  FileText, 
  Calendar, 
  Award, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ArrowRight, 
  Search, 
  Filter, 
  Sparkles, 
  Send, 
  Upload, 
  FileCheck, 
  UserCheck, 
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Building2,
  Printer
} from 'lucide-react';

export default function ProjectsHubPage({ onBackToHome, onOpenAuth }) {
  const [activeTab, setActiveTab] = useState('catalog'); // catalog, submit, my-project, tasks, chat, files, schedule, supervisor
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Projects Catalog Data
  const [catalogProjects, setCatalogProjects] = useState([
    {
      id: 'GP-026',
      title: 'نبض — منصة ذكية لدعم الإرشاد الأكاديمي والتحصيل الدراسي',
      dept: 'نظم وشبكات الحاسبات (تخصص برمجة)',
      supervisor: 'أ.د. أحمد حسن مصطفى',
      team: 'فريق نبض (4 أعضاء)',
      leader: 'مريم أحمد محمود',
      year: '2026 - 2027',
      status: 'تعديلات مطلوبة',
      progress: 35,
      abstract: 'منصة تعتمد على الذكاء الاصطناعي لتحليل المسار الأكاديمي للطالب، التنبؤ بالتعثر، واقتراح خطط دراسية متوازنة تقلل من تعارضات الجداول.',
      tags: ['AI', 'React', 'FastAPI', 'Academic Advising']
    },
    {
      id: 'GP-014',
      title: 'روبوت مكافحة الحرائق الذكي بالرؤية الحاسوبية والـ IoT',
      dept: 'الميكاترونكس والأتمتة الصناعية',
      supervisor: 'د. سامح عبد العظيم',
      team: 'فريق إنقاذ (5 أعضاء)',
      leader: 'يوسف مصطفى إبراهيم',
      year: '2026 - 2027',
      status: 'معتمد ومقبول',
      progress: 60,
      abstract: 'روبوت مجنزر مزود بكاميرات حرارية ومستشعرات غازات للكشف المبكر عن الحرائق داخل المنشآت الصناعية وإخمادها ذاتياً بنظام ضخ موجه.',
      tags: ['Robotics', 'Computer Vision', 'PLC', 'ROS']
    },
    {
      id: 'GP-031',
      title: 'منظومة التتبع المزدوج والتبريد الآلي للألواح الكهروضوئية',
      dept: 'طاقة جديدة ومتجددة (شمسية ورياح)',
      supervisor: 'د. سارة محمود مصطفى',
      team: 'فريق شمس المستقبل (4 أعضاء)',
      leader: 'مريم خالد رضوان',
      year: '2026 - 2027',
      status: 'معتمد ومقبول',
      progress: 50,
      abstract: 'محطة طاقة شمسية مصغرة مزودة بمحركات سيرفو لتتبع مسار الشمس بدقة 2-Axis مع نظام رش مائي متقطع يخفض حرارة الألواح بنسبة 18% ويزيد الكفاءة.',
      tags: ['Solar PV', 'IoT Sensors', 'Dual Axis', 'Microcontroller']
    },
    {
      id: 'GP-009',
      title: 'درع سيبراني ذكي لكشف الاختراقات بهياكل الـ Zero Trust',
      dept: 'نظم وشبكات الحاسبات (تخصص شبكات)',
      supervisor: 'أ.د. محمد عبد الرحمن خليل',
      team: 'فريق CyberShield (4 أعضاء)',
      leader: 'عمر طارق عبد العزيز',
      year: '2026 - 2027',
      status: 'معتمد ومقبول',
      progress: 45,
      abstract: 'نظام حماية لشبكات المؤسسات الصناعية يحلل حركة الحزم عبر الـ Deep Packet Inspection ويكتشف الهجمات المستحدثة بنماذج تعلم الآلة الموزعة.',
      tags: ['Cybersecurity', 'Zero Trust', 'Snort', 'Machine Learning']
    },
    {
      id: 'GP-042',
      title: 'خط فرز وتعبئة ذكي للصناعات الدوائية باستخدام الـ PLC والذكاء الاصطناعي',
      dept: 'الميكاترونكس والأتمتة الصناعية',
      supervisor: 'م. أحمد جمال الدين',
      team: 'فريق فارما تيك (5 أعضاء)',
      leader: 'علي مصطفى الشامي',
      year: '2026 - 2027',
      status: 'قيد المراجعة الأولية',
      progress: 20,
      abstract: 'خط إنتاج مصغر يفحص علب الدواء عبر كاميرات عالية السرعة، مع آلية ذراع روبوتي لفرز العبوات المعيبة بدقة متناهية وسرعة 120 عبوة/دقيقة.',
      tags: ['Siemens S7-1200', 'Industrial Automation', 'Quality Inspection']
    }
  ]);

  // 2. Proposal Form State
  const [proposalTitle, setProposalTitle] = useState('');
  const [proposalDept, setProposalDept] = useState('نظم وشبكات الحاسبات (تخصص برمجة)');
  const [proposalSupervisor, setProposalSupervisor] = useState('أ.د. محمد عبد الرحمن خليل');
  const [proposalAbstract, setProposalAbstract] = useState('');
  const [proposalProblem, setProposalProblem] = useState('');
  const [proposalTeamMembers, setProposalTeamMembers] = useState('');
  const [proposalSubmitted, setProposalSubmitted] = useState(false);

  const handleSubmitProposal = (e) => {
    e.preventDefault();
    if (!proposalTitle) return;

    const newProject = {
      id: `GP-0${Math.floor(50 + Math.random() * 40)}`,
      title: proposalTitle,
      dept: proposalDept,
      supervisor: proposalSupervisor,
      team: `فريق المبتكرين (${proposalTeamMembers.split('\n').filter(Boolean).length || 3} أعضاء)`,
      leader: 'مريم أحمد محمود',
      year: '2026 - 2027',
      status: 'تم التقديم (بانتظار موافقة المشرف)',
      progress: 10,
      abstract: proposalAbstract || 'مشروع تطبيقي يحل مشكلة هندسية وتكنولوجية ملحة.',
      tags: ['ابتكار تطبيقي', '2026-2027']
    };

    setCatalogProjects([newProject, ...catalogProjects]);
    setProposalSubmitted(true);
    setTimeout(() => {
      setProposalSubmitted(false);
      setActiveTab('my-project');
    }, 2000);
  };

  // 3. Kanban Tasks State
  const [tasks, setTasks] = useState([
    { id: 1, title: 'توثيق مصادر البيانات وموافقة الاستخدام', col: 'todo', member: 'عمر خالد', due: '20 أكتوبر', priority: 'عالية' },
    { id: 2, title: 'إعداد واجهات النموذج الأولي على Figma', col: 'todo', member: 'يوسف علي', due: '22 أكتوبر', priority: 'متوسطة' },
    { id: 3, title: 'تحديث نطاق المقترح وفصل التوصيات الآلية', col: 'in_progress', member: 'مريم أحمد', due: '19 أكتوبر', priority: 'عاجلة' },
    { id: 4, title: 'تصميم رحلة الطالب ومخططات الـ UML', col: 'in_progress', member: 'سارة محمود', due: '21 أكتوبر', priority: 'عالية' },
    { id: 5, title: 'تحديد المشكلة الفنية ودراسة الجدوى', col: 'done', member: 'مريم أحمد', due: '15 أكتوبر', priority: 'مكتمل' },
    { id: 6, title: 'تكوين الفريق وتوزيع الأدوار الرسمية', col: 'done', member: 'جميع الأعضاء', due: '10 أكتوبر', priority: 'مكتمل' },
  ]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskMember, setNewTaskMember] = useState('مريم أحمد');

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle) return;
    setTasks([...tasks, {
      id: Date.now(),
      title: newTaskTitle,
      col: 'todo',
      member: newTaskMember,
      due: '25 أكتوبر',
      priority: 'متوسطة'
    }]);
    setNewTaskTitle('');
  };

  const handleMoveTask = (id, newCol) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, col: newCol } : t));
  };

  // 4. Project Chat State
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: 'د. أحمد حسن مصطفى', role: 'المشرف الأكاديمي', text: 'صباح الخير فريق نبض. فكرة المنصة ممتازة وتخدم العملية التعليمية، لكن مطلوب توضيح حدود دور المرشد الأكاديمي ومصدر البيانات المعتمد قبل الاعتماد النهائي.', time: '09:30 ص', isMe: false },
    { id: 2, sender: 'مريم أحمد محمود', role: 'قائدة الفريق', text: 'أهلاً بحضرتك دكتور أحمد، قمنا بفصل دور المرشد في شاشة اعتماد منفصلة، وسنرفق موافقة عمادة المعهد على البيانات التجريبية المجهلة مع النسخة المحدثة اليوم.', time: '09:42 ص', isMe: true },
    { id: 3, sender: 'يوسف علي إبراهيم', role: 'مطور الواجهات', text: 'تم الانتهاء من تصميم واجهات لوحة تحكم الطالب والمرشد، وسأرفع الرابط التفاعلي على مكتبة الملفات الآن.', time: '10:15 ص', isMe: false },
  ]);
  const [chatInput, setChatInput] = useState('');

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setChatMessages([
      ...chatMessages,
      {
        id: Date.now(),
        sender: 'مريم أحمد محمود',
        role: 'قائدة الفريق',
        text: chatInput,
        time: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }),
        isMe: true
      }
    ]);
    setChatInput('');
  };

  // 5. Deliverables & Files State
  const [deliverables, setDeliverables] = useState([
    { id: 1, name: 'وثيقة المتطلبات الهندسية والمقترح المعدل (Nabd_Proposal_V2.pdf)', version: 'V2.0', date: '2024-11-12', size: '3.4 MB', status: 'بانتظار مراجعة المشرف' },
    { id: 2, name: 'مخططات قاعدة البيانات والـ Class Diagrams (Data_Model_V1.pdf)', version: 'V1.1', date: '2024-11-08', size: '1.8 MB', status: 'معتمد ومقبول' },
    { id: 3, name: 'اتفاقية الفريق وخطة العمل الزمنية Gantt Chart', version: 'V1.0', date: '2024-10-25', size: '850 KB', status: 'معتمد ومقبول' },
  ]);

  // Filtered Catalog
  const filteredCatalog = catalogProjects.filter(p => {
    const matchDept = selectedDeptFilter === 'all' || p.dept.includes(selectedDeptFilter);
    const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.supervisor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.abstract.toLowerCase().includes(searchQuery.toLowerCase());
    return matchDept && matchSearch;
  });

  return (
    <div className="min-h-screen bg-slate-100/70 pb-24 font-cairo">
      
      {/* 1. Hero Header */}
      <div className="bg-[#0a2540] text-white pt-10 pb-16 px-4 sm:px-8 border-b-4 border-[#d4af37] shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md p-2 border border-white/20 flex items-center justify-center shrink-0">
              <FolderGit2 className="w-8 h-8 text-[#d4af37]" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="text-xs font-bold bg-[#d4af37] text-slate-950 px-3 py-0.5 rounded-full shadow-xs">
                  بوابة مشروعات التخرج والابتكار التكنولوجي (HTI Projects Hub)
                </span>
                <span className="text-xs text-slate-300 font-medium hidden sm:inline">
                  • العام الجامعي 2026 / 2027
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">
                منظومة المشروعات التطبيقية والبحث العلمي
              </h1>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                المساحة الأكاديمية لإدارة مشروعات تخرج طلاب الأقسام التكنولوجية الأربعة، متابعة تسليمات الكنترول، التواصل مع المشرفين، وربط الأفكار بالصناعة وسوق العمل.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={() => setActiveTab('submit')}
              className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#d4af37] to-[#c59b27] hover:brightness-105 text-slate-950 text-xs font-black rounded-xl shadow-md transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>تقديم مقترح مشروع جديد</span>
            </button>

            <button
              onClick={onBackToHome}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl border border-white/15 transition-all shadow-xs"
            >
              <span>الرئيسية</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 -mt-8">

        {/* Navigation Tabs */}
        <div className="bg-white rounded-3xl p-3 border border-slate-200 shadow-sm mb-8 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2">
            {[
              { id: 'catalog', label: 'دليل المشروعات والأفكار', icon: BookOpen },
              { id: 'my-project', label: 'مشروعي وفريقي', icon: FolderGit2 },
              { id: 'submit', label: 'تقديم مقترح جديد', icon: PlusCircle },
              { id: 'tasks', label: 'لوحة المهام (Kanban)', icon: ListTodo },
              { id: 'chat', label: 'محادثة المشروع', icon: MessageSquare },
              { id: 'files', label: 'الملفات والتسليمات', icon: FileText },
              { id: 'schedule', label: 'مواعيد السكاشن والمتابعة', icon: Calendar },
              { id: 'supervisor', label: 'واجهة المشرف الأكاديمي', icon: Award },
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-xs font-bold rounded-2xl whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#0a2540] text-white shadow-md border-2 border-[#d4af37]'
                      : 'bg-slate-50/70 text-slate-700 hover:bg-slate-100 hover:text-[#0a2540] border border-slate-200/80'
                  }`}
                >
                  <TabIcon className={`w-4 h-4 ${isActive ? 'text-[#d4af37]' : 'text-slate-500'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ======================================================== */}
        {/* TAB 1: CATALOG OF PROJECTS */}
        {/* ======================================================== */}
        {activeTab === 'catalog' && (
          <div className="space-y-6 animate-in fade-in">
            {/* Search & Filter Header */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                    <span>دليل مشروعات التخرج والابتكارات التطبيقية</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    استكشف المشروعات المعتمدة وفرق العمل لجميع الأقسام التكنولوجية بالمعهد
                  </p>
                </div>
                <span className="text-xs font-bold text-slate-500 font-mono">
                  {filteredCatalog.length} مشروع مسجل
                </span>
              </div>

              {/* Filters */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-8 relative">
                  <Search className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ابحث باسم المشروع، المشرف الأكاديمي، أو التقنيات المستخدمة..."
                    className="w-full pr-9 pl-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0a2540]"
                  />
                </div>

                <div className="sm:col-span-4">
                  <select
                    value={selectedDeptFilter}
                    onChange={(e) => setSelectedDeptFilter(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-hidden"
                  >
                    <option value="all">جميع التخصصات الأكاديمية</option>
                    <option value="برمجة">نظم وشبكات الحاسبات - برمجة</option>
                    <option value="شبكات">نظم وشبكات الحاسبات - شبكات</option>
                    <option value="ميكاترونكس">الميكاترونكس والأتمتة الصناعية</option>
                    <option value="طاقة">طاقة جديدة ومتجددة</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Project Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCatalog.map((proj) => (
                <div 
                  key={proj.id} 
                  className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="font-mono text-xs font-bold text-[#b45309] bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                        كود: {proj.id}
                      </span>
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                        proj.status.includes('مقبول') || proj.status.includes('معتمد')
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : proj.status.includes('تعديلات')
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-blue-50 text-blue-800 border border-blue-200'
                      }`}>
                        {proj.status}
                      </span>
                    </div>

                    <h4 className="font-black text-base text-slate-900 mb-2 leading-snug">
                      {proj.title}
                    </h4>

                    <p className="text-xs text-slate-600 line-clamp-3 mb-4 leading-relaxed bg-slate-50 p-3 rounded-2xl border border-slate-200/80">
                      {proj.abstract}
                    </p>

                    <div className="space-y-1.5 text-xs text-slate-600 mb-4">
                      <div className="flex justify-between">
                        <span className="text-slate-400">القسم الأكاديمي:</span>
                        <span className="font-bold text-slate-800">{proj.dept}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">المشرف الأكاديمي:</span>
                        <span className="font-bold text-blue-900">{proj.supervisor}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">فريق العمل:</span>
                        <span className="font-semibold text-slate-700">{proj.team} • بقيادة: {proj.leader}</span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-[11px] font-bold text-slate-700 mb-1">
                        <span>نسبة الإنجاز والتسليمات:</span>
                        <span className="font-mono text-blue-700">{proj.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-[#0a2540] to-blue-600 rounded-full" 
                          style={{ width: `${proj.progress}%` }} 
                        />
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {proj.tags.map((tag, idx) => (
                        <span key={idx} className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded-md">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400 font-mono">دورة {proj.year}</span>
                    <button
                      onClick={() => setActiveTab('my-project')}
                      className="px-3.5 py-1.5 bg-[#0a2540] hover:bg-[#133863] text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
                    >
                      فتح ملف المشروع
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: MY PROJECT & TEAM WORKSPACE */}
        {/* ======================================================== */}
        {activeTab === 'my-project' && (
          <div className="space-y-6 animate-in fade-in">
            {/* Project Status Banner */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm border-r-4 border-r-amber-500">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-amber-100 text-amber-900 text-xs font-bold px-3 py-0.5 rounded-full">
                      تعديلات مطلوبة على المقترح الهندسي
                    </span>
                    <span className="text-xs text-slate-400 font-mono">كود: GP-026</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                    نبض — منصة ذكية لدعم الإرشاد الأكاديمي والتحصيل الدراسي
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    قسم نظم وشبكات الحاسبات • إشراف: أ.د. أحمد حسن مصطفى
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab('tasks')}
                    className="px-4 py-2 bg-[#0a2540] text-white text-xs font-bold rounded-xl hover:bg-[#133863]"
                  >
                    لوحة المهام (Kanban)
                  </button>
                  <button
                    onClick={() => setActiveTab('chat')}
                    className="px-4 py-2 bg-blue-50 text-blue-800 text-xs font-bold rounded-xl hover:bg-blue-100"
                  >
                    محادثة المشرف
                  </button>
                </div>
              </div>

              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-xs text-amber-950 leading-relaxed">
                <span className="font-bold block mb-1">توجيهات المشرف الأكاديمي (أ.د. أحمد حسن):</span>
                "الفكرة ممتازة ومكتملة الرؤية. المطلوب قبل موعد 22 أكتوبر: 1. توثيق موافقة المعهد على عينة البيانات التجريبية المجهلة، 2. إضافة مخطط تسلسل الشاشات Sequence Diagram، 3. فصل دور المرشد البشري عن التوصية الآلية."
              </div>
            </div>

            {/* Layout: Team Members & Milestones */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Team Members Card */}
              <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    <span>أعضاء فريق المشروع (فريق نبض)</span>
                  </h3>
                  <span className="text-xs text-slate-500 font-semibold">4 أعضاء نشطين</span>
                </div>

                <div className="space-y-3">
                  {[
                    { name: 'مريم أحمد محمود', role: 'قائدة الفريق • تحليل المتطلبات وهندسة البرمجيات', code: '20230041', status: 'نشط' },
                    { name: 'يوسف علي إبراهيم', role: 'تطوير الواجهات وتجربة المستخدم (Frontend/UI)', code: '20230052', status: 'نشط' },
                    { name: 'سارة محمود عبد الله', role: 'تصميم تجربة المستخدم والمخططات (UX & Diagrams)', code: '20230063', status: 'نشط' },
                    { name: 'عمر خالد رضوان', role: 'تطوير الخدمات الخلفية وقواعد البيانات (Backend/DB)', code: '20230074', status: 'نشط' },
                  ].map((m, idx) => (
                    <div key={idx} className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center justify-between">
                      <div>
                        <div className="font-bold text-xs text-slate-900">{m.name}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{m.role}</div>
                        <div className="text-[10px] font-mono text-blue-700">كود: {m.code}</div>
                      </div>
                      <span className="text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md">
                        {m.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Milestones & Schedule Card */}
              <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-indigo-600" />
                    <span>مراحل المشروع ومواعيد التسليم الرسمية</span>
                  </h3>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-2xl flex items-center justify-between">
                    <div>
                      <div className="font-bold text-emerald-950">المرحلة 1: تكوين الفريق واعتماد الفكرة</div>
                      <div className="text-[11px] text-emerald-700 mt-0.5">تم استيفاء جميع المتطلبات الرسمية</div>
                    </div>
                    <span className="font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-xl">100% مكتمل</span>
                  </div>

                  <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-2xl flex items-center justify-between">
                    <div>
                      <div className="font-bold text-amber-950">المرحلة 2: وثيقة المتطلبات (SRS) والنموذج الأولي</div>
                      <div className="text-[11px] text-amber-700 mt-0.5">تاريخ التسليم: 20 أكتوبر 2026</div>
                    </div>
                    <span className="font-bold text-amber-700 bg-amber-100 px-2.5 py-1 rounded-xl">70% جاري العمل</span>
                  </div>

                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-900">المرحلة 3: التطوير البرمجي واختبار النماذج</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">الفصل الدراسي الأول (نوفمبر - ديسمبر)</div>
                    </div>
                    <span className="font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-xl">35%</span>
                  </div>

                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-900">المرحلة 4: المناقشة النصف سنوية والتقييم النهائي</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">أمام لجنة التحكيم المعتمدة بالمعهد</div>
                    </div>
                    <span className="font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-xl">قيد الانتظار</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 3: SUBMIT NEW PROPOSAL */}
        {/* ======================================================== */}
        {activeTab === 'submit' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm max-w-3xl mx-auto animate-in fade-in">
            <div className="pb-4 border-b border-slate-100 mb-6">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-amber-500" />
                <span>تقديم مقترح مشروع تخرج / ابتكار تطبيقي جديد</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                تُقدم المقترحات للمراجعة الأكاديمية بواسطة لجان الأقسام والمشرف المقترح
              </p>
            </div>

            {proposalSubmitted && (
              <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-900 font-bold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>تم إرسال المقترح بنجاح إلى المشرف الأكاديمي ولجنة مشروعات القسم!</span>
              </div>
            )}

            <form onSubmit={handleSubmitProposal} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">عنوان المشروع المقترح:</label>
                <input
                  type="text"
                  required
                  value={proposalTitle}
                  onChange={(e) => setProposalTitle(e.target.value)}
                  placeholder="مثال: نظام ذكي لإدارة الطاقة الهجينة وتغذية مصانع بني سويف"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:bg-white focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">القسم التكنولوجي:</label>
                  <select
                    value={proposalDept}
                    onChange={(e) => setProposalDept(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                  >
                    <option value="نظم وشبكات الحاسبات (تخصص برمجة)">نظم وشبكات الحاسبات (تخصص برمجة)</option>
                    <option value="نظم وشبكات الحاسبات (تخصص شبكات)">نظم وشبكات الحاسبات (تخصص شبكات)</option>
                    <option value="الميكاترونكس والأتمتة الصناعية">الميكاترونكس والأتمتة الصناعية</option>
                    <option value="طاقة جديدة ومتجددة (شمسية ورياح)">طاقة جديدة ومتجددة (شمسية ورياح)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">المشرف الأكاديمي المقترح:</label>
                  <select
                    value={proposalSupervisor}
                    onChange={(e) => setProposalSupervisor(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                  >
                    <option value="أ.د. محمد عبد الرحمن خليل">أ.د. محمد عبد الرحمن خليل (رئيس قسم الحاسبات)</option>
                    <option value="أ.د. أحمد حسن مصطفى">أ.د. أحمد حسن مصطفى (أستاذ الذكاء الاصطناعي)</option>
                    <option value="د. سامح عبد العظيم">د. سامح عبد العظيم (قسم الميكاترونكس)</option>
                    <option value="د. سارة محمود مصطفى">د. سارة محمود مصطفى (قسم الطاقة المتجددة)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">المشكلة الهندسية / الواقعية التي يعالجها المشروع:</label>
                <textarea
                  rows={3}
                  required
                  value={proposalProblem}
                  onChange={(e) => setProposalProblem(e.target.value)}
                  placeholder="اشرح المشكلة الحالية وأهمية تقديم حل تطبيقي لها..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl leading-relaxed"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">ملخص الفكرة والحل المقترح والتقنيات:</label>
                <textarea
                  rows={4}
                  required
                  value={proposalAbstract}
                  onChange={(e) => setProposalAbstract(e.target.value)}
                  placeholder="شرح موجز لمنهجية العمل، البرمجيات أو الأجهزة المستخدمة، والمخرجات المتوقعة..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl leading-relaxed"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">بيانات أعضاء الفريق المقترحين (اسم الطالب + كود القيد في كل سطر):</label>
                <textarea
                  rows={3}
                  value={proposalTeamMembers}
                  onChange={(e) => setProposalTeamMembers(e.target.value)}
                  placeholder="مريم أحمد محمود - 20230041&#10;يوسف علي إبراهيم - 20230052&#10;سارة محمود عبد الله - 20230063"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('catalog')}
                  className="px-4 py-2.5 text-slate-600 hover:bg-slate-100 rounded-xl font-bold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#0a2540] hover:bg-[#133863] text-white font-bold rounded-xl shadow-md transition-all flex items-center gap-2"
                >
                  <Send className="w-4 h-4 text-[#d4af37]" />
                  <span>إرسال المقترح للاعتماد الأكاديمي</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 4: KANBAN TASKS BOARD */}
        {/* ======================================================== */}
        {activeTab === 'tasks' && (
          <div className="space-y-6 animate-in fade-in">
            {/* Kanban Header & Add Task Form */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <ListTodo className="w-5 h-5 text-indigo-600" />
                  <span>لوحة متابعة مهام المشروع (Kanban Board)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  مشروع نبض • توزيع التكليفات الأسبوعية ومتابعة الإنجاز
                </p>
              </div>

              <form onSubmit={handleAddTask} className="flex items-center gap-2">
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="أضف مهمة جديدة للفريق..."
                  className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium w-64 focus:bg-white"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0a2540] text-white text-xs font-bold rounded-xl hover:bg-[#133863] shrink-0"
                >
                  إضافة مهمة
                </button>
              </form>
            </div>

            {/* Kanban Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Column 1: To Do */}
              <div className="bg-slate-200/60 rounded-3xl p-5 border border-slate-300/70">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-300">
                  <span className="font-bold text-xs text-slate-800 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
                    <span>مهام للعمل (To Do)</span>
                  </span>
                  <span className="text-xs font-mono font-bold bg-white px-2 py-0.5 rounded-lg text-slate-700">
                    {tasks.filter(t => t.col === 'todo').length}
                  </span>
                </div>

                <div className="space-y-3">
                  {tasks.filter(t => t.col === 'todo').map((t) => (
                    <div key={t.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs text-xs space-y-2">
                      <div className="font-bold text-slate-900 leading-snug">{t.title}</div>
                      <div className="flex justify-between items-center text-[10px] text-slate-500">
                        <span>المسؤول: <strong>{t.member}</strong></span>
                        <span className="font-mono">{t.due}</span>
                      </div>
                      <div className="pt-2 border-t border-slate-100 flex justify-end">
                        <button
                          onClick={() => handleMoveTask(t.id, 'in_progress')}
                          className="text-[11px] font-bold text-blue-700 hover:underline flex items-center gap-1"
                        >
                          <span>بدء التنفيذ</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 2: In Progress */}
              <div className="bg-amber-100/50 rounded-3xl p-5 border border-amber-200">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-amber-200">
                  <span className="font-bold text-xs text-amber-950 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <span>جاري التنفيذ (In Progress)</span>
                  </span>
                  <span className="text-xs font-mono font-bold bg-white px-2 py-0.5 rounded-lg text-amber-800">
                    {tasks.filter(t => t.col === 'in_progress').length}
                  </span>
                </div>

                <div className="space-y-3">
                  {tasks.filter(t => t.col === 'in_progress').map((t) => (
                    <div key={t.id} className="bg-white p-4 rounded-2xl border border-amber-200/80 shadow-xs text-xs space-y-2">
                      <div className="font-bold text-slate-900 leading-snug">{t.title}</div>
                      <div className="flex justify-between items-center text-[10px] text-slate-500">
                        <span>المسؤول: <strong>{t.member}</strong></span>
                        <span className="font-mono text-amber-700 font-bold">{t.due}</span>
                      </div>
                      <div className="pt-2 border-t border-slate-100 flex justify-between items-center">
                        <button
                          onClick={() => handleMoveTask(t.id, 'todo')}
                          className="text-[10px] text-slate-400 hover:underline"
                        >
                          إعادة للبدء
                        </button>
                        <button
                          onClick={() => handleMoveTask(t.id, 'done')}
                          className="text-[11px] font-bold text-emerald-700 hover:underline flex items-center gap-1"
                        >
                          <span>تم الإنجاز</span>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 3: Done */}
              <div className="bg-emerald-100/40 rounded-3xl p-5 border border-emerald-200">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-emerald-200">
                  <span className="font-bold text-xs text-emerald-950 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                    <span>مكتمل ومعتمد (Done)</span>
                  </span>
                  <span className="text-xs font-mono font-bold bg-white px-2 py-0.5 rounded-lg text-emerald-800">
                    {tasks.filter(t => t.col === 'done').length}
                  </span>
                </div>

                <div className="space-y-3">
                  {tasks.filter(t => t.col === 'done').map((t) => (
                    <div key={t.id} className="bg-white p-4 rounded-2xl border border-emerald-200/80 shadow-xs text-xs space-y-2 opacity-90">
                      <div className="font-bold text-slate-800 line-through leading-snug">{t.title}</div>
                      <div className="flex justify-between items-center text-[10px] text-slate-400">
                        <span>أنجزه: <strong>{t.member}</strong></span>
                        <span className="font-bold text-emerald-700">مكتمل</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 5: PROJECT CHAT */}
        {/* ======================================================== */}
        {activeTab === 'chat' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm max-w-4xl mx-auto animate-in fade-in">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                  <span>محادثة مشروع نبض — المناقشة الأكاديمية المستمرة</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  تواصل مباشر بين أعضاء الفريق والمشرف الأكاديمي أ.د. أحمد حسن
                </p>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                المشرف متصل الآن
              </span>
            </div>

            {/* Chat Box */}
            <div className="h-96 overflow-y-auto space-y-4 p-4 bg-slate-50 rounded-2xl border border-slate-200/80 mb-4">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-center gap-2 mb-1 text-[11px] text-slate-500">
                    <span className="font-bold text-slate-800">{msg.sender}</span>
                    <span>({msg.role})</span>
                    <span className="font-mono text-[10px]">{msg.time}</span>
                  </div>

                  <div
                    className={`p-3.5 rounded-2xl text-xs max-w-md leading-relaxed ${
                      msg.isMe
                        ? 'bg-[#0a2540] text-white rounded-tl-none shadow-xs'
                        : 'bg-white text-slate-900 border border-slate-200 rounded-tr-none shadow-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendChat} className="flex items-center gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="اكتب استفسارك أو تحديث العمل للمشرف..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium focus:bg-white focus:outline-hidden"
              />
              <button
                type="submit"
                className="px-5 py-3 bg-[#0a2540] hover:bg-[#133863] text-white font-bold text-xs rounded-2xl shadow-xs transition-colors flex items-center gap-1.5 shrink-0"
              >
                <Send className="w-4 h-4 text-[#d4af37]" />
                <span>إرسال</span>
              </button>
            </form>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 6: FILES & DELIVERABLES */}
        {/* ======================================================== */}
        {activeTab === 'files' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm animate-in fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-600" />
                  <span>أرشيف الملفات والتسليمات الهندسية الرسمية</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  إصدارات موثقة لكل مرحلة، ملفات الكود المصدري، والتقارير الفنية
                </p>
              </div>

              <button
                onClick={() => alert('تم تفعيل نافذة رفع إصدار جديد')}
                className="flex items-center gap-1.5 px-4 py-2 bg-[#0a2540] hover:bg-[#133863] text-white text-xs font-bold rounded-xl shadow-xs"
              >
                <Upload className="w-4 h-4 text-[#d4af37]" />
                <span>رفع وثيقة أو إصدار جديد</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <th className="py-3 px-3 rounded-r-xl">اسم الملف والوثيقة</th>
                    <th className="py-3 px-2 text-center">الإصدار</th>
                    <th className="py-3 px-2 text-center">تاريخ الرفع</th>
                    <th className="py-3 px-2 text-center">الحجم</th>
                    <th className="py-3 px-3 text-center">حالة الاعتماد</th>
                    <th className="py-3 px-3 text-center rounded-l-xl">الإجراء</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {deliverables.map((file) => (
                    <tr key={file.id} className="hover:bg-slate-50">
                      <td className="py-3.5 px-3 font-bold text-slate-900">{file.name}</td>
                      <td className="py-3.5 px-2 text-center font-mono font-bold text-blue-800">{file.version}</td>
                      <td className="py-3.5 px-2 text-center font-mono text-slate-500">{file.date}</td>
                      <td className="py-3.5 px-2 text-center font-mono text-slate-600">{file.size}</td>
                      <td className="py-3.5 px-3 text-center">
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                          file.status.includes('معتمد')
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}>
                          {file.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center">
                        <button
                          onClick={() => alert(`جاري تنزيل الملف المعتمد: ${file.name}`)}
                          className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-colors"
                        >
                          تحميل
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
        {/* TAB 7: SCHEDULE & LAB SESSIONS */}
        {/* ======================================================== */}
        {activeTab === 'schedule' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm animate-in fade-in">
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              جدول جلسات المتابعة والسكاشن الأسبوعية لمعامل المشروعات
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              جلسات إشرافية داخل قاعات ومعامل المعهد المخصصة للفرق
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <span className="font-bold text-blue-900 block mb-1">الأحد (11:30 ص - 01:00 م)</span>
                <p className="font-bold text-slate-900">مراجعة النموذج الأولي لمشروع نبض</p>
                <p className="text-slate-600">قاعة 204 • مبنى الحاسب</p>
                <p className="text-slate-500 font-semibold">المشرف: أ.د. أحمد حسن</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <span className="font-bold text-indigo-900 block mb-1">الثلاثاء (10:00 ص - 12:00 م)</span>
                <p className="font-bold text-slate-900">معمل برمجة واختبار الخوارزميات</p>
                <p className="text-slate-600">معمل الحاسبات المركزي 1</p>
                <p className="text-slate-500 font-semibold">المشرف المعاون: م. نورهان خالد</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <span className="font-bold text-emerald-900 block mb-1">الخميس (12:00 م - 02:00 م)</span>
                <p className="font-bold text-slate-900">عرض التجربة الميدانية لربط الـ API</p>
                <p className="text-slate-600">قاعة السيمنار الكبرى</p>
                <p className="text-slate-500 font-semibold">حضور لجنة مشاريع القسم</p>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 8: SUPERVISOR EVALUATION INTERFACE */}
        {/* ======================================================== */}
        {activeTab === 'supervisor' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm animate-in fade-in">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#d4af37]" />
                  <span>لوحة تقييم ومتابعة المشرف الأكاديمي (أ.د. أحمد حسن)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  رصد درجات المراحل، إرسال الملاحظات، واعتماد الانتقال للمرحلة التالية
                </p>
              </div>

              <span className="text-xs font-bold bg-amber-50 text-amber-900 border border-amber-200 px-3 py-1 rounded-xl">
                6 فرق تحت الإشراف
              </span>
            </div>

            <div className="space-y-4">
              <div className="p-5 bg-slate-50 border border-slate-200/90 rounded-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">
                      مشروع نبض — منصة الإرشاد الأكاديمي (GP-026)
                    </h4>
                    <span className="text-xs text-slate-500">فريق مريم أحمد • 4 طلاب</span>
                  </div>
                  <div className="text-left">
                    <span className="text-sm font-black font-mono text-emerald-700">الدرجة المقترحة: 92 / 100</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4 text-xs">
                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block">التوثيق الهندسي (30):</span>
                    <strong className="text-slate-900 font-mono text-sm">28 / 30</strong>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block">النموذج التطبيقي (40):</span>
                    <strong className="text-slate-900 font-mono text-sm">37 / 40</strong>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block">المناقشة والعرض (30):</span>
                    <strong className="text-slate-900 font-mono text-sm">27 / 30</strong>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => alert('تم اعتماد تقييم المشروع وإرساله لكنترول التخرج!')}
                    className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl"
                  >
                    اعتماد الدرجة النهائية
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

