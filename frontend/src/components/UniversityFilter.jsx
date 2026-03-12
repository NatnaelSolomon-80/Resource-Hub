import { Card } from './ui/Card';
import { Container } from './ui/Container';
import { Button } from './ui/Button';
import { universities } from '../data/universities';
import { Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function UniversityFilter() {
  return (
    <section id="universities" className="relative overflow-hidden py-16 md:py-24 bg-[linear-gradient(160deg,#e7eef9_0%,#dfe8f5_100%)] border-y border-slate-200/80">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(59,130,246,0.14),transparent_30%),radial-gradient(circle_at_18%_86%,rgba(14,165,233,0.10),transparent_34%)]" />
      <Container>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Find Resources by University
          </h2>
          <p className="text-lg text-slate-600">
            Access materials specifically tailored to your university's curriculum and past exams.
          </p>
        </motion.div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {universities.map((uni, index) => (
            <motion.div
              key={uni.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={`/browse?university=${uni.id}`} className="block h-full group">
                <Card className="p-6 h-full cursor-pointer flex items-start gap-4 transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1 bg-white/80 border-slate-200/80 backdrop-blur-sm">
                  <div className="p-3 bg-white border border-slate-100 shadow-sm text-blue-600 rounded-lg shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight mb-1 group-hover:text-blue-600 transition-colors duration-300">
                      {uni.shortName}
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-1 mb-2" title={uni.name}>
                      {uni.name}
                    </p>
                    <div className="text-sm font-medium text-blue-600">
                      {uni.resourceCount.toLocaleString()} resources
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="relative z-10 mt-12 text-center"
        >
          <Link to="/universities">
            <Button variant="outline" size="lg" className="hover:bg-blue-50 transition-colors">
              See All Universities
            </Button>
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}