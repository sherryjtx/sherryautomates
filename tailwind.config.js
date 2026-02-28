/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0A0A0A',
                surface: '#2D2D2D',
                primary: '#DC143C',
                accent: '#E63946',
                text: '#FFFFFF',
            },
            fontFamily: {
                heading: ['"Space Grotesk"', 'sans-serif'],
                body: ['"Open Sans"', 'sans-serif'],
                mono: ['"Fira Code"', 'monospace'],
                drama: ['"DM Serif Display"', 'serif'],
            }
        },
    },
    plugins: [],
}
