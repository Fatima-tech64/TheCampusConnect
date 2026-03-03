import React from 'react';
import { motion } from 'framer-motion';
import { UserType } from '../../context/AuthContext';
import { Sparkles, Zap, Star } from 'lucide-react';

interface HeroSectionProps {
  userType?: UserType;
}

const HeroSection: React.FC<HeroSectionProps> = ({ userType }) => {
  const getHeroMessage = () => {
    switch (userType) {
      case 'admin':
        return 'Admin Dashboard - Manage the Campus Universe 🌌';
      case 'head':
        return 'Department Head Portal - Strategic Campus Overview 👑';
      default:
        return 'Turn your MHSSCOE journey into a cinematic adventure—explore events, connect with communities, and amplify campus life! 🚀';
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Subtle Mesh Gradient Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-indigo-600/10 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] -right-[10%] w-[50%] h-[70%] rounded-full bg-purple-600/10 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, -40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-[20%] left-[20%] w-[70%] h-[50%] rounded-full bg-pink-600/10 blur-[120px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-8"
        >
          {/* Floating Icons - Softened Opacity */}
          <div className="flex justify-center space-x-8 mb-8 opacity-80">
            <motion.div
              animate={{ rotate: 360, y: [-5, 5, -5] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="w-10 h-10 text-indigo-400" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360, y: [5, -5, 5] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Zap className="w-10 h-10 text-purple-400" />
            </motion.div>
            <motion.div
              animate={{ rotate: 360, y: [-3, 7, -3] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
              <Star className="w-10 h-10 text-pink-400" />
            </motion.div>
          </div>

          {/* Main Title - Subtle Gradient & Removed harsh pulse */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="cyber-text text-6xl md:text-8xl lg:text-9xl font-black mb-6 tracking-tight"
          >
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              MHSSCOE
            </span>
            <br />
            <span className="text-white/90">in Sync</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl lg:text-3xl text-gray-300/90 max-w-4xl mx-auto leading-relaxed font-light"
          >
            {getHeroMessage()}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12"
          >
            <motion.button
              onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-2xl text-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Explore Events ✨
            </motion.button>
            
            <motion.button
              onClick={() => document.getElementById('social')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 glass-effect border border-white/10 text-white font-semibold rounded-2xl text-lg hover:bg-white/5 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Join Communities 🌟
            </motion.button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-60"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-1 h-3 bg-white/50 rounded-full mt-2"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
