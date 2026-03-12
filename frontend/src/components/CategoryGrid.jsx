import { Card } from './ui/Card';
import { Container } from './ui/Container';
import { categories } from '../data/categories';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function CategoryGrid() {
  const MotionDiv = motion.div;

  const colorMap = {
    blue: {
      bg: 'bg-blue-50/70',
      text: 'text-blue-600',
      hoverBg: 'group-hover:bg-blue-600',
      hoverText: 'group-hover:text-blue-700',
      border: 'hover:border-blue-200',
      glow: 'from-blue-100/50',
      iconBg: 'bg-blue-100',
      chip: 'bg-blue-50/50'
    },
    purple: {
      bg: 'bg-purple-50/70',
      text: 'text-purple-600',
      hoverBg: 'group-hover:bg-purple-600',
      hoverText: 'group-hover:text-purple-700',
      border: 'hover:border-purple-200',
      glow: 'from-purple-100/50',
      iconBg: 'bg-purple-100',
      chip: 'bg-purple-50/50'
    },
    emerald: {
      bg: 'bg-emerald-50/70',
      text: 'text-emerald-600',
      hoverBg: 'group-hover:bg-emerald-600',
      hoverText: 'group-hover:text-emerald-700',
      border: 'hover:border-emerald-200',
      glow: 'from-emerald-100/50',
      iconBg: 'bg-emerald-100',
      chip: 'bg-emerald-50/50'
    },
    amber: {
      bg: 'bg-amber-50/70',
      text: 'text-amber-600',
      hoverBg: 'group-hover:bg-amber-600',
      hoverText: 'group-hover:text-amber-700',
      border: 'hover:border-amber-200',
      glow: 'from-amber-100/50',
      iconBg: 'bg-amber-100',
      chip: 'bg-amber-50/50'
    },
    rose: {
      bg: 'bg-rose-50/70',
      text: 'text-rose-600',
      hoverBg: 'group-hover:bg-rose-600',
      hoverText: 'group-hover:text-rose-700',
      border: 'hover:border-rose-200',
      glow: 'from-rose-100/50',
      iconBg: 'bg-rose-100',
      chip: 'bg-rose-50/50'
    }
  };

  return (
    <section id="browse" className="relative overflow-hidden py-16 md:py-24 bg-[linear-gradient(160deg,#eaf0f9_0%,#e4ebf6_100%)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_20%,rgba(59,130,246,0.14),transparent_35%),radial-gradient(circle_at_88%_85%,rgba(14,165,233,0.12),transparent_34%)]" />
      <Container>
        <MotionDiv
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative z-10 mb-10 lg:mb-14 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Browse by Category
            </h2>
            <p className="text-lg text-slate-600">
              Find the exact materials you need for your courses, organized by type for quick access.
            </p>
          </div>
          <Link to="/browse" className="text-blue-600 font-medium hover:text-blue-700 flex items-center justify-center sm:justify-start gap-1">
            View all categories <ArrowRight className="w-4 h-4" />
          </Link>
        </MotionDiv>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            const colors = colorMap[category.color] || colorMap.blue;
            
            return (
              <MotionDiv
                key={category.id}
                initial={{ opacity: 0, y: 26, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
              >
                <Link
                  to={`/browse?type=${encodeURIComponent(category.name)}`}
                  className="block group outline-none"
                >
                  <Card
                    className={`h-full relative overflow-hidden p-6 flex flex-col items-start text-left cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-xl ${colors.border} ${colors.bg}`}
                  >
                    {/* Background glow effect on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${colors.glow} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl -z-10`} />

                    <div className={`p-3 ${colors.iconBg} ${colors.text} rounded-xl mb-4 ${colors.hoverBg} group-hover:text-white transition-all duration-300 group-hover:scale-110 shadow-sm`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className={`text-xl font-bold text-slate-900 mb-2 ${colors.hoverText} transition-colors`}>
                      {category.name}
                    </h3>
                    <p className="text-slate-600 mb-6 flex-grow">
                      {category.description}
                    </p>

                    <div className="w-full flex items-center justify-between mt-auto z-10">
                      <span className={`text-sm font-medium ${colors.text} ${colors.chip} px-3 py-1 rounded-full border border-white/50 group-hover:bg-white transition-colors`}>
                        {category.count.toLocaleString()} resources
                      </span>
                      <ArrowRight className={`w-5 h-5 ${colors.text} opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300`} />
                    </div>
                  </Card>
                </Link>
              </MotionDiv>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
