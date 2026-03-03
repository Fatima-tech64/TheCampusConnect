import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Code, Trophy, Star } from 'lucide-react';

const CommunityHighlights: React.FC = () => {
  const highlights = [
    {
      id: 1,
      title: 'Debate Competition',
      description: 'Sharpen argumentation skills and express your thoughts with confidence',
      icon: MessageSquare,
      color: 'neon-pink',
      participants: '67 students',
      status: 'upcoming',
    },
    {
      id: 2,
      title: 'Code Feast 4.0',
      description: 'Showcase coding talent and compete with the best programmers',
      icon: Code,
      color: 'neon-blue',
      participants: '123 developers',
      status: 'registration-open',
    },
    {
      id: 3,
      title: 'Innovation Awards',
      description: 'Recognizing outstanding student projects and achievements',
      icon: Trophy,
      color: 'neon-green',
      participants: '45 projects',
      status: 'completed',
    },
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
              Community Highlights
            </span>
            <span className="text-white"> ⭐</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Celebrate the amazing achievements and ongoing activities of our vibrant MHSSCOE community!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.id}
              initial={{ opacity: 0, y: 50, rotateX: 45 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="glass-effect neon-border rounded-3xl p-8 group relative overflow-hidden"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Background Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br from-${highlight.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
              
              {/* Floating Icon */}
              <motion.div
                animate={{ 
                  y: [-10, 10, -10],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  delay: index * 0.5 
                }}
                className={`inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-gradient-to-r from-${highlight.color} to-neon-purple bg-opacity-20 group-hover:shadow-lg group-hover:shadow-${highlight.color}/25 transition-all`}
              >
                <highlight.icon className={`w-8 h-8 text-${highlight.color} group-hover:animate-pulse`} />
              </motion.div>

              {/* Status Badge */}
              <div className="absolute top-4 right-4">
                <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wide ${
                  highlight.status === 'upcoming' ? 'bg-yellow-500 text-yellow-900' :
                  highlight.status === 'registration-open' ? 'bg-green-500 text-green-900' :
                  'bg-blue-500 text-blue-900'
                }`}>
                  {highlight.status.replace('-', ' ')}
                </span>
              </div>

              <h3 className="cyber-text text-2xl font-bold text-white mb-4 group-hover:text-neon-pink transition-colors">
                {highlight.title}
              </h3>

              <p className="text-gray-300 mb-6 leading-relaxed">
                {highlight.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Star className={`w-4 h-4 text-${highlight.color}`} />
                  <span className="text-gray-400 text-sm">{highlight.participants}</span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 py-2 bg-gradient-to-r from-${highlight.color} to-neon-purple text-white font-medium rounded-lg text-sm hover:shadow-lg transition-all`}
                >
                  Learn More
                </motion.button>
              </div>

              {/* Animated Border Effect */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute -top-1 -left-1 w-8 h-8 border-2 border-neon-pink rounded-full opacity-50"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-1 -right-1 w-6 h-6 border-2 border-neon-blue rounded-full opacity-30"
              />
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="glass-effect neon-border rounded-3xl p-8 max-w-3xl mx-auto">
            <h3 className="cyber-text text-3xl font-bold text-white mb-4">
              Be Part of Something Amazing! 🚀
            </h3>
            <p className="text-gray-300 mb-6 text-lg">
              Join our community events and make your mark at MHSSCOE. 
              Every participation counts towards building a stronger, more connected campus!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05, rotate: 1 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-neon-gradient text-white font-bold rounded-xl hover:shadow-lg hover:shadow-neon-pink/25 transition-all"
              >
                View All Events 🎪
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, rotate: -1 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 glass-effect border border-neon-blue text-white font-bold rounded-xl hover:border-neon-pink hover:bg-white hover:bg-opacity-10 transition-all"
              >
                Join a Club ⭐
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CommunityHighlights;
