import React from 'react';
import { motion } from 'motion/react';
import { Users, BookOpen, Heart, GraduationCap } from 'lucide-react';

const stats = [
  { label: 'सीधी सहायता', value: '5000+', icon: Users, color: 'text-orange-600', bg: 'bg-orange-100' },
  { label: 'निःशुल्क शिक्षा केंद्र', value: '25+', icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-100' },
  { label: 'सफल विवाह सहायता', value: '200+', icon: Heart, color: 'text-pink-600', bg: 'bg-pink-100' },
  { label: 'छात्रवृत्ति (Scholarships)', value: '1200+', icon: GraduationCap, color: 'text-green-600', bg: 'bg-green-100' },
];

export default function Impact() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[64px] p-12 lg:p-24 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-orange-600/20 to-transparent pointer-events-none" />
           
           <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl lg:text-6xl font-bold text-white mb-8 leading-tight">
                  छोटे कदम, <br /> <span className="text-orange-500">बड़ा बदलाव।</span>
                </h2>
                <p className="text-slate-400 text-lg mb-12 max-w-lg leading-relaxed">
                  हमारा प्रभाव केवल आंकड़ों में नहीं, बल्कि उन बेटियों की मुस्कान में है जो अब अपनी आंखों में सपने सजाती हैं और उन्हें पूरा करने का हौसला रखती हैं।
                </p>
                <button className="bg-white text-slate-900 px-8 py-4 rounded-full font-bold hover:bg-orange-500 hover:text-white transition-all transform hover:scale-105">
                  वॉलंटियर बनें (Join Us)
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/10 flex flex-col items-center text-center group hover:bg-white/20 transition-all cursor-default"
                  >
                    <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl mb-4 group-hover:scale-110 transition-transform`}>
                      <stat.icon size={24} />
                    </div>
                    <p className="text-3xl font-bold text-white mb-2">{stat.value}</p>
                    <p className="text-slate-500 text-xs font-medium uppercase tracking-widest">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
