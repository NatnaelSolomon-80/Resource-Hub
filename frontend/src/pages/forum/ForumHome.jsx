import { useState, useEffect } from 'react';
import { Container } from '../../components/ui/Container';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { MessageSquare, Users, Eye, Clock, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = [
  'Study Tips', 'University Advice', 'Course Reviews', 
  'Internship Advice', 'Project Ideas', 'General Discussion'
];

export default function ForumHome() {
  const [threads, setThreads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    fetchThreads();
  }, [filter]);

  const fetchThreads = async () => {
    try {
      setLoading(true);
      const query = filter ? `?category=${encodeURIComponent(filter)}` : '';
      const { data } = await api.get(`/forum${query}`);
      setThreads(data);
    } catch (err) {
      console.error('Failed to fetch threads');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-12 pb-24">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Student Forum</h1>
            <p className="text-slate-500 mt-2">Share experiences, ask questions, and help others.</p>
          </div>
          <div className="flex gap-4">
            <Link to="/groups">
               <Button variant="outline" className="flex items-center gap-2">
                 <Users className="w-5 h-5" /> Study Groups
               </Button>
            </Link>
            <Link to="/forum/new">
               <Button className="flex items-center gap-2">
                 <PlusCircle className="w-5 h-5" /> New Thread
               </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1 space-y-2">
             <div className="bg-white p-4 rounded-xl border border-slate-200">
                <h3 className="font-semibold text-slate-900 mb-4">Categories</h3>
                <ul className="space-y-2">
                  <li>
                    <button 
                      onClick={() => setFilter('')}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${!filter ? 'bg-blue-50 text-blue-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
                    >
                      All Discussions
                    </button>
                  </li>
                  {CATEGORIES.map(cat => (
                    <li key={cat}>
                       <button 
                        onClick={() => setFilter(cat)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${filter === cat ? 'bg-blue-50 text-blue-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
             </div>
          </div>

          {/* Threads List */}
          <div className="lg:col-span-3 space-y-4">
            {loading ? (
              <div className="text-center py-12 text-slate-500">Loading discussions...</div>
            ) : threads.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl border border-slate-200 text-slate-500">
                No threads found in this category. Be the first to start one!
              </div>
            ) : (
              <AnimatePresence>
                {threads.map((thread, i) => (
                  <motion.div
                    key={thread._id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    whileHover={{ scale: 1.01 }}
                  >
                    <Card className="p-0 hover:border-blue-300 transition-all shadow-sm hover:shadow-md bg-white">
                      <Link to={`/forum/${thread._id}`} className="block p-6">
                        <div className="flex justify-between items-start gap-4">
                           <div className="flex-1">
                             <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-2 block bg-blue-50 w-max px-2 py-0.5 rounded">{thread.category}</span>
                             <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{thread.title}</h3>
                             <p className="text-slate-500 line-clamp-2 text-sm leading-relaxed">{thread.content}</p>
                           </div>
                        </div>
                        <div className="mt-5 pt-4 border-t border-slate-50 flex flex-wrap items-center gap-6 text-xs text-slate-500 font-medium">
                           <div className="flex items-center gap-2 text-slate-700">
                             <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-600 border border-slate-200">
                               {thread.author?.firstName?.charAt(0)}
                             </div>
                             <span>{thread.author?.firstName} {thread.author?.lastName}</span>
                           </div>
                           <div className="flex items-center gap-1 hover:text-blue-500 transition-colors">
                             <Eye className="w-4 h-4" /> {thread.views || 0} views
                           </div>
                           <div className="flex items-center gap-1 hover:text-blue-500 transition-colors">
                             <Clock className="w-4 h-4" /> {new Date(thread.createdAt).toLocaleDateString()}
                           </div>
                        </div>
                      </Link>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}