import { useEffect, useState } from 'react'
import { supabase } from '../services/supabase'
import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'
import './Dashboard.css'

function Dashboard() {
    const [totalViagens, setTotalViagens] = useState(0)
    const [totalDestinos, setTotalDestinos] = useState(0)
    const [totalMotoristas, setTotalMotoristas] = useState(0)

    useEffect(() => {
        async function carregarIndicadores() {
            const { data } = await supabase
                .from('viagens')
                .select('destino, motorista')

            const lista = data || []
            const destinosUnicos = new Set(lista.map((item) => item.destino))
            const motoristasUnicos = new Set(lista.map((item) => item.motorista))

            setTotalViagens(lista.length)
            setTotalDestinos(destinosUnicos.size)
            setTotalMotoristas(motoristasUnicos.size)
        }

        carregarIndicadores()
    }, [])

    return (
        <PaginaLayout>
            <h2>Dashboard</h2>
            <p>Bem-vindo ao sistema de gestão da agência de viagens!</p>

            <div className="indicadores">
                <CartaoIndicador
                    titulo="Viagens cadastradas"
                    valor={totalViagens}
                />
                <CartaoIndicador
                    titulo="Destinos atendidos"
                    valor={totalDestinos}
                />
                <CartaoIndicador
                    titulo="Motoristas ativos"
                    valor={totalMotoristas}
                />
            </div>
        </PaginaLayout>
    )
}

export default Dashboard