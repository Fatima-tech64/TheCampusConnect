import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserType } from '../../context/AuthContext';
import { MapPin, Building, Navigation, Info } from 'lucide-react';

interface MapSectionProps {
  userType?: UserType;
}

const MapSection: React.FC<MapSectionProps> = ({ userType }) => {
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

  const locations = [
    { id: 'seminar-hall', name: 'Seminar Hall', building: 'Main Building', emoji: '🎪', events: 3, coordinates: { x: 45, y: 30 } },
    { id: 'alma-latifi', name: 'Alma Latifi Hall', building: 'Academic Block', emoji: '🏛️', events: 1, coordinates: { x: 30, y: 50 } },
    { id: 'l1-lab', name: 'L1 Lab', building: 'Lab Building', emoji: '💻', events: 0, coordinates: { x: 60, y: 40 } },
    { id: 'l5-lab', name: 'L5 Lab', building: 'Lab Building', emoji: '🔬', events: 1, coordinates: { x: 65, y: 45 } },
    { id: 'library', name: 'Central Library', building: 'Library Block', emoji: '📚', events: 0, coordinates: { x: 35, y: 70 } },
    { id: 'sports-complex', name: 'Sports Complex', building: 'Sports Building', emoji: '🏃', events: 0, coordinates: { x: 70, y: 60 } },
  ];

  const buildings = [
    { name: 'Main Building', count: 2 },
    { name: 'Academic Block', count: 1 },
    { name: 'Lab Building', count: 3 },
  ];

  return (
    <section id="map" className="py-20 relative">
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
              Campus Map
            </span>
            <span className="text-white"> 🗺️</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Navigate your way around MHSSCOE campus with our interactive map featuring all event locations!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Interactive Map */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-effect neon-border rounded-3xl p-8 h-96 lg:h-[500px] relative overflow-hidden"
            >
              {/* Campus Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyber-purple to-cyber-blue opacity-20" />
              
              {/* Campus Layout */}
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full absolute inset-0"
                style={{ filter: 'drop-shadow(0 0 10px rgba(0, 255, 255, 0.3))' }}
              >
                {/* Campus Buildings */}
                <rect x="20" y="20" width="25" height="15" fill="rgba(128, 0, 255, 0.3)" rx="2" />
                <rect x="55" y="30" width="20" height="25" fill="rgba(255, 0, 128, 0.3)" rx="2" />
                <rect x="25" y="60" width="30" height="20" fill="rgba(0, 255, 128, 0.3)" rx="2" />
                
                {/* Campus Roads */}
                <path d="M 0 35 Q 50 35 100 35" stroke="rgba(0, 255, 255, 0.2)" strokeWidth="0.5" fill="none" />
                <path d="M 45 0 Q 45 50 45 100" stroke="rgba(0, 255, 255, 0.2)" strokeWidth="0.5" fill="none" />
              </svg>

              {/* Location Markers */}
              {locations.map((location, index) => (
                <motion.div
                  key={location.id}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.2 }}
                  className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 ${
                    selectedLocation === location.id ? 'z-20' : 'z-10'
                  }`}
                  style={{
                    left: `${location.coordinates.x}%`,
                    top: `${location.coordinates.y}%`,
                  }}
                  onClick={() => setSelectedLocation(selectedLocation === location.id ? null : location.id)}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-lg ${
                      location.events > 0 
                        ? 'bg-neon-pink shadow-lg shadow-neon-pink/50' 
                        : 'bg-gray-600'
                    } ${selectedLocation === location.id ? 'ring-2 ring-neon-blue' : ''}`}
                  >
                    {location.emoji}
                  </motion.div>
                  
                  {location.events > 0 && (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -top-1 -right-1 w-4 h-4 bg-neon-blue rounded-full flex items-center justify-center text-xs font-bold text-white"
                    >
                      {location.events}
                    </motion.div>
                  )}
                </motion.div>
              ))}

              {/* Location Info Popup */}
              {selectedLocation && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute top-4 right-4 glass-effect neon-border rounded-xl p-4 max-w-xs z-30"
                >
                  {(() => {
                    const location = locations.find(l => l.id === selectedLocation);
                    return location ? (
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-2xl">{location.emoji}</span>
                          <div>
                            <h4 className="font-bold text-white">{location.name}</h4>
                            <p className="text-sm text-gray-300">{location.building}</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-400">
                          {location.events > 0 
                            ? `${location.events} upcoming events`
                            : 'No upcoming events'
                          }
                        </p>
                      </div>
                    ) : null;
                  })()}
                </motion.div>
              )}
            </motion.div>
          </div>

          {/* Location List */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-effect neon-border rounded-2xl p-6"
            >
              <h3 className="cyber-text text-xl font-bold text-white mb-4 flex items-center">
                <Building className="w-5 h-5 mr-2 text-neon-blue" />
                Campus Buildings
              </h3>
              <div className="space-y-2">
                {buildings.map((building, index) => (
                  <div key={building.name} className="flex justify-between items-center text-gray-300">
                    <span>{building.name}</span>
                    <span className="text-neon-pink font-bold">{building.count}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="glass-effect neon-border rounded-2xl p-6"
            >
              <h3 className="cyber-text text-xl font-bold text-white mb-4 flex items-center">
                <Navigation className="w-5 h-5 mr-2 text-neon-green" />
                Quick Stats
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Total Venues</span>
                  <span className="text-neon-blue font-bold">6</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Active Event Locations</span>
                  <span className="text-neon-pink font-bold">4</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Campus Buildings</span>
                  <span className="text-neon-green font-bold">3</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="glass-effect neon-border rounded-2xl p-6"
            >
              <h3 className="cyber-text text-xl font-bold text-white mb-4 flex items-center">
                <Info className="w-5 h-5 mr-2 text-neon-purple" />
                How to Use
              </h3>
              <div className="space-y-2 text-sm text-gray-300">
                <p>🎯 Click on map markers to view location details</p>
                <p>🔥 Red markers indicate venues with upcoming events</p>
                <p>📍 Gray markers show available facilities</p>
                <p>🎪 Numbers show event count at each location</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
