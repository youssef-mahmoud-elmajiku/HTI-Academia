import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  GraduationCap, 
  ShieldCheck, 
  Menu, 
  X, 
  LogIn, 
  LogOut, 
  LayoutDashboard,
  Sparkles,
  ExternalLink,
  ChevronDown,
  ArrowUpRight,
  BookOpen,
  Award,
  Send,
  Briefcase,
  QrCode
} from 'lucide-react';

export default function Navbar({ 
  currentView, 
  setCurrentView, 
  user, 
  onOpenAuth, 
  onLogout 
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'about', label: 'عن المعهد' },
    { id: 'departments', label: 'التخصصات الأكاديمية' },
    { id: 'admissions', label: 'القبول والتنسيق' },
    { id: 'projects', label: 'مشروعات التخرج' },
    { id: 'attendance', label: 'الحضور بالـ QR' },
    { id: 'library', label: 'المكتبة الرقمية' },
    { id: 'verify', label: 'توثيق الشهادات' },
    { id: 'training', label: 'مركز التدريب' },
    { id: 'entlaqa', label: 'مسابقة انطلاقة' },
    { id: 'news', label: 'المركز الإعلامي' },
  ];

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    if (id === 'contact') {
      if (currentView !== 'home') {
        setCurrentView('home');
        setTimeout(() => {
          const el = document.getElementById('contact');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    setCurrentView(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 transition-all duration-300 shadow-sm">
      {/* 1. Institutional Top Bar (Royal Navy & Academic Gold) */}
      <div className="bg-[#0a2540] text-slate-200 text-[11px] py-2 px-4 sm:px-8 border-b-2 border-[#d4af37]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          
          {/* Institutional Credentials */}
          <div className="flex items-center gap-3 sm:gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-amber-300 font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
              وزارة التعليم العالي والبحث العلمي
            </span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="hidden sm:inline text-slate-200">
              قرار وزاري رقم <strong className="text-amber-300 font-mono">1964</strong> لسنة <strong className="text-amber-300 font-mono">2020</strong>
            </span>
            <span className="text-slate-600 hidden md:inline">•</span>
            <span className="hidden md:inline text-emerald-300 font-medium bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">
              عضوية نقابة التكنولوجيين
            </span>
            <span className="text-slate-600 hidden lg:inline">•</span>
            <span className="hidden lg:inline text-amber-200 font-medium">
              دفعة الدكتور رجاء عبد الفتاح
            </span>
          </div>

          {/* Contact Hotlines & WhatsApp */}
          <div className="flex items-center gap-4 text-xs">
            <a 
              href="tel:01200249762" 
              className="flex items-center gap-1.5 text-slate-200 hover:text-amber-300 transition-colors font-mono"
              title="اتصل بالخط الساخن"
            >
              <Phone className="w-3 h-3 text-[#d4af37]" />
              <span dir="ltr">01200249762</span>
            </a>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <a 
              href="tel:01029337792" 
              className="hidden sm:flex items-center gap-1.5 text-slate-200 hover:text-amber-300 transition-colors font-mono"
            >
              <span dir="ltr">01029337792</span>
            </a>
            <span className="text-slate-600 hidden md:inline">|</span>
            <a 
              href="https://wa.me/+201200249762?text=استفسار عن التقديم في المعهد التكنولوجي العالي ببني سويف" 
              target="_blank" 
              rel="noreferrer"
              className="hidden sm:flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
            >
              <span>واتساب شؤون الطلاب</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <span className="text-slate-600 hidden lg:inline">|</span>
            <button
              onClick={() => handleNavClick('attendance')}
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-400/40 font-bold transition-all text-xs"
              title="بوابة الحضور والانصراف بالـ QR Code والإجازات"
            >
              <QrCode className="w-3.5 h-3.5 text-amber-400" />
              <span>الحضور بالـ QR Code</span>
            </button>
            <span className="text-slate-600 hidden lg:inline">|</span>
            <button
              onClick={() => handleNavClick('verify')}
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/40 font-bold transition-all text-xs"
              title="التحقق من صحة الشهادات والوثائق الصادرة عن المعهد"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>التحقق من صحة الوثائق والشهادات</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Academic Header (Luminous White, Prestigious Typography) */}
      <div className="bg-white/98 backdrop-blur-md border-b border-slate-200/90 shadow-[0_4px_20px_-4px_rgba(10,37,64,0.06)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-6">
          
          {/* University Emblem & Brand */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-3.5 cursor-pointer group select-none shrink-0"
          >
            <div className="relative">
              <div className="w-13 h-13 rounded-xl bg-white p-1 border-2 border-[#0a2540] shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform">
                <img 
                  src="/assets/images/logo.png" 
                  alt="المعهد التكنولوجي العالي ببني سويف" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <div className="absolute -bottom-1 -left-1 w-3.5 h-3.5 bg-[#d4af37] rounded-full border-2 border-white shadow-xs" />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-black text-[#0a2540] tracking-tight group-hover:text-[#133863] transition-colors font-cairo">
                  المعهد التكنولوجي العالي ببني سويف
                </span>
                <span className="hidden sm:inline-block text-[10px] font-bold text-[#b45309] bg-amber-50 border border-amber-200/80 px-2 py-0.5 rounded-md">
                  HTI BNS
                </span>
              </div>
              <span className="text-[11px] font-semibold text-slate-500 tracking-normal hidden xs:inline-block">
                Higher Technological Institute • Beni Suef (قرار وزاري 1964)
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 text-xs font-bold text-slate-700">
            {navLinks.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-2.5 py-2 rounded-lg transition-all ${
                    isActive 
                      ? 'text-[#0a2540] bg-slate-100 font-black' 
                      : 'hover:text-[#0a2540] hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Institutional Action Buttons */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            {user ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (user.role === 'admin') setCurrentView('admin');
                    else if (user.role === 'staff') setCurrentView('staff');
                    else setCurrentView('student');
                  }}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0a2540] text-white text-xs font-bold shadow-sm hover:bg-[#133863] transition-all"
                >
                  {user.role === 'admin' ? (
                    <>
                      <LayoutDashboard className="w-3.5 h-3.5 text-amber-300" />
                      <span>لوحة التحكم الإدارية</span>
                    </>
                  ) : user.role === 'staff' ? (
                    <>
                      <Briefcase className="w-3.5 h-3.5 text-amber-300" />
                      <span>بوابة هيئة التدريس والموظفين</span>
                    </>
                  ) : (
                    <>
                      <GraduationCap className="w-3.5 h-3.5 text-amber-300" />
                      <span>صفحة الطالب الجامعية</span>
                    </>
                  )}
                </button>
                <button
                  onClick={onLogout}
                  className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50 transition-all"
                  title="تسجيل الخروج"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                {/* Apply Now Button (Gold Academic Accent) */}
                <button
                  onClick={() => handleNavClick('admissions')}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#c59b27] to-[#b8941e] text-white text-xs font-bold shadow-[0_2px_10px_rgba(212,175,55,0.3)] hover:brightness-105 active:scale-95 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>التقديم والتنسيق</span>
                </button>

                {/* Login to Portals Button (Royal Navy) */}
                <button
                  onClick={onOpenAuth}
                  className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#0a2540] text-white text-xs font-bold shadow-sm hover:bg-[#133863] active:scale-95 transition-all"
                  title="تسجيل الدخول لبوابات الطلاب وأعضاء التدريس والإدارة"
                >
                  <LogIn className="w-3.5 h-3.5 text-amber-300" />
                  <span>تسجيل الدخول للأنظمة</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="القائمة"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* 3. Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-4 py-5 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-right px-3 py-2.5 rounded-lg text-xs font-bold transition-colors ${
                    isActive 
                      ? 'text-[#0a2540] bg-slate-100 font-black' 
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2">
              <button
                onClick={() => handleNavClick('admissions')}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b8941e] text-white text-xs font-bold shadow-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>التقديم والتنسيق للعام الجديد</span>
              </button>
              <button
                onClick={() => {
                  onOpenAuth();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0a2540] text-white text-xs font-bold shadow-sm"
              >
                <GraduationCap className="w-4 h-4 text-amber-300" />
                <span>تسجيل الدخول (بوابة الطالب / الإدارة)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
