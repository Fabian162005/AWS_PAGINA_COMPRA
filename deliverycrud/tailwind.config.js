/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        rideInFromLeftToRight: {
          '0%': {
            transform: 'translateX(-40vw) scale(0.8)',
            opacity: '0',
          },
          '2%': {
            transform: 'translateX(calc(-40vw + 20vw)) scale(1)',
            opacity: '1',
          },
          '100%': {
            transform: 'translateX(calc(100vw - 12rem - 95px)) scale(1)',
            opacity: '1',
          },
        },
        slowDrive: {
          '0%': {
            transform: 'translateX(0) scale(0.8)',
          },
          '100%': {
            transform: 'translateX(calc(100vw - 12rem - 95px)) scale(1)',
          },
        },
      },
      animation: {
        'ride-in': 'rideInFromLeftToRight 10s cubic-bezier(0.42,0,0.58,1) forwards',
        'slow-drive': 'slowDrive 10s cubic-bezier(0.42,0,0.58,1) forwards',
      },
    },
  },
  plugins: [],
}
