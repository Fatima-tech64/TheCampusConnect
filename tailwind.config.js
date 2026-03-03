/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'orbitron': ['Orbitron', 'sans-serif'],
        'poppins': ['Poppins', 'sans-serif'],
      },
      colors: {
        neon: {
          pink: '#ff0080',
          blue: '#00ffff',
          green: '#00ff80',
          purple: '#8000ff',
          yellow: '#ffff00',
        },
        cyber: {
          dark: '#0a0a0f',
          darker: '#050508',
          purple: '#1a0033',
          blue: '#001a33',
        }
      },
      backgroundImage: {
        // Softened the global background for a more subtle, premium dark look
        'cyber-gradient': 'linear-gradient(to bottom right, #020617, #0f172a, #171026)',
        'neon-gradient': 'linear-gradient(135deg, #ff0080 0%, #8000ff 50%, #00ffff 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,0,128,0.1) 0%, rgba(128,0,255,0.1) 100%)',
      },
      animation: {
        'neon-pulse': 'neon-pulse 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        'neon-pulse': {
          '0%': { textShadow: '0 0 5px #ff0080, 0 0 10px #ff0080, 0 0 15px #ff0080' },
          '100%': { textShadow: '0 0 10px #ff0080, 0 0 20px #ff0080, 0 0 30px #ff0080' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'glow': {
          '0%': { boxShadow: '0 0 5px #00ffff, 0 0 10px #00ffff, 0 0 15px #00ffff' },
          '100%': { boxShadow: '0 0 10px #00ffff, 0 0 20px #00ffff, 0 0 30px #00ffff' },
        },
      },
    },
  },
  plugins: [],
};
