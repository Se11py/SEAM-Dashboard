import { createRoot } from 'react-dom/client'
import './index.css'
import NextAppRoot from './NextAppRoot'

const root = document.getElementById('root')
if (!root) throw new Error('Root element not found')

createRoot(root).render(<NextAppRoot />)
