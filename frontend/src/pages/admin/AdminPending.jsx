import { useState, useEffect } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Check, X, Eye } from 'lucide-react';
import api from '../../utils/api';

export function AdminPending() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPending = async () => {
    try {
      const res = await api.get('/resources/admin/all?status=pending');
      setResources(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await api.put(`/resources/admin/${id}/status`, { status });
      setResources(resources.filter(r => r._id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to update status');
    }
  };

  if (loading) return <div>Loading pending resources...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Pending Uploads</h1>
        <p className="text-slate-500 mt-1">Review and approve or reject user submissions.</p>
      </div>

      <div className="bg-[#e4eaf4] rounded-xl shadow-sm border border-slate-300/70 overflow-hidden backdrop-blur-[2px]">
        {resources.length === 0 ? (
          <div className="p-8 text-center text-slate-500">No pending uploads at the moment.</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#d9e2ef] border-b border-slate-300/80 text-sm md:text-base">
                <th className="p-4 font-semibold text-slate-700">Title & Uploader</th>
                <th className="p-4 font-semibold text-slate-700">Category</th>
                <th className="p-4 text-center font-semibold text-slate-700">File</th>
                <th className="p-4 text-right font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {resources.map((resource) => (
                <tr key={resource._id} className="hover:bg-[#dbe4f0]/70 transition-colors">
                  <td className="p-4">
                    <p className="font-semibold text-slate-900">{resource.title}</p>
                    <p className="text-sm text-slate-500">By {resource.uploader?.name}</p>
                  </td>
                  <td className="p-4">
                    <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                      {resource.category}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <a
                      href={`http://localhost:5000${resource.fileUrl}`}
                      target="_blank"
                      rel="norenoopener noreferrer"
                      className="text-blue-500 hover:underline flex items-center justify-center gap-1 text-sm"
                    >
                      <Eye className="w-4 h-4" /> View
                    </a>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-emerald-600 border-emerald-200 hover:bg-emerald-50"
                        onClick={() => handleStatusChange(resource._id, 'approved')}
                      >
                        <Check className="w-4 h-4 mr-1" /> Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-red-600 border-red-200 hover:bg-red-50"
                        onClick={() => handleStatusChange(resource._id, 'rejected')}
                      >
                        <X className="w-4 h-4 mr-1" /> Reject
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
