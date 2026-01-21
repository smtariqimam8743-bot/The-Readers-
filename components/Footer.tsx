
import React from 'react';
// Explicitly import Link for navigation
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-emerald-800 p-2 rounded-lg">
                <i className="fas fa-book-open text-white text-lg"></i>
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">The Readers</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Empowering young minds in Karachi through a culture of reading, critical thinking, and innovation. Excellence in education since 1995.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-emerald-400 transition-colors">About Us</Link></li>
              <li><Link to="/admissions" className="hover:text-emerald-400 transition-colors">Admissions</Link></li>
              <li><Link to="/library" className="hover:text-emerald-400 transition-colors">Digital Library</Link></li>
              <li><Link to="/gallery" className="hover:text-emerald-400 transition-colors">Photo Gallery</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Portals</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/login" className="hover:text-emerald-400 transition-colors">Student Login</Link></li>
              <li><Link to="/login" className="hover:text-emerald-400 transition-colors">Teacher Dashboard</Link></li>
              <li><Link to="/login" className="hover:text-emerald-400 transition-colors">Admin Panel</Link></li>
              <li><Link to="/contact" className="hover:text-emerald-400 transition-colors">Help & Support</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Connect With Us</h4>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-700 transition-colors">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-700 transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-700 transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-700 transition-colors">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
            <div className="text-sm">
              <p className="flex items-center gap-2 mb-2">
                <i className="fas fa-phone text-emerald-400"></i> +92 332 2945501
              </p>
              <p className="flex items-center gap-2">
                <i className="fas fa-envelope text-emerald-400"></i> info@thereaders.edu.pk
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>© 2024 The Readers School Karachi. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
