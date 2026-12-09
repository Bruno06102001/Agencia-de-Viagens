import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { supabase } from '../services/supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Viagens.css'
import './Formularios.css'

function Viagens() {
    const [viagens, setViagens] = useState([])
    const [busca, setBusca] = useState('')
    const [mensagemSucesso, setMensagemSucesso] = useState('')
    const [mensagemErro, setMensagemErro] = useState('')
    const navegar = useNavigate()
    const localizacao = useLocation()

    async function carregarViagens() {
        const { data, error } = await supabase
            .from('viagens')
            .select('*')
            .order('viagem', { ascending: true })

        if (error) {
            setMensagemErro('Erro ao carregar viagens: ' + error.message)
        } else {
            setViagens(data || [])
        }
    }

    useEffect(() => {
        carregarViagens()

        if (localizacao.state?.sucesso) {
            setMensagemSucesso(localizacao.state.sucesso)
            window.history.replaceState({}, document.title)
        }
    }, [localizacao.state])

    async function excluirViagem(evento, id) {
        evento.stopPropagation()
        const confirmar = window.confirm('Deseja realmente excluir esta viagem?')
        if (!confirmar) return

        const { error } = await supabase
            .from('viagens')
            .delete()
            .eq('id', id)

        if (error) {
            setMensagemErro('Erro ao excluir viagem: ' + error.message)
            setMensagemSucesso('')
        } else {
            setMensagemSucesso('Viagem excluída com sucesso!')
            setMensagemErro('')
            carregarViagens()
        }
    }

    const viagensFiltradas = viagens.filter((item) =>
        item.viagem.toLowerCase().includes(busca.toLowerCase()) ||
        item.destino.toLowerCase().includes(busca.toLowerCase()) ||
        item.motorista.toLowerCase().includes(busca.toLowerCase())
    )

    return (
        <PaginaLayout>
            <div className="pagina-viagens">
                <div className="cabecalho-viagens">
                    <h1>Viagens cadastradas</h1>
                    <Botao type="button" onClick={() => navegar('/viagens/nova')}>
                        Nova viagem
                    </Botao>
                </div>

                {mensagemSucesso && <div className="mensagem-sucesso">{mensagemSucesso}</div>}
                {mensagemErro && <div className="mensagem-erro">{mensagemErro}</div>}

                <div className="barra-filtros">
                    <input
                        type="text"
                        placeholder="Pesquisar por viagem, destino ou motorista..."
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                    />
                </div>

                <table className="tabela-viagens">
                    <thead>
                        <tr>
                            <th>Viagem</th>
                            <th>Destino</th>
                            <th>Veículo</th>
                            <th>Motorista</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {viagensFiltradas.map((item) => (
                            <tr
                                key={item.id}
                                onClick={() => navegar(`/viagens/detalhes/${item.id}`)}
                                title="Clique para visualizar os detalhes da viagem"
                            >
                                <td>{item.viagem}</td>
                                <td>{item.destino}</td>
                                <td>{item.veiculo}</td>
                                <td>{item.motorista}</td>
                                <td>
                                    <button
                                        className="botao-acao botao-detalhes"
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            navegar(`/viagens/detalhes/${item.id}`)
                                        }}
                                    >
                                        Detalhes
                                    </button>
                                    <button
                                        className="botao-acao"
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            navegar(`/viagens/editar/${item.id}`)
                                        }}
                                    >
                                        Editar
                                    </button>
                                    <button
                                        className="botao-acao botao-excluir"
                                        onClick={(e) => excluirViagem(e, item.id)}
                                    >
                                        Excluir
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </PaginaLayout>
    )
}

export default Viagens