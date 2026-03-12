import { useState, useEffect } from 'react';
import { Button } from '../../components/ui/Button';
import { ShieldAlert, Trash2, CheckCircle } from 'lucide-react';
import api from '../../utils/api';

export function AdminReports() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReported = async () => {
    try {
      const res = await api.get('/resources/admin/all?status=reported');
      setResources(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReported();
  }, []);

  const handleDismissReports = async (id) => {
    try {
      // For now, setting status to 'approved' clears its danger implicitly, or clear reports array?
      // Since it's a simplification, we'll mark it as approved and it will leave the reported filter.
      await api.put(`/resources/admin/${id}/status`, { status: 'approved' });
      setResources(resources.filter(r => r._id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to dismiss reports');
    }
  };

  const handleDeleteResource = async (id) => {
    if (!window.confirm('Are you sure you want to completely delete this resource?')) return;
    try {
      await api.delete(`/resources/${id}`);
      setResources(resources.filter(r => r._id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete resource');
    }
  };

  if (loading) return <div>Loading reported files...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
          Reported Files <ShieldAlert className="w-6 h-6 text-red-500" />
        </h1>
        <p className="text-slate-500 mt-1">Review flagged content and take necessary action.</p>
      </div>

      <div className="bg-[#e4eaf4] rounded-xl shadow-sm border border-slate-300/70 overflow-hidden backdrop-blur-[2px]">
        {resources.length === 0 ? (
          <div className="p-8 text-center text-slate-500">No resources currently reported.</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#d9e2ef] border-b border-slate-300/80">
                <th className="p-4 font-semibold text-slate-700">Flagged Resource</th>
                <th className="p-4 font-semibold text-slate-700">Report Details</th>
                <th className="p-4 text-right font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {resources.map((resource) => (
                <tr key={resource._id} className="hover:bg-[#dbe4f0]/70 transition-colors">
                  <td className="p-4">
                    <p className="font-semibold text-slate-900">{resource.title}</p>
                    <p className="text-sm text-slate-500">By {resource.uploader?.name}</p>
                    <a
                      href={`http://localhost:5000${resource.fileUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-500 hover:underline text-xs mt-1 inline-block"
                    >
                      View File
                    </a>
                  </td>
                  <td className="p-4">
                    <div className="text-sm bg-red-50 text-red-800 p-2 rounded max-h-24 overflow-y-auto w-64">
                      {resource.reports?.length} Reports. 
                      {resource.reports?.map((r, i) => (
                        <div key={i} className="mt-1 pb-1 border-b border-red-100/50 last:border-0">- {r.reason}</div>
                      ))}
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2 text-sm">
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-emerald-600 border-emerald-200"
                        onClick={() => handleDismissReports(resource._id)}
                      >
                        <CheckCircle className="w-4 h-4 mr-1" /> Dismiss
                      </Button>
                      <Button
                        size="sm"
                        className="bg-red-600 hover:bg-red-700 text-white"
                        onClick={() => handleDeleteResource(resource._id)}
                      >
                        <Trash2 className="w-4 h-4 mr-1" /> Delete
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
