import { Linkedin, Instagram, Mail } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const socialLinks = [
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/atharva-salpekar-a0998b145', target: '_blank', rel: 'noopener noreferrer' },
    { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/atharva_salpekar?igsh=MW5rcTEyOG5sdHU1bw==', target: '_blank', rel: 'noopener noreferrer' },
  ];

  return (
    <footer id="contact" className="border-t border-border relative" ref={ref}>
      {/* Decorative top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"></div>

      <div className="max-w-[1920px] mx-auto px-4 md:px-8 lg:px-16">
        {/* Main Footer Content */}
        <div className="py-10 md:py-14 lg:py-16">
          {/* CTA */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl tracking-tight mb-4">
              Let's create<br />
              <span className="text-accent relative">
                something amazing
                <motion.div 
                  className="absolute -bottom-1 left-0 right-0 h-px bg-accent"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 1, delay: 0.5 }}
                ></motion.div>
              </span>
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-lg">
              Have a project in mind? Let's collaborate and bring your vision to life.
            </p>
          </motion.div>

          {/* Social + Email row */}
          <motion.div
            className="flex flex-row items-center gap-2 sm:gap-4 flex-nowrap"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Social icons */}
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.target}
                rel={social.rel}
                className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 shrink-0 bg-card border border-border hover:border-accent hover:bg-muted transition-all relative overflow-hidden group"
                aria-label={social.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="absolute top-0 left-0 w-2 h-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute top-0 left-0 w-full h-px bg-accent"></div>
                  <div className="absolute top-0 left-0 w-px h-full bg-accent"></div>
                </div>
                <social.icon size={18} className="sm:w-5 sm:h-5" />
              </motion.a>
            ))}

            {/* Divider */}
            <div className="w-px h-6 sm:h-8 bg-border shrink-0" />

            {/* Email */}
            <motion.a
              href="mailto:atharvabms.01@gmail.com"
              className="flex items-center gap-2 h-10 sm:h-12 px-3 sm:px-4 shrink min-w-0 bg-card border border-border hover:border-accent hover:bg-muted transition-all relative overflow-hidden group text-xs sm:text-sm text-muted-foreground hover:text-accent"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.65 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute top-0 left-0 w-2 h-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute top-0 left-0 w-full h-px bg-accent"></div>
                <div className="absolute top-0 left-0 w-px h-full bg-accent"></div>
              </div>
              <Mail size={16} className="shrink-0" />
              <span className="truncate">atharvabms.01@gmail.com</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border relative">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Portfolio. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}