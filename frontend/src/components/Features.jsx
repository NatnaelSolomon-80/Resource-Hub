import { Container } from './ui/Container';
import { features } from '../data/features';
import { motion } from 'framer-motion';

const bentoStyles = [
  "md:col-span-2 md:row-span-1 bg-gradient-to-br from-blue-50/50 to-blue-100/50",
  "md:col-span-1 md:row-span-2 bg-gradient-to-br from-indigo-50/80 to-purple-50/50",
  "md:col-span-1 md:row-span-2 bg-gradient-to-br from-emerald-50/50 to-teal-50/50",
  "md:col-span-2 md:row-span-1 bg-gradient-to-br from-amber-50/50 to-orange-50/50",
];

const iconStyles = [
  "bg-blue-600 text-blue-50 shadow-blue-500/30",
  "bg-indigo-600 text-indigo-50 shadow-indigo-500/30",
  "bg-emerald-600 text-emerald-50 shadow-emerald-500/30",
  "bg-amber-500 text-amber-50 shadow-amber-500/30",
];

export function Features() {
  return (
    <section className="py-24 md:py-32 bg-[linear-gradient(155deg,#e6edf8_0%,#dde7f4_100%)] relative overflow-hidden">
      {/* Soft background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-100/55 rounded-full blur-[100px] -z-10 pointer-events-none" />
      
      <Container>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Why Use Student Resource Hub?
          </h2>
          <p className="text-lg text-slate-600">
            We built this platform to make academic life easier, faster, and more collaborative for students across the country.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 auto-rows-fr">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            const bentoClass = bentoStyles[idx % bentoStyles.length];
            const iconClass = iconStyles[idx % iconStyles.length];
            
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5, scale: 1.01 }}
                className={`rounded-3xl p-8 lg:p-10 border border-slate-200/75 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col backdrop-blur-sm ${bentoClass}`}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-lg ${iconClass}`}>
                  <Icon className="w-7 h-7" />
                </div>
                
                <div className={idx === 1 || idx === 2 ? "mt-auto" : ""}>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-lg">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}