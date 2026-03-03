"use client"
import { motion } from 'motion/react';
import { GlassCard } from './GlassCard';
import { useModal } from '@/context/ModalContext';

export const CTASection = () => {
  const { openLogin } = useModal()
  return (
    <section className="py-15 px-6 relative bg-[#0B0B12]">
      <div className="max-w-5xl mx-auto relative">
        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[400px] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
        
        <GlassCard className="p-14 md:p-24 text-center border-purple-500/20 overflow-hidden" hoverEffect={false}>
          {/* Subtle background pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
          
          <div className="relative z-10">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-black text-white font-poppins mb-8"
            >
              Ready to Join <br /><span className="text-purple-500">Unseen?</span>
            </motion.h2>
            
           
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center gap-6"
            >
              <button onClick={openLogin}  className="group relative flex items-center gap-3 bg-white text-zinc-900 font-bold px-7 py-3 rounded-2xl hover:bg-zinc-100 transition-all hover:scale-[1.02] shadow-[0_20px_40px_-10px_rgba(255,255,255,0.2)]">
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Sign in with Google
              </button>
             
            </motion.div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
};
