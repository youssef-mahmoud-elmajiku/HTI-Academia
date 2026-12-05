import React from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  ExternalLink, 
  ShieldCheck, 
  Sparkles,
  ArrowUp,
  ArrowUpRight
} from 'lucide-react';

export default function Footer({ onNavClick }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (id) => {
    onNavClick(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0a2540] text-slate-300 pt-16 pb-10 border-t-2 border-[#d4af37]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-13 h-13 rounded-xl bg-white p-1 border border-[#d4af37] shadow-sm flex items-center justify-center">
                <img
                  src="/assets/images/logo.png"
                  alt="شعار المعهد التكنولوجي العالي ببني سويف"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-base font-black text-white font-cairo">المعهد التكنولوجي العالي</h3>
                <p className="text-xs text-amber-300 font-bold">ببني سويف • HTI BNS</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              أول معهد عالي تكنولوجي في مصر يمنح درجة البكالوريوس في التكنولوجيا، معتمد رسمياً بقرار وزير التعليم العالي رقم 1964 لسنة 2020، ويمنح خريجيه عضوية نقابة التكنولوجيين. دفعة الدكتور رجاء عبد الفتاح.
            </p>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://www.facebook.com/hightechinsteg"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#d4af37] hover:text-[#0a2540] text-white flex items-center justify-center transition-all text-xs font-bold"
                title="Facebook"
              >
                FB
              </a>
              <a
                href="https://www.youtube.com/@user-tq5pv2kv1t?app=desktop"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-red-600 hover:text-white text-white flex items-center justify-center transition-all text-xs font-bold"
                title="YouTube"
              >
                YT
              </a>
              <a
                href="https://www.linkedin.com/in/hightechinsteg/?originalSubdomain=eg"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-blue-600 hover:text-white text-white flex items-center justify-center transition-all text-xs font-bold"
                title="LinkedIn"
              >
                IN
              </a>
              <a
                href="https://wa.me/+201200249762?text=Hello"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-emerald-600 hover:text-white text-white flex items-center justify-center transition-all text-xs font-bold"
                title="WhatsApp"
              >
                WA
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wide">أقسام وبوابات الموقع</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleLinkClick('home')} className="hover:text-amber-300 transition-colors">الصفحة الرئيسية</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('about')} className="hover:text-amber-300 transition-colors">عن المعهد ونشأته (قرار 1964)</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('departments')} className="hover:text-amber-300 transition-colors">التخصصات واللوائح الدراسية</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('admissions')} className="hover:text-amber-300 transition-colors">دليل القبول والتنسيق والمصروفات</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('projects')} className="text-amber-300 font-bold hover:underline transition-colors">مشروعات التخرج وحاضنة الابتكار</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('attendance')} className="text-amber-300 font-bold hover:underline transition-colors">منظومة الحضور والغياب بالـ QR والإجازات</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('library')} className="text-amber-300 font-bold hover:underline transition-colors">المكتبة الرقمية والمستودع الأكاديمي</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('verify')} className="text-emerald-400 font-bold hover:underline transition-colors">التحقق وتوثيق الشهادات الرسمية</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('training')} className="hover:text-amber-300 transition-colors">مركز التدريب والتعليم المستمر</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('entlaqa')} className="hover:text-amber-300 transition-colors">مسابقة انطلاقة للابتكار</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('job-fair')} className="hover:text-amber-300 transition-colors">الملتقى التوظيفي السنوي</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('news')} className="hover:text-amber-300 transition-colors">المركز الإعلامي والصحفي</button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('contact')} className="hover:text-amber-300 transition-colors">اتصل بإدارة المعهد</button>
              </li>
            </ul>
          </div>

          {/* Institutional Info */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wide">التخصصات المعتمدة (4 سنوات)</h4>
            <ul className="space-y-1.5 text-xs text-slate-300 font-medium">
              <li>• نظم وشبكات الحاسبات - تخصص برمجة</li>
              <li>• نظم وشبكات الحاسبات - تخصص شبكات</li>
              <li>• طاقة جديدة ومتجددة «شمسية ورياح»</li>
              <li>• الميكاترونكس والأتمتة الصناعية</li>
            </ul>

            <div className="pt-3 text-xs text-slate-400 space-y-1 border-t border-white/10 font-medium">
              <div>المقر: محافظة بني سويف، جمهورية مصر العربية</div>
              <div className="font-mono">الخط الساخن: 01200249762 / 01029337792</div>
              <div className="font-mono">البريد: info@hightech.edu.eg</div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            جميع الحقوق محفوظة © {new Date().getFullYear()} المعهد التكنولوجي العالي ببني سويف (HTI BNS).
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-amber-300 font-bold">
              <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
              القرار الوزاري رقم 1964 لسنة 2020
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors"
              title="أعلى الصفحة"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
