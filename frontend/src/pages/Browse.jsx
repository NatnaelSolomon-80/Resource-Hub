import { useState, useEffect, useContext } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Filter, BookOpen, Download, Clock, User, Building2, Flag, AlertTriangle } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';

export function Browse() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const initialSearch = searchParams.get('search') || '';
  const initialType = searchParams.get('type') || '';

  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filter states
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedUni, setSelectedUni] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState(initialType);

  const universities = [
    { value: 'aau', label: 'Addis Ababa University' },
    { value: 'astu', label: 'Adama Science & Tech University' },
    { value: 'hu', label: 'Hawassa University' },
    { value: 'bdu', label: 'Bahir Dar University' },
    { value: 'mu', label: 'Mekelle University' },
    { value: 'ju', label: 'Jimma University' },
    { value: 'other', label: 'Other/General' }
  ];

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

  const resourceTypes = [
    'Lecture Notes',
    'Past Exams',
    'Assignments',
    'Study Guides',
    'Projects',
    'Other'
  ];

  const fetchResources = async () => {
    try {
      setLoading(true);
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (selectedUni) params.university = selectedUni;
      if (selectedCategory) params.category = selectedCategory;
      if (selectedType) params.type = selectedType;

      const res = await api.get('/resources', { params });
      setResources(res.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch resources. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  

  useEffect(() => {
    // Adding a debounce for search helps prevent too many API calls
    const delayDebounceFn = setTimeout(() => {
      fetchResources();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, selectedUni, selectedCategory, selectedType]);

  const handleReport = async (resourceId) => {
    if (!user) {
      alert('Please sign in to report resources.');
      navigate('/login');
      return;
    }
    const reason = window.prompt("Why are you reporting this resource?");
    if (!reason) return;

    try {
      await api.post(`/resources/${resourceId}/report`, { reason });
      alert("Resource reported successfully. Thank you for your feedback.");
    } catch (err) {
      console.error('Report error:', err);
      alert(err.response?.data?.message || 'Failed to report resource. You may have already reported it.');
    }
  };

  const handleDownload = async (resource) => {
    if (!user) {
      alert('Please sign in to download resources.');
      navigate('/login');
      return;
    }
    try {
      const response = await api.get(`/resources/download/${resource._id}`, {
        responseType: 'blob', // Important: tell axios to expect binary data
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      
      const fileName = `${resource.title.replace(/\s+/g, '_')}_${resource._id}.pdf`; 
      link.setAttribute('download', fileName);
      
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      // Opt: Manually increment local state if you want immediate feedback
      setResources(resources.map(r => r._id === resource._id ? { ...r, downloads: r.downloads + 1 } : r));
    } catch (err) {
      console.error('Download error:', err);
      alert('Failed to download the file. Please try again.');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getUniLabel = (value) => {
    const uni = universities.find(u => u.value === value);
    return uni ? uni.label : value;
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-12 pb-24">
      <Container>
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Browse Resources</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Discover thousands of study materials, past exams, and notes shared by students across Ethiopian universities.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-1 relative">
              <Input
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={Search}
                className="w-full"
              />
            </div>
            <div className="md:col-span-1">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full h-[42px] px-3 rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border bg-white text-sm text-slate-700"
              >
                <option value="">All Types</option>
                {resourceTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-1">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full h-[42px] px-3 rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border bg-white text-sm text-slate-700"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-1">
              <select
                value={selectedUni}
                onChange={(e) => setSelectedUni(e.target.value)}
                className="w-full h-[42px] px-3 rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border bg-white text-sm text-slate-700"
              >
                <option value="">All Universities</option>
                {universities.map((uni) => (
                  <option key={uni.value} value={uni.value}>{uni.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-50 text-red-600 rounded-lg text-center mb-8">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : resources.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-slate-200">
            <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">No resources found</h3>
            <p className="text-slate-500">Try adjusting your search or filters to find what you're looking for.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource) => (
              <Card key={resource._id} className="flex flex-col h-full hover:shadow-md transition-shadow">
                <div className="p-6 flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex flex-wrap gap-2">
                      <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
                        {resource.category}
                      </span>
                      {resource.type && (
                        <span className="inline-block px-3 py-1 bg-purple-50 text-purple-700 text-xs font-medium rounded-full">
                          {resource.type}
                        </span>
                      )}
                    </div>
                    <span className="flex items-center text-xs text-slate-500 whitespace-nowrap ml-2">
                      <Clock className="w-3 h-3 mr-1" />
                      {formatDate(resource.createdAt)}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">
                    {resource.title}
                  </h3>
                  
                  <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                    {resource.description}
                  </p>

                  <div className="space-y-2 mt-auto">
                    <div className="flex items-center text-sm text-slate-500">
                      <User className="w-4 h-4 mr-2 text-slate-400" />
                      Uploaded by: <span className="font-medium text-slate-700 ml-1">{resource.uploadedBy?.firstName} {resource.uploadedBy?.lastName}</span>
                      {resource.uploadedBy?.warningBadge && (
                        <span className="ml-2 flex items-center text-xs font-semibold text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded-sm" title="This user has received multiple reports">
                          <AlertTriangle className="w-3 h-3 mr-0.5" />
                          Warned
                        </span>
                      )}
                    </div>
                    <div className="flex items-center text-sm text-slate-500">
                      <Building2 className="w-4 h-4 mr-2 text-slate-400" />
                      {getUniLabel(resource.university)}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center text-sm text-slate-500">
                      <Download className="w-4 h-4 mr-1.5" />
                      {resource.downloads} downloads
                    </div>
                    {user && user._id !== resource.uploadedBy?._id && (
                      <button 
                        onClick={() => handleReport(resource._id)}
                        className="text-slate-400 hover:text-red-500 transition-colors flex items-center text-xs"
                        title="Report this resource"
                      >
                        <Flag className="w-3.5 h-3.5 mr-1" />
                        Report
                      </button>
                    )}
                  </div>
                  <Button 
                    variant="primary" 
                    size="sm" 
                    className="flex items-center gap-2"
                    onClick={() => handleDownload(resource)}
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}

export default Browse;