import { Card } from './ui/Card';
import { Container } from './ui/Container';
import { Button } from './ui/Button';
import { resources } from '../data/resources';
import { Download, Star, BookOpen, User, FileText, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const colorThemes = [
  { bg: 'bg-blue-50', text: 'text-blue-700', hoverBg: 'hover:bg-blue-50', border: 'border-blue-100', icon: 'text-blue-600', gradient: 'from-blue-500 to-blue-600' },
  { bg: 'bg-emerald-50', text: 'text-emerald-700', hoverBg: 'hover:bg-emerald-50', border: 'border-emerald-100', icon: 'text-emerald-600', gradient: 'from-emerald-500 to-emerald-600' },
  { bg: 'bg-purple-50', text: 'text-purple-700', hoverBg: 'hover:bg-purple-50', border: 'border-purple-100', icon: 'text-purple-600', gradient: 'from-purple-500 to-purple-600' },
  { bg: 'bg-rose-50', text: 'text-rose-700', hoverBg: 'hover:bg-rose-50', border: 'border-rose-100', icon: 'text-rose-600', gradient: 'from-rose-500 to-rose-600' },
];

export function PopularResources() {
  return (
    <section className="py-20 md:py-32 bg-[linear-gradient(160deg,#e7eef9_0%,#dde7f4_100%)] overflow-hidden relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <Container>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Trending Study Materials
          </h2>
          <p className="text-lg text-slate-600">
            The most downloaded and highly rated resources passing around campuses right now.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {resources.map((resource, index) => {
            const theme = colorThemes[index % colorThemes.length];
            return (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="h-full"
              >
                <Card className={`flex flex-col h-full shadow-md hover:shadow-2xl transition-all duration-300 border border-slate-200/80 rounded-2xl overflow-hidden bg-white/80 backdrop-blur-sm`}>
                  {/* Decorative Cover */}
                  <div className={`h-24 bg-gradient-to-br ${theme.gradient} relative overflow-hidden flex items-center justify-center`}>
                     <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
                     <FileText className="w-12 h-12 text-white opacity-80 rotate-12 absolute -right-2 -bottom-4 transform scale-150" />
                     <div className="bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-white text-xs font-semibold tracking-wider uppercase border border-white/30 z-10 shadow-sm leading-none">
                       {resource.type}
                     </div>
                  </div>

                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg truncate shadow-sm`}>
                        {resource.course}
                      </span>
                      <div className="flex items-center gap-1.5 px-2 py-1 bg-yellow-50 text-yellow-700 rounded-lg text-xs font-bold shadow-sm border border-yellow-100/50">
                        <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                        {resource.rating}
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-bold text-slate-800 mb-3 line-clamp-2 leading-snug">
                      {resource.title}
                    </h3>
                    
                    <div className="space-y-2 mt-auto pt-4 border-t border-slate-50">
                      <div className="flex items-center gap-2.5 text-sm text-slate-500">
                        <User className={`w-4 h-4 shrink-0 ${theme.icon}`} />
                        <span className="truncate font-medium">{resource.author}</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-sm text-slate-500">
                        <BookOpen className={`w-4 h-4 shrink-0 ${theme.icon}`} />
                        <span className="truncate">{resource.university}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className={`p-4 ${theme.bg} border-t ${theme.border} flex items-center justify-between mt-auto`}>
                    <div className="flex items-center gap-2 text-sm font-semibold shadow-sm px-3 py-1.5 bg-white rounded-lg text-slate-600">
                      <Download className={`w-4 h-4 ${theme.icon}`} />
                      {resource.downloads}
                    </div>
                    <Button variant="ghost" size="sm" className={`rounded-xl shadow-sm bg-white hover:bg-slate-50 border border-slate-200 transition-colors`}>
                      <Download className={`w-4 h-4 ${theme.icon}`} />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <Link 
            to="/browse"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-slate-700 bg-white/85 border border-slate-200 rounded-xl shadow-sm hover:shadow-md hover:bg-white hover:-translate-y-0.5 transition-all duration-200"
          >
            Browse All Resources
            <ArrowRight className="ml-2 w-5 h-5 text-slate-400" />
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}