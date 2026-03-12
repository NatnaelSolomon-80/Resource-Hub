import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { motion } from 'framer-motion';
import { Target, Users, BookOpen, Sparkles } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

export function About() {
  const { user } = useContext(AuthContext);

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      desc: "To democratize education by making high-quality study materials easily accessible to every university student across Ethiopia, regardless of their location.",
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      icon: Users,
      title: "Community Driven",
      desc: "We believe in the power of peer-to-peer knowledge. The Hub relies on students helping other students by sharing valuable resources that guarantee mutual success.",
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    },
    {
      icon: BookOpen,
      title: "Quality Resources",
      desc: "From past exams to complete lecture notes, we ensure materials are meticulously organized by university, course, and type to save you crucial study time.",
      color: "text-purple-600",
      bg: "bg-purple-50"
    }
  ];

  return (
    <div className="min-h-screen bg-white pb-24 font-sans">
      {/* Hero Header Section */}
      <section className="relative pt-20 pb-32 overflow-hidden border-b border-slate-100 bg-slate-50">
        <div className="absolute top-0 right-0 -m-32 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50" />
        <div className="absolute top-0 left-0 -m-32 w-96 h-96 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50" />
        
        <Container className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-6 pointer-events-none">
              <Sparkles className="w-4 h-4" />
              Empowering Students
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
              About Student Resource Hub
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
              Welcome to the largest collaborative academic network in the country. We are dedicated to providing a platform where students can easily share and discover study materials.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Grid Features Section */}
      <section className="pt-20">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.2 }}
                  whileHover={{ y: -8 }}
                  className="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
                >
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3 ${item.bg} ${item.color}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-32 max-w-4xl mx-auto text-center bg-slate-900 rounded-3xl p-12 lg:p-16 relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
            <div className="relative z-10">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Ready to Ace Your Exams?</h2>
              <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of students who are already sharing knowledge and getting better grades together.
              </p>
              {user ? (
                <Link to="/browse" className="inline-block bg-blue-600 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:bg-blue-500 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200">
                  Browse Premium Resources
                </Link>
              ) : (
                <Link to="/register" className="inline-block bg-white text-slate-900 font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200">
                  Join the Network for Free
                </Link>
              )}
            </div>
          </motion.div>
        </Container>
      </section>
    </div>
  );
}

export default About;
