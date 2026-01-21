
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AdminPortal: React.FC = () => {
  const data = [
    { name: 'Jan', fees: 4000 },
    { name: 'Feb', fees: 3000 },
    { name: 'Mar', fees: 2000 },
    { name: 'Apr', fees: 2780 },
    { name: 'May', fees: 1890 },
  ];

  const pieData = [
    { name: 'Primary', value: 400 },
    { name: 'Secondary', value: 300 },
    { name: 'High School', value: 300 },
  ];

  const COLORS = ['#064e3b', '#059669', '#34d399'];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <div className="w-64 bg-emerald-950 p-6 space-y-8 flex flex-col">
        <h2 className="text-white font-extrabold text-2xl">Admin Center</h2>
        <div className="space-y-2 flex-1">
           {['Overview', 'User Management', 'Finance/Fees', 'Curriculum', 'Site Editor'].map(m => (
             <button key={m} className="w-full text-left text-emerald-100/60 px-4 py-3 hover:bg-emerald-900 rounded-xl transition-all text-sm font-medium">{m}</button>
           ))}
        </div>
        <button onClick={() => window.location.href = '#/login'} className="w-full bg-rose-600/10 text-rose-500 py-3 rounded-xl font-bold">Logout</button>
      </div>

      <div className="flex-1 p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-2xl font-bold text-slate-900">School Overview</h1>
          <div className="text-sm text-slate-500">Last updated: Today, 10:00 AM</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
           <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 h-80">
             <h3 className="font-bold mb-4 text-slate-800">Fee Collection Monthly</h3>
             <ResponsiveContainer width="100%" height="80%">
                <BarChart data={data}>
                  <XAxis dataKey="name" />
                  <Tooltip />
                  <Bar dataKey="fees" fill="#064e3b" radius={[4, 4, 0, 0]} />
                </BarChart>
             </ResponsiveContainer>
           </div>
           
           <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 h-80">
             <h3 className="font-bold mb-4 text-slate-800">Student Distribution</h3>
             <ResponsiveContainer width="100%" height="80%">
                <PieChart>
                  <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
             </ResponsiveContainer>
           </div>

           <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
             <h3 className="font-bold mb-4 text-slate-800">System Notifications</h3>
             <div className="space-y-4">
                <div className="p-4 bg-orange-50 border border-orange-100 rounded-2xl flex items-start gap-3">
                   <i className="fas fa-exclamation-triangle text-orange-500 mt-1"></i>
                   <p className="text-xs text-orange-800">Server backup scheduled for 12:00 PM UTC tonight.</p>
                </div>
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-start gap-3">
                   <i className="fas fa-info-circle text-emerald-700 mt-1"></i>
                   <p className="text-xs text-emerald-900">12 new admission inquiries received in the last 24h.</p>
                </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPortal;
