import { useState, useEffect } from 'react';
import { Button } from '../../components/ui/Button';
import { UserX, UserCheck, Shield, User } from 'lucide-react';
import api from '../../utils/api';

export function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get('/admin/users');
        setUsers(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleToggleBan = async (id) => {
    try {
      const res = await api.put(`/admin/users/${id}/ban`);
      setUsers(users.map(u => u._id === id ? { ...u, isBannedUploads: res.data.isBannedUploads } : u));
    } catch (err) {
      console.error(err);
      alert('Failed to ban/unban user');
    }
  };

  const handleToggleRole = async (id, currentRole) => {
    const newRole = currentRole === 'admin' ? 'user' : 'admin';
    if (!window.confirm(`Change this user to ${newRole}?`)) return;
    try {
      await api.put(`/admin/users/${id}/role`, { role: newRole });
      setUsers(users.map(u => u._id === id ? { ...u, role: newRole } : u));
    } catch (err) {
      console.error(err);
      alert('Failed to update role');
    }
  };

  const filteredUsers = users.filter((u) => {
    const fullName = `${u.firstName || ''} ${u.lastName || ''}`.toLowerCase();
    return fullName.includes(searchTerm.toLowerCase()) || 
           (u.email && u.email.toLowerCase().includes(searchTerm.toLowerCase()));
  });

  if (loading) return <div>Loading users...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">User Management</h1>
          <p className="text-slate-500 mt-1">View and manage all registered accounts.</p>
        </div>
        <input
          type="text"
          placeholder="Search users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-lg border border-slate-400/60 bg-[#dfe7f2] px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 md:w-64"
        />
      </div>

      <div className="bg-[#e4eaf4] rounded-xl shadow-sm border border-slate-300/70 overflow-hidden backdrop-blur-[2px]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-[#d9e2ef] border-b border-slate-300/80">
                <th className="p-4 font-semibold text-slate-700">Account</th>
                <th className="p-4 font-semibold text-slate-700">Role</th>
                <th className="p-4 font-semibold text-slate-700">Upload Status</th>
                <th className="p-4 font-semibold text-slate-700">Joined</th>
                <th className="p-4 text-right font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((user) => (
                <tr key={user._id} className="hover:bg-[#dbe4f0]/70 transition-colors">
                  <td className="p-4">
                    <p className="font-semibold text-slate-900">{user.firstName} {user.lastName}</p>
                    <p className="text-sm text-slate-500">{user.email}</p>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-700'}`}>
                      {user.role === 'admin' ? <Shield className="w-3 h-3" /> : <User className="w-3 h-3" />}
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${user.isBannedUploads ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                      {user.isBannedUploads ? 'Banned' : 'Allowed'}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-slate-500">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-slate-600 border-slate-200"
                        onClick={() => handleToggleRole(user._id, user.role)}
                      >
                        Swap Role
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className={user.isBannedUploads ? "text-emerald-600 border-emerald-200" : "text-red-600 border-red-200"}
                        onClick={() => handleToggleBan(user._id)}
                      >
                        {user.isBannedUploads ? (
                          <><UserCheck className="w-4 h-4 mr-1" /> Unban</>
                        ) : (
                          <><UserX className="w-4 h-4 mr-1" /> Ban</>
                        )}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
