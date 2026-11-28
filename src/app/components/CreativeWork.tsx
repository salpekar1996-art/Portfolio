import { motion, useInView, AnimatePresence } from 'motion/react';
import { useRef, useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { X } from 'lucide-react';

import killacore from 'figma:asset/3ce4e136c0bc39af4db811dec2c79a1e9300b5ec.png';
import forgeaiLogo from 'figma:asset/7fce79f71c7c0322c9ff6d085fbf4494548ff064.png';
import insterraLogo from 'figma:asset/9643e099e52ece1ee84472acc824d6723a701e71.png';
import jccLogo from 'figma:asset/355b96f9c2119ad94c15d57e6dc3f3968a42fb0e.png';
import xperioLogo from 'figma:asset/deb3fed791b4002256408aa73c17bba4111492fe.png';

import ceasefireFinal from '../../imports/Ceasefire_FINAL_.png';
import image8 from '../../imports/image-8.png';

import art1 from '../../imports/IMG_20200918_122520_122_2.jpg';
import art2 from '../../imports/IMG_20210124_233223_533.jpg';
import art3 from '../../imports/IMG_20210508_195722_905.jpg';
import art4 from '../../imports/IMG_20210620_203321_453.jpg';
import art5 from '../../imports/IMG_20210930_120326_123.jpg';
import art6 from '../../imports/IMG_20211231_232747_967.jpg';
import art7 from '../../imports/IMG_20221225_212752_559.jpg';
import art8 from '../../imports/IMG_20230106_192557_978.jpg';
import art10 from '../../imports/IMG_20230430_150500_589.jpg';

import folderSvgPaths from '../../imports/Folder/svg-ybcwm0ic8t';

interface CreativeItem {
  id: number;
  title: string;
  type: string;
  category: 'illustrations' | 'graphic' | 'art';
  image: string;
}

const creativeItems: CreativeItem[] = [
  { id: 1, title: 'Killacore — Album Art', type: 'Illustration', category: 'illustrations', image: killacore },
  { id: 2, title: 'Ceasefire', type: 'Illustration', category: 'illustrations', image: ceasefireFinal },
  { id: 3, title: 'Character Illustration', type: 'Illustration', category: 'illustrations', image: image8 },
  { id: 7, title: 'Forge AI', type: 'Logo Design', category: 'graphic', image: forgeaiLogo },
  { id: 8, title: 'Insterra', type: 'Logo Design', category: 'graphic', image: insterraLogo },
  { id: 9, title: 'JCC Construction', type: 'Logo Design', category: 'graphic', image: jccLogo },
  { id: 10, title: 'Xperio', type: 'Logo Design', category: 'graphic', image: xperioLogo },
  { id: 11, title: 'Art Piece 1', type: 'Art', category: 'art', image: art1 },
  { id: 12, title: 'Art Piece 2', type: 'Art', category: 'art', image: art2 },
  { id: 13, title: 'Art Piece 3', type: 'Art', category: 'art', image: art3 },
  { id: 14, title: 'Art Piece 4', type: 'Art', category: 'art', image: art4 },
  { id: 15, title: 'Art Piece 5', type: 'Art', category: 'art', image: art5 },
  { id: 16, title: 'Art Piece 6', type: 'Art', category: 'art', image: art6 },
  { id: 17, title: 'Art Piece 7', type: 'Art', category: 'art', image: art7 },
  { id: 18, title: 'Art Piece 8', type: 'Art', category: 'art', image: art8 },
  { id: 20, title: 'Art Piece 10', type: 'Art', category: 'art', image: art10 },
];

type FilterType = 'illustrations' | 'graphic' | 'art';

const categories: { value: FilterType; label: string; colSpan: string }[] = [
  { value: 'illustrations', label: 'Illustrations', colSpan: 'col-span-12 md:col-span-4' },
  { value: 'graphic', label: 'Graphic Design', colSpan: 'col-span-12 md:col-span-4' },
  { value: 'art', label: 'Art', colSpan: 'col-span-12 md:col-span-4' },
];

export function CreativeWork() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState<FilterType | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleToggle = (value: FilterType) => {
    if (activeFilter === value) {
      setActiveFilter(null);
    } else {
      setActiveFilter(value);
    }
  };

  return (
    <section 
      id="creative" 
      className="py-8 md:py-12 lg:py-16 px-4 md:px-8 lg:px-16 relative bg-background z-20" 
      ref={ref}
      onMouseMove={handleMouseMove}
    >
      {/* Base Grayscale Grid - Always visible, subtle */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            url("data:image/svg+xml,%3Csvg width='56' height='56' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M28 24v9M24 28h9' stroke='rgba(255,255,255,0.12)' stroke-width='1'/%3E%3C/svg%3E"),
            linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 1px, transparent 1px)
          `,
          backgroundSize: '56px 56px',
          backgroundPosition: '-28px -28px, 0 0, 0 0',
        }}
      />

      {/* Interactive Accent Grid - Desktop only, masks to mouse */}
      <div
        className="absolute inset-0 pointer-events-none hidden md:block"
        style={{
          backgroundImage: `
            url("data:image/svg+xml,%3Csvg width='56' height='56' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M28 24v9M24 28h9' stroke='rgba(247,255,0,0.55)' stroke-width='1'/%3E%3C/svg%3E"),
            linear-gradient(to right, rgba(247, 255, 0, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(247, 255, 0, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '56px 56px',
          backgroundPosition: '-28px -28px, 0 0, 0 0',
          maskImage: `radial-gradient(circle 400px at ${mousePos.x}px ${mousePos.y}px, black 0%, rgba(0, 0, 0, 0.5) 40%, transparent 80%)`,
          WebkitMaskImage: `radial-gradient(circle 400px at ${mousePos.x}px ${mousePos.y}px, black 0%, rgba(0, 0, 0, 0.5) 40%, transparent 80%)`,
        }}
      />

      <div className="max-w-[1920px] mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          className="mb-8 md:mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center mb-4">
            <span className="text-xs text-accent uppercase tracking-widest">Independent Explorations</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl tracking-tight text-center">
            Creative Lab
          </h2>
        </motion.div>

        {/* Bento Grid Folders */}
        <motion.div 
          className="grid grid-cols-12 gap-4 md:gap-6 lg:gap-8 mb-12 justify-center max-w-[1400px] mx-auto"
          layout
        >
          {categories.map((cat) => {
            const isActive = activeFilter === cat.value;

            return (
              <FolderCard
                key={cat.value}
                label={cat.label}
                category={cat.value}
                isActive={isActive}
                colSpan="col-span-12 md:col-span-4"
                onClick={() => handleToggle(cat.value)}
                items={creativeItems.filter(item => item.category === cat.value)}
                totalCount={creativeItems.filter(item => item.category === cat.value).length}
              />
            );
          })}
        </motion.div>

        {/* Overlay box for active folder */}
        <AnimatePresence>
          {activeFilter && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-background/80 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveFilter(null)}
            >
              <motion.div
                className="w-full max-w-6xl max-h-[90vh] bg-background border border-accent flex flex-col shadow-2xl overflow-hidden"
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header when open */}
                <div className="flex flex-row items-start justify-between p-6 border-b border-accent/30 gap-4 bg-muted/20">
                  <div>
                    <h3 className="text-2xl md:text-4xl uppercase tracking-tighter font-bold text-accent drop-shadow-[0_0_8px_rgba(247,255,0,0.5)]">
                      {categories.find(c => c.value === activeFilter)?.label}
                    </h3>
                    <div className="text-xs text-accent/70 tracking-widest font-mono uppercase mt-2">
                      SYS.ARCHIVE.{activeFilter} // {creativeItems.filter(item => item.category === activeFilter).length} FILES LOADED
                    </div>
                  </div>
                  <button 
                    className="text-accent hover:text-background border border-accent/50 hover:bg-accent p-2 transition-colors flex-shrink-0"
                    onClick={() => setActiveFilter(null)}
                  >
                    <X size={20} strokeWidth={1.5} />
                  </button>
                </div>
                
                {/* Items Grid */}
                <div className="p-6 overflow-y-auto flex-1 min-h-0">
                  <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-6 space-y-4 md:space-y-6">
                    {creativeItems
                      .filter(item => item.category === activeFilter)
                      .map((item, index) => (
                        <CreativeCard key={item.id} item={item} index={index} />
                      ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

function FolderCard({ 
  label, 
  category, 
  isActive,
  onClick, 
  colSpan, 
  items, 
  totalCount 
}: { 
  label: string; 
  category: string; 
  isActive: boolean;
  onClick: () => void; 
  colSpan: string;
  items: CreativeItem[];
  totalCount: number;
}) {
  return (
    <motion.div 
      className={`relative cursor-pointer group flex flex-col ${colSpan} aspect-[442/315]`}
      onClick={onClick}
      layout
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: '1200px' }}
    >
      <motion.div
        className="w-full h-full flex flex-col origin-center"
        initial="rest"
        animate="rest"
        whileHover="hover"
        whileTap="tap"
        variants={{
          rest: { rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1 },
          hover: { rotateX: 18, rotateY: -12, rotateZ: 2, scale: 1.05 },
          tap: { rotateX: 8, rotateY: -4, rotateZ: 1, scale: 0.96 }
        }}
        transition={{ type: "spring", stiffness: 200, damping: 25, mass: 1 }}
        style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
      >
      
      {/* Folder Back Cover */}
      <motion.div 
        className="absolute inset-0 flex flex-col pointer-events-none origin-bottom"
        variants={{
          rest: { z: -1, rotateX: 0 },
          hover: { z: -1, rotateX: 10 },
          tap: { z: -1, rotateX: 5 }
        }}
        transition={{ type: "spring", stiffness: 200, damping: 25, mass: 1 }}
        style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
      >
        <div className="absolute inset-0">
          <svg className="block w-full h-full text-foreground/10 group-hover:text-foreground/30 transition-colors duration-300" fill="var(--color-muted)" preserveAspectRatio="none" viewBox="0 0 442.772 316.12">
            <path d={folderSvgPaths.p3bd3b00} stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </div>
      </motion.div>

      {/* Folder Inner Pages (Files coming out) */}
      <motion.div 
        className="absolute top-[10%] left-[2%] right-[2%] bottom-[2%] bg-muted border border-border/50 pointer-events-none overflow-hidden flex items-center justify-center origin-bottom shadow-md" 
        variants={{
          rest: { z: -1, y: -15, x: 0, rotateZ: -1, rotateX: 0 },
          hover: { z: 5, y: -60, x: 10, rotateZ: -4, rotateX: -10 },
          tap: { z: 2, y: -30, x: 5, rotateZ: -2, rotateX: -5 }
        }}
        transition={{ type: "spring", stiffness: 200, damping: 25, mass: 1 }}
        style={{ willChange: 'transform' }}
      >
        {items[0] && (
          <img src={items[0].image} alt="" className="w-full h-full object-cover opacity-60 grayscale mix-blend-multiply" />
        )}
      </motion.div>
      
      <motion.div 
        className="absolute top-[10%] left-[4%] right-[4%] bottom-[2%] bg-muted border border-border/50 pointer-events-none overflow-hidden flex items-center justify-center origin-bottom shadow-lg" 
        variants={{
          rest: { z: -1, y: -8, x: 0, rotateZ: 1, rotateX: 0 },
          hover: { z: 10, y: -30, x: -10, rotateZ: 3, rotateX: -20 },
          tap: { z: 5, y: -15, x: -5, rotateZ: 1, rotateX: -10 }
        }}
        transition={{ type: "spring", stiffness: 200, damping: 25, mass: 1 }}
        style={{ willChange: 'transform' }}
      >
        {items[1] && (
          <img src={items[1].image} alt="" className="w-full h-full object-cover opacity-60 grayscale mix-blend-multiply" />
        )}
      </motion.div>

      {/* FRONT COVER */}
      <motion.div 
        className="flex flex-col w-full h-full origin-bottom relative z-20" 
        variants={{
          rest: { z: 0, rotateX: 0 },
          hover: { z: 0, rotateX: -35 },
          tap: { z: 0, rotateX: -15 }
        }}
        transition={{ type: "spring", stiffness: 200, damping: 25, mass: 1 }}
        style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
      >
      
        <div className="absolute inset-0 pointer-events-none drop-shadow-md">
          <svg className="block w-full h-full text-foreground/20 group-hover:text-foreground/40 transition-colors duration-300" fill="var(--color-background)" preserveAspectRatio="none" viewBox="0 0 442.772 316.12">
            <path d={folderSvgPaths.p3bd3b00} stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </div>

        {/* Folder Content Overlay */}
        <div className="relative z-10 flex flex-col h-full w-full p-[6%] pb-[8%]">
          {/* Tab Text */}
          <div className="absolute top-[5%] left-[6%] flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-muted-foreground group-hover:bg-foreground transition-colors" />
            <span className="text-[10px] md:text-xs font-bold tracking-[1.2px] uppercase text-muted-foreground group-hover:text-foreground transition-colors">
              DIR_{category.substring(0, 3).toUpperCase()}
            </span>
          </div>

          {/* Mobile Tap Indicator */}
          <div className="absolute top-[6%] right-[6%] md:hidden flex items-center gap-2 text-accent">
            <motion.span 
              className="text-[10px] font-bold tracking-[2px] uppercase"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              [ TAP ]
            </motion.span>
          </div>

          {/* Folder Divider Line (matching the Figma design) */}
          <div className="absolute top-[24%] left-0 right-0 border-t border-border group-hover:border-foreground/30 transition-colors pointer-events-none" />

          {/* Folder Body */}
          <div className="flex flex-col flex-grow justify-center mt-[15%]">
            <motion.div layout="position" className="relative z-10 w-full flex flex-col">
              <h3 className="text-3xl md:text-[36px] uppercase tracking-[-1.8px] font-bold text-foreground leading-[40px]">
                {label}
              </h3>
              <p className="mt-2 text-sm md:text-[16px] text-muted-foreground uppercase leading-[24px]">
                {totalCount} FILES DETECTED
              </p>
            </motion.div>
          </div>

          <motion.div layout="position" className="relative z-10 flex justify-between items-end w-full mt-auto">
            <div className="text-[10px] md:text-[12px] text-muted-foreground tracking-[1.2px] opacity-50 uppercase leading-[16px]">
              SYS.ARCHIVE.{category}
            </div>
            <div className="text-xl md:text-[20px] transition-transform duration-300 text-muted-foreground group-hover:translate-x-2 leading-[28px]">
              →
            </div>
          </motion.div>
        </div>
      </motion.div>
      </motion.div>
    </motion.div>
  )
}

function CreativeCard({ item, index }: { item: CreativeItem; index: number }) {
  const className = [
    "group relative overflow-hidden bg-muted break-inside-avoid",
  ].join(" ");

  return (
    <motion.div 
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <div className="relative w-full overflow-hidden">
        <ImageWithFallback
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="w-full h-auto block object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          style={{ willChange: 'transform' }}
        />
        
        {/* Yellow accent border on hover */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 border border-accent" />
      </div>
    </motion.div>
  );
}
