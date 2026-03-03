import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Lightbulb, Target } from 'lucide-react';

const AboutSection: React.FC = () => {
  const team = [
    { name: 'Shaikh Fatima Zahra', role: 'Lead Developer', emoji: '👩‍💻' },
    { name: 'Aaliya Idrisi', role: 'UI/UX Designer', emoji: '🎨' },
    { name: 'Midhat Qureishi', role: 'Backend Engineer', emoji: '⚙️' },
    { name: 'Rafiya Shaikh', role: 'Product Manager', emoji: '📋' },
  ];

  const values = [
    { icon: Users, title: 'Unity', description: 'Bringing students, clubs, and opportunities together' },
    { icon: Lightbulb, title: 'Innovation', description: 'Creating modern solutions for campus life' },
    { icon: Target, title: 'Purpose', description: 'Simplifying event discovery and participation' },
    { icon: Heart, title: 'Community', description: 'Building stronger connections across MHSSCOE' },
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="cyber-text text-5xl md:text-6xl font-black mb-6">
            <span className="bg-neon-gradient bg-clip-text text-transparent">
              About Us
            </span>
            <span className="text-white"> 💫</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Meet the passionate MHSSCOE students who built TheCampusConnect to revolutionize campus life!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="glass-effect neon-border rounded-3xl p-8">
              <h3 className="cyber-text text-3xl font-bold text-white mb-6">Our Story 📖</h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  We are four passionate MHSSCOE students who noticed a gap in how campus events 
                  and communities were connected. Too many amazing opportunities were getting lost 
                  in the noise, and students were missing out on experiences that could shape their futures.
                </p>
                <p>
                  <span className="text-neon-pink font-semibold">TheCampusConnect</span> was born 
                  from our desire to create a centralized platform where every student can easily 
                  discover events, connect with clubs, and amplify their campus experience.
                </p>
                <p>
                  Our goal is simple: <span className="text-neon-blue font-semibold">unite students, 
                  clubs, and opportunities on one vibrant platform</span> that makes campus life 
                  more accessible, engaging, and fun for everyone! ✨
                </p>
              </div>
            </div>
          </motion.div>

          {/* Team */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="glass-effect neon-border rounded-2xl p-6 text-center group"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  className="text-4xl mb-3"
                >
                  {member.emoji}
                </motion.div>
                <h4 className="font-bold text-white mb-2 group-hover:text-neon-pink transition-colors">
                  {member.name}
                </h4>
                <p className="text-sm text-gray-400">{member.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h3 className="cyber-text text-3xl font-bold text-center text-white mb-12">
            Our Values 🌟
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-effect neon-border rounded-2xl p-6 text-center group"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                  className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-gradient-to-r from-neon-pink to-neon-blue bg-opacity-20 group-hover:shadow-lg transition-all"
                >
                  <value.icon className="w-8 h-8 text-neon-pink group-hover:animate-pulse" />
                </motion.div>
                <h4 className="font-bold text-white mb-2 group-hover:text-neon-blue transition-colors">
                  {value.title}
                </h4>
                <p className="text-sm text-gray-300">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <div className="glass-effect neon-border rounded-3xl p-8 max-w-4xl mx-auto">
            <h3 className="cyber-text text-3xl font-bold text-white mb-4">
              Let's Build the Future Together! 🚀
            </h3>
            <p className="text-gray-300 mb-6 text-lg">
              Have ideas for new features? Want to collaborate? Found a bug? 
              We'd love to hear from you and make TheCampusConnect even better!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                whileHover={{ scale: 1.05, rotate: 1 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-neon-gradient text-white font-bold rounded-xl hover:shadow-lg hover:shadow-neon-pink/25 transition-all"
              >
                Get in Touch 💌
              </motion.button>
              <motion.button
                onClick={() => document.getElementById('social')?.scrollIntoView({ behavior: 'smooth' })}
                whileHover={{ scale: 1.05, rotate: -1 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 glass-effect border border-neon-blue text-white font-bold rounded-xl hover:border-neon-pink hover:bg-white hover:bg-opacity-10 transition-all"
              >
                Follow Our Journey 📱
              </motion.button>
            </div>
            
            <div className="mt-8 text-center">
              <p className="text-gray-400 text-sm">
                Made with ❤️ by MHSSCOE students, for MHSSCOE students
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
