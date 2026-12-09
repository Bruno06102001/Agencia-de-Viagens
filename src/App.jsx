import { BrowserRouter, Routes, Route } from 'react-router-dom'
import RotaProtegida from './components/RotaProtegida'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Viagens from './pages/Viagens'
import NovaViagem from './pages/NovaViagem'
import EditarViagem from './pages/EditarViagem'
import DetalhesViagem from './pages/DetalhesViagem'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<RotaProtegida><Dashboard /></RotaProtegida>} />
        <Route path="/viagens" element={<RotaProtegida><Viagens /></RotaProtegida>} />
        <Route path="/viagens/nova" element={<RotaProtegida><NovaViagem /></RotaProtegida>} />
        <Route path="/viagens/detalhes/:id" element={<RotaProtegida><DetalhesViagem /></RotaProtegida>} />
        <Route path="/viagens/editar/:id" element={<RotaProtegida><EditarViagem /></RotaProtegida>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App