import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserType } from '../../context/AuthContext';
import { Send, MessageCircle, User, Mail } from 'lucide-react';

interface ContactSectionProps {
  userType?: UserType;
}

const ContactSection: React.FC<ContactSectionProps> = ({ userType }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setSubmitted(true);
    setIsSubmitting(false);
    setFormData({ name: '', email: '', message: '' });
    
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 relative">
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
              Contact Us
            </span>
            <span className="text-white"> 📧</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Got questions? Ideas? Feedback? We'd love to hear from you! 
            Let's make MHSSCOE even more amazing together! ✨
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-effect neon-border rounded-3xl p-8"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-gray-300">Thanks for reaching out! We'll get back to you soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="text-center mb-8">
                  <h3 className="cyber-text text-2xl font-bold text-white mb-2">
                    Drop us a line! 💌
                  </h3>
                  <p className="text-gray-300">We're always excited to connect with our community</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      <User className="inline w-4 h-4 mr-2" />
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cyber-dark border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-pink focus:border-transparent transition-all"
                      placeholder="What should we call you? 😊"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      <Mail className="inline w-4 h-4 mr-2" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cyber-dark border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-pink focus:border-transparent transition-all"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      <MessageCircle className="inline w-4 h-4 mr-2" />
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 bg-cyber-dark border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-pink focus:border-transparent transition-all resize-none"
                      placeholder="Tell us what's on your mind... 💭"
                      required
                    />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-neon-gradient text-white font-bold rounded-xl hover:shadow-lg hover:shadow-neon-pink/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                  whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Sending your message...</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <Send className="w-5 h-5" />
                      <span>Send Message 🚀</span>
                    </div>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* Student Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="text-center">
              {/* Animated Student Illustration */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="text-9xl mb-8"
              >
                🎓
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="space-y-6"
              >
                <h3 className="cyber-text text-3xl font-bold text-white">
                  We're Here to Help! 🤝
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-effect rounded-2xl p-4 text-center">
                    <div className="text-3xl mb-2">💡</div>
                    <p className="text-sm text-gray-300">Ideas & Suggestions</p>
                  </div>
                  <div className="glass-effect rounded-2xl p-4 text-center">
                    <div className="text-3xl mb-2">🐛</div>
                    <p className="text-sm text-gray-300">Bug Reports</p>
                  </div>
                  <div className="glass-effect rounded-2xl p-4 text-center">
                    <div className="text-3xl mb-2">🤔</div>
                    <p className="text-sm text-gray-300">General Questions</p>
                  </div>
                  <div className="glass-effect rounded-2xl p-4 text-center">
                    <div className="text-3xl mb-2">🎉</div>
                    <p className="text-sm text-gray-300">Event Collaboration</p>
                  </div>
                </div>
                
                <p className="text-gray-300 text-lg">
                  Response time: Usually within 24 hours ⚡
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
