import { useState, useEffect, useContext } from 'react';
import { Container } from '../../components/ui/Container';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Users, Search, Plus, X, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import { AuthContext } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Groups() {
  const { user } = useContext(AuthContext);
  const [groups, setGroups] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [creating, setCreating] = useState(false);
  const [newGroup, setNewGroup] = useState({ name: '', description: '', category: 'General' });
  const navigate = useNavigate();

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    try {
      const { data } = await api.get('/groups');
      setGroups(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleJoin = async (groupId) => {
    try {
      await api.put(`/groups/${groupId}/join`);
      navigate(`/groups/${groupId}`);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to join group');
    }
  };

  const handleCreateGroup = async (e) => {
    e.preventDefault();
    if (!newGroup.name || !newGroup.description) return;
    
    setCreating(true);
    try {
      const { data } = await api.post('/groups', newGroup);
      setGroups([...groups, data]);
      setShowModal(false);
      navigate(`/groups/${data._id}`); // Instantly jump into the room
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create group');
    } finally {
      setCreating(false);
    }
  };

  const filteredGroups = groups.filter(g => 
    g.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    g.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 pt-12 pb-24">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Study Groups</h1>
            <p className="text-slate-500 mt-2">Join communities, chat in real-time, and share notes.</p>
          </div>
          <Button onClick={() => setShowModal(true)} className="flex items-center gap-2">
            <Plus className="w-5 h-5" /> Create Group
          </Button>
        </div>

        <div className="relative mb-8 max-w-xl">
          <Search className="w-5 h-5 absolute left-3 top-3 text-slate-400" />
          <input 
            type="text"
            placeholder="Search for a study group..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="text-center py-12 text-slate-500">Loading groups...</div>
        ) : filteredGroups.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-slate-200 text-slate-500">
            No groups found matching your search.
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
            {filteredGroups.map((group, index) => {
              const isMember = group.members.some(m => m._id === user?._id);

              return (
                <motion.div
                  key={group._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="p-6 flex flex-col h-full shadow-sm hover:shadow-xl transition-shadow border border-slate-100/50 bg-white/80 backdrop-blur-sm relative overflow-hidden">
                    <div className="absolute -right-10 -top-10 w-32 h-32 bg-blue-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
                    <div className="flex-1 relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{group.name}</h3>
                        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold shrink-0 shadow-sm">{group.category}</span>
                      </div>
                      <p className="text-slate-600 text-sm mb-6 line-clamp-3">{group.description}</p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto relative z-10">
                      <div className="flex items-center text-slate-500 text-sm bg-slate-50 px-2 py-1 rounded-md">
                        <Users className="w-4 h-4 mr-1 text-blue-500" /> <span className="font-semibold text-slate-700">{group.members.length}</span> <span className="ml-1">peers</span>
                      </div>
                      {isMember ? (
                        <Link to={`/groups/${group._id}`}>
                          <Button variant="outline" className="text-sm py-1.5 h-auto flex items-center gap-1 group/btn border-blue-200 text-blue-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">Open Chat <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform"/></Button>
                        </Link>
                      ) : (
                        <Button onClick={() => handleJoin(group._id)} className="text-sm py-1.5 h-auto bg-slate-900 hover:bg-blue-600 transition-colors">Join Group</Button>
                      )}
                    </div>
                  </Card>
                </motion.div>
              )
            })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Create Group Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-md p-6 relative shadow-xl">
               <button 
                 onClick={() => setShowModal(false)}
                 className="absolute right-4 top-4 text-slate-400 hover:text-slate-600"
               >
                 <X className="w-5 h-5" />
               </button>
               
               <h2 className="text-2xl font-bold text-slate-900 mb-6">Create Study Group</h2>
               
               <form onSubmit={handleCreateGroup} className="space-y-4">
                 <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">Group Name</label>
                   <input
                     type="text"
                     required
                     className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                     placeholder="e.g. Data Structures 101"
                     value={newGroup.name}
                     onChange={(e) => setNewGroup({...newGroup, name: e.target.value})}
                   />
                 </div>

                 <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                   <select
                     className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                     value={newGroup.category}
                     onChange={(e) => setNewGroup({...newGroup, category: e.target.value})}
                   >
                     <option value="General">General</option>
                     <option value="Computer Science">Computer Science</option>
                     <option value="Mathematics">Mathematics</option>
                     <option value="Engineering">Engineering</option>
                     <option value="Business">Business</option>
                     <option value="Medicine">Medicine</option>
                   </select>
                 </div>

                 <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                   <textarea
                     required
                     rows="3"
                     className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                     placeholder="What is this group about?"
                     value={newGroup.description}
                     onChange={(e) => setNewGroup({...newGroup, description: e.target.value})}
                   />
                 </div>

                 <div className="pt-4 flex justify-end gap-3">
                   <Button type="button" variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
                   <Button type="submit" disabled={creating}>
                     {creating ? 'Creating...' : 'Create Group'}
                   </Button>
                 </div>
               </form>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}