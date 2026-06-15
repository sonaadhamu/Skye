import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'CREATE',
    tagline: 'Ideal for businesses starting their content journey.',
    features: [
      'Instagram Management',
      '8 Reels Per Month',
      '5 Carousel Posts',
      'Content Strategy',
      'Content Scripting',
      'Brand Positioning Support',
      'Monthly Performance Review',
    ],
    popular: false,
  },
  {
    name: 'IMPACT',
    tagline: 'For businesses ready to grow faster.',
    features: [
      'Everything in Create, plus:',
      '12 Reels Per Month',
      '5 Carousel Posts',
      'Advanced Market Research',
      'Content Distribution',
      'Growth Strategy',
      'Monthly Brand Audit',
      'Priority Support',
    ],
    popular: false,
  },
  {
    name: 'DOMINATE',
    tagline: 'For businesses serious about becoming industry leaders.',
    features: [
      'Instagram & LinkedIn',
      '25 Reels Per Month',
      '5 Carousel Posts',
      'YouTube Integration',
      'Multi-platform Content System',
      'Advanced Growth Strategy',
      'Authority Building',
      'Personal Branding Support',
      'Weekly Reviews & Dedicated Sessions',
    ],
    popular: true,
  },
];

export const Pricing = () => {
  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Partnerships</h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Transparent pricing frameworks for businesses serious about growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative p-8 md:p-10 rounded-[2rem] flex flex-col h-full ${
                plan.popular
                  ? 'bg-gradient-to-b from-white/10 to-white/5 border border-white/20'
                  : 'bg-white/[0.02] border border-white/5'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent-primary text-white text-xs font-bold uppercase tracking-widest py-1.5 px-4 rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xs font-sans text-text-secondary uppercase tracking-widest font-semibold mb-2">Plan {index + 1}</h3>
                <h4 className="text-3xl font-display font-bold mb-4">{plan.name}</h4>
                <p className="text-text-secondary text-sm leading-relaxed h-10">{plan.tagline}</p>
              </div>

              <div className="flex-grow">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <Check className="w-5 h-5 text-accent-secondary shrink-0" />
                      <span className={i === 0 && plan.popular ? 'font-semibold text-white' : 'text-text-secondary'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="tel:9345904015"
                className={`w-full inline-flex items-center justify-center px-6 py-4 text-sm font-semibold rounded-full transition-all duration-300 mt-auto ${
                  plan.popular
                    ? 'bg-white text-bg-deep hover:bg-accent-primary hover:text-white'
                    : 'bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                Call for quote
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
