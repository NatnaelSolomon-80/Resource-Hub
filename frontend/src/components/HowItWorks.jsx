import { Container } from './ui/Container';
import { Search, Download, Share2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const colorThemes = {
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', step: 'text-emerald-500', shadow: 'hover:shadow-emerald-500/10' },
  blue: { bg: 'bg-blue-50', text: 'text-blue-600', step: 'text-blue-500', shadow: 'hover:shadow-blue-500/10' },
  indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', step: 'text-indigo-500', shadow: 'hover:shadow-indigo-500/10' },
};

export function HowItWorks() {
  const steps = [
    {
      title: "Search & Browse",
      description: "Find study materials by university, subject, or course using our fast search.",
      icon: Search,
      theme: colorThemes.blue,
    },
    {
      title: "Download Materials",
      description: "Get instant access to high-quality notes, projects, and past exams to improve your grades.",
      icon: Download,
      theme: colorThemes.emerald,
    },
    {
      title: "Upload & Share",
      description: "Help other students by uploading your own study resources and notes.",
      icon: Share2,
      theme: colorThemes.indigo,
    }
  ];

  return (
    <section className="py-24 bg-[linear-gradient(150deg,#e8eff9_0%,#e1eaf6_100%)] border-t border-slate-200/70 overflow-hidden relative">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 -m-48 w-96 h-96 bg-sky-100 rounded-full mix-blend-multiply filter blur-3xl opacity-55 z-0" />
      <div className="absolute bottom-0 left-0 -m-48 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 z-0" />

      <Container className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-5 tracking-tight">
            How It Works
          </h2>
          <p className="text-lg text-slate-500">
            A simple automated workflow designed to connect you with the resources you need, instantly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8 relative">
          {/* Connector line for desktop - updated for cleaner flow inside cards */}
          <div className="hidden md:block absolute top-[68px] left-[20%] right-[20%] h-[2px] bg-gradient-to-r from-transparent via-slate-200 to-transparent -z-10" />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                key={idx} 
                className="relative group"
              >
                <motion.div 
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`bg-white/75 backdrop-blur-sm p-8 rounded-3xl border border-slate-200/80 min-h-full transition-all duration-300 shadow-sm hover:shadow-xl ${step.theme.shadow}`}
                >
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${step.theme.bg} ${step.theme.text}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  
                  <span className={`text-sm font-bold tracking-widest uppercase mb-3 block ${step.theme.step}`}>
                    Step {idx + 1}
                  </span>
                  
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">
                    {step.title}
                  </h3>
                  
                  <p className="text-slate-500 leading-relaxed text-[15px]">
                    {step.description}
                  </p>
                </motion.div>
                
                {/* Arrow connector for desktop */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-6 transform -translate-y-1/2 z-10 text-slate-300">
                    <ArrowRight className="w-8 h-8" strokeWidth={1.5} />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <Link 
            to="/browse"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-blue-600 rounded-xl shadow-lg shadow-blue-500/30 hover:bg-blue-700 hover:-translate-y-0.5 transition-all duration-200"
          >
            Browse Study Materials
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}