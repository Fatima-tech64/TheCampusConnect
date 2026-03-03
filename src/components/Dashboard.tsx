import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Navigation from './Navigation';
import HeroSection from './sections/HeroSection';
import StatsSection from './sections/StatsSection';
import EventsSection from './sections/EventsSection';
import ScheduleSection from './sections/ScheduleSection';
import ContactSection from './sections/ContactSection';
import MapSection from './sections/MapSection';
import SocialSection from './sections/SocialSection';
import AboutSection from './sections/AboutSection';
import CommunityHighlights from './sections/CommunityHighlights';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-cyber-gradient custom-scrollbar">
      <Navigation />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        <HeroSection userType={user?.type} />
        <StatsSection userType={user?.type} />
        <EventsSection userType={user?.type} />
        <ScheduleSection userType={user?.type} />
        <ContactSection userType={user?.type} />
        <MapSection userType={user?.type} />
        <SocialSection userType={user?.type} />
        <CommunityHighlights />
        <AboutSection />
      </motion.div>
    </div>
  );
};

export default Dashboard;
