import React from 'react';
import { motion } from 'motion/react';

const steps = [
  {
    num: '01',
    title: 'Research',
    desc: 'Understand your market, competitors, audience, and opportunities.',
  },
  {
    num: '02',
    title: 'Position',
    desc: 'Create a unique brand position that differentiates you.',
  },
  {
    num: '03',
    title: 'Create',
    desc: 'Develop branding, content, messaging, and assets.',
  },
  {
    num: '04',
    title: 'Scale',
    desc: 'Increase visibility, authority, trust, and growth.',
  },
];

export const Process = () => {
  return (
    <section id="process" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20 md:w-1/2"
        >
          <h2 className="text-accent-primary font-medium tracking-wide text-sm uppercase mb-3">How We Work</h2>
          <h3 className="text-4xl md:text-5xl font-bold">The Skye Method</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              <div className="text-7xl font-display font-bold text-white/5 mb-6 leading-none">
                {step.num}
              </div>
              <h4 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <span className="text-accent-primary text-sm font-sans font-medium uppercase tracking-widest">Step {step.num}</span>
              </h4>
              <h5 className="text-xl font-semibold mb-3">{step.title}</h5>
              <p className="text-text-secondary leading-relaxed">{step.desc}</p>
              
              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-[35px] left-[100px] w-[calc(100%-80px)] h-[1px] bg-gradient-to-r from-white/10 via-white/10 to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
