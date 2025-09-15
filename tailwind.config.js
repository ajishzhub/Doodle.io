import theme from './src/theme';

// import { Config } from 'tailwindcss'; // Not needed in JS, so removed

const config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            screens: { xs: '420px', grd: '1100px' },
            colors: {
                ...theme.colors, // Include default colors
            },
            spacing: theme.spacing,
            fontFamily: {
                inter: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
    // daisyui: {
    //     themes: [], // Disable default DaisyUI themes
    // },
};
export default config;