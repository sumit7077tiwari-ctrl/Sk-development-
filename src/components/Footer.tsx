import React from 'react';
import { Mail, Phone, MapPin, Heart, Instagram, Facebook, Twitter, Link as LinkIcon, ExternalLink } from 'lucide-react';
import { NGO_NAME } from '../constants';

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-900 pt-24 pb-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 text-white mb-8">
              <div className="bg-orange-600 p-2 rounded-full">
                <Heart size={24} fill="white" />
              </div>
              <span className="text-xl font-bold">{NGO_NAME}</span>
            </div>
            <p className="text-lg text-slate-300 mb-10 leading-relaxed max-w-md">
              हम बेटियों की शिक्षा, सुरक्षा और आत्मनिर्भरता के लिए एक मजबूत मंच तैयार कर रहे हैं। आपका सहयोग बदलाव ला सकता है।
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-orange-600 hover:border-orange-600 hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-orange-600 hover:border-orange-600 hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-orange-600 hover:border-orange-600 hover:text-white transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
             <h4 className="text-white font-bold mb-8 text-lg">उपयोगी लिंक्स</h4>
             <ul className="space-y-4">
               {['About Us', 'Services', 'Government Schemes', 'Our Impact', 'Privacy Policy'].map(link => (
                 <li key={link}>
                   <a href="#" className="hover:text-orange-500 transition-colors flex items-center gap-2">
                     <LinkIcon size={14} /> {link}
                   </a>
                 </li>
               ))}
             </ul>
          </div>

          <div className="lg:col-span-4">
             <h4 className="text-white font-bold mb-8 text-lg">संपर्क करें (Contact)</h4>
             <div className="bg-white/5 rounded-[32px] p-8 border border-white/10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-orange-600/20 text-orange-600 rounded-xl flex items-center justify-center shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">कॉल करें</p>
                    <p className="text-white font-bold">+91 000-000-0000</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-orange-600/20 text-orange-600 rounded-xl flex items-center justify-center shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">ईमेल</p>
                    <p className="text-white font-bold italic">contact@befws.org</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-600/20 text-orange-600 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">पता (Address)</p>
                    <p className="text-white font-bold leading-snug">Main HQ, Near Government Office, State, India</p>
                  </div>
                </div>
             </div>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
           <p className="text-sm">© 2026 {NGO_NAME}. All Rights Reserved.</p>
           <button className="flex items-center gap-2 text-sm text-slate-500 hover:text-white transition-colors">
             सरकारी वेबसाइट देखें <ExternalLink size={14} />
           </button>
        </div>
      </div>
    </footer>
  );
}
