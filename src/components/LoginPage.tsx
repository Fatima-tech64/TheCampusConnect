import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth, UserType } from '../context/AuthContext';
import { Sparkles, Users, Shield, Crown } from 'lucide-react';

const LoginPage: React.FC = () => {
  const [selectedUserType, setSelectedUserType] = useState<UserType>('user');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const userTypes = [
    { type: 'user' as UserType, label: 'Student', icon: Users, color: 'indigo-400', description: 'Join events & connect' },
    { type: 'admin' as UserType, label: 'Admin', icon: Shield, color: 'purple-400', description: 'Manage events & users' },
    { type: 'head' as UserType, label: 'Department Head', icon: Crown, color: 'pink-400', description: 'Strategic oversight' },
  ];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const success = await login(email, password, selectedUserType);
      if (success) {
        navigate('/dashboard');
      } else {
        setError('Invalid credentials. Use password: password123');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cyber-gradient flex items-center justify-center p-4 overflow-hidden relative">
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
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-6xl mx-auto relative z-10"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-12"
        >
          <h1 className="cyber-text text-5xl md:text-7xl font-black mb-4 tracking-tight">
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              TheCampusConnect
            </span>
          </h1>
          <p className="text-gray-300/90 text-lg md:text-xl font-light">
            🚀 Turn your MHSSCOE journey into a cinematic adventure
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* User Type Selection */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <h2 className="cyber-text text-2xl md:text-3xl font-bold text-white/90 mb-8 text-center lg:text-left">
              Choose Your Role ✨
            </h2>
            
            <div className="space-y-4">
              {userTypes.map((userType, index) => (
                <motion.div
                  key={userType.type}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className={`glass-effect rounded-2xl p-6 cursor-pointer transition-all duration-300 ${
                    selectedUserType === userType.type
                      ? 'border-purple-500/50 bg-white/10 shadow-[0_0_15px_rgba(168,85,247,0.2)]'
                      : 'border-white/10 hover:bg-white/5'
                  }`}
                  onClick={() => setSelectedUserType(userType.type)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-full bg-${userType.color}/20`}>
                      <userType.icon className={`w-7 h-7 text-${userType.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white/90">{userType.label}</h3>
                      <p className="text-gray-400 text-sm">{userType.description}</p>
                    </div>
                    {selectedUserType === userType.type && (
                      <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Login Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-effect rounded-3xl p-8 border border-white/10 shadow-2xl"
          >
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="text-center mb-8">
                <h3 className="cyber-text text-2xl font-bold text-white/90 mb-2">
                  Welcome Back! 🎉
                </h3>
                <p className="text-gray-400">
                  Login as {userTypes.find(ut => ut.type === selectedUserType)?.label}
                </p>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-red-500/10 border border-red-500/50 rounded-xl p-4 text-red-400 text-center text-sm"
                >
                  {error}
                </motion.div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-400 text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all"
                    placeholder={`${selectedUserType}@mhssce.ac.in`}
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm font-medium mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all"
                    placeholder="password123"
                    required
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Signing In...</span>
                  </div>
                ) : (
                  'Launch Dashboard 🚀'
                )}
              </motion.button>

              <div className="text-center text-gray-500 text-sm">
                Demo Password: <span className="text-purple-400 font-mono">password123</span>
              </div>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
