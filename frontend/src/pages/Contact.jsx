import { Container } from '../components/ui/Container';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, MessageSquare } from 'lucide-react';

export function Contact() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 flex items-center pt-8 pb-20 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-emerald-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 pointer-events-none" />

      <Container className="relative z-10 w-full">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">Get in Touch</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Have questions, suggestions, or want to report an issue? We'd love to hear from you. Drop us a message below.
            </p>
          </motion.div>
          
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Left Contact Info Column */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:w-1/3 flex flex-col gap-6"
            >
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-5">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Email Us</h3>
                <p className="text-slate-500 mb-4 text-sm leading-relaxed">We typically reply within 24 hours during working days.</p>
                <a href="mailto:support@resourcehub.edu" className="font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                  support@resourcehub.edu
                </a>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-5">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Office Location</h3>
                <p className="text-slate-500 mb-4 text-sm leading-relaxed">Available for scheduled academic partnerships.</p>
                <span className="font-semibold text-slate-700">
                  Addis Ababa, Ethiopia
                </span>
              </div>
            </motion.div>

            {/* Right Form Column */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:w-2/3"
            >
              <div className="bg-white rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 p-8 md:p-10">
                <div className="flex items-center gap-3 mb-8">
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                  <h2 className="text-2xl font-bold text-slate-900">Send a Message</h2>
                </div>

                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-slate-700">Your Name</label>
                      <Input placeholder="John Doe" className="w-full bg-slate-50" />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-slate-700">Email Address</label>
                      <Input type="email" placeholder="john@university.edu" className="w-full bg-slate-50" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700">Subject</label>
                    <Input placeholder="How can we help?" className="w-full bg-slate-50" />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700">Message</label>
                    <textarea 
                      className="block w-full rounded-xl border-slate-200 py-3.5 px-4 text-slate-800 placeholder-slate-400 bg-slate-50 shadow-sm transition-all duration-200 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 sm:text-base border outline-none resize-y min-h-[160px]"
                      placeholder="Write your details here..."
                    ></textarea>
                  </div>

                  <Button variant="primary" type="submit" size="lg" className="w-full sm:w-auto px-10 rounded-xl">
                    <span className="flex items-center justify-center gap-2">
                      <Send className="w-4 h-4" />
                      Send Message
                    </span>
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Contact;
