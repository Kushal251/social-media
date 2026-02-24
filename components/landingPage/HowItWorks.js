"use client"
import { motion } from 'motion/react';
import { UserCircle, Edit3, Award } from 'lucide-react';
import { GlassCard } from './GlassCard';

const steps = [
  {
    title: "Create Profile",
    description: "Set up your unique identity with an alias and a customizable avatar. No real names required.",
    icon: UserCircle,
    color: "bg-blue-500",
  },
  {
    title: "Post & Rate",
    description: "Share your thoughts anonymously and rate other users' posts based on quality and honesty.",
    icon: Edit3,
    color: "bg-purple-500",
  },
  {
    title: "Build Reputation",
    description: "Your consistency and quality earn you reputation points, unlocking higher platform status.",
    icon: Award,
    color: "bg-pink-500",
  },
];

export const HowItWorks = () => {
  return (
    <section id='howtowork' className="py-24 px-6 relative overflow-hidden bg-[#0B0B12]">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-white font-poppins mb-4"
          >
            How it <span className="text-purple-500">Works</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 text-lg max-w-2xl mx-auto font-inter"
          >
            A simple three-step process to reclaim your digital voice and build a reputation that actually matters.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <GlassCard className="p-10 h-full flex flex-col items-center text-center group">
                <div className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 font-poppins">{step.title}</h3>
                <p className="text-zinc-500 leading-relaxed font-inter">
                  {step.description}
                </p>
                <div className="mt-8 pt-8 border-t border-white/5 w-full flex justify-center">
                  <span className="text-zinc-700 font-black text-5xl">0{index + 1}</span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
