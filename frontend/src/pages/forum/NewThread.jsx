import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container } from '../../components/ui/Container';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ArrowLeft } from 'lucide-react';
import api from '../../utils/api';

const CATEGORIES = [
  'Study Tips', 'University Advice', 'Course Reviews', 
  'Internship Advice', 'Project Ideas', 'General Discussion'
];

export default function NewThread() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    category: CATEGORIES[0],
    content: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/forum', formData);
      navigate(`/forum/${data._id}`);
    } catch (err) {
      console.error(err);
      alert('Failed to create thread');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-12 pb-24">
      <Container className="max-w-3xl">
        <button onClick={() => navigate('/forum')} className="flex items-center text-slate-500 hover:text-blue-600 mb-6 transition-colors">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Forum
        </button>

        <Card className="p-8">
          <h1 className="text-2xl font-bold text-slate-900 mb-6">Start a New Discussion</h1>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Title</label>
              <input
                type="text"
                required
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="What do you want to ask or share?"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
              <select
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Content</label>
              <textarea
                required
                rows="8"
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                placeholder="Provide more details..."
                value={formData.content}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
              />
            </div>

            <div className="flex justify-end gap-4">
              <Button type="button" variant="outline" onClick={() => navigate('/forum')}>Cancel</Button>
              <Button type="submit">Post Discussion</Button>
            </div>
          </form>
        </Card>
      </Container>
    </div>
  );
}