import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, History, ShieldCheck } from 'lucide-react';
import { WORK_AREAS } from '../constants';

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4">हमारी संस्था के बारे में</h2>
          <div className="w-24 h-1.5 bg-orange-600 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
          >
            <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
              <Eye size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">हमारा विजन (Vision)</h3>
            <p className="text-slate-600 leading-relaxed">
              एक ऐसा समाज बनाना जहां हर बेटी शिक्षित, सुरक्षित और आत्मनिर्भर हो। हम भारत के हर कोने में बेटियों को सशक्त बनाने और उन्हें बराबरी का दर्जा दिलाने का सपना देखते हैं।
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
          >
            <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
              <Target size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">हमारा मिशन (Mission)</h3>
            <p className="text-slate-600 leading-relaxed">
              सरकारी योजनाओं को आम जनता तक पहुंचाना, लड़कियों के लिए निःशुल्क शिक्षा और स्वास्थ्य सेवाएं उपलब्ध कराना और महिलाओं को कौशल प्रशिक्षण देकर स्वावलम्बी बनाना।
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
          >
            <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
              <History size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">संस्था का इतिहास (History)</h3>
            <p className="text-slate-600 leading-relaxed">
              BEFWS की स्थापना बेटियों की गिरती संख्या और उनके शैक्षणिक पिछड़ेपन को देखते हुए की गई थी। आज यह संस्था हजारों परिवारों के लिए उम्मीद की एक किरण बन चुकी है।
            </p>
          </motion.div>
        </div>

        <div className="bg-orange-600 rounded-[40px] p-8 lg:p-16 text-white mb-20 overflow-hidden relative">
          <div className="absolute top-0 right-0 opacity-10">
             <ShieldCheck size={400} />
          </div>
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-8">कार्य क्षेत्र (Work Areas)</h3>
              <div className="space-y-6">
                {WORK_AREAS.map((area, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex-shrink-0 flex items-center justify-center font-bold text-xs">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{area.title}</h4>
                      <p className="text-orange-100 text-sm">{area.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6 italic text-center">नेतृत्व (Our Leadership)</h3>
              <div className="flex flex-col items-center text-center">
                <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden mb-6">
                   <img 
                    src="https://picsum.photos/seed/president/200/200" 
                    alt="President" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="text-2xl font-bold mb-1">Shri Avneesh Mathuriya</h4>
                <p className="text-orange-200 font-medium uppercase tracking-wide text-xs mb-4">Rashtriya Adhyaksh (President)</p>
                <div className="w-12 h-1 bg-white/30 rounded-full mb-4" />
                <p className="text-sm text-orange-50 leading-relaxed italic">
                  "हमारा संकल्प है कि समाज की हर बेटी को मुस्कुराने और अपनी पहचान बनाने का अवसर मिले। BEFWS सिर्फ एक संस्था नहीं, एक जन-आंदोलन है।"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
