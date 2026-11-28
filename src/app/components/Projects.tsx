import project1Image from 'figma:asset/5731030ccf6d1fee31c015d64f19a6f06464cde6.png';
import project2Image from 'figma:asset/6fdda013ac26aebf2e32c5a5ccf7912ab16a78ff.png';
import project3Image from 'figma:asset/8635c9ea2aa32ad981be977a46a85487bf61fe47.png';
import project4Image from 'figma:asset/d5e8a82cb20602e9300af9bcad851314a0039134.png';
import { ArrowUpRight } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { useNavigate } from 'react-router';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  year: string;
  prototypeUrl?: string;
  ctaText?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Designing a 0→1 Affiliate Growth Module for an AgriTech Marketplace',
    category: 'Mobile App',
    description: 'Designed a scalable affiliate experience spanning onboarding, earning, and engagement, helping onboard 2,038 users, verify 948 affiliates, and generate ₹9.32L in annual revenue.',
    image: project1Image,
    tags: ['AgriTech', 'Mobile App', 'Growth & Engagement'],
    year: '2024',
    prototypeUrl: 'https://www.figma.com/deck/7c7yqZ9JqxhU7RuxCfA4s7/Wavar?node-id=1-392&t=7ap2ucgMMcaz4s1h-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1',
  },
  {
    id: 2,
    title: 'Rebranding & Redesigning a Student Opportunity App for a Scalable MVP Launch',
    category: 'Mobile App',
    description: 'Built a cleaner MVP experience that reduced friction in opportunity discovery while creating a stronger foundation for scalable student and recruiter engagement',
    image: project2Image,
    tags: ['EdTech', 'Mobile App', 'MVP'],
    year: '2024',
    prototypeUrl: 'https://www.figma.com/proto/hjGVmZmF5MQnjFrIEv9e89/Insterra?node-id=162-460&t=wOscje7oRezNWRhU-1&scaling=scale-down-width&content-scaling=fixed&page-id=11%3A3547&starting-point-node-id=162%3A460',
  },
  {
    id: 3,
    title: 'Designing a Cohesive Guest Experience Platform for Smart Hospitality',
    category: 'Mobile & Tablet App',
    description: 'Comprehensive brand identity including logo, color palette, typography, and brand guidelines.',
    image: project3Image,
    tags: ['Hospitality', 'iPad + Mobile', '0→1 Product'],
    year: '2023',
    prototypeUrl: 'https://www.figma.com/proto/qUZKljzaHRqAx36hQZgyjw/Xperio?page-id=2017%3A8148&node-id=2017-8149&viewport=142%2C220%2C0.26&t=iGUpo0t2zweHnlyB-1&scaling=scale-down-width&content-scaling=fixed',
  },
  {
    id: 4,
    title: 'Building an Enterprise Website for AI Hospitality Solutions',
    category: 'Website',
    description: 'Designed a modern, conversion-focused website that showcases AI-powered hospitality solutions, including PMS, guest experience, hotel automation, and enterprise product offerings for luxury properties.',
    image: project4Image,
    tags: ['Enterprise SaaS', 'Website', 'Marketing UX'],
    year: '2023',
    prototypeUrl: 'https://www.figma.com/proto/vWrMANbsR09ig6aVPm9PQS/nTouch?node-id=1-1378&t=6vrXJvLckQN0k1GA-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A1378',
    ctaText: 'View Prototype',
  },
];

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="work" className="pt-8 md:pt-12 lg:pt-16 relative w-full" ref={ref}>
      <div className="max-w-[1920px] mx-auto relative z-10 px-4 md:px-8 lg:px-16">
        {/* Section Header */}
        <motion.div 
          className="mb-16 md:mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <motion.div 
              className="h-px flex-1 bg-border"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            ></motion.div>
            <span className="text-xs text-accent uppercase tracking-widest">Featured Work</span>
            <motion.div 
              className="h-px flex-1 bg-border"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            ></motion.div>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl tracking-tight text-center">
            Selected Projects
          </h2>
        </motion.div>
      </div>

      {/* Scroll Responsive Stacking Projects - Full Width */}
      <div className="relative w-full flex flex-col items-center">
        {projects.map((project, index) => (
          <StickyProjectCard 
            key={project.id} 
            project={project} 
            index={index}
            totalItems={projects.length}
          />
        ))}
      </div>
    </section>
  );
}

