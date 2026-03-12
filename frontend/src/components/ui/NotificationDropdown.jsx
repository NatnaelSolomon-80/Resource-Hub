import { useState, useEffect, useContext } from 'react';
import { Bell, Check, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import api from '../../utils/api';
import { motion, AnimatePresence } from 'framer-motion';

export function NotificationDropdown() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const fetchNotifications = async () => {
    try {
      const { data } = await api.get('/notifications');
      setNotifications(data);
    } catch (err) {
      console.error('Failed to fetch notifications', err);
    }
  };

  useEffect(() => {
    if (user) {
      fetchNotifications();
      const interval = setInterval(fetchNotifications, 10000); // Check every 10s
      return () => clearInterval(interval);
    }
  }, [user]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      fetchNotifications();
    } catch(err) { console.error(err); }
  };

  const handleAcceptInvite = async (groupId, notifId) => {
    try {
      await api.post(`/groups/${groupId}/accept`);
      await handleRead(notifId);
      navigate(`/groups/${groupId}`);
      setShowDropdown(false);
    } catch(err) { console.error(err); }
  };

  const handleRejectInvite = async (groupId, notifId) => {
    try {
      await api.post(`/groups/${groupId}/reject`);
      await handleRead(notifId);
    } catch(err) { console.error(err); }
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setShowDropdown(!showDropdown)} 
        className="relative p-2 text-slate-500 hover:text-blue-600 transition-colors rounded-full hover:bg-slate-100"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 flex h-3 w-3 items-center justify-center rounded-full bg-red-500 ring-2 ring-white text-[8px] font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {showDropdown && (
          <motion.div 
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 shadow-2xl rounded-xl z-50 overflow-hidden"
          >
            <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-bold text-slate-900">Notifications</h3>
              <span className="text-xs bg-slate-200 text-slate-600 py-1 px-2 rounded-full font-medium">{unreadCount} New</span>
            </div>
            
            <div className="max-h-80 overflow-y-auto custom-scrollbar">
              {notifications.length === 0 ? (
                <div className="p-6 text-center text-slate-500 text-sm">No new notifications</div>
              ) : (
                notifications.map(notif => (
                  <div key={notif._id} className={`p-4 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors ${!notif.read ? 'bg-blue-50/30' : ''}`}>
                    <p className="text-sm text-slate-800 mb-2">{notif.message}</p>
                    
                    {notif.type === 'group_invite' && !notif.read && (
                       <div className="flex gap-2 mt-2">
                          <button onClick={() => handleAcceptInvite(notif.group?._id, notif._id)} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-1.5 rounded-md flex items-center justify-center gap-1 transition-colors">
                            <Check className="w-3 h-3"/> Accept
                          </button>
                          <button onClick={() => handleRejectInvite(notif.group?._id, notif._id)} className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold py-1.5 rounded-md flex items-center justify-center gap-1 transition-colors">
                            <X className="w-3 h-3"/> Decline
                          </button>
                       </div>
                    )}
                    
                    {/* Catch all to read */}
                    {notif.type !== 'group_invite' && !notif.read && (
                      <button onClick={() => handleRead(notif._id)} className="text-xs text-blue-600 hover:underline font-medium">Mark as read</button>
                    )}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}