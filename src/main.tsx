import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import OnlineStorePage from './OnlineStorePage.tsx';
import OnlineStorePageForClass from './OnlineStorePageForClass.tsx';
// import Calander from './Calander.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <OnlineStorePage />
    <OnlineStorePageForClass />
    {/* <Calander /> */}
    <App />
  </StrictMode>,
)
