import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { MotionProvider } from './hooks/useMotion.jsx'

createRoot(document.getElementById('root')).render(
  <MotionProvider><App /></MotionProvider>
)
