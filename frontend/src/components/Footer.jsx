import { Link } from 'react-router-dom';
import { Container } from './ui/Container';
import { BookOpen } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 pt-16 pb-8 text-slate-300">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6 text-white w-fit">
              <BookOpen className="h-7 w-7 text-blue-500" />
              <span className="font-bold text-2xl tracking-tight">
                Student Resource Hub
              </span>
            </Link>
            <p className="max-w-md text-slate-400 leading-relaxed">
              The premier platform for university students in Ethiopia to share knowledge, discover study materials, and build a collaborative learning community.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 lg:mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/browse" className="hover:text-blue-400 transition-colors">Browse Resources</Link></li>
              <li><Link to="/universities" className="hover:text-blue-400 transition-colors">Universities</Link></li>
              <li><Link to="/dashboard/upload" className="hover:text-blue-400 transition-colors">Upload Material</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 lg:mb-6">Support</h4>
            <ul className="space-y-3">
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-blue-400 transition-colors">FAQ</Link></li>
              <li><Link to="/login" className="hover:text-blue-400 transition-colors">Login / Register</Link></li>
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-sm text-slate-500 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Student Resource Hub. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}