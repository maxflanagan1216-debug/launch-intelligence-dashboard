/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // IBM Carbon colour tokens
        ibm: {
          blue10:  '#edf5ff',
          blue20:  '#d0e2ff',
          blue40:  '#78a9ff',
          blue60:  '#0f62fe',  // primary interactive
          blue70:  '#0043ce',
          blue80:  '#002d9c',
          gray10:  '#f4f4f4',  // page bg
          gray20:  '#e0e0e0',  // borders
          gray30:  '#c6c6c6',
          gray50:  '#8d8d8d',  // secondary text
          gray70:  '#525252',
          gray80:  '#393939',
          gray90:  '#262626',
          gray100: '#161616',  // primary text
          purple40: '#be95ff',
          purple60: '#8a3ffc',
          purple70: '#6929c4',
          red50:   '#fa4d56',
          red60:   '#da1e28',
          yellow30: '#f1c21b',
          green40:  '#42be65',
          green60:  '#198038',
        },
      },
      fontFamily: {
        ibm: ['"IBM Plex Sans"', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
