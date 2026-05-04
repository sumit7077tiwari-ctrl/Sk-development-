import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, FileCheck, Info, Users, Sparkles } from 'lucide-react';
import { SCHEMES } from '../constants';
import { cn } from '@/src/lib/utils';

export default function Schemes() {
  const [selectedScheme, setSelectedScheme] = useState(SCHEMES[0]);

  return (
    <section id="schemes" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-6">सरकारी योजना सहायता डेस्क</h2>
            <p className="text-slate-600 text-lg">
              हम आपकी हर योजना में सहायता करेंगे। नीचे दी गई योजनाओं की पात्रता, दस्तावेज और आवेदन प्रक्रिया की जानकारी प्राप्त करें।
            </p>
          </div>
          <div className="bg-orange-50 px-4 py-2 rounded-full text-orange-700 text-sm font-bold border border-orange-100 flex items-center gap-2">
            <Info size={16} /> सरकारी मदद अब आपके द्वार
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Menu */}
          <div className="lg:col-span-4 space-y-3">
            {SCHEMES.map((scheme) => (
              <button
                key={scheme.id}
                onClick={() => setSelectedScheme(scheme)}
                className={cn(
                  "w-full text-left px-6 py-4 rounded-2xl transition-all flex items-center justify-between group",
                  selectedScheme.id === scheme.id
                    ? "bg-orange-600 text-white shadow-lg shadow-orange-100"
                    : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                )}
              >
                <span className="font-bold">{scheme.title}</span>
                <ChevronRight 
                  size={20} 
                  className={cn(
                    "transition-transform",
                    selectedScheme.id === scheme.id ? "translate-x-1" : "opacity-0 group-hover:opacity-100"
                  )} 
                />
              </button>
            ))}
          </div>

          {/* Details */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedScheme.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="bg-slate-50 rounded-[40px] p-8 lg:p-12 border border-slate-100 relative overflow-hidden"
              >
                 <div className="absolute top-0 right-0 p-8 text-slate-100 -z-0">
                    <FileCheck size={120} />
                 </div>
                 
                 <div className="relative z-10">
                    <h3 className="text-3xl font-bold text-slate-900 mb-6">{selectedScheme.title}</h3>
                    <p className="text-slate-600 mb-8 text-lg leading-relaxed">{selectedScheme.overview}</p>

                    <div className="grid md:grid-cols-2 gap-8 mb-10">
                      <div className="space-y-4">
                        <h4 className="flex items-center gap-2 font-bold text-orange-800">
                          <Sparkles size={18} /> मुख्य लाभ (Benefits)
                        </h4>
                        <ul className="space-y-2">
                          {selectedScheme.benefits.map((benefit, i) => (
                            <li key={i} className="flex items-start gap-2 text-slate-600 text-sm">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-4">
                        <h4 className="flex items-center gap-2 font-bold text-orange-800">
                          <Users size={18} /> पात्रता (Eligibility)
                        </h4>
                        <p className="text-slate-600 text-sm leading-relaxed">{selectedScheme.eligibility}</p>
                      </div>
                    </div>

                    <div className="bg-white rounded-3xl p-8 border border-slate-200">
                      <h4 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                        <FileCheck className="text-orange-600" /> आवश्यक दस्तावेज (Required Documents)
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {selectedScheme.documents.map((doc, i) => (
                          <div key={i} className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl text-slate-700 text-xs font-semibold">
                            <div className="w-6 h-6 bg-slate-200 rounded flex items-center justify-center text-[10px]">{i+1}</div>
                            {doc}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-10 pt-10 border-t border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div>
                        <h4 className="font-bold text-slate-900 mb-2">कैसे आवेदन करें?</h4>
                        <p className="text-slate-500 text-sm">{selectedScheme.howToApply}</p>
                      </div>
                      <button className="bg-orange-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-orange-700 transition-colors whitespace-nowrap">
                        हमसे सहायता लें <ChevronRight size={18} />
                      </button>
                    </div>
                 </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Global Documents Section */}
        <div className="mt-24 pt-12 border-t border-slate-100">
          <div className="bg-slate-900 rounded-[40px] p-8 lg:p-12 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
               <FileCheck size={200} />
            </div>
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
              <div className="max-w-md">
                <h3 className="text-3xl font-bold mb-4">जरूरी दस्तावेजों की सूची (Checklist)</h3>
                <p className="text-slate-400">ज्यादातर सरकारी योजनाओं के लिए इन दस्तावेजों की आवश्यकता होती है। इन्हें तैयार रखें ताकि आवेदन में आसानी हो।</p>
              </div>
              <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  'आधार कार्ड (Aadhaar)',
                  'आय प्रमाण पत्र (Income)',
                  'जाति प्रमाण पत्र (Caste)',
                  'निवास प्रमाण पत्र (Domicile)',
                  'राशन कार्ड (Ration)',
                  'बैंक पासबुक (Bank)',
                  'जन्म प्रमाण पत्र (Birth)',
                  'पासपोर्ट फोटो (Photo)'
                ].map((doc, i) => (
                  <div key={i} className="bg-white/10 p-4 rounded-2xl flex items-center justify-center text-center text-xs font-bold border border-white/5">
                    {doc}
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
