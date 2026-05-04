import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-orange-50/50 rounded-bl-[120px]" />
      <div className="absolute top-40 left-10 -z-10 w-24 h-24 bg-orange-200/20 blur-3xl rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles size={14} />
              Beti Bachao Beti Padhao
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold font-serif text-slate-900 leading-[1.1] mb-6">
              शिक्षित बेटी, <br />
              <span className="text-orange-600 italic">सशक्त भविष्य।</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              Beti Bachao Beti Padhao Education Foundation & Welfare Society (BEFWS) बेटियों की शिक्षा, सुरक्षा और उनके सर्वांगीण विकास के लिए समर्पित है। हम सरकारी योजनाओं और समाज के सहयोग से हर बेटी को उसका हक दिलाने के लिए कार्य कर रहे हैं।
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-orange-600 text-white px-8 py-4 rounded-full font-bold shadow-xl shadow-orange-200 hover:bg-orange-700 transition-all hover:-translate-y-1 flex items-center gap-2">
                योजनाओं की जानकारी <ArrowRight size={20} />
              </button>
              <button className="bg-white text-slate-800 border-2 border-slate-100 px-8 py-4 rounded-full font-bold hover:bg-slate-50 transition-all">
                हमे जानें (About Us)
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://picsum.photos/seed/girl${i}/100/100`}
                    className="w-12 h-12 rounded-full border-4 border-white object-cover"
                    alt="Beneficiary"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <p className="text-sm text-slate-500 font-medium">
                <span className="text-orange-600 font-bold">5000+</span> बेटियों तक मदद पहुंची
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl skew-y-1 transform border-8 border-white">
              <img
                src="https://picsum.photos/seed/ngohero/800/1000"
                alt="Hope and Education"
                className="w-full h-auto aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 z-20 bg-white p-6 rounded-3xl shadow-xl max-w-xs border border-orange-100">
              <p className="text-sm font-bold text-slate-800 mb-2">"महिला सशक्तिकरण केंद्र"</p>
              <p className="text-xs text-slate-500 leading-relaxed">शिक्षा, स्वास्थ्य और सिलाई प्रशिक्षण जैसे माध्यमों से हम आत्मनिर्भर भारत की नीव रख रहे हैं।</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
