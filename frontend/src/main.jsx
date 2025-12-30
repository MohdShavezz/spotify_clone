import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import { PlayerProvider } from './context/PlayerContext.jsx'
import { UserProvider } from './context/UserContext.jsx'
import { Toaster } from 'react-hot-toast'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <UserProvider>
      <PlayerProvider>
        <App />
        <Toaster />
      </PlayerProvider>
    </UserProvider>
  </BrowserRouter>
)
