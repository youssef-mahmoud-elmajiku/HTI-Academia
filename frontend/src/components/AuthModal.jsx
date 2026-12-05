import React, { useState } from 'react';
import { 
  LogIn, 
  X, 
  GraduationCap, 
  ShieldAlert, 
  Sparkles, 
  AlertCircle,
  KeyRound,
  Briefcase,
  BookOpen,
  FileCheck,
  DollarSign,
  Cpu,
  Trophy,
  Users
} from 'lucide-react';
import { api } from '../services/api';

export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await api.login(login, password);
      if (res.success) {
        onLoginSuccess(res.user, res.student, res.token);
        onClose();
      } else {
        setErrorMsg(res.message || 'بيانات الدخول غير صحيحة.');
      }
    } catch (err) {
      setErrorMsg('تعذر الاتصال بالخادم. يرجى التأكد من تشغيل السيرفر والمحاولة ثانية.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (userLogin, userPass) => {
    setLogin(userLogin);
    setPassword(userPass);
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await api.login(userLogin, userPass);
      if (res.success) {
        onLoginSuccess(res.user, res.student, res.token);
        onClose();
      } else {
        setErrorMsg(res.message || 'بيانات الدخول غير صحيحة.');
      }
    } catch (err) {
      setErrorMsg('تعذر الاتصال بالخادم. يرجى التأكد من تشغيل السيرفر والمحاولة ثانية.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl animate-in fade-in zoom-in-95 border border-slate-200 text-right my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#0a2540] flex items-center justify-center shrink-0">
              <LogIn className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#0a2540] font-cairo">تسجيل الدخول للأنظمة الأكاديمية</h3>
              <p className="text-xs text-slate-500">المعهد التكنولوجي العالي ببني سويف</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Demo Fast Buttons for Testing */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-5 space-y-3">
          <div className="text-[11px] font-bold text-slate-700 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>دخول سريع ومباشر بنقرة واحدة (اختر حساب للتجربة):</span>
            </span>
          </div>

          {/* Student & Admin Top Row */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickLogin('202410101', 'student123456')}
              className="py-2.5 px-2 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl text-xs font-bold text-blue-900 flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <GraduationCap className="w-4 h-4 text-blue-700" />
              <span>بوابة الطالب (أحمد محمود)</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickLogin('admin@hightech.edu.eg', 'admin123456')}
              className="py-2.5 px-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <ShieldAlert className="w-4 h-4 text-amber-300" />
              <span>إدارة المعهد (ERP Admin)</span>
            </button>
          </div>

          <div className="text-[10px] font-bold text-slate-500 pt-1 border-t border-slate-200/80">
            بوابات موظفي المعهد وأعضاء التدريس (دخول مباشر):
          </div>

          {/* 6 Employee Dashboards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleQuickLogin('doctor@hightech.edu.eg', 'doctor123456')}
              className="p-2 bg-white hover:bg-amber-50 border border-slate-200 hover:border-amber-300 rounded-xl text-[11px] font-bold text-slate-800 flex flex-col items-center justify-center text-center gap-1 transition-all"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-600" />
              <span>دكتور / عضو تدريس</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickLogin('affairs@hightech.edu.eg', 'affairs123456')}
              className="p-2 bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 rounded-xl text-[11px] font-bold text-slate-800 flex flex-col items-center justify-center text-center gap-1 transition-all"
            >
              <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>شؤون الطلاب</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickLogin('finance@hightech.edu.eg', 'finance123456')}
              className="p-2 bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 rounded-xl text-[11px] font-bold text-slate-800 flex flex-col items-center justify-center text-center gap-1 transition-all"
            >
              <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
              <span>الخزينة والحسابات</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickLogin('it@hightech.edu.eg', 'it123456')}
              className="p-2 bg-white hover:bg-purple-50 border border-slate-200 hover:border-purple-300 rounded-xl text-[11px] font-bold text-slate-800 flex flex-col items-center justify-center text-center gap-1 transition-all"
            >
              <Cpu className="w-3.5 h-3.5 text-purple-600" />
              <span>مهندس المعامل و IT</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickLogin('youth@hightech.edu.eg', 'youth123456')}
              className="p-2 bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-300 rounded-xl text-[11px] font-bold text-slate-800 flex flex-col items-center justify-center text-center gap-1 transition-all"
            >
              <Trophy className="w-3.5 h-3.5 text-rose-600" />
              <span>رعاية الشباب (انطلاقة)</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickLogin('hr@hightech.edu.eg', 'hr123456')}
              className="p-2 bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 rounded-xl text-[11px] font-bold text-slate-800 flex flex-col items-center justify-center text-center gap-1 transition-all"
            >
              <Users className="w-3.5 h-3.5 text-indigo-600" />
              <span>الموارد البشرية HR</span>
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold rounded-xl flex items-center gap-2 mb-4">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1.5">
              كود الطالب أو البريد الوظيفي:
            </label>
            <input
              type="text"
              required
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              placeholder="مثال: 202410101 أو doctor@hightech.edu.eg"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold text-slate-800 focus:bg-white focus:border-[#0a2540] focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1.5">
              كلمة المرور:
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold text-slate-800 focus:bg-white focus:border-[#0a2540] focus:outline-hidden"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#0a2540] hover:bg-[#133863] text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 disabled:opacity-50 active:scale-95"
            >
              <KeyRound className="w-4 h-4 text-amber-300" />
              <span>{loading ? 'جاري التحقق والدخول...' : 'تسجيل الدخول للنظام'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
