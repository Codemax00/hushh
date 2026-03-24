import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GoogleOAuthProvider } from '@react-oauth/google'
import './index.css'
import App from './App.jsx'

// Get your Client ID from https://console.cloud.google.com/apis/credentials
const GOOGLE_CLIENT_ID = "364762081093-gbo1ktme47d9m71s65el5j8v0rs8dudu.apps.googleusercontent.com" 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <App />
    </GoogleOAuthProvider>
  </StrictMode>,
)
