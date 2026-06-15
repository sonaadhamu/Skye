import React from 'react';
import { motion } from 'motion/react';

export const FinalCTA = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-accent-primary/5"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-primary/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-7xl font-bold mb-8 leading-[1.1]"
        >
          Ready To Become<br />The <span className="text-accent-primary">Trusted</span> Choice?
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-2 text-xl md:text-2xl text-text-secondary mb-12 font-medium"
        >
          <p>Let's build a brand people remember.</p>
          <p>Let's build a brand people trust.</p>
          <p className="text-white">Let's build a brand that grows.</p>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6, delay: 0.2 }}
        >
          <a
            href="tel:9345904015"
            className="inline-flex items-center justify-center px-10 py-5 text-lg font-bold rounded-full bg-white text-bg-deep hover:bg-accent-primary hover:text-white hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_0_40px_rgba(0,168,255,0.2)]"
          >
            Book A Strategy Call
          </a>
        </motion.div>
      </div>
    </section>
  );
};
