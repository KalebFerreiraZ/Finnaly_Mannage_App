import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import App from './App.jsx'
import Consumos from './Consumos.jsx'
import Seguranca from './Seguranca.jsx'
import Frota from './Frota.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path='/'element={<App></App>}></Route>
      <Route path='/consumos' element={<Consumos></Consumos>}></Route>
      <Route path='/seguranca' element={<Seguranca></Seguranca>}></Route>
      <Route path='/frota' element={<Frota></Frota>}></Route>
    </Routes>
    </BrowserRouter>
  </StrictMode>
)
