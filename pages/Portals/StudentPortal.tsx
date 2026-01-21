
import React, { useState } from 'react';
import { STUDENT_HOMEWORK, ANNOUNCEMENTS, TIMETABLE, MOCK_USER } from '../../constants';

const StudentPortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'timetable' | 'homework' | 'results'>('dashboard');

  const renderTab = () => {
    switch(activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Attendance', val: '92%', icon: 'fa-user-check', color: 'emerald' },
                { label: 'Pending HW', val: '3', icon: 'fa-book', color: 'orange' },
                { label: 'Average Grade', val: 'A-', icon: 'fa-star', color: 'emerald' },
                { label: 'Announcements', val: '2 New', icon: 'fa-bell', color: 'rose' },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                  <div className={`w-12 h-12 bg-${stat.color}-100 text-${stat.color}-800 rounded-xl flex items-center justify-center text-xl`}>
                    <i className={`fas ${stat.icon}`}></i>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                    <p className="text-xl font-bold text-slate-900">{stat.val}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Announcements */}
              <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                  <h3 className="font-bold text-slate-900">Recent Announcements</h3>
                  <button className="text-sm text-emerald-800 font-semibold hover:underline">View All</button>
                </div>
                <div className="divide-y divide-slate-50">
                  {ANNOUNCEMENTS.map((a) => (
                    <div key={a.id} className="p-6 hover:bg-slate-50 transition-colors">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-900 rounded-full font-bold uppercase tracking-wide">{a.category}</span>
                        <span className="text-xs text-slate-400">{a.date}</span>
                      </div>
                      <h4 className="font-bold text-slate-800 mb-1">{a.title}</h4>
                      <p className="text-sm text-slate-600">{a.content}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Classes */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-50">
                  <h3 className="font-bold text-slate-900">Today's Schedule</h3>
                </div>
                <div className="p-6 space-y-6">
                  {TIMETABLE[0].slots.map((slot, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="text-xs text-slate-400 w-24 pt-1 shrink-0">{slot.time}</div>
                      <div className="flex-1">
                        <h4 className="text-sm font-bold text-slate-800">{slot.subject}</h4>
                        <p className="text-xs text-slate-500">{slot.teacher}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 'homework':
        return (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b flex justify-between items-center">
              <h3 className="font-bold text-slate-900">Pending Assignments</h3>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 bg-emerald-50 text-emerald-900 text-xs font-bold rounded-md">All</button>
                <button className="px-3 py-1.5 hover:bg-slate-50 text-slate-500 text-xs font-bold rounded-md">In Progress</button>
              </div>
            </div>
            <div className="divide-y divide-slate-100">
              {STUDENT_HOMEWORK.map((hw) => (
                <div key={hw.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-emerald-800">{hw.subject}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-xs text-slate-500">Due: {hw.dueDate}</span>
                    </div>
                    <h4 className="font-bold text-slate-900">{hw.title}</h4>
                    <p className="text-sm text-slate-600 mt-1">{hw.description}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                      hw.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-orange-100 text-orange-800'
                    }`}>
                      {hw.status}
                    </span>
                    <button className="px-4 py-2 bg-emerald-900 text-white text-xs font-bold rounded-lg hover:bg-emerald-950">Submit</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'timetable':
        return (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 overflow-x-auto">
             <table className="min-w-full divide-y divide-slate-200">
               <thead>
                 <tr>
                   <th className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Time</th>
                   {TIMETABLE.map(t => <th key={t.day} className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">{t.day}</th>)}
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 {['08:00 - 09:00', '09:00 - 10:00', '10:00 - 11:00'].map(time => (
                   <tr key={time}>
                     <td className="px-4 py-4 whitespace-nowrap text-sm text-slate-500 font-medium">{time}</td>
                     {TIMETABLE.map(day => {
                        const slot = day.slots.find(s => s.time === time);
                        return (
                          <td key={day.day} className="px-4 py-4">
                            {slot ? (
                              <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                                <p className="text-xs font-bold text-emerald-900">{slot.subject}</p>
                                <p className="text-[10px] text-emerald-700">{slot.teacher}</p>
                              </div>
                            ) : '-'}
                          </td>
                        )
                     })}
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
        );
      default:
        return <div>Tab under construction</div>;
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar */}
      <div className="hidden lg:flex w-64 flex-col bg-white border-r border-slate-100 sticky top-0 h-screen">
        <div className="p-6 border-b border-slate-50">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-900 p-1.5 rounded-lg">
              <i className="fas fa-book-open text-white"></i>
            </div>
            <span className="font-bold text-slate-800">The Readers</span>
          </div>
        </div>
        
        <nav className="flex-1 p-6 space-y-2">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: 'fa-th-large' },
            { id: 'timetable', label: 'My Timetable', icon: 'fa-calendar-alt' },
            { id: 'homework', label: 'Assignments', icon: 'fa-edit' },
            { id: 'results', label: 'Exam Results', icon: 'fa-chart-bar' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                activeTab === item.id ? 'bg-emerald-900 text-white shadow-lg shadow-emerald-200' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <i className={`fas ${item.icon}`}></i>
              {item.label}
            </button>
          ))}
        </nav>
        
        <div className="p-6 border-t border-slate-50">
          <div className="flex items-center gap-3">
            <img src={MOCK_USER.avatar} alt="Avatar" className="w-10 h-10 rounded-full border-2 border-emerald-100" />
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-slate-800 truncate">{MOCK_USER.name}</p>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-tighter">Student ID: 1024</p>
            </div>
          </div>
          <button onClick={() => window.location.href = '#/login'} className="w-full mt-6 flex items-center justify-center gap-2 py-2 text-xs font-bold text-rose-600 bg-rose-50 rounded-lg hover:bg-rose-100 transition-colors">
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-slate-100 px-8 py-6 sticky top-0 z-10">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-800 capitalize">{activeTab}</h2>
            <div className="flex items-center gap-4">
              <button className="w-10 h-10 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center relative">
                <i className="fas fa-bell"></i>
                <span className="absolute top-0 right-0 w-3 h-3 bg-rose-500 border-2 border-white rounded-full"></span>
              </button>
            </div>
          </div>
        </header>
        
        <main className="p-8 max-w-7xl mx-auto">
           {renderTab()}
        </main>
      </div>
    </div>
  );
};

export default StudentPortal;
