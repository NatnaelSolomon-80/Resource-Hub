import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Building2, ArrowRight, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { useGoogleLogin } from '@react-oauth/google';

export function Register() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    university: '',
    department: '',
    yearOfStudy: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match');
    }

    try {
      setLoading(true);
      const res = await api.post('/auth/register', {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        university: formData.university,
        department: formData.department,
        yearOfStudy: formData.yearOfStudy,
        password: formData.password
      });

      login(res.data, res.data.token);
      if (res.data.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        setLoading(true);
        const res = await api.post('/auth/google', { token: tokenResponse.access_token });
        login(res.data, res.data.token);
        if (res.data.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/dashboard');
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Google verification failed');
      } finally {
        setLoading(false);
      }
    },
    onError: () => {
      setError('Google Login failed');
    }
  });

  return (
    <section className="min-h-[calc(100vh-4rem)] flex bg-white font-sans text-slate-900">
      {/* Left Visual Column */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden">
        {/* Replace the src path below with your own image in the public folder */}
        <img 
          src="/register-image.png" 
          alt="Students studying" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark overlay so the text remains readable over your image */}
        <div className="absolute inset-0 bg-emerald-900/40" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 w-full p-12 flex flex-col items-center justify-center text-center"
        >
          <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl border border-white/30">
            <BookOpen className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-extrabold text-white mb-6 leading-tight drop-shadow-md">
            Study Smarter Together
          </h1>
          <p className="text-lg text-emerald-50 leading-relaxed max-w-md drop-shadow">
            Join thousands of students sharing high-quality study materials, notes, and past exams. Succeed together.
          </p>
        </motion.div>
      </div>

      {/* Right Form Column */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-white relative">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-xl"
        >
          <div className="text-left mb-10 mt-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-3 tracking-tight">Create an Account</h2>
            <p className="text-slate-500 text-base">Join the largest student resource sharing community.</p>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm flex items-center shadow-sm">
              <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
              {error}
            </motion.div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 block" htmlFor="firstName">
                  First Name
                </label>
                <Input 
                  id="firstName" 
                  value={formData.firstName}
                  onChange={handleChange}
                  type="text" 
                  placeholder="Abebe" 
                  icon={User} 
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 block" htmlFor="lastName">
                  Last Name
                </label>
                <Input 
                  id="lastName" 
                  value={formData.lastName}
                  onChange={handleChange}
                  type="text" 
                  placeholder="Kebede" 
                  icon={User} 
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 block" htmlFor="email">
                Email Address
              </label>
              <Input 
                id="email" 
                value={formData.email}
                onChange={handleChange}
                type="email" 
                placeholder="student@university.edu" 
                icon={Mail} 
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 block" htmlFor="university">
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
                  className="block w-full rounded-xl border-slate-200 py-3.5 pl-11 pr-4 shadow-sm transition-all duration-200 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 text-base border appearance-none bg-slate-50 font-sans text-slate-800 outline-none"
                  required
                >
                  <option value="" disabled>Select your university</option>
                  <option value="aau">Addis Ababa University</option>
                  <option value="astu">Adama Science & Tech University</option>
                  <option value="hu">Hawassa University</option>
                  <option value="bdu">Bahir Dar University</option>
                  <option value="mu">Mekelle University</option>
                  <option value="ju">Jimma University</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 block" htmlFor="department">
                  Department
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <BookOpen className="h-5 w-5 text-slate-400" />
                  </div>
                  <select 
                    id="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="block w-full rounded-xl border-slate-200 py-3.5 pl-11 pr-4 shadow-sm transition-all duration-200 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 text-base border appearance-none bg-slate-50 font-sans text-slate-800 outline-none"
                    required
                  >
                    <option value="" disabled>Select department</option>
                    <option value="Computer Science & IT">Computer Science & IT</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Medicine & Health">Medicine & Health</option>
                    <option value="Business & Economics">Business & Economics</option>
                    <option value="Natural Sciences">Natural Sciences</option>
                    <option value="Social Sciences">Social Sciences</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 block" htmlFor="yearOfStudy">
                  Year of Study
                </label>
                <div className="relative">
                  <select 
                    id="yearOfStudy"
                    value={formData.yearOfStudy}
                    onChange={handleChange}
                    className="block w-full rounded-xl border-slate-200 py-3.5 px-4 shadow-sm transition-all duration-200 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 text-base border appearance-none bg-slate-50 font-sans text-slate-800 outline-none"
                    required
                  >
                    <option value="" disabled>Select year</option>
                    <option value="1st Year">1st Year (Freshman)</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="5th Year">5th Year</option>
                    <option value="6th Year">6th Year (Medicine etc.)</option>
                    <option value="Graduated">Graduated / Alumni</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 block" htmlFor="password">
                  Password
                </label>
                <Input 
                  id="password" 
                  value={formData.password}
                  onChange={handleChange}
                  type="password" 
                  placeholder="••••••••" 
                  icon={Lock} 
                  required
                  minLength={6}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 block" htmlFor="confirmPassword">
                  Confirm Password
                </label>
                <Input 
                  id="confirmPassword" 
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  type="password" 
                  placeholder="••••••••" 
                  icon={Lock} 
                  required
                  minLength={6}
                />
              </div>
            </div>

            <Button 
               variant="primary" 
               className="w-full mt-8 rounded-xl h-12 text-base font-semibold shadow-lg shadow-blue-500/25 transition-transform hover:-translate-y-0.5" 
               disabled={loading}
             >
               <span className="flex items-center justify-center">
                 {loading ? 'Creating Account...' : 'Create Account'}
                 {!loading && <ArrowRight className="ml-2 w-5 h-5" />}
               </span>
             </Button>
          </form>

          <div className="mt-8 flex items-center mb-6">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="flex-shrink-0 mx-4 text-slate-400 text-sm font-medium">or continue with</span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>

          <button
            type="button"
            onClick={() => googleLogin()}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 px-4 h-12 border border-slate-200 rounded-xl bg-white text-slate-700 font-semibold hover:bg-slate-50 transition-colors shadow-sm focus:outline-none focus:ring-4 focus:ring-slate-100"
          >
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google logo" className="w-5 h-5" />
            Sign in with Google
          </button>

          <div className="mt-8 text-center text-sm text-slate-500 mb-8">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
              Log in here
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}