
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <div className="bg-slate-50 py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">About The Readers</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">Discover our story, our purpose, and the future we are building for our students.</p>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1577896851231-70ef14697593?q=80&w=2070&auto=format&fit=crop" 
              alt="School campus" 
              className="rounded-3xl shadow-2xl"
            />
          </div>
          <div className="space-y-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-emerald-900 rounded-lg flex items-center justify-center text-white">
                  <i className="fas fa-bullseye"></i>
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Our Mission</h2>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg">
                To provide a transformative educational experience that nurtures intellectual curiosity, personal integrity, and social responsibility in every student.
              </p>
            </div>
            
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-emerald-700 rounded-lg flex items-center justify-center text-white">
                  <i className="fas fa-eye"></i>
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Our Vision</h2>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg">
                To be a world-class center of learning where students are prepared to lead with empathy and excel in a dynamic, global society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16">Our Journey Since 1995</h2>
          <div className="space-y-12">
            {[
              { year: '1995', title: 'The Beginning', text: 'Started as a small primary school with only 50 students in the heart of the city.' },
              { year: '2005', title: 'Going Secondary', text: 'Expanded to include high school grades and built our first science and computer labs.' },
              { year: '2015', title: 'Excellence Award', text: 'Recognized as the "Best Educational Institution" by the National Education Board.' },
              { year: '2024', title: 'Digital Transformation', text: 'Launched fully digital library and AI-integrated learning platforms.' }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6 items-start">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-white border-2 border-emerald-900 rounded-full flex items-center justify-center shrink-0">
                    <span className="font-bold text-emerald-900">{item.year}</span>
                  </div>
                  {idx !== 3 && <div className="w-0.5 h-20 bg-emerald-100 mt-2"></div>}
                </div>
                <div className="pt-4">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
