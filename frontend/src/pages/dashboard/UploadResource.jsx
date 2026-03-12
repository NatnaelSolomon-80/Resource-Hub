import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UploadCloud, FileText, ArrowLeft, Building2, Tag, CheckCircle } from 'lucide-react';
import { Container } from '../../components/ui/Container';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import api from '../../utils/api';
import { AuthContext } from '../../context/AuthContext';

export function UploadResource() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    department: '',
    yearOfStudy: '',
    type: '',
    university: ''
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.size > 50 * 1024 * 1024) {
        setError('File size must be less than 50MB');
        setFile(null);
      } else {
        setError('');
        setFile(selectedFile);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      return setError('Please select a file to upload');
    }

    try {
      setLoading(true);
      setError('');

      // When sending a file, we MUST use FormData, not standard JSON
      const uploadData = new FormData();
      uploadData.append('title', formData.title);
      uploadData.append('description', formData.description);
      uploadData.append('category', formData.category);
      uploadData.append('department', formData.department);
      uploadData.append('yearOfStudy', formData.yearOfStudy);
      uploadData.append('type', formData.type);
      uploadData.append('university', formData.university);
      uploadData.append('file', file);

      await api.post('/resources', uploadData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // Show success message and wait before navigating
      setShowSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload resource. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (user?.isBannedUploads) {
    return (
      <div className="min-h-screen bg-slate-50 pt-12 pb-24 flex items-center justify-center">
        <Container className="max-w-md text-center">
          <Card className="p-8">
            <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Upload Disabled</h2>
            <p className="text-slate-600 mb-6">
              Your account has been restricted from uploading new resources due to multiple reports. If you believe this is a mistake, please contact support.
            </p>
            <Link to="/dashboard">
              <Button variant="primary">Return to Dashboard</Button>
            </Link>
          </Card>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-12 pb-24">
      <Container className="max-w-3xl">
        <Link to="/dashboard" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Share a Resource</h1>
          <p className="text-slate-500 mt-2">Upload study materials, notes, or past exams to help other students.</p>
        </div>

        {showSuccess && (
          <div className={`mb-6 p-4 border rounded-lg flex items-center shadow-sm ${user?.role === 'admin' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-amber-50 border-amber-200 text-amber-800'}`}>
            <CheckCircle className={`w-5 h-5 mr-3 ${user?.role === 'admin' ? 'text-green-500' : 'text-amber-500'}`} />
            <div>
              <p className="font-semibold">Upload Successful!</p>
              <p className="text-sm">
                {user?.role === 'admin' 
                  ? 'Your file has been approved automatically and is now visible to others.' 
                  : 'Your file is pending admin review. It will be visible to others once approved.'}
              </p>
            </div>
          </div>
        )}

        <Card className="p-6 md:p-8">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700 block" htmlFor="title">
                Resource Title
              </label>
              <Input
                id="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Data Structures Mid Exam 2023"
                icon={FileText}
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700 block" htmlFor="description">
                Description
              </label>
              <textarea
                id="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className="w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-3 text-slate-900 text-sm"
                placeholder="Briefly describe what this resource contains..."
                required
              ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 block" htmlFor="category">
                  Category / Subject
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Tag className="h-5 w-5 text-slate-400" />
                  </div>
                  <select
                    id="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full rounded-lg border-slate-300 py-3 pl-10 pr-4 shadow-sm focus:border-blue-500 focus:ring-blue-500 border bg-white appearance-none text-sm text-slate-900"
                    required
                  >
                    <option value="" disabled>Select category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 block" htmlFor="type">
                  Resource Type
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FileText className="h-5 w-5 text-slate-400" />
                  </div>
                  <select
                    id="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full rounded-lg border-slate-300 py-3 pl-10 pr-4 shadow-sm focus:border-blue-500 focus:ring-blue-500 border bg-white appearance-none text-sm text-slate-900"
                    required
                  >
                    <option value="" disabled>Select type</option>
                    {resourceTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 block" htmlFor="department">
                  Department
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Tag className="h-5 w-5 text-slate-400" />
                  </div>
                  <Input 
                    id="department" 
                    value={formData.department} 
                    onChange={handleChange} 
                    placeholder="e.g. Computer Science, Nursing, Civil Eng..." 
                    required 
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 block" htmlFor="yearOfStudy">
                  Year of Study
                </label>
                <div className="relative">
                  <select
                    id="yearOfStudy"
                    value={formData.yearOfStudy}
                    onChange={handleChange}
                    className="w-full rounded-lg border-slate-300 py-3 px-4 shadow-sm focus:border-blue-500 focus:ring-blue-500 border bg-white appearance-none text-sm text-slate-900"
                    required
                  >
                    <option value="" disabled>Select year</option>
                    <option value="1st Year">1st Year (Freshman)</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="5th Year">5th Year</option>
                    <option value="6th Year">6th Year (Medicine etc.)</option>
                    <option value="General">General / All Years</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 block" htmlFor="university">
                  University
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Building2 className="h-5 w-5 text-slate-400" />
                  </div>
                  <select
                    id="university"
                    value={formData.university}
                    onChange={handleChange}
                    className="w-full rounded-lg border-slate-300 py-3 pl-10 pr-4 shadow-sm focus:border-blue-500 focus:ring-blue-500 border bg-white appearance-none text-sm text-slate-900"
                    required
                  >
                    <option value="" disabled>Select university</option>
                    {universities.map((uni) => (
                      <option key={uni.value} value={uni.value}>{uni.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* File Upload Area */}
            <div className="pt-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">Upload File</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-xl shrink-0 bg-slate-50 hover:bg-slate-100 transition-colors relative">
                <div className="space-y-2 text-center">
                  <UploadCloud className="mx-auto h-12 w-12 text-slate-400" />
                  <div className="flex text-sm text-slate-600 justify-center">
                    <label
                      htmlFor="file-upload"
                      className="relative cursor-pointer rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
                    >
                      <span>Upload a file</span>
                      <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.zip,.rar" />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-slate-500">
                    PDF, DOCX, PPTX, or ZIP up to 50MB
                  </p>
                  {file && (
                    <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium">
                      <FileText className="w-4 h-4 mr-2" />
                      {file.name}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <Button type="submit" variant="primary" className="w-full" size="lg" disabled={loading}>
                {loading ? 'Uploading Resource...' : 'Submit Resource'}
              </Button>
            </div>
          </form>
        </Card>
      </Container>
    </div>
  );
}

export default UploadResource;