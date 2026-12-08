import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import App from './App.jsx'
import Model from './Model.jsx'
import Control from './Control.jsx'

const control = new Control(new Model());

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App name="Clock" control={control} />
  </StrictMode>,
)
