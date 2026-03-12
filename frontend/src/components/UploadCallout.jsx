import { Container } from './ui/Container';
import { Button } from './ui/Button';
import { UploadCloud } from 'lucide-react';
import { Link } from 'react-router-dom';

export function UploadCallout() {
  return (
    <section id="upload" className="py-20 relative overflow-hidden bg-[linear-gradient(160deg,#e4ecf8_0%,#d8e3f2_100%)]">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-25" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(30,64,175,0.22) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      <div className="absolute -left-24 top-12 h-64 w-64 rounded-full bg-blue-200/35 blur-3xl" />
      <div className="absolute right-10 bottom-0 h-56 w-56 rounded-full bg-cyan-200/30 blur-3xl" />
           
      <Container className="relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 bg-[linear-gradient(135deg,#2563eb_0%,#1e3a8a_100%)] p-8 md:p-12 rounded-3xl backdrop-blur-sm border border-blue-300/45 shadow-[0_18px_40px_rgba(30,64,175,0.28)]">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Have Notes to Share?
            </h2>
            <p className="text-blue-100/95 text-lg max-w-2xl">
              Help your peers succeed. Upload your lecture notes, past exam papers, or study guides and contribute to the community.
            </p>
          </div>
          
          <div className="shrink-0">
            <Link to="/dashboard/upload">
              <Button variant="secondary" size="lg" className="gap-2 shadow-lg hover:-translate-y-0.5 transition-transform duration-200">
                <UploadCloud className="w-5 h-5 text-blue-600" />
                Upload Resource Now
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}