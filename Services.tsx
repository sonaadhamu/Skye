import React from 'react';
import { motion } from 'motion/react';

export const TextSection1 = () => {
  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Attention Gets You Seen.<br />
            <span className="text-white/40">Trust Gets You Chosen.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="flex flex-col gap-6 text-lg text-text-secondary leading-relaxed"
        >
          <p>Most businesses focus on getting noticed.</p>
          <p>The businesses that win focus on becoming trusted.</p>
          <p>Your audience forms an opinion before they ever contact you.</p>
          <p className="text-white font-medium">
            Through branding, storytelling, content, and positioning, we help businesses become the obvious choice in their market.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
