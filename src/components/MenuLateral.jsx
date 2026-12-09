import './MenuLateral.css'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../services/supabase'

function MenuLateral() {
    const navegar = useNavigate()

    function paginaDashboard(e) {
        e.preventDefault()
        navegar('/dashboard')
    }

    function paginaViagens(e) {
        e.preventDefault()
        navegar('/viagens')
    }

    async function sair() {
        await supabase.auth.signOut()
        navegar('/')
    }

    return (
        <aside className="menu-lateral">
            <h2>Menu</h2>
            <ul>
                <li>
                    <a href="#" onClick={paginaDashboard}>Dashboard</a>
                </li>
                <li>
                    <a href="#" onClick={paginaViagens}>Viagens</a>
                </li>
            </ul>
            <br />
            <button onClick={sair}>
                Sair
            </button>
        </aside>
    )
}

export default MenuLateral