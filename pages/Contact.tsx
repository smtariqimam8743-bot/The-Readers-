
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-white border-b py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Contact Us</h1>
          <p className="text-slate-500 max-w-xl mx-auto">Have questions? We're here to help. Reach out to us via any of the channels below or visit our campus.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Info Cards */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
               <div className="w-12 h-12 bg-emerald-50 text-emerald-900 rounded-2xl flex items-center justify-center text-xl mb-6">
                 <i className="fas fa-map-marker-alt"></i>
               </div>
               <h3 className="font-bold text-lg mb-2">Location</h3>
               <p className="text-slate-500 text-sm leading-relaxed">
                 W623+CCR, Kausar Town Lal Quarters,<br />
                 Khokharapar, Karachi,<br />
                 Pakistan
               </p>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
               <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center text-xl mb-6">
                 <i className="fas fa-phone"></i>
               </div>
               <h3 className="font-bold text-lg mb-2">Phone</h3>
               <p className="text-slate-500 text-sm">+92 332 2945501<br />Mon-Fri, 8am-4pm</p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
               <div className="w-12 h-12 bg-emerald-50 text-emerald-800 rounded-2xl flex items-center justify-center text-xl mb-6">
                 <i className="fas fa-envelope"></i>
               </div>
               <h3 className="font-bold text-lg mb-2">Email</h3>
               <p className="text-slate-500 text-sm">info@thereaders.edu.pk<br />admissions@thereaders.edu.pk</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-2xl font-bold mb-8 text-emerald-900">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                   <label className="block text-sm font-bold text-slate-700 mb-2">Your Name</label>
                   <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-800 outline-none" />
                 </div>
                 <div>
                   <label className="block text-sm font-bold text-slate-700 mb-2">Your Email</label>
                   <input type="email" placeholder="email@example.com" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-800 outline-none" />
                 </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Subject</label>
                <input type="text" placeholder="Inquiry about..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-800 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                <textarea rows={5} placeholder="How can we help you?" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-800 outline-none"></textarea>
              </div>
              <button className="bg-emerald-900 text-white font-bold py-4 px-10 rounded-2xl hover:bg-emerald-950 transition-all shadow-lg transform active:scale-95">
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Mock Map */}
        <div className="mt-16 w-full h-[450px] bg-slate-200 rounded-3xl overflow-hidden relative grayscale shadow-inner border border-slate-200">
          <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" className="w-full h-full object-cover opacity-60" alt="Karachi Location Map" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white p-5 rounded-2xl shadow-2xl flex items-center gap-4 border border-emerald-100">
               <div className="w-10 h-10 bg-emerald-900 rounded-xl flex items-center justify-center text-white">
                 <i className="fas fa-school"></i>
               </div>
               <div>
                 <span className="font-bold text-slate-800 block">The Readers School</span>
                 <span className="text-xs text-slate-500">Kausar Town, Karachi</span>
               </div>
            </div>
          </div>
          <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg text-xs font-medium text-slate-600 shadow-sm">
             Map View: Khokharapar, Karachi
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
