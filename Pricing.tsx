import React from 'react';
import { motion } from 'motion/react';
import { Logo } from './Logo';

export const Footer = () => {
  return (
    <footer className="bg-bg-deep py-16 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4"
        >
          <Logo className="text-4xl" />
          <p className="text-text-secondary font-medium mt-2">
            Building Brands People Trust.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12 md:gap-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-2">Navigation</h4>
            <a href="#home" className="text-text-secondary hover:text-white transition-colors">Home</a>
            <a href="#about" className="text-text-secondary hover:text-white transition-colors">About</a>
            <a href="#services" className="text-text-secondary hover:text-white transition-colors">Services</a>
            <a href="#process" className="text-text-secondary hover:text-white transition-colors">Process</a>
            <a href="tel:9345904015" className="text-text-secondary hover:text-white transition-colors">Contact</a>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-2">Social</h4>
            <a href="#" className="text-text-secondary hover:text-white transition-colors">Instagram</a>
            <a href="#" className="text-text-secondary hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="text-text-secondary hover:text-white transition-colors">YouTube</a>
          </motion.div>
        </div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="max-w-7xl mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-secondary/60"
      >
        <p>© {new Date().getFullYear()} Skye Agency. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </motion.div>
    </footer>
  );
};
