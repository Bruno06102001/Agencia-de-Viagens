import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../services/supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Formularios.css'

function DetalhesViagem() {
    const { id } = useParams()
    const [dadosViagem, setDadosViagem] = useState(null)
    const [erro, setErro] = useState('')
    const navegar = useNavigate()

    useEffect(() => {
        async function carregarDetalhes() {
            const { data, error } = await supabase
                .from('viagens')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                setErro('Erro ao carregar detalhes da viagem: ' + error.message)
            } else {
                setDadosViagem(data)
            }
        }

        carregarDetalhes()
    }, [id])

    return (
        <PaginaLayout>
            <div className="pagina-formulario">
                <h1>Detalhes da Viagem</h1>

                {erro && <div className="mensagem-erro">{erro}</div>}

                {dadosViagem && (
                    <div className="cartao-detalhes">
                        <div className="item-detalhe">
                            <strong>Viagem:</strong> {dadosViagem.viagem}
                        </div>
                        <div className="item-detalhe">
                            <strong>Destino:</strong> {dadosViagem.destino}
                        </div>
                        <div className="item-detalhe">
                            <strong>Veículo:</strong> {dadosViagem.veiculo}
                        </div>
                        <div className="item-detalhe">
                            <strong>Motorista:</strong> {dadosViagem.motorista}
                        </div>
                        <div className="item-detalhe">
                            <strong>Descrição:</strong> {dadosViagem.descricao}
                        </div>

                        <div className="botoes-formulario">
                            <Botao type="button" onClick={() => navegar(`/viagens/editar/${dadosViagem.id}`)}>
                                Editar Viagem
                            </Botao>
                            <button type="button" className="botao-voltar" onClick={() => navegar('/viagens')}>
                                Voltar
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </PaginaLayout>
    )
}

export default DetalhesViagem