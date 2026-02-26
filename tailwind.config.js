/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#00a3e1', // Explicit Blue
                primaryDark: '#008cb9',
                secondary: '#374151',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            boxShadow: {
                'card': '0 10px 40px -10px rgba(0,0,0,0.15)',
            }
        },
    },
    plugins: [],
}
