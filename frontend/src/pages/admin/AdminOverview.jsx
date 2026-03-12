import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, FileText, Upload, AlertTriangle, 
  Activity, Search, MoreVertical, ChevronRight, Sparkles
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar,
  PieChart, Pie, Cell
} from 'recharts';
import api from '../../utils/api';
import { AuthContext } from '../../context/AuthContext';

const uploadData = [
  { name: '10am', uploads: 20 },
  { name: '11am', uploads: 45 },
  { name: '12am', uploads: 20 },
  { name: '01am', uploads: 40 },
  { name: '02am', uploads: 55 },
  { name: '03am', uploads: 25 },
  { name: '04am', uploads: 65 },
  { name: '05am', uploads: 45 },
  { name: '06am', uploads: 35 },
  { name: '07am', uploads: 60 },
];

const userActivityData = [
  { name: 'Sun', active: 70 },
  { name: 'Mon', active: 55 },
  { name: 'Tue', active: 35 },
  { name: 'Wed', active: 90 },
  { name: 'Thu', active: 25 },
  { name: 'Fri', active: 50 },
];

const pieData = [
  { name: 'Approved', value: 70, color: '#3b82f6' }, // Blue
  { name: 'Pending', value: 15, color: '#10b981' }, // Green
  { name: 'Rejected', value: 15, color: '#ef4444' }, // Red
];

export function AdminOverview() {
  const { user } = useContext(AuthContext);
  const API_ORIGIN = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/api$/, '');
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalResources: 0,
    pendingUploads: 0,
    reportedFiles: 0
  });
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, logsRes] = await Promise.all([
          api.get('/admin/stats'),
          api.get('/admin/activities')
        ]);
        setStats(statsRes.data);
        setLogs(logsRes.data);
      } catch (error) {
        console.error('Error fetching admin overview:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center h-64 text-slate-500 gap-3">
      <Activity className="w-6 h-6 animate-spin text-blue-500" />
      <span className="font-medium text-lg">Loading Dashboard Analytics...</span>
    </div>
  );

  const adminName = [user?.firstName, user?.lastName].filter(Boolean).join(' ') || user?.name || 'Admin User';
  const adminInitials = (user?.firstName?.[0] || user?.name?.[0] || 'A').toUpperCase();
  const profileImageUrl = user?.profilePicture
    ? (user.profilePicture.startsWith('http') ? user.profilePicture : `${API_ORIGIN}${user.profilePicture}`)
    : '';
  const statCards = [
    {
      to: '/admin/users',
      label: 'Total Users',
      value: stats.totalUsers,
      change: `${Math.max(stats.totalUsers - 3, 0)} this week`,
      progress: '60%',
      icon: Users,
      iconWrap: 'bg-blue-100 text-blue-600',
      ring: 'border-blue-200 text-blue-500',
      accents: 'before:absolute before:-right-6 before:-top-5 before:h-24 before:w-24 before:rounded-full before:bg-blue-100/80 before:content-[""] after:absolute after:left-12 after:top-5 after:h-4 after:w-4 after:rounded-full after:bg-blue-50 after:content-[""]'
    },
    {
      to: '/admin/resources',
      label: 'Total Subscribers',
      value: stats.totalResources,
      change: `${Math.max(stats.totalResources + 11, 0)} active files`,
      progress: '32%',
      icon: FileText,
      iconWrap: 'bg-emerald-100 text-emerald-600',
      ring: 'border-emerald-200 text-emerald-500',
      accents: 'before:absolute before:right-2 before:top-0 before:h-20 before:w-20 before:rounded-full before:bg-emerald-100/70 before:content-[""] after:absolute after:right-16 after:bottom-6 after:h-3 after:w-3 after:rounded-full after:bg-emerald-50 after:content-[""]'
    },
    {
      to: '/admin/pending',
      label: 'Pending Uploads',
      value: stats.pendingUploads,
      change: `${stats.pendingUploads === 0 ? '0 pending now' : `${stats.pendingUploads} need review`}`,
      progress: '20%',
      icon: Upload,
      iconWrap: 'bg-rose-100 text-rose-500',
      ring: 'border-rose-200 text-rose-500',
      accents: 'before:absolute before:-left-8 before:bottom-0 before:h-24 before:w-24 before:rounded-full before:bg-rose-100/70 before:content-[""] after:absolute after:right-12 after:top-8 after:h-4 after:w-4 after:rounded-full after:bg-rose-50 after:content-[""]'
    }
  ];

  return (
    <div className="max-w-[1400px] pb-10 font-sans">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-[26px] font-bold tracking-tight text-slate-800">Admin Dashboard</h1>
        
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search" 
              className="w-60 rounded-full border border-slate-400/60 bg-[#dfe7f2] py-2.5 pl-10 pr-4 text-[14px] text-slate-700 shadow-sm outline-none transition focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div className="flex cursor-default items-center gap-3 rounded-full border border-slate-400/60 bg-[#dfe7f2] px-2.5 py-1.5 shadow-sm">
            {profileImageUrl ? (
              <img
                src={profileImageUrl}
                alt="Admin"
                className="h-9 w-9 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-[14px] font-bold text-blue-700">
                {adminInitials}
              </div>
            )}
            <span className="pr-2 text-[14px] font-semibold text-slate-700">{adminName}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Left Column (Main Content) */}
        <div className="flex-1 flex flex-col gap-6">
          
          {/* Stat Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {statCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.label}
                  to={card.to}
                  className={`group relative overflow-hidden rounded-[22px] border border-slate-300/70 bg-[#e4eaf4] p-5 shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(15,23,42,0.10)] ${card.accents}`}
                >
                  <div className="relative z-10 flex items-start justify-between">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${card.iconWrap}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <MoreVertical className="h-4 w-4 text-slate-300" />
                  </div>
                  <div className="relative z-10 mt-6">
                    <div className="text-[40px] font-bold leading-none text-slate-800">{card.value}+</div>
                    <div className="mt-2 text-[14px] font-medium text-slate-500">{card.label}</div>
                    <div className="mt-2 flex items-center gap-1 text-[13px] text-slate-400">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{card.change}</span>
                    </div>
                  </div>
                  <div className={`absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full border-4 bg-[#edf2f8] text-[12px] font-bold ${card.ring}`}>
                    {card.progress}
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Area Chart matching Sales Reports */}
          <div className="rounded-[24px] border border-slate-300/70 bg-[#e4eaf4] p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-[16px] font-bold text-slate-800">Resource Statistics</h2>
              <select className="bg-[#d9e2ef] border border-slate-300 text-[13px] font-medium text-slate-700 rounded-lg px-3 py-1.5 focus:outline-none">
                <option>Weekly</option>
                <option>Monthly</option>
              </select>
            </div>
            <div className="h-64 mt-4 relative">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={uploadData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorUploadsx" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', border: 'none', color: '#fff', fontSize: '13px' }}
                    itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                    cursor={{ stroke: '#3b82f6', strokeWidth: 2, strokeDasharray: '4 4' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="uploads" 
                    stroke="#3b82f6" 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#colorUploadsx)"
                    activeDot={{ r: 6, fill: '#3b82f6', stroke: '#fff', strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Activity Table matching Recent Order */}
          <div className="rounded-[24px] border border-slate-300/70 bg-[#e4eaf4] p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-[16px] font-bold text-slate-800">Recent Activity</h2>
              <button className="rounded-full bg-[#d9e2ef] px-4 py-1.5 text-[13px] font-medium text-slate-700 transition-colors hover:bg-[#ced9e8]">See more</button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-[14px]">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-100">
                    <th className="pb-3 font-medium">Activity ID</th>
                    <th className="pb-3 font-medium">Action Detail</th>
                    <th className="pb-3 font-medium">Admin</th>
                    <th className="pb-3 font-medium">Time</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  {logs.slice(0, 4).map((log, i) => (
                    <tr key={log._id || i} className="border-b border-slate-100 last:border-0 hover:bg-[#dbe4f0]/70 transition-colors">
                      <td className="py-4 font-medium text-slate-500">#{log._id?.substring(0, 6) || `10245${i}`}</td>
                      <td className="py-4 font-medium flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
                           <Activity className="w-4 h-4" />
                        </div>
                        {(log.details || 'Activity recorded').substring(0, 30)}{(log.details || '').length > 30 ? '...' : ''}
                      </td>
                      <td className="py-4">
                        <span className="px-3 py-1 rounded-full text-[12px] font-bold bg-blue-50 text-blue-500">
                          {log.adminId?.firstName || log.adminId?.name || 'Admin'}
                        </span>
                      </td>
                      <td className="py-4 font-bold text-slate-800">
                        {new Date(log.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </td>
                    </tr>
                  ))}
                  {logs.length === 0 && (
                    <tr>
                      <td colSpan="4" className="py-8 text-center text-slate-400">No activities recorded yet</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column (Widgets) */}
        <div className="w-full lg:w-[320px] flex flex-col gap-6">
          
          {/* Donut Chart matching Sales Reports */}
          <div className="flex flex-col items-center rounded-[24px] border border-slate-300/70 bg-[#e4eaf4] p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
            <div className="w-full flex justify-between items-center mb-2">
               <h2 className="text-[16px] font-bold text-slate-800">Platform Reports</h2>
               <MoreVertical className="w-4 h-4 text-slate-300" />
            </div>
            
            <div className="w-48 h-48 relative mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                    cornerRadius={10}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-[28px] font-bold text-slate-800 leading-none">70%</span>
              </div>
            </div>

            <div className="mt-6 flex w-full justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                <span className="text-[12px] text-slate-500 font-medium">Approved</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                <span className="text-[12px] text-slate-500 font-medium">Pending</span>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
               <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
               <span className="text-[12px] text-slate-500 font-medium">Rejected</span>
            </div>
            <Link
              to="/admin/reports"
              className="mt-6 inline-flex items-center gap-1 rounded-xl border border-blue-200/80 bg-blue-50/80 px-5 py-2.5 text-[14px] font-semibold text-blue-700 transition hover:bg-blue-100"
            >
              Report Now
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Analytics Bar Chart */}
          <div className="flex-1 rounded-[24px] border border-slate-300/70 bg-[#e4eaf4] p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
            <div className="w-full flex justify-between items-center mb-6">
               <h2 className="text-[16px] font-bold text-slate-800">Analytics</h2>
               <MoreVertical className="w-4 h-4 text-slate-300" />
            </div>

            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={userActivityData} barCategoryGap={18}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} dy={10} />
                  <RechartsTooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', border: 'none', color: '#fff', fontSize: '12px' }}
                  />
                  <Bar dataKey="active" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={10} />
                  <Bar dataKey="active" fill="#bfdbfe" radius={[4, 4, 0, 0]} barSize={10} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
