import type { Config } from 'tailwindcss'
export default { content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'], theme: { extend: { colors: { navy:'#102a43', blue:'#176b87', sky:'#dff3f5', ink:'#17324d', cream:'#f8faf9' }, boxShadow:{soft:'0 18px 55px rgba(16,42,67,.09)'} } }, plugins: [] } satisfies Config
