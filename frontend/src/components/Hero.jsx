import { Search, ArrowRight, Upload, Star, GraduationCap, Building2 } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Container } from './ui/Container';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import learningImg from '../assets/Learnig.png';

export function Hero() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const MotionDiv = motion.div;

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/browse?search=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(145deg,#edf2fa_0%,#e6edf8_45%,#dee6f2_100%)] pt-16 pb-24 lg:pt-24 lg:pb-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(59,130,246,0.22),transparent_36%),radial-gradient(circle_at_85%_22%,rgba(14,165,233,0.16),transparent_32%),radial-gradient(circle_at_50%_100%,rgba(99,102,241,0.14),transparent_40%)]" />
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-blue-200/35 blur-3xl" />
      <div className="absolute right-0 top-10 h-56 w-56 rounded-full bg-cyan-200/30 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-52 w-52 rounded-full bg-indigo-200/25 blur-3xl" />
      <div className="absolute inset-0 opacity-[0.20] [background-image:radial-gradient(rgba(51,65,85,0.22)_1px,transparent_1px)] [background-size:28px_28px]" />
      
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column: Content via Framer Motion slide-in */}
          <MotionDiv 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-8 text-center lg:text-left"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Share Knowledge, <br className="hidden lg:block"/>
              <span className="text-blue-600">Study Smarter</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              The largest academic resource sharing platform for university students in Ethiopia. 
              Access lecture notes, past exams, and study guides instantly.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto lg:mx-0">
              <div className="flex items-center justify-center lg:justify-start gap-2 rounded-xl border border-slate-300/70 bg-white/65 px-3 py-2 text-sm text-slate-700 shadow-sm backdrop-blur-sm">
                <Star className="h-4 w-4 text-amber-500" />
                <span><span className="font-semibold text-slate-900">10,000+</span> resources</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2 rounded-xl border border-slate-300/70 bg-white/65 px-3 py-2 text-sm text-slate-700 shadow-sm backdrop-blur-sm">
                <GraduationCap className="h-4 w-4 text-blue-600" />
                <span><span className="font-semibold text-slate-900">3,500</span> students</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2 rounded-xl border border-slate-300/70 bg-white/65 px-3 py-2 text-sm text-slate-700 shadow-sm backdrop-blur-sm">
                <Building2 className="h-4 w-4 text-indigo-600" />
                <span><span className="font-semibold text-slate-900">25</span> universities</span>
              </div>
            </div>

            <form onSubmit={handleSearch} className="max-w-2xl mx-auto lg:mx-0 bg-white p-2 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row gap-2">
              <Input 
                type="text"
                placeholder="Search by course name, code, or subject..."
                icon={Search}
                className="border-none shadow-none focus:ring-0 w-full"
                aria-label="Search resources"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button type="submit" variant="primary" size="lg" className="sm:w-auto w-full shrink-0">
                Search
              </Button>
            </form>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link to="/browse">
                <Button variant="primary" size="lg" className="gap-2 w-full sm:w-auto hidden sm:flex">
                  Browse Resources <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/dashboard/upload">
                <Button variant="outline" size="lg" className="gap-2 w-full sm:w-auto">
                  <Upload className="w-5 h-5" /> Upload Material
                </Button>
              </Link>
            </div>
            
          </MotionDiv>

          {/* Right Column: High Quality Vector Image via Framer Motion slide-in */}
          <MotionDiv 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="flex justify-center lg:justify-end relative"
          >
             {/* Decorative background blob */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-blue-200/60 via-sky-100/45 to-indigo-100/60 rounded-full blur-3xl -z-10 opacity-90"></div>
             
             <img 
               src={learningImg} 
               alt="Students studying collaboratively" 
               className="w-full max-w-md lg:max-w-xl h-auto object-contain relative z-10 drop-shadow-xl"
             />
          </MotionDiv>
        </div>
      </Container>
    </section>
  );
}