export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: '#050b16',
        surface: '#0c1523',
        accent: '#e50914',
      },
      boxShadow: {
        glow: '0 0 30px rgba(229, 9, 20, 0.2)',
      },
    },
  },
  plugins: [],
};
