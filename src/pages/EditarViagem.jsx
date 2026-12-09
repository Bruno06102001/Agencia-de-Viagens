import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../services/supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formularios.css'

function EditarViagem() {
    const { id } = useParams()
    const [viagem, setViagem] = useState('')
    const [descricao, setDescricao] = useState('')
    const [destino, setDestino] = useState('')
    const [veiculo, setVeiculo] = useState('')
    const [motorista, setMotorista] = useState('')
    const [erro, setErro] = useState('')
    const navegar = useNavigate()

    useEffect(() => {
        async function carregarViagem() {
            const { data, error } = await supabase
                .from('viagens')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                setErro('Erro ao carregar dados da viagem: ' + error.message)
            } else {
                setViagem(data.viagem)
                setDescricao(data.descricao || '')
                setDestino(data.destino)
                setVeiculo(data.veiculo)
                setMotorista(data.motorista)
            }
        }

        carregarViagem()
    }, [id])

    function validarFormulario() {
        if (!viagem.trim() || !descricao.trim() || !destino.trim() || !veiculo.trim() || !motorista.trim()) {
            setErro('Preencha todos os campos obrigatórios (viagem, descrição, destino, veículo e motorista)!')
            return false
        }

        setErro('')
        return true
    }

    async function atualizar(evento) {
        evento.preventDefault()

        if (!validarFormulario()) return

        const { error } = await supabase
            .from('viagens')
            .update({
                viagem: viagem.trim(),
                descricao: descricao.trim(),
                destino: destino.trim(),
                veiculo: veiculo.trim(),
                motorista: motorista.trim()
            })
            .eq('id', id)

        if (error) {
            setErro('Erro ao atualizar viagem: ' + error.message)
        } else {
            navegar('/viagens', {
                state: { sucesso: 'Viagem atualizada com sucesso!' }
            })
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-formulario">
                <h1>Editar Viagem</h1>

                {erro && <div className="mensagem-erro">{erro}</div>}

                <form className="formulario-cadastro" onSubmit={atualizar}>
                    <CampoTexto
                        label="Viagem (Título / Roteiro) *"
                        tipo="text"
                        value={viagem}
                        onChange={(e) => setViagem(e.target.value)}
                    />

                    <div className="campo-select">
                        <label>Descrição *</label>
                        <textarea
                            rows="3"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                            required
                        />
                    </div>

                    <CampoTexto
                        label="Destino *"
                        tipo="text"
                        value={destino}
                        onChange={(e) => setDestino(e.target.value)}
                    />

                    <CampoTexto
                        label="Veículo *"
                        tipo="text"
                        value={veiculo}
                        onChange={(e) => setVeiculo(e.target.value)}
                    />

                    <CampoTexto
                        label="Motorista *"
                        tipo="text"
                        value={motorista}
                        onChange={(e) => setMotorista(e.target.value)}
                    />

                    <div className="botoes-formulario">
                        <Botao type="submit">Atualizar</Botao>
                        <button type="button" className="botao-voltar" onClick={() => navegar('/viagens')}>
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </PaginaLayout>
    )
}

export default EditarViagem