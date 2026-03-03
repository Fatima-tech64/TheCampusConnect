import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserType } from '../../context/AuthContext';
import { Calendar, Filter, Clock, MapPin } from 'lucide-react';

interface ScheduleSectionProps {
  userType?: UserType;
}

const ScheduleSection: React.FC<ScheduleSectionProps> = ({ userType }) => {
  const [selectedDay, setSelectedDay] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const scheduleEvents = [
    { id: 1, title: 'Joint Inauguration', type: 'ceremony', day: 'friday', time: '11:00 AM', location: 'Seminar Hall', date: '25 Jul' },
    { id: 2, title: 'Oracle Academy Interview', type: 'interview', day: 'tuesday', time: '11:00 AM', location: 'L5 Lab', date: '05 Aug' },
    { id: 3, title: 'Debate Competition', type: 'competition', day: 'tuesday', time: '11:00 AM', location: 'Seminar Hall', date: '05 Aug' },
    { id: 4, title: 'ACM Inauguration', type: 'ceremony', day: 'wednesday', time: '2:00 PM', location: 'Seminar Hall', date: '10 Sep' },
    { id: 5, title: 'Code Feast 4.0', type: 'competition', day: 'friday', time: '11:00 AM', location: 'Online', date: '15-17 Aug' },
    { id: 6, title: 'MERN Workshop', type: 'workshop', day: 'monday', time: 'TBA', location: 'TBA', date: 'TBA' },
  ];

  const days = ['all', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
  const types = ['all', 'ceremony', 'competition', 'workshop', 'interview'];

  const filteredEvents = scheduleEvents.filter(event => {
    const dayMatch = selectedDay === 'all' || event.day === selectedDay;
    const typeMatch = selectedType === 'all' || event.type === selectedType;
    return dayMatch && typeMatch;
  });

  const getEventColor = (type: string) => {
    const colors = {
      ceremony: 'neon-pink',
      competition: 'neon-blue',
      workshop: 'neon-green',
      interview: 'neon-purple',
    };
    return colors[type as keyof typeof colors] || 'neon-blue';
  };

  return (
    <section id="schedule" className="py-20 relative">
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
              Event Schedule
            </span>
            <span className="text-white"> 📅</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Stay organized with our interactive timetable and never miss an important event!
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row gap-6 mb-12"
        >
          <div className="flex-1">
            <label className="block text-gray-300 text-sm font-medium mb-2">
              <Filter className="inline w-4 h-4 mr-2" />
              Filter by Day
            </label>
            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              className="w-full px-4 py-3 bg-cyber-dark border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-neon-pink transition-all"
            >
              {days.map(day => (
                <option key={day} value={day}>
                  {day === 'all' ? 'All Days' : day.charAt(0).toUpperCase() + day.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="block text-gray-300 text-sm font-medium mb-2">
              <Filter className="inline w-4 h-4 mr-2" />
              Filter by Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-4 py-3 bg-cyber-dark border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-neon-pink transition-all"
            >
              {types.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Schedule Grid */}
        <div className="space-y-4">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="glass-effect neon-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`w-3 h-3 rounded-full bg-${getEventColor(event.type)} animate-pulse`} />
                    <h3 className="text-xl font-bold text-white">{event.title}</h3>
                    <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full uppercase">
                      {event.type}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 text-gray-300">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-neon-pink" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-neon-blue" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-neon-green" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  {userType === 'user' && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-neon-gradient text-white font-medium rounded-lg text-sm hover:shadow-lg transition-all"
                    >
                      Add to Calendar
                    </motion.button>
                  )}
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 glass-effect border border-gray-600 text-white font-medium rounded-lg text-sm hover:border-neon-pink transition-all"
                  >
                    View Details
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-6xl mb-4">📭</div>
            <p className="text-xl text-gray-400">No events found with the selected filters.</p>
          </motion.div>
        )}

        {/* Share Schedule */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-bold text-white mb-4">Share Schedule 📧</h3>
          <a 
            href="mailto:friend.ci@mhssce.ac.in"
            className="inline-flex items-center space-x-2 text-neon-blue hover:text-neon-pink transition-colors text-lg font-medium"
          >
            <span>friend.ci@mhssce.ac.in</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ScheduleSection;
