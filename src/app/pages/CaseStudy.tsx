import { useParams, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink } from 'lucide-react';

const caseStudies = {
  '1': {
    title: 'Wavar - Designing an Affiliate Lifecycle Module for an Agri B2B Platform',
    category: 'Web Design',
    year: '2024',
    prototypeUrl: 'https://embed.figma.com/deck/7c7yqZ9JqxhU7RuxCfA4s7/Wavar?node-id=1-392&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&embed-host=share&hide-ui=1',
  },
  '2': {
    title: 'Rebranding & Redesigning a Student Opportunity App for a Scalable MVP Launch',
    category: 'Mobile Design',
    year: '2024',
    prototypeUrl: 'https://embed.figma.com/proto/hjGVmZmF5MQnjFrIEv9e89/Insterra?node-id=162-460&t=wOscje7oRezNWRhU-1&scaling=scale-down-width&content-scaling=fixed&page-id=11%3A3547&starting-point-node-id=162%3A460&embed-host=share&hide-ui=1',
  },
  '3': {
    title: 'Designing a Cohesive Guest Experience Platform for Smart Hospitality',
    category: 'Branding',
    year: '2023',
    prototypeUrl: 'https://embed.figma.com/proto/qUZKljzaHRqAx36hQZgyjw/Xperio?page-id=2017%3A8148&node-id=2017-8149&viewport=142%2C220%2C0.26&t=iGUpo0t2zweHnlyB-1&scaling=scale-down-width&content-scaling=fixed&embed-host=share&hide-ui=1',
  },
  '4': {
    title: 'nTouch - Elevate Your Hotel\'s Legacy with Artificial Intelligence',
    category: 'Website',
    year: '2023',
    prototypeUrl: 'https://embed.figma.com/proto/vWrMANbsR09ig6aVPm9PQS/nTouch?node-id=1-1378&t=Mjmyt8TQAOvqxIhJ-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A1378&embed-host=share&hide-ui=1',
  },
};

export function CaseStudy() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  
  const caseStudy = projectId ? caseStudies[projectId as keyof typeof caseStudies] : null;

  if (!caseStudy) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl mb-4">Case Study Not Found</h1>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-accent text-accent-foreground hover:scale-105 transition-transform"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      {/* Iframe Container */}
      <motion.main 
        className="h-screen w-screen fixed inset-0 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <iframe
          src={caseStudy.prototypeUrl}
          className="w-full h-full border-0"
          allowFullScreen
          title={caseStudy.title}
        />
      </motion.main>

      {/* Back Button - Floating */}
      <motion.button
        onClick={() => navigate('/')}
        className="fixed top-4 left-4 md:top-8 md:left-8 z-50 flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 bg-background/90 backdrop-blur-sm border border-border hover:bg-accent hover:text-accent-foreground hover:border-accent transition-colors group"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowLeft size={18} className="md:w-5 md:h-5 group-hover:-translate-x-1 transition-transform" />
        <span className="text-xs md:text-sm font-medium">Back</span>
      </motion.button>
    </div>
  );
}