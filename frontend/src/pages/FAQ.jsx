import { useState } from 'react';
import { Container } from '../components/ui/Container';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

export function FAQ() {
  const faqs = [
    {
      question: "What is Resource Hub?",
      answer: "Resource Hub is an online platform for Ethiopian university students to share, find, and discuss study materials, past exams, and useful notes."
    },
    {
      question: "Is it free to use?",
      answer: "Yes, creating an account and browsing/downloading resources is completely free."
    },
    {
      question: "How do I upload a resource?",
      answer: "First, you need to register and log in. Once logged in, go to your Dashboard and click 'Upload'. You can then upload a PDF, DOC, or image file."
    },
    {
      question: "What kinds of resources are allowed?",
      answer: "We welcome strictly academic and educational materials: textbook references, lecture slides, self-made notes, assignment guides, and past exams."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-16 pb-24 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 -m-32 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 -m-32 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none" />

      <Container className="relative z-10">
        <div className="max-w-3xl flex flex-col mx-auto py-8">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6">
              <HelpCircle className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">Frequently Asked Questions</h1>
            <p className="text-lg text-slate-600">Everything you need to know about the platform and how it works.</p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:border-blue-200 transition-colors duration-300"
              >
                <button 
                  onClick={() => toggleAccordion(idx)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                >
                  <h3 className="text-lg font-semibold text-slate-900 pr-4">{faq.question}</h3>
                  <motion.div
                    animate={{ rotate: activeIndex === idx ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown className={`w-5 h-5 ${activeIndex === idx ? 'text-blue-600' : 'text-slate-400'}`} />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {activeIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-50 mt-2">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

export default FAQ;