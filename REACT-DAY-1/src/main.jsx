import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './components/style.css'
import App from './App.jsx'
import Subscribe from './components/Subscribe.jsx'
import Likes from './components/Likes.jsx'
 /*import Unlikes from './components/Unlikes.jsx'  */

createRoot(document.getElementById('root')).render(
  <StrictMode>
   { /*<App />*/}
      <Likes/>
      <Subscribe/>
  </StrictMode>,
)
