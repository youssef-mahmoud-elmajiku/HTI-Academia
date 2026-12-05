import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  AlertCircle,
  ExternalLink,
  ArrowUpRight,
  Clock
} from 'lucide-react';
import { api } from '../services/api';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccess(false);

    try {
      const res = await api.submitContact(formData);
      if (res.success) {
        setSuccess(true);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        setErrorMsg(res.message || 'حدث خطأ أثناء إرسال الرسالة.');
      }
    } catch (err) {
      setErrorMsg('تعذر الاتصال بالخادم.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-white text-slate-800 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]" />
            <span className="text-xs font-bold text-[#b45309] tracking-wide uppercase">
              المقر وقنوات التواصل الرسمية
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0a2540] tracking-tight font-cairo">
            تواصل مع إدارة المعهد
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed font-medium">
            يسعدنا استقبال استفساراتكم بشأن التنسيق والقبول والمعادلات العلمية طوال أيام الأسبوع في مقر المعهد ببني سويف.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Contact Details & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="academic-card p-6 sm:p-7 space-y-5 bg-slate-50 border border-slate-200 shadow-xs">
              <h3 className="text-base font-bold text-[#0a2540] mb-2 font-cairo">قنوات الاتصال المعتمدة</h3>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#0a2540] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-500">الخط الساخن والاتصال المباشر:</div>
                  <div className="text-sm font-black text-[#0a2540] mt-0.5 font-mono">01200249762 / 01029337792</div>
                  <div className="text-xs text-slate-500 mt-0.5">متاح يومياً من 9:00 ص حتى 4:00 م عدا الجمعة</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-500">المحادثة الفورية:</div>
                  <a
                    href="https://wa.me/+201200249762?text=استفسار عن التقديم في المعهد التكنولوجي العالي ببني سويف"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-900 mt-1 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200"
                  >
                    <span>واتساب شؤون الطلاب الرسمي</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-[#b45309] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-500">البريد الإلكتروني المؤسسي:</div>
                  <div className="text-sm font-bold text-[#0a2540] mt-0.5 font-mono">info@hightech.edu.eg</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-500">المقر الرئيسي:</div>
                  <div className="text-xs font-bold text-slate-800 mt-0.5">محافظة بني سويف - جمهورية مصر العربية</div>
                </div>
              </div>
            </div>

            {/* Map Frame */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm aspect-16/10 bg-slate-100">
              <iframe
                title="موقع المعهد التكنولوجي العالي ببني سويف"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3486.279202734136!2d31.112262426139576!3d29.097437475414086!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145a27c9ad31e973%3A0xc9a95cfad8824ea7!2z2KfZhNmF2LnZh9ivINin2YTYqtmD2YbZiNmE2YjYrNmKINin2YTYudin2YTZiiDYqNio2YbZiiDYs9mI2YrZgQ!5e0!3m2!1sar!2seg!4v1724345902699!5m2!1sar!2seg"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="academic-card p-6 sm:p-8 border border-slate-200 shadow-md bg-white">
              <h3 className="text-lg font-bold text-[#0a2540] mb-1 font-cairo">إرسال استفسار مباشر</h3>
              <p className="text-xs text-slate-500 mb-6 font-medium">
                سيتولى فريق شؤون الطلاب والقبول مراجعة رسالتك والتواصل معك فوراً.
              </p>

              {success && (
                <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold rounded-xl flex items-center gap-2 mb-6">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
                  <span>تم استلام رسالتك بنجاح. شكراً لتواصلك مع المعهد التكنولوجي العالي!</span>
                </div>
              )}

              {errorMsg && (
                <div className="p-4 bg-rose-50 border border-rose-300 text-rose-800 text-xs font-bold rounded-xl flex items-center gap-2 mb-6">
                  <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">الاسم بالكامل: *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="اسم الطالب أو ولي الأمر"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm focus:border-[#0a2540] focus:bg-white focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">رقم الهاتف: *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="010..."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm font-mono focus:border-[#0a2540] focus:bg-white focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">البريد الإلكتروني: *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="example@mail.com"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm font-mono focus:border-[#0a2540] focus:bg-white focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">موضوع الاستفسار: *</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="استفسار عن التنسيق / الأقسام..."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm focus:border-[#0a2540] focus:bg-white focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">تفاصيل الاستفسار: *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="اكتب استفسارك بالتفصيل..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 text-sm focus:border-[#0a2540] focus:bg-white focus:outline-hidden"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto px-8 py-3.5 bg-[#0a2540] hover:bg-[#133863] text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 disabled:opacity-50 active:scale-95"
                  >
                    <Send className="w-4 h-4 text-amber-300" />
                    <span>{loading ? 'جاري الإرسال...' : 'إرسال الرسالة إلى إدارة المعهد'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
