import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, HeartPulse, FileText, Scissors, Briefcase, ShieldAlert, Baby } from 'lucide-react';
import { SERVICES } from '../constants';

const icons: Record<string, any> = {
  BookOpen,
  HeartPulse,
  FileText,
  Scissors,
  Briefcase
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-6">हम क्या करते हैं (Our Services)</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            शिक्षा से लेकर स्वरोजगार तक, हम हर कदम पर आपके साथ हैं। हमारा उद्देश्य बेटियों को समाज की मुख्यधारा से जोड़ना है।
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {SERVICES.map((service, idx) => {
            const Icon = icons[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-8 bg-white rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute -bottom-6 -right-6 text-slate-50 opacity-0 group-hover:opacity-100 transition-opacity">
                   {Icon && <Icon size={120} />}
                </div>
                <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                  {Icon && <Icon size={32} />}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed relative z-10">{service.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Highlighted Sections */}
        <div className="space-y-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center bg-white p-8 lg:p-12 rounded-[48px] border border-slate-100 shadow-sm">
             <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  <ShieldAlert size={14} /> Women Empowerment
                </div>
                <h3 className="text-3xl font-bold text-slate-900">महिला सशक्तिकरण (Stree Shakti Kendra)</h3>
                <p className="text-slate-600 leading-relaxed">
                  हमारा 'स्त्री शक्ति केंद्र' महिलाओं को कानूनी सहायता, स्वरोजगार प्रशिक्षण और मानसिक संबल प्रदान करता है। हम महिलाओं को हिंसा के विरुद्ध जागरूक करते हैं और उन्हें आर्थिक रूप से आत्मनिर्भर बनाते हैं।
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {['कानूनी सलाह', 'सिलाई प्रशिक्षण', 'जागरूकता शिविर', 'ब्यूटी पार्लर कोर्स'].map(item => (
                    <div key={item} className="flex items-center gap-2 text-sm font-semibold text-slate-700 bg-slate-50 p-3 rounded-2xl">
                      <div className="w-2 h-2 rounded-full bg-purple-500" />
                      {item}
                    </div>
                  ))}
                </div>
             </div>
             <div className="rounded-[40px] overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/womenempower/800/600" 
                  alt="Women Empowerment" 
                  className="w-full h-auto h-[400px] object-cover"
                  referrerPolicy="no-referrer"
                />
             </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center bg-white p-8 lg:p-12 rounded-[48px] border border-slate-100 shadow-sm">
             <div className="order-2 lg:order-1 rounded-[40px] overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/babyhealth/800/600" 
                  alt="Child Development" 
                  className="w-full h-auto h-[400px] object-cover"
                  referrerPolicy="no-referrer"
                />
             </div>
             <div className="order-1 lg:order-2 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  <Baby size={14} /> Child Development
                </div>
                <h3 className="text-3xl font-bold text-slate-900">बाल विकास (Anganwadi Support)</h3>
                <p className="text-slate-600 leading-relaxed">
                  बच्चों का बचपन सुरक्षित और स्वस्थ रहे, इसके लिए हम आंगनवाड़ी केंद्रों के साथ मिलकर पोषण, टीकाकरण और पूर्व-स्कूली शिक्षा पर ध्यान देते हैं। कुपोषण मुक्त भारत हमारा लक्ष्य है।
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {['पोषण आहार', 'टीकाकरण मदद', 'स्वास्थ्य जांच', 'प्रारंभिक शिक्षा'].map(item => (
                    <div key={item} className="flex items-center gap-2 text-sm font-semibold text-slate-700 bg-slate-50 p-3 rounded-2xl">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      {item}
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
