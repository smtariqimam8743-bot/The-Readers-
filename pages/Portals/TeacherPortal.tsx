
import React, { useState } from 'react';

const TeacherPortal: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className="hidden lg:flex w-64 flex-col bg-slate-900 sticky top-0 h-screen">
        <div className="p-6 border-b border-slate-800">
           <span className="text-white font-bold text-xl">Teacher Hub</span>
        </div>
        <nav className="flex-1 p-6 space-y-2">
          {['Dashboard', 'My Classes', 'Attendance', 'Gradebook', 'Notice Board'].map(item => (
            <button key={item} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-400 hover:bg-slate-800 hover:text-white transition-all">
               {item}
            </button>
          ))}
        </nav>
        <div className="p-6 border-t border-slate-800">
          <button onClick={() => window.location.href = '#/login'} className="w-full bg-slate-800 text-white py-3 rounded-xl text-sm font-bold hover:bg-slate-700">Logout</button>
        </div>
      </div>

      <div className="flex-1 p-8">
        <div className="mb-10">
           <h1 className="text-2xl font-bold text-slate-900">Good Morning, Prof. Miller</h1>
           <p className="text-slate-500">You have 3 classes today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
             <h3 className="text-lg font-bold mb-6">Class Performance (Math 101)</h3>
             <div className="space-y-4">
                {[
                  { name: 'Average Grade', val: '82%', trend: 'up' },
                  { name: 'Class Attendance', val: '94%', trend: 'stable' },
                  { name: 'Homework Completion', val: '78%', trend: 'down' }
                ].map((s, i) => (
                  <div key={i} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl">
                    <span className="text-slate-600 font-medium">{s.name}</span>
                    <span className="text-lg font-bold text-slate-900">{s.val}</span>
                  </div>
                ))}
             </div>
           </div>

           <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
             <h3 className="text-lg font-bold mb-6">Recent Activities</h3>
             <div className="space-y-6">
                <div className="flex gap-4">
                   <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2"></div>
                   <div>
                     <p className="text-sm font-bold">New Homework Posted</p>
                     <p className="text-xs text-slate-500">Physics Advanced Section • 2h ago</p>
                   </div>
                </div>
                <div className="flex gap-4">
                   <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2"></div>
                   <div>
                     <p className="text-sm font-bold">Marks Entered</p>
                     <p className="text-xs text-slate-500">Mid-term results for Chemistry • 5h ago</p>
                   </div>
                </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherPortal;
