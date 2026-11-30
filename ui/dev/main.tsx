// Local preview only (npm run dev). Add ?theme=dark to the URL to check dark mode.
import { createRoot } from 'react-dom/client'
import App from '../src/App'

if (new URLSearchParams(location.search).get('theme') === 'dark') document.documentElement.classList.add('dark')
createRoot(document.getElementById('root')!).render(<App />)
