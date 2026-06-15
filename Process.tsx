import React from 'react';
import { motion } from 'motion/react';

export const Stats = () => {
  const stats = [
    { value: '5+M', label: 'Content Views Generated' },
    { value: '15+', label: 'Brands Supported' },
    { value: '500+', label: 'Content Assets Produced' },
    { value: '5+', label: 'Industries Served' },
  ];

  return (
    <section className="py-24 relative z-10 bg-bg-deep/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="text-center md:text-left flex flex-col items-center md:items-start"
          >
            <div className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-3 tracking-tight">
              {stat.value}
            </div>
            <div className="text-sm md:text-base font-medium text-text-secondary max-w-[150px]">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
