import { useContext, useState, useEffect, useRef } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { BookOpen, UploadCloud, Download, Star, Settings, Trash2, FileText, Check, X, Camera, AlertTriangle } from 'lucide-react'; 
import { Link } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Container } from '../../components/ui/Container';
import axios from 'axios';

const Dashboard = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [recommendations, setRecommendations] = useState([]);
  const [loadingRecommendations, setLoadingRecommendations] = useState(true);

  const fileInputRef = useRef(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  // Profile Edit State
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [passwordData, setPasswordData] = useState({ password: '', confirmPassword: '' });
  const [passwordMsg, setPasswordMsg] = useState({ type: '', text: '' });

  const [profileData, setProfileData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    university: user?.university || '',
    department: user?.department || '',
    yearOfStudy: user?.yearOfStudy || ''
  });
  const [isUpdating, setIsUpdating] = useState(false);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setIsUpdating(true);
    try {
      const { data } = await axios.put('http://localhost:5000/api/auth/profile', profileData, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      updateUser({ ...data, token: user.token });
      setIsEditingProfile(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setIsUpdating(false);
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    if (passwordData.password !== passwordData.confirmPassword) {
      setPasswordMsg({ type: 'error', text: 'Passwords do not match' });
      return;
    }
    if (passwordData.password.length < 6) {
      setPasswordMsg({ type: 'error', text: 'Password must be at least 6 characters' });
      return;
    }
    
    try {
      setPasswordMsg({ type: '', text: '' });
      await axios.put('http://localhost:5000/api/auth/profile', { password: passwordData.password }, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setPasswordMsg({ type: 'success', text: 'Password updated successfully' });
      setPasswordData({ password: '', confirmPassword: '' });
      setTimeout(() => setPasswordMsg({ type: '', text: '' }), 3000);
    } catch (err) {
      setPasswordMsg({ type: 'error', text: err.response?.data?.message || 'Failed to update password' });
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setIsUploadingImage(true);
    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/profile/picture', formData, {
        headers: { 
          Authorization: `Bearer ${user.token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      updateUser({ ...data, token: user.token });
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to upload profile picture');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const fetchMyResources = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/resources/user/me', {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      });
      setResources(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch resources.');
      setLoading(false);
    }
  };

  const fetchRecommendations = async () => {
    try {
      setLoadingRecommendations(true);
      const params = {};
      if (user?.university) params.university = user.university;
      if (user?.department) params.department = user.department;
      if (user?.yearOfStudy) params.yearOfStudy = user.yearOfStudy;

      const { data } = await axios.get('http://localhost:5000/api/resources', { params });
      // Exclude mapping user's own resources from recommendations & limit to top 5
      setRecommendations(data.filter(r => r.uploadedBy?._id !== user?._id).slice(0, 5));
    } catch (err) {
      console.error('Failed to fetch recommendations', err);
    } finally {
      setLoadingRecommendations(false);
    }
  };

  useEffect(() => {
    if (user?.token) {
      fetchMyResources();
      fetchRecommendations();
    }
  }, [user]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this resource?')) {
      try {
        await axios.delete(`http://localhost:5000/api/resources/${id}`, {
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        });
        setResources(resources.filter((res) => res._id !== id));
      } catch (err) {
        alert('Failed to delete resource.');
      }
    }
  };

  const totalDownloads = resources.reduce((acc, curr) => acc + (curr.downloads || 0), 0);
  const totalViews = resources.reduce((acc, curr) => acc + (curr.views || 0), 0);

  const stats = [
    { label: 'My Uploads', value: resources.length.toString(), icon: UploadCloud, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Downloads', value: totalDownloads.toString(), icon: Download, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'Saved Resources', value: '0', icon: Star, color: 'text-amber-600', bg: 'bg-amber-100' },
    { label: 'Total Views', value: totalViews.toString(), icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-100' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12">
      <Container>
        {/* Header Section */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center flex-wrap gap-3">
              Welcome back, {user?.firstName} 👋
              {user?.warningBadge && !user?.isBannedUploads && (
                <span className="flex items-center text-sm font-semibold text-white bg-amber-500 px-3 py-1 rounded-full shadow-sm">
                  <AlertTriangle className="w-4 h-4 mr-1.5" /> Warning: Multiple Reports
                </span>
              )}
              {user?.isBannedUploads && (
                <span className="flex items-center text-sm font-semibold text-white bg-red-600 px-3 py-1 rounded-full shadow-sm">
                  <AlertTriangle className="w-4 h-4 mr-1.5" /> Upload Privileges Revoked
                </span>
              )}
            </h1>
            <p className="text-slate-500 mt-2">
              Here is what's happening with your resources today.
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex gap-3">
             <button onClick={() => setShowSettingsModal(true)} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors">
              <Settings className="w-4 h-4" />
              Settings
            </button>
            <Link to="/dashboard/upload" className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <UploadCloud className="w-4 h-4" />
              Upload Resource
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <Card key={i} className="p-6">
                <div className="flex items-center gap-4">
                  <div className={`p-4 rounded-xl ${stat.bg}`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                    <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Recommended For You Section */}
        {!loadingRecommendations && recommendations.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
              <h2 className="text-xl font-bold text-slate-900">Recommended for Your Year ({user?.yearOfStudy})</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map(resource => (
                <Card key={resource._id} className="p-5 hover:shadow-md transition-shadow flex flex-col justify-between cursor-pointer border-indigo-100 bg-gradient-to-b from-white to-indigo-50/30">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                        {resource.type || resource.category}
                      </span>
                      <span className="text-xs text-slate-500">{resource.department}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2 line-clamp-2">{resource.title}</h3>
                    <p className="text-sm text-slate-600 line-clamp-2 mb-4">{resource.description}</p>
                  </div>
                  <div className="flex items-center justify-between pt-4 mt-auto border-t border-slate-100">
                    <div className="text-xs text-slate-500">
                      By {resource.uploadedBy?.firstName || 'Student'}
                    </div>
                    <a 
                      href={`http://localhost:5000/api/resources/download/${resource._id}`} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
                    >
                      <Download className="w-4 h-4" /> Download
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Recent Activity & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
                 <Card className="p-6">
                     <h2 className="text-xl font-bold text-slate-900 mb-4">Recent Uploads</h2>
                     
                     {loading ? (
                        <div className="text-center py-8 text-slate-500">Loading resources...</div>
                     ) : error ? (
                        <div className="text-center py-8 text-red-500">{error}</div>
                     ) : resources.length === 0 ? (
                        <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-xl">
                            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                            <h3 className="text-lg font-medium text-slate-900">No resources yet</h3>
                            <p className="text-slate-500 mb-4">Start sharing your knowledge with the community.</p>
                            <Link to="/dashboard/upload" className="text-blue-600 font-medium hover:text-blue-700">Upload your first resource</Link>
                        </div>
                     ) : (
                        <div className="space-y-4">
                            {resources.map((resource) => (
                                <div key={resource._id} className="flex items-center justify-between p-4 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-blue-50 rounded-lg">
                                            <FileText className="w-6 h-6 text-blue-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-slate-900 line-clamp-1 flex items-center gap-2">
                                              {resource.title}
                                              {resource.status === 'pending' && <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-medium">Pending</span>}
                                              {resource.status === 'rejected' && <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">Rejected</span>}
                                              {resource.status === 'approved' && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Approved</span>}
                                            </h3>
                                            <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                                                <span className="bg-slate-100 px-2 py-0.5 rounded">{resource.category}</span>
                                                <span className="flex items-center gap-1"><Download className="w-3 h-3" /> {resource.downloads || 0}</span>
                                                <span>{new Date(resource.createdAt).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <a href={`http://localhost:5000/api/resources/download/${resource._id}`} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-400 hover:text-blue-600 transition-colors" title="Download">
                                            <Download className="w-5 h-5" />
                                        </a>
                                        <button onClick={() => handleDelete(resource._id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors" title="Delete">
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                     )}
                 </Card>
            </div>
            <div className="space-y-6">
                 <Card className="p-6">
                     <div className="flex items-center justify-between mb-6">
                         <h2 className="text-xl font-bold text-slate-900">Your Profile</h2>
                         {!isEditingProfile && (
                             <button 
                               onClick={() => setIsEditingProfile(true)}
                               className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                             >
                                 Edit Profile
                             </button>
                         )}
                     </div>

                     <div className="flex flex-col items-center mb-6">
                         <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                             {user?.profilePicture ? (
                                 <img 
                                     src={`http://localhost:5000${user.profilePicture}`} 
                                     alt="Profile" 
                                     className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                                 />
                             ) : (
                                 <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold border-4 border-white shadow-md">
                                     {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                                 </div>
                             )}
                             <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                 <Camera className="w-8 h-8 text-white" />
                             </div>
                             {isUploadingImage && (
                                 <div className="absolute inset-0 bg-white/80 rounded-full flex items-center justify-center">
                                     <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                                 </div>
                             )}
                         </div>
                         <input 
                             type="file" 
                             ref={fileInputRef} 
                             className="hidden" 
                             accept="image/png, image/jpeg, image/jpg"
                             onChange={handleImageUpload}
                         />
                         
                         <h3 className="text-lg font-bold text-slate-900 mt-4">{user?.firstName} {user?.lastName}</h3>
                         <p className="text-slate-500 text-sm">{user?.role === 'admin' ? 'Administrator' : 'Student'}</p>
                     </div>

                     {isEditingProfile ? (
                         <form onSubmit={handleProfileUpdate} className="space-y-4">
                             <div>
                                 <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                                 <input 
                                     type="text" 
                                     value={profileData.firstName}
                                     onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                     required
                                 />
                             </div>
                             <div>
                                 <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                                 <input 
                                     type="text" 
                                     value={profileData.lastName}
                                     onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                     required
                                 />
                             </div>
                             <div>
                                 <label className="block text-sm font-medium text-slate-700 mb-1">University</label>
                                 <select
                                     value={profileData.university}
                                     onChange={(e) => setProfileData({...profileData, university: e.target.value})}
                                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                     required
                                 >
                                     <option value="">Select University</option>
                                     <option value="aau">Addis Ababa University</option>
                                     <option value="astu">Adama Science & Tech University</option>
                                     <option value="hu">Hawassa University</option>
                                     <option value="bdu">Bahir Dar University</option>
                                     <option value="mu">Mekelle University</option>
                                     <option value="ju">Jimma University</option>
                                     <option value="other">Other/General</option>
                                 </select>
                             </div>
                             <div>
                                 <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
                                 <input 
                                     type="text" 
                                     value={profileData.department}
                                     onChange={(e) => setProfileData({...profileData, department: e.target.value})}
                                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                     placeholder="e.g. Computer Science"
                                     required
                                 />
                             </div>
                             <div>
                                 <label className="block text-sm font-medium text-slate-700 mb-1">Year of Study</label>
                                 <select
                                     value={profileData.yearOfStudy}
                                     onChange={(e) => setProfileData({...profileData, yearOfStudy: e.target.value})}
                                     className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                                     required
                                 >
                                     <option value="">Select year</option>
                                     <option value="1st Year">1st Year</option>
                                     <option value="2nd Year">2nd Year</option>
                                     <option value="3rd Year">3rd Year</option>
                                     <option value="4th Year">4th Year</option>
                                     <option value="5th Year">5th Year</option>
                                     <option value="6th Year">6th Year</option>
                                     <option value="Graduated">Graduated / Alumni</option>
                                 </select>
                             </div>
                             
                             <div className="flex gap-2 pt-2">
                                 <button 
                                     type="button"
                                     onClick={() => {
                                         setIsEditingProfile(false);
                                         setProfileData({ firstName: user?.firstName, lastName: user?.lastName, university: user?.university });
                                     }}
                                     className="flex-1 py-2 px-4 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                                 >
                                     <X className="w-4 h-4" /> Cancel
                                 </button>
                                 <button 
                                     type="submit"
                                     disabled={isUpdating}
                                     className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                                 >
                                     {isUpdating ? 'Saving...' : <><Check className="w-4 h-4" /> Save</>}
                                 </button>
                             </div>
                         </form>
                     ) : (
                         <div className="space-y-4">
                             <div className="flex justify-between items-center py-2 border-b border-slate-100">
                                 <span className="text-slate-500">University</span>
                                 <span className="font-medium text-slate-900">{
                                     profileData.university === 'aau' ? 'Addis Ababa University' :
                                     profileData.university === 'astu' ? 'ASTU' :
                                     profileData.university === 'hu' ? 'Hawassa University' :
                                     profileData.university === 'bdu' ? 'Bahir Dar University' :
                                     profileData.university === 'mu' ? 'Mekelle University' :
                                     profileData.university === 'ju' ? 'Jimma University' :
                                     user?.university || 'Not specified'
                                 }</span>
                             </div>
                             <div className="flex justify-between items-center py-2 border-b border-slate-100">
                                 <span className="text-slate-500">Email</span>
                                 <span className="font-medium text-slate-900 truncate max-w-[150px]">{user?.email}</span>
                             </div>
                             <div className="flex justify-between items-center py-2">
                                 <span className="text-slate-500">Joined</span>
                                 <span className="font-medium text-slate-900">Recently</span>
                             </div>
                         </div>
                     )}
                 </Card>
            </div>
        </div>

        {/* Settings Modal */}
        {showSettingsModal && (
          <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-md p-6 relative shadow-xl relative overflow-hidden">
               <button onClick={() => setShowSettingsModal(false)} className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 z-10">
                 <X className="w-5 h-5" />
               </button>

               <div className="flex items-center gap-2 mb-6">
                 <Settings className="w-6 h-6 text-blue-600" />
                 <h2 className="text-2xl font-bold text-slate-900">Account Settings</h2>
               </div>
               
               <div className="space-y-6">
                 {/* Password Reset Section */}
                 <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">Update Password</h3>
                    {passwordMsg.text && (
                      <div className={`p-2 rounded mb-4 text-sm font-medium ${passwordMsg.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                        {passwordMsg.text}
                      </div>
                    )}
                    <form onSubmit={handlePasswordUpdate} className="space-y-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">New Password</label>
                        <input
                          type="password"
                          value={passwordData.password}
                          onChange={(e) => setPasswordData({...passwordData, password: e.target.value})}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                          required
                          minLength="6"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">Confirm New Password</label>
                        <input
                          type="password"
                          value={passwordData.confirmPassword}
                          onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                          required
                          minLength="6"
                        />
                      </div>
                      <button type="submit" className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                        Change Password
                      </button>
                    </form>
                 </div>

                 {/* Danger Zone */}
                 <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                   <h3 className="font-semibold text-red-800 mb-2">Danger Zone</h3>
                   <p className="text-xs text-red-600 mb-3">Once you delete your account, there is no going back. Please be certain.</p>
                   <button onClick={() => alert("For security reasons, account deletion requires admin approval.")} className="w-full border border-red-300 bg-white text-red-600 font-medium py-2 rounded-lg hover:bg-red-600 hover:text-white transition-colors text-sm">
                     Delete Account
                   </button>
                 </div>
               </div>
            </div>
          </div>
        )}

      </Container>
    </div>
  );
};

export default Dashboard;