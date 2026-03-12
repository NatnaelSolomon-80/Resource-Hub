import { useState, useEffect } from 'react';
import { Button } from '../../components/ui/Button';
import { Eye, Trash2, Search, Filter } from 'lucide-react';
import api from '../../utils/api';

export function AdminResources() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  
  // Quick hack categories
  const categories = [
    'Engineering & Technology',
    'Medicine & Health',
    'Computer Science & IT',
    'Business & Economics',
    'Natural Sciences',
    'Social Sciences',
    'Mathematics',
    'Literature & Arts',
    'Other'
  ];

  const fetchResources = async () => {
    try {
      // By default getting approved ones here, or we can fetch all and filter locally
      const res = await api.get('/resources/admin/all?status=approved');
      setResources(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this resource permanently?')) return;
    try {
      await api.delete(`/resources/${id}`);
      setResources(resources.filter(r => r._id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete resource');
    }
  };

  const filteredResources = resources.filter((r) => {
    const matchesSearch = r.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (r.uploader?.name || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory ? r.category === filterCategory : true;
    return matchesSearch && matchesCategory;
  });

  if (loading) return <div>Loading resources...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Resource Database</h1>
          <p className="text-slate-500 mt-1">Manage all active learning materials.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative col-span-2">
          <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by title or uploader..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-slate-400/60 bg-[#dfe7f2] py-2 pl-10 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="w-full appearance-none rounded-lg border border-slate-400/60 bg-[#dfe7f2] py-2 pl-10 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-[#e4eaf4] rounded-xl shadow-sm border border-slate-300/70 overflow-hidden backdrop-blur-[2px]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-[#d9e2ef] border-b border-slate-300/80">
                <th className="p-4 font-semibold text-slate-700">Resource</th>
                <th className="p-4 font-semibold text-slate-700">Category</th>
                <th className="p-4 font-semibold text-slate-700">Stats</th>
                <th className="p-4 text-right font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredResources.map((resource) => (
                <tr key={resource._id} className="hover:bg-[#dbe4f0]/70 transition-colors">
                  <td className="p-4">
                    <p className="font-semibold text-slate-900 line-clamp-1">{resource.title}</p>
                    <p className="text-sm text-slate-500">By {resource.uploader?.name}</p>
                  </td>
                  <td className="p-4 text-sm text-slate-600">
                    {resource.category}
                  </td>
                  <td className="p-4 text-sm text-slate-500">
                    {resource.downloads} Downloads
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2 text-sm">
                      <a
                        href={`http://localhost:5000${resource.fileUrl}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 border border-slate-200 rounded-md text-slate-600 hover:bg-slate-50"
                      >
                        <Eye className="w-4 h-4" /> View
                      </a>
                      <Button
                        size="sm"
                        className="bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700"
                        onClick={() => handleDelete(resource._id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredResources.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-8 text-center text-slate-500">
                    No resources match your search filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
