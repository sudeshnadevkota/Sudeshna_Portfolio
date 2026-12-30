import { createRoot } from 'react-dom/client'
import '@fontsource/rammetto-one/latin-400.css'
import '@fontsource/zilla-slab/latin-400.css'
import '@fontsource/zilla-slab/latin-600.css'
import './index.css'
import App from './App.jsx'
import { savedNight, showTheme } from './theme.js'

showTheme(savedNight())

createRoot(document.getElementById('root')).render(<App />)
