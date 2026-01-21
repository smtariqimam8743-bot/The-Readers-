
import React, { useState } from 'react';
// Explicitly import useNavigate from react-router-dom for navigation logic
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../types';

const Login: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.STUDENT);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock routing
    if (role === UserRole.STUDENT) navigate('/portal/student');
    else if (role === UserRole.TEACHER) navigate('/portal/teacher');
    else if (role === UserRole.ADMIN) navigate('/portal/admin');
  };

  const roles = [
    { type: UserRole.STUDENT, icon: 'fa-user-graduate', label: 'Student' },
    { type: UserRole.TEACHER, icon: 'fa-chalkboard-teacher', label: 'Teacher' },
    { type: UserRole.ADMIN, icon: 'fa-user-shield', label: 'Admin' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-900 rounded-2xl text-white text-3xl mb-4 shadow-lg">
            <i className="fas fa-book-open"></i>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900">Welcome Back</h2>
          <p className="mt-2 text-slate-600">Please sign in to your portal account</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="flex bg-slate-50 border-b">
            {roles.map((r) => (
              <button
                key={r.type}
                onClick={() => setRole(r.type)}
                className={`flex-1 py-4 text-sm font-semibold flex flex-col items-center gap-1 transition-all ${
                  role === r.type 
                    ? 'bg-white text-emerald-900 border-b-2 border-emerald-900' 
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <i className={`fas ${r.icon} text-lg`}></i>
                {r.label}
              </button>
            ))}
          </div>

          <div className="p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <i className="fas fa-envelope"></i>
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-800 outline-none"
                    placeholder="you@readers.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <i className="fas fa-lock"></i>
                  </span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-800 outline-none"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input type="checkbox" className="h-4 w-4 text-emerald-900 focus:ring-emerald-800 border-slate-300 rounded" />
                  <label className="ml-2 block text-sm text-slate-600">Remember me</label>
                </div>
                <div className="text-sm">
                  <a href="#" className="font-medium text-emerald-900 hover:text-emerald-800">Forgot password?</a>
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-emerald-900 hover:bg-emerald-950 transition-all"
              >
                Sign In to {role.charAt(0) + role.slice(1).toLowerCase()} Portal
              </button>
            </form>
          </div>
        </div>
        
        <p className="mt-8 text-center text-sm text-slate-500">
          New student? <a href="#/admissions" className="font-semibold text-emerald-900 hover:underline">Apply for admission</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
