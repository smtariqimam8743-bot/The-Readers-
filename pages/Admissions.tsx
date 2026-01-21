
import React, { useState } from 'react';

const Admissions: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate a successful form submission
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <div className="bg-emerald-900 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Admissions (Session 2026)</h1>
          <p className="text-emerald-100 max-w-2xl mx-auto text-lg">
            Empowering the next generation of leaders. Join The Readers family and embark on a journey of excellence and discovery.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        {submitted ? (
          <div className="bg-emerald-50 border-2 border-emerald-200 p-12 rounded-3xl text-center shadow-sm animate-in fade-in zoom-in duration-500">
            <div className="w-24 h-24 bg-emerald-800 text-white rounded-full flex items-center justify-center mx-auto mb-8 text-4xl shadow-xl">
              <i className="fas fa-check"></i>
            </div>
            <h2 className="text-3xl font-bold text-emerald-950 mb-6">Request Received</h2>
            <p className="text-emerald-900 text-xl font-semibold bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm leading-relaxed">
              “Your admission form for session 2026 has been submitted successfully.”
            </p>
            <p className="mt-8 text-emerald-800/80">
              This message confirms that the admission request has been received by the school. Our admissions officer will contact you shortly to schedule an interview and entry test.
            </p>
            <button 
              onClick={() => setSubmitted(false)}
              className="mt-10 px-8 py-4 bg-emerald-900 text-white rounded-xl font-bold hover:bg-emerald-950 transition-all transform active:scale-95 shadow-lg"
            >
              Submit Another Application
            </button>
          </div>
        ) : (
          <div className="bg-white p-8 md:p-14 rounded-3xl shadow-2xl border border-slate-100">
            <div className="mb-12 border-b border-slate-100 pb-8">
              <h2 className="text-2xl font-bold text-emerald-950">Online Admission Application</h2>
              <p className="text-slate-500 mt-2">Please fill in all the details accurately. Fields marked with * are mandatory.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-10">
              {/* Student Information Section */}
              <section className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="bg-emerald-900 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">1</span>
                  <h3 className="text-lg font-bold text-emerald-900 uppercase tracking-wide">Student Information</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Student Full Name *</label>
                    <input type="text" required className="w-full border-2 border-slate-100 bg-slate-50 rounded-xl px-4 py-3.5 focus:border-emerald-800 focus:bg-white focus:ring-0 outline-none transition-all" placeholder="Enter full name of student" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Date of Birth *</label>
                    <input type="date" required className="w-full border-2 border-slate-100 bg-slate-50 rounded-xl px-4 py-3.5 focus:border-emerald-800 focus:bg-white focus:ring-0 outline-none transition-all" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Gender *</label>
                    <select required className="w-full border-2 border-slate-100 bg-slate-50 rounded-xl px-4 py-3.5 focus:border-emerald-800 focus:bg-white focus:ring-0 outline-none transition-all">
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Class Applying For *</label>
                    <select required className="w-full border-2 border-slate-100 bg-slate-50 rounded-xl px-4 py-3.5 focus:border-emerald-800 focus:bg-white focus:ring-0 outline-none transition-all">
                      <option value="">Select Class</option>
                      <optgroup label="Junior School">
                        <option>Playgroup</option>
                        <option>Nursery</option>
                        <option>KG</option>
                      </optgroup>
                      <optgroup label="Primary School">
                        <option>Grade 1</option>
                        <option>Grade 2</option>
                        <option>Grade 3</option>
                        <option>Grade 4</option>
                        <option>Grade 5</option>
                      </optgroup>
                      <optgroup label="Secondary School">
                        <option>Grade 6</option>
                        <option>Grade 7</option>
                        <option>Grade 8</option>
                        <option>Grade 9 (Matric/O-Level)</option>
                        <option>Grade 10</option>
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Previous School Name</label>
                    <input type="text" className="w-full border-2 border-slate-100 bg-slate-50 rounded-xl px-4 py-3.5 focus:border-emerald-800 focus:bg-white focus:ring-0 outline-none transition-all" placeholder="Enter name of previous school" />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Upload Student Photo *</label>
                    <div className="relative group">
                      <input 
                        type="file" 
                        required 
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      <div className="border-2 border-dashed border-slate-200 bg-slate-50 rounded-2xl p-8 text-center group-hover:border-emerald-800 group-hover:bg-emerald-50 transition-all">
                        <i className="fas fa-image text-3xl text-slate-300 group-hover:text-emerald-800 mb-3"></i>
                        <p className="text-sm font-medium text-slate-600">Click to upload or drag & drop</p>
                        <p className="text-xs text-slate-400 mt-1">PNG, JPG or JPEG (Max 2MB)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Guardian Information Section */}
              <section className="space-y-6 pt-6 border-t border-slate-50">
                <div className="flex items-center gap-3 mb-2">
                  <span className="bg-emerald-900 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">2</span>
                  <h3 className="text-lg font-bold text-emerald-900 uppercase tracking-wide">Guardian Information</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Father / Guardian Name *</label>
                    <input type="text" required className="w-full border-2 border-slate-100 bg-slate-50 rounded-xl px-4 py-3.5 focus:border-emerald-800 focus:bg-white focus:ring-0 outline-none transition-all" placeholder="Enter father or guardian name" />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Parent / Guardian CNIC *</label>
                    <input type="text" required className="w-full border-2 border-slate-100 bg-slate-50 rounded-xl px-4 py-3.5 focus:border-emerald-800 focus:bg-white focus:ring-0 outline-none transition-all" placeholder="42XXX-XXXXXXX-X" />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Contact Number (Pakistani format) *</label>
                    <input type="tel" required className="w-full border-2 border-slate-100 bg-slate-50 rounded-xl px-4 py-3.5 focus:border-emerald-800 focus:bg-white focus:ring-0 outline-none transition-all" placeholder="03XX-XXXXXXX" />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Home Address *</label>
                    <textarea required rows={3} className="w-full border-2 border-slate-100 bg-slate-50 rounded-xl px-4 py-3.5 focus:border-emerald-800 focus:bg-white focus:ring-0 outline-none transition-all" placeholder="Enter complete residential address"></textarea>
                  </div>
                </div>
              </section>

              <div className="pt-6">
                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl mb-8">
                  <input type="checkbox" required id="agreement" className="w-5 h-5 rounded text-emerald-900 border-slate-300 focus:ring-emerald-800" />
                  <label htmlFor="agreement" className="text-sm text-slate-600 leading-tight cursor-pointer">
                    I confirm that all provided information is correct and I accept the school's admission policies for Session 2026.
                  </label>
                </div>
                
                <button type="submit" className="w-full bg-emerald-900 text-white font-extrabold py-5 rounded-2xl hover:bg-emerald-950 transition-all shadow-xl shadow-emerald-900/20 text-lg uppercase tracking-wider flex items-center justify-center gap-3 transform active:scale-[0.98]">
                  Submit Admission Form
                  <i className="fas fa-paper-plane text-sm"></i>
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="mt-16 bg-emerald-900 text-white p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-2xl">
              <i className="fas fa-headset"></i>
            </div>
            <div>
              <p className="font-bold text-lg">Need Assistance?</p>
              <p className="text-emerald-100 text-sm">Our helpdesk is available from 8 AM to 2 PM.</p>
            </div>
          </div>
          <a href="tel:+923322945501" className="bg-white text-emerald-900 px-6 py-3 rounded-xl font-bold hover:bg-emerald-50 transition-colors">
            Call: +92 332 2945501
          </a>
        </div>
      </div>
    </div>
  );
};

export default Admissions;
