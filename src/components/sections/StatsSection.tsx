import React from 'react';
import { motion } from 'framer-motion';
import { UserType } from '../../context/AuthContext';
import { Users, Building, Calendar, Trophy } from 'lucide-react';

interface StatsSectionProps {
  userType?: UserType;
}

const StatsSection: React.FC<StatsSectionProps> = ({ userType }) => {
  const getStats = () => {
    switch (userType) {
      case 'admin':
        return [
          { icon: Users, label: 'Total Students', value: '1,847', color: 'neon-blue' },
          { icon: Building, label: 'Organizations', value: '7', color: 'neon-green' },
          { icon: Calendar, label: 'Events Managed', value: '24', color: 'neon-pink' },
          { icon: Trophy, label: 'Active Registrations', value: '156', color: 'neon-purple' },
        ];
      case 'head':
        return [
          { icon: Building, label: 'Department Programs', value: '7', color: 'neon-pink' },
          { icon: Users, label: 'Faculty Members', value: '45', color: 'neon-blue' },
          { icon: Calendar, label: 'Academic Events', value: '12', color: 'neon-green' },
          { icon: Trophy, label: 'Success Rate', value: '94%', color: 'neon-purple' },
        ];
      default:
        return [
          { icon: Building, label: 'Organizations', value: '7', color: 'neon-blue' },
          { icon: Users, label: 'Students', value: '1.8k', color: 'neon-green' },
          { icon: Calendar, label: 'Upcoming Events', value: '6', color: 'neon-pink' },
          { icon: Trophy, label: 'Active Clubs', value: '6', color: 'neon-purple' },
        ];
    }
  };

  const stats = getStats();

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="glass-effect neon-border rounded-2xl p-6 text-center group hover:shadow-lg transition-all duration-300"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 bg-opacity-20"
              >
                <stat.icon className={`w-8 h-8 text-${stat.color} group-hover:animate-pulse`} />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="cyber-text text-3xl lg:text-4xl font-black text-white mb-2"
              >
                {stat.value}
              </motion.div>
              
              <p className="text-gray-300 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
