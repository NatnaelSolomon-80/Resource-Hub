import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function GlobalBackButton() {
  const navigate = useNavigate();
  const location = useLocation();

  const hiddenRoots = ['/', '/login', '/register', '/dashboard', '/browse', '/forum', '/groups', '/about', '/contact', '/faq', '/universities'];
  
  if (hiddenRoots.includes(location.pathname) || location.pathname.startsWith('/admin')) return null;

  return (
    <AnimatePresence>
      <motion.button
        onClick={() => navigate(-1)}
        className='fixed bottom-8 left-8 md:bottom-12 md:left-12 z-[100] p-4 bg-white/90 backdrop-blur-md border border-slate-200 text-slate-700 rounded-full shadow-lg hover:shadow-xl hover:text-blue-600 transition-all duration-300 flex items-center justify-center cursor-pointer'
        title='Go Back'
      >
        <ArrowLeft className='w-6 h-6' strokeWidth={2.5} />
      </motion.button>
    </AnimatePresence>
  );
}