function StickyProjectCard({ project, index, totalItems }: { project: Project; index: number; totalItems: number }) {
  const navigate = useNavigate();

  const handleProjectClick = () => {
    if (project.prototypeUrl) {
      navigate(`/case-study/${project.id}`);
    }
  };

  const isLast = index === totalItems - 1;
  // The sticky offset gives a nice cascading stack effect
  // For the last card, we use the same offset as the previous card so it completely covers it
  const topOffset = isLast && index > 0 ? `calc(15vh + ${(index - 1) * 40}px)` : `calc(15vh + ${index * 40}px)`;
  const borderClasses = isLast ? 'border-y' : 'border-t';

  // Consistent, reduced padding across all three sections
  const cardPadding = "p-4 md:p-6 lg:p-8";

  return (
    <div
      className={`sticky w-full bg-background ${borderClasses} border-border flex flex-col lg:flex-row transition-transform duration-500 ease-out group/card`}
      style={{
        top: topOffset,
        zIndex: index + 10,
        marginBottom: '50vh',
      }}
    >
      <div className="w-full flex flex-col lg:flex-row items-center lg:items-stretch min-h-[60vh] h-full">
        {/* Left: Project Number */}
        <div className={`lg:w-2/12 ${cardPadding} flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border bg-background relative overflow-hidden`}>
          {/* Cyberpunk accent: Subtle 4px grid background in the number column */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4px_4px] opacity-40 pointer-events-none z-0"></div>
          
          <div className="flex flex-col relative z-10">
            <span className="text-[10px] text-muted-foreground/50 tracking-[0.2em] mb-2 font-mono uppercase">Id_0{index + 1}</span>
            <span className="text-xl md:text-2xl lg:text-3xl font-medium tracking-tight text-accent">
              0{index + 1}
            </span>
          </div>
          
          {/* Cyberpunk accent: Vertical data string */}
          <div className="hidden lg:block text-[9px] text-muted-foreground/30 font-mono tracking-[0.3em] uppercase origin-bottom-left -rotate-90 translate-y-full whitespace-nowrap relative z-10">
            SEC_0{index + 1} // SYS.RDY
          </div>
        </div>
        
        {/* Middle: Image Frame */}
        <div 
          className={`lg:w-5/12 w-full ${cardPadding} flex items-center justify-center border-b lg:border-b-0 lg:border-r border-border bg-background relative`}
        >
          {/* Cyberpunk accents: Technical Corner Markers */}
          <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-accent/40 pointer-events-none"></div>
          <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-accent/40 pointer-events-none"></div>
          <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-accent/40 pointer-events-none"></div>
          <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-accent/40 pointer-events-none"></div>
          
          <div 
            className="relative w-full aspect-[16/9] md:aspect-[4/3] lg:aspect-[16/9] overflow-hidden group/image cursor-pointer border border-border/40 bg-muted/20"
            onClick={handleProjectClick}
          >
            {/* Cyberpunk hover accent: Subtle scanline overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.15)_50%)] bg-[size:100%_4px] opacity-0 group-hover/image:opacity-100 transition-opacity duration-500 pointer-events-none z-10"></div>
            
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/image:scale-105"
            />
            {/* Minimalist Hover State */}
            <div className="absolute inset-0 border border-transparent group-hover/image:border-accent transition-colors duration-300 pointer-events-none z-20"></div>
          </div>
        </div>
        
        {/* Right: Info */}
        <div className={`lg:w-5/12 ${cardPadding} flex flex-col justify-center bg-background relative`}>
          {/* Small cyberpunk data string at top right */}
          <div className="absolute top-4 right-4 text-[9px] text-muted-foreground/30 font-mono tracking-widest hidden md:block uppercase">
            DATA // {project.year}
          </div>

          <div className="flex flex-col h-full justify-center gap-6 relative z-10">
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, i) => (
                  <span key={i} className="inline-block px-2.5 py-1 text-[9px] md:text-[10px] border border-accent/30 text-accent uppercase tracking-[0.15em] font-mono bg-accent/5">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-xl md:text-2xl xl:text-3xl font-semibold mb-3 tracking-tight leading-snug">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {project.description}
              </p>
            </div>
            
            <button 
              onClick={handleProjectClick} 
              className="self-start flex items-center gap-2 text-foreground border border-border px-5 py-2.5 hover:border-accent hover:text-accent transition-all duration-300 group/btn mt-2 relative overflow-hidden bg-background"
            >
              {/* Button cyberpunk hover effect */}
              <div className="absolute inset-0 bg-accent/5 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out"></div>
              
              <span className="uppercase tracking-[0.15em] text-[10px] md:text-xs font-semibold relative z-10">{project.ctaText || "View Case Study"}</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform relative z-10" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}