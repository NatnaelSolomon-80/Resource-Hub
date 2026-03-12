import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  CloudUpload,
  AlertCircle,
  Users,
  Folder,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  UserRound
} from 'lucide-react';
import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../utils/api';

export function AdminSidebar({ collapsed = false, onToggle }) {
  const { logout, user } = useContext(AuthContext);
  const API_ORIGIN = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/api$/, '');
  const [badges, setBadges] = useState({ pending: 0, reports: 0 });

  useEffect(() => {
    const fetchBadges = async () => {
      try {
        const { data } = await api.get('/admin/stats');
        setBadges({
          pending: data?.pendingUploads || 0,
          reports: data?.reportedFiles || 0,
        });
      } catch {
        setBadges({ pending: 0, reports: 0 });
      }
    };
    fetchBadges();
  }, []);

  const sections = [
    {
      title: 'MAIN',
      links: [
        { to: '/admin', icon: LayoutDashboard, label: 'Overview', exact: true },
        { to: '/admin/pending', icon: CloudUpload, label: 'Pending Uploads', badge: badges.pending, badgeTone: 'amber' },
      ],
    },
    {
      title: 'MANAGEMENT',
      links: [
        { to: '/admin/users', icon: Users, label: 'Users' },
        { to: '/admin/resources', icon: Folder, label: 'Resources' },
      ],
    },
    {
      title: 'SYSTEM',
      links: [
        { to: '/admin/profile', icon: UserRound, label: 'Profile' },
        { to: '/admin/reports', icon: AlertCircle, label: 'Reports', badge: badges.reports, badgeTone: 'red' },
      ],
    },
  ];

  const adminName = [user?.firstName, user?.lastName].filter(Boolean).join(' ') || user?.name || 'Admin User';
  const profileImageUrl = user?.profilePicture
    ? (user.profilePicture.startsWith('http') ? user.profilePicture : `${API_ORIGIN}${user.profilePicture}`)
    : '';

  return (
    <aside className={`relative h-screen shrink-0 overflow-hidden text-slate-200 transition-all duration-300 ${collapsed ? 'w-[96px]' : 'w-[296px]'}`}>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#07090d_0%,#0d1016_45%,#0a0d12_100%)]" />
      <div className="absolute -top-14 -left-14 h-44 w-44 rounded-full bg-white/5 blur-2xl" />
      <div className="absolute bottom-24 left-8 h-40 w-40 rounded-full bg-slate-200/5 blur-3xl" />
      <div className="absolute inset-x-5 bottom-24 h-44 bg-[radial-gradient(circle,_rgba(148,163,184,0.18)_1px,_transparent_1px)] bg-[length:11px_11px] opacity-20" />

      <div className="relative flex h-full flex-col border-r border-white/10">
        <div className={`border-b border-white/10 ${collapsed ? 'px-0 py-4' : 'px-5 py-5'}`}>
          {collapsed ? (
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 shadow-lg shadow-black/40">
                <LayoutDashboard className="h-5 w-5 text-slate-100" />
              </div>
              <button
                onClick={onToggle}
                className="rounded-lg bg-white/10 p-2 text-slate-100 transition hover:bg-white/20"
                aria-label="Expand sidebar"
              >
                <PanelLeftOpen className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 shadow-lg shadow-black/40">
                  <LayoutDashboard className="h-5 w-5 text-slate-100" />
                </div>
                <h2 className="text-[18px] font-semibold tracking-wide text-white">
                  Resource <span className="text-slate-300">Hub</span>
                </h2>
              </div>
              <button
                onClick={onToggle}
                className="rounded-lg bg-white/10 p-2 text-slate-100 transition hover:bg-white/20"
                aria-label="Collapse sidebar"
              >
                <PanelLeftClose className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <nav className="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 py-5 pr-3 [scrollbar-width:thin] [scrollbar-color:rgba(148,163,184,0.35)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-400/35 hover:[&::-webkit-scrollbar-thumb]:bg-slate-300/45">
          {sections.map((section) => (
            <div key={section.title}>
              {!collapsed && <p className="mb-2 px-2 text-[11px] font-semibold tracking-[0.2em] text-slate-400">{section.title}</p>}
              <div className="space-y-1.5">
                {section.links.map((link) => {
                  const Icon = link.icon;
                  return (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.exact}
                      className={({ isActive }) =>
                        `group relative flex items-center ${collapsed ? 'justify-center' : 'justify-between'} rounded-[10px] px-4 py-[14px] transition-all duration-200 ${
                          isActive ? 'bg-white/8 text-white' : 'text-slate-200/90 hover:bg-white/6 hover:text-white'
                        }`
                      }
                      title={collapsed ? link.label : undefined}
                    >
                      {({ isActive }) => (
                        <>
                          <span className={`absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-r ${isActive ? 'bg-slate-100' : 'bg-transparent'}`} />
                          <div className={`flex min-w-0 items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
                            <Icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'}`} />
                            {!collapsed && <span className="truncate text-[15px] font-medium">{link.label}</span>}
                          </div>
                          {!collapsed && !!link.badge && (
                            <span className={`ml-2 rounded-full px-2 py-0.5 text-[11px] font-semibold ${link.badgeTone === 'red' ? 'bg-red-500/20 text-red-200' : 'bg-amber-400/20 text-amber-100'}`}>
                              {link.badge}
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
          <div className="mt-4 border-t border-white/10 pt-4">
            {collapsed ? (
              <div className="flex flex-col items-center gap-2">
                {profileImageUrl ? (
                  <img
                    src={profileImageUrl}
                    alt="Admin profile"
                    className="h-10 w-10 rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-slate-100">
                    <UserRound className="h-5 w-5" />
                  </div>
                )}
                <NavLink
                  to="/admin/profile"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-slate-100 transition hover:bg-white/20"
                  title="Edit Profile"
                >
                  <UserRound className="h-4 w-4" />
                </NavLink>
                <button
                  onClick={logout}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-slate-100 transition hover:bg-white/20"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="rounded-2xl bg-white/10 p-3">
                <div className="flex items-center gap-3">
                  {profileImageUrl ? (
                    <img
                      src={profileImageUrl}
                      alt="Admin profile"
                      className="h-10 w-10 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-slate-100">
                      <UserRound className="h-5 w-5" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-semibold text-white">{adminName}</p>
                    <p className="text-[12px] text-slate-300">Admin</p>
                  </div>
                </div>
                <NavLink
                  to="/admin/profile"
                  className="mt-3 flex w-full items-center justify-center rounded-xl bg-white/10 px-3 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-white/20"
                >
                  Edit Profile
                </NavLink>
                <button
                  onClick={logout}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-white/20"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </aside>
  );
}
