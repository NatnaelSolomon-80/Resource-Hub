import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, BookOpen, LogOut } from 'lucide-react';
import { Button } from './ui/Button';
import { Container } from './ui/Container';
import { AuthContext } from '../context/AuthContext';
import { NotificationDropdown } from './ui/NotificationDropdown';
import api from '../utils/api';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    if (user && user.role === 'admin') {
      const fetchAdminStats = async () => {
        try {
          const { data } = await api.get('/resources/admin/stats');
          // Just track total items needing attention (pending + reported)
          setPendingCount((data.pendingCount || 0) + (data.reportedCount || 0));
        } catch (err) {
          console.error("Failed to fetch admin stats", err);
        }
      };
      fetchAdminStats();
      
      // Optional: interval to keep counting updated every minute
      const intervalId = setInterval(fetchAdminStats, 60000);
      return () => clearInterval(intervalId);
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Browse Resources', href: '/browse' },
    { name: 'Universities', href: '/universities' },
    { name: 'Forum', href: '/forum' },
    { name: 'Groups', href: '/groups' },
    { name: 'Upload', href: '/dashboard/upload' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-[linear-gradient(145deg,rgba(237,242,250,0.94),rgba(230,237,248,0.90))] backdrop-blur-xl">   
      <Container>
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex min-w-0 items-center gap-2">
            <BookOpen className="h-6 w-6 text-blue-600" />
            <span className="truncate font-bold text-base tracking-tight text-slate-900 sm:text-lg lg:text-xl">  
              Student Resource Hub
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <div className="flex gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name} 
                  to={link.href}
                  className="rounded-lg px-2 py-1 text-sm font-medium text-slate-700 transition-colors hover:bg-white/70 hover:text-blue-600"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-3 border-l pl-6 border-slate-200">
              {user ? (
                <>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="text-sm font-bold text-red-600 hover:text-red-700 mr-2 bg-red-50 px-3 py-1 rounded-full border border-red-100 flex items-center gap-2">
                      Admin Panel
                      {pendingCount > 0 && location.pathname !== '/admin' && (
                        <span className="bg-red-600 text-white text-[10px] rounded-full h-5 w-5 flex items-center justify-center font-bold">
                          {pendingCount > 99 ? '99+' : pendingCount}
                        </span>
                      )}
                    </Link>
                  )}
                  <NotificationDropdown />
                  <Link to="/dashboard" className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-blue-600 mx-2">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold border border-blue-200 shadow-sm">
                      {user.firstName?.charAt(0) || 'U'}
                    </div>
                    <span>{user.firstName}</span>
                  </Link>
                  <button onClick={handleLogout} className="text-slate-500 hover:text-red-600 transition-colors p-2 hover:bg-red-50 rounded-full">
                    <LogOut className="w-5 h-5"/>
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
                    Login
                  </Link>
                  <Link to="/register">
                    <Button variant="primary" size="sm">Register</Button>
                  </Link>
                </>
              )}
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 -mr-2 text-slate-600 hover:text-slate-900" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />} 
          </button>
        </div>
      </Container>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-200/80 bg-[linear-gradient(180deg,rgba(237,242,250,0.96),rgba(230,237,248,0.94))] backdrop-blur-xl">
          <Container className="py-4 space-y-4">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-base font-medium text-slate-600 hover:text-blue-600 block"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
              {user ? (
                <>
                   {user.role === 'admin' && (
                    <Link to="/admin" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-2 w-full p-2 text-red-700 bg-red-50 rounded-lg font-bold relative">
                      Admin Panel
                      {pendingCount > 0 && location.pathname !== '/admin' && (
                        <span className="bg-red-600 text-white text-[10px] rounded-full h-5 w-5 flex items-center justify-center font-bold ml-1">
                          {pendingCount > 99 ? '99+' : pendingCount}
                        </span>
                      )}
                    </Link>
                  )}
                   <Link to="/dashboard" onClick={() => setIsOpen(false)} className="flex items-center gap-3 w-full p-2 bg-slate-50 rounded-lg">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                      {user.firstName?.charAt(0) || 'U'}
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">{user.firstName} {user.lastName}</div>
                      <div className="text-sm text-slate-500">Go to Dashboard</div>
                    </div>
                  </Link>
                  <button onClick={handleLogout} className="flex items-center justify-center gap-2 w-full p-2 text-red-600 border border-red-100 bg-red-50 rounded-lg mt-2">
                    <LogOut className="w-5 h-5" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full justify-center">Login</Button>     
                  </Link>
                  <Link to="/register" onClick={() => setIsOpen(false)}>
                    <Button variant="primary" className="w-full justify-center">Register</Button>  
                  </Link>
                </>
              )}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}