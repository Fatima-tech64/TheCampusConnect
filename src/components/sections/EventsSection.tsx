import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserType } from '../../context/AuthContext';
import { Calendar, MapPin, Clock, Plus, Edit, Trash2, Users } from 'lucide-react';

interface EventsSectionProps {
  userType?: UserType;
}

const EventsSection: React.FC<EventsSectionProps> = ({ userType }) => {
  const [events, setEvents] = useState([
    {
      id: 1,
      name: 'Joint Inauguration – Programmers Club & CSI',
      location: 'Seminar Hall',
      time: '11 AM',
      date: '25-07-2025',
      emoji: '🎪',
      registrations: 45,
      color: 'neon-pink',
    },
    {
      id: 2,
      name: 'ACM Inauguration',
      location: 'Seminar Hall',
      time: '2 PM',
      date: '10-09-2025',
      emoji: '🚀',
      registrations: 32,
      color: 'neon-blue',
    },
    {
      id: 3,
      name: 'Oracle Academy Interview',
      location: 'L5 Lab',
      time: '11 AM',
      date: '05-08-2025',
      emoji: '💼',
      registrations: 18,
      color: 'neon-green',
    },
    {
      id: 4,
      name: 'Debate Competition',
      location: 'Seminar Hall',
      time: '11 AM',
      date: '05-08-2025',
      emoji: '🎯',
      registrations: 67,
      color: 'neon-purple',
    },
    {
      id: 5,
      name: 'Code Feast 4.0',
      location: 'Online',
      time: '11 AM',
      date: '15–17 Aug 2025',
      emoji: '💻',
      registrations: 123,
      color: 'neon-pink',
    },
    {
      id: 6,
      name: 'MERN Stack Workshop',
      location: 'Details Soon',
      time: 'TBA',
      date: 'Coming Soon',
      emoji: '⚛️',
      registrations: 0,
      color: 'neon-blue',
    },
  ]);

  const canManageEvents = userType === 'admin' || userType === 'head';

  const handleRegister = (eventId: number) => {
    if (userType === 'user') {
      setEvents(events.map(event => 
        event.id === eventId 
          ? { ...event, registrations: event.registrations + 1 }
          : event
      ));
    }
  };

  return (
    <section id="events" className="py-20 relative">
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
              Campus Events
            </span>
            <span className="text-white"> 🎪</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {canManageEvents 
              ? 'Manage and monitor all campus events from your dashboard'
              : 'Discover amazing events happening around campus and join the excitement!'
            }
          </p>
        </motion.div>

        {canManageEvents && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-end mb-8"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-6 py-3 bg-neon-green text-white font-bold rounded-xl hover:shadow-lg transition-all"
            >
              <Plus className="w-5 h-5" />
              <span>Add New Event</span>
            </motion.button>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.03, rotate: 1 }}
              className="glass-effect neon-border rounded-3xl p-6 group hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{event.emoji}</span>
                {canManageEvents && (
                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 text-gray-400 hover:text-neon-blue transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </motion.button>
                  </div>
                )}
              </div>

              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-neon-pink transition-colors">
                {event.name}
              </h3>

              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-3 text-gray-300">
                  <MapPin className="w-5 h-5 text-neon-blue" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <Clock className="w-5 h-5 text-neon-green" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <Calendar className="w-5 h-5 text-neon-pink" />
                  <span>{event.date}</span>
                </div>
                {(canManageEvents || userType === 'user') && (
                  <div className="flex items-center space-x-3 text-gray-300">
                    <Users className="w-5 h-5 text-neon-purple" />
                    <span>{event.registrations} registered</span>
                  </div>
                )}
              </div>

              <motion.button
                onClick={() => handleRegister(event.id)}
                disabled={event.date === 'Coming Soon'}
                className={`w-full py-3 font-bold rounded-xl transition-all duration-300 ${
                  event.date === 'Coming Soon'
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : userType === 'user'
                    ? 'bg-neon-gradient text-white hover:shadow-lg hover:shadow-neon-pink/25'
                    : canManageEvents
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-neon-gradient text-white hover:shadow-lg hover:shadow-neon-pink/25'
                }`}
                whileHover={event.date !== 'Coming Soon' ? { scale: 1.02 } : {}}
                whileTap={event.date !== 'Coming Soon' ? { scale: 0.98 } : {}}
              >
                {event.date === 'Coming Soon' 
                  ? 'Coming Soon ⏰'
                  : userType === 'user'
                  ? 'Register Now ✨'
                  : canManageEvents
                  ? 'Manage Event 🛠️'
                  : 'View Details 👀'
                }
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
