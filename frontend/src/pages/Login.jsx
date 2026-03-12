import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { useGoogleLogin } from '@react-oauth/google';

export function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      setLoading(true);
      const res = await api.post('/auth/login', formData);

      login(res.data, res.data.token);
      if (res.data.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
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
          src="/login-image.png" 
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
            Access high-quality study materials, notes, and past exams shared by top students across universities. Master your subjects faster.
          </p>
        </motion.div>
      </div>

      {/* Right Form Column */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 bg-white relative">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-md"
        >
          <div className="text-left mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-3 tracking-tight">Welcome Back</h2>
            <p className="text-slate-500 text-base">Please enter your credentials to log in.</p>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mb-8 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm flex items-center shadow-sm">
              <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
              {error}
            </motion.div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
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
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-slate-700 block" htmlFor="password">
                  Password
                </label>
                <a href="#" className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
                  Forgot password?
                </a>
              </div>
              <Input 
                id="password" 
                value={formData.password}
                onChange={handleChange}
                type="password" 
                placeholder="••••••••" 
                icon={Lock} 
                required
              />
            </div>

            <Button 
              variant="primary" 
              className="w-full mt-8 rounded-xl h-12 text-base font-semibold shadow-lg shadow-blue-500/25 transition-transform hover:-translate-y-0.5" 
              disabled={loading}
            >
              <span className="flex items-center justify-center">
                {loading ? 'Logging in...' : 'Log In'}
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

          <div className="mt-8 text-center text-sm text-slate-500">
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
              Create an account
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}