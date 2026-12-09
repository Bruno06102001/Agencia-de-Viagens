import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../services/supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formularios.css'

function NovaViagem() {
    const [viagem, setViagem] = useState('')
    const [descricao, setDescricao] = useState('')
    const [destino, setDestino] = useState('')
    const [veiculo, setVeiculo] = useState('')
    const [motorista, setMotorista] = useState('')
    const [erro, setErro] = useState('')
    const navegar = useNavigate()

    function validarFormulario() {
        if (!viagem.trim() || !descricao.trim() || !destino.trim() || !veiculo.trim() || !motorista.trim()) {
            setErro('Preencha todos os campos obrigatórios (viagem, descrição, destino, veículo e motorista)!')
            return false
        }

        setErro('')
        return true
    }

    async function salvar(evento) {
        evento.preventDefault()

        if (!validarFormulario()) return

        const { error } = await supabase.from('viagens').insert([
            {
                viagem: viagem.trim(),
                descricao: descricao.trim(),
                destino: destino.trim(),
                veiculo: veiculo.trim(),
                motorista: motorista.trim()
            }
        ])

        if (error) {
            setErro('Erro ao cadastrar viagem: ' + error.message)
        } else {
            navegar('/viagens', {
                state: { sucesso: 'Viagem cadastrada com sucesso!' }
            })
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-formulario">
                <h1>Nova Viagem</h1>

                {erro && <div className="mensagem-erro">{erro}</div>}

                <form className="formulario-cadastro" onSubmit={salvar}>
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
                        <Botao type="submit">Salvar</Botao>
                        <button type="button" className="botao-voltar" onClick={() => navegar('/viagens')}>
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </PaginaLayout>
    )
}

export default NovaViagem