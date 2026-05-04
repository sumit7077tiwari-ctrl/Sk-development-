import React from 'react';

const galleryItems = [
  { id: 1, title: 'सिलाई प्रशिक्षण केंद्र', desc: 'महिलाओं को आत्मनिर्भर बनाने के लिए विशेष सत्र।', category: 'Empowerment' },
  { id: 2, title: 'मुफ्त स्वास्थ्य शिविर', desc: 'गाँव-गाँव पहुंचकर स्वास्थ्य लाभ पहुंचाना।', category: 'Health' },
  { id: 3, title: 'स्मार्ट क्लासरूम', desc: 'डिजिटल शिक्षा के माध्यम से बेटियों का विकास।', category: 'Education' },
  { id: 4, title: 'खेलकूद प्रतियोगिता', desc: 'मानसिक और शारीरिक विकास हेतु खेल।', category: 'Sports' },
  { id: 5, title: 'जागरूकता रैली', desc: 'बेटी बचाओ बेटी पढ़ाओ का संदेश घर-घर तक।', category: 'Awareness' },
  { id: 6, title: 'सहायता सामग्री वितरण', desc: 'जरूरतमंदों को राशन और जरूरी सामान।', category: 'Relief' },
];

export default function Gallery() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-6">गैलरी (Gallery)</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">हमारी पहल और जमीनी स्तर पर किए गए कार्यों की कुछ झलकियां।</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item) => (
            <div key={item.id} className="group relative overflow-hidden rounded-[32px] bg-white shadow-sm hover:shadow-xl transition-all">
               <div className="aspect-[4/3] overflow-hidden">
                 <img 
                    src={`https://picsum.photos/seed/ngo${item.id}/800/600`} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                 />
               </div>
               <div className="p-6">
                 <div className="text-[10px] font-bold text-orange-600 uppercase tracking-widest mb-2">{item.category}</div>
                 <h4 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h4>
                 <p className="text-slate-500 text-sm">{item.desc}</p>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
