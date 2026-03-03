import React from 'react';
import { motion } from 'framer-motion';
import { UserType } from '../../context/AuthContext';
import { Instagram, Linkedin, Phone, Mail, Users, Crown } from 'lucide-react';

interface SocialSectionProps {
  userType?: UserType;
}

const SocialSection: React.FC<SocialSectionProps> = ({ userType }) => {
  const clubs = [
    {
      id: 1,
      name: 'Programmers Club',
      description: 'Code, Create, Innovate',
      emoji: '💻',
      color: 'neon-blue',
      instagram: '@mhsscoe_programmers',
      linkedin: 'MHSSCOE Programmers Club',
      phone: '+91-9876543210',
      head: 'Rahul Sharma',
      members: 145,
    },
    {
      id: 2,
      name: 'CSI (Computer Society of India)',
      description: 'Advancing Computer Science',
      emoji: '🖥️',
      color: 'neon-green',
      instagram: '@mhsscoe_csi',
      linkedin: 'CSI MHSSCOE Chapter',
      phone: '+91-9876543211',
      head: 'Priya Patel',
      members: 120,
    },
    {
      id: 3,
      name: 'ACM (Association for Computing Machinery)',
      description: 'Computing Excellence',
      emoji: '⚡',
      color: 'neon-pink',
      instagram: '@mhsscoe_acm',
      linkedin: 'ACM MHSSCOE Student Chapter',
      phone: '+91-9876543212',
      head: 'Arjun Kumar',
      members: 98,
    },
    {
      id: 4,
      name: 'IETE (Institution of Electronics)',
      description: 'Electronics & Telecommunications',
      emoji: '📡',
      color: 'neon-purple',
      instagram: '@mhsscoe_iete',
      linkedin: 'IETE MHSSCOE',
      phone: '+91-9876543213',
      head: 'Sneha Singh',
      members: 87,
    },
    {
      id: 5,
      name: 'IEEE (Institute of Electrical)',
      description: 'Electrical Engineering Excellence',
      emoji: '⚙️',
      color: 'neon-blue',
      instagram: '@mhsscoe_ieee',
      linkedin: 'IEEE MHSSCOE Student Branch',
      phone: '+91-9876543214',
      head: 'Vikram Joshi',
      members: 156,
    },
    {
      id: 6,
      name: 'Oracle Academy',
      description: 'Database & Cloud Technologies',
      emoji: '🏛️',
      color: 'neon-green',
      instagram: '@mhsscoe_oracle',
      linkedin: 'Oracle Academy MHSSCOE',
      phone: '+91-9876543215',
      head: 'Anjali Reddy',
      members: 76,
    },
  ];

  return (
    <section id="social" className="py-20 relative">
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
              Campus Clubs
            </span>
            <span className="text-white"> 🌟</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Connect with amazing communities, follow their social media, and be part of something bigger! 
            Join the clubs that inspire you! ✨
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clubs.map((club, index) => (
            <motion.div
              key={club.id}
              initial={{ opacity: 0, y: 50, rotateY: 90 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              whileHover={{ scale: 1.03, rotateY: 5 }}
              className="glass-effect neon-border rounded-3xl p-6 group hover:shadow-2xl transition-all duration-300"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="text-center mb-6">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                  className="text-6xl mb-4"
                >
                  {club.emoji}
                </motion.div>
                <h3 className="cyber-text text-xl font-bold text-white mb-2 group-hover:text-neon-pink transition-colors">
                  {club.name}
                </h3>
                <p className="text-gray-300 text-sm mb-4">{club.description}</p>
                
                <div className="flex items-center justify-center space-x-4 text-sm text-gray-400 mb-6">
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{club.members}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Crown className="w-4 h-4 text-neon-pink" />
                    <span>{club.head}</span>
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="space-y-3">
                <motion.a
                  href={`https://instagram.com/${club.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-3 bg-gradient-to-r from-pink-500 to-purple-600 bg-opacity-20 rounded-xl hover:bg-opacity-30 transition-all group/social"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Instagram className="w-5 h-5 text-pink-400 group-hover/social:animate-pulse" />
                  <span className="text-white font-medium">{club.instagram}</span>
                </motion.a>

                <motion.a
                  href={`https://linkedin.com/company/${club.linkedin.toLowerCase().replace(/\s+/g, '-')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-3 bg-gradient-to-r from-blue-500 to-cyan-500 bg-opacity-20 rounded-xl hover:bg-opacity-30 transition-all group/social"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Linkedin className="w-5 h-5 text-blue-400 group-hover/social:animate-pulse" />
                  <span className="text-white font-medium text-sm">{club.linkedin}</span>
                </motion.a>

                <motion.a
                  href={`tel:${club.phone}`}
                  className="flex items-center space-x-3 p-3 bg-gradient-to-r from-green-500 to-emerald-500 bg-opacity-20 rounded-xl hover:bg-opacity-30 transition-all group/social"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Phone className="w-5 h-5 text-green-400 group-hover/social:animate-pulse" />
                  <span className="text-white font-medium">{club.phone}</span>
                </motion.a>
              </div>

              {/* Join/Manage Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full mt-6 py-3 font-bold rounded-xl transition-all duration-300 ${
                  userType === 'user'
                    ? 'bg-neon-gradient text-white hover:shadow-lg hover:shadow-neon-pink/25'
                    : userType === 'admin' || userType === 'head'
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-neon-gradient text-white hover:shadow-lg hover:shadow-neon-pink/25'
                }`}
              >
                {userType === 'user'
                  ? 'Join Club ✨'
                  : userType === 'admin' || userType === 'head'
                  ? 'Manage Club 🛠️'
                  : 'Learn More 👀'
                }
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <h3 className="cyber-text text-2xl font-bold text-white mb-4">
            Want to start a new club? 🚀
          </h3>
          <p className="text-gray-300 mb-6">
            Contact the student activities office to register your organization
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="mailto:activities@mhssce.ac.in"
              className="flex items-center space-x-2 text-neon-blue hover:text-neon-pink transition-colors text-lg font-medium"
              whileHover={{ scale: 1.05 }}
            >
              <Mail className="w-5 h-5" />
              <span>activities@mhssce.ac.in</span>
            </motion.a>
            <motion.a
              href="tel:+91-9876543200"
              className="flex items-center space-x-2 text-neon-green hover:text-neon-pink transition-colors text-lg font-medium"
              whileHover={{ scale: 1.05 }}
            >
              <Phone className="w-5 h-5" />
              <span>+91-9876543200</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialSection;
