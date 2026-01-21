
import React from 'react';
// Correct import for internal linking
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-emerald-950 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop" 
            alt="School background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-48 flex flex-col items-start">
          <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 animate-pulse">
            Enrollment Open 2026
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight max-w-2xl">
            Where Curious Minds <br /><span className="text-emerald-400 underline decoration-emerald-400/30">Become Leaders.</span>
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-xl leading-relaxed">
            Welcome to The Readers School. We foster a community of lifelong learners, critical thinkers, and global citizens through academic excellence in a calm and nurturing environment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/admissions" className="px-8 py-4 bg-emerald-700 text-white rounded-lg font-bold hover:bg-emerald-800 transition-all shadow-lg hover:shadow-emerald-900/20 text-center">
              Apply Now
            </Link>
            <Link to="/about" className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-lg font-bold hover:bg-white/20 transition-all text-center">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">A Holistic Learning Environment</h2>
            <div className="h-1 w-20 bg-emerald-800 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-800 rounded-xl flex items-center justify-center mb-6 text-2xl">
                <i className="fas fa-microscope"></i>
              </div>
              <h3 className="text-xl font-bold mb-4">Modern Facilities</h3>
              <p className="text-slate-600 leading-relaxed">
                Our state-of-the-art labs and smart classrooms provide the perfect playground for innovation.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-emerald-900 text-white rounded-xl flex items-center justify-center mb-6 text-2xl">
                <i className="fas fa-user-graduate"></i>
              </div>
              <h3 className="text-xl font-bold mb-4">Global Curriculum</h3>
              <p className="text-slate-600 leading-relaxed">
                Adopting international standards while keeping rooted in our local values and culture.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-800 rounded-xl flex items-center justify-center mb-6 text-2xl">
                <i className="fas fa-palette"></i>
              </div>
              <h3 className="text-xl font-bold mb-4">Creative Growth</h3>
              <p className="text-slate-600 leading-relaxed">
                Extensive extracurricular programs from arts to robotics, ensuring well-rounded personality development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold mb-2">400+</p>
              <p className="text-emerald-100">Students</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">10+</p>
              <p className="text-emerald-100">Expert Teachers</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">100%</p>
              <p className="text-emerald-100">Passing Rate</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">29+</p>
              <p className="text-emerald-100">Years of Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 bg-emerald-950 rounded-3xl p-12 relative overflow-hidden text-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800/20 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-6">Ready to join our community?</h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              Schedule a visit or apply online today to start your journey at The Readers School Karachi.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/admissions" className="px-10 py-4 bg-emerald-800 text-white rounded-xl font-bold hover:bg-emerald-900 transition-all">
                Online Admission Form
              </Link>
              <Link to="/contact" className="px-10 py-4 bg-white text-slate-900 rounded-xl font-bold hover:bg-slate-100 transition-all">
                Contact Office
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
