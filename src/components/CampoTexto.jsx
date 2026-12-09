import './CampoTexto.css'

function CampoTexto({ label, tipo, value, onChange, required = true, placeholder }) {
    return (
        <div className="campo-texto">
            <label>{label}</label>
            <input
                type={tipo}
                value={value}
                onChange={onChange}
                required={required}
                placeholder={placeholder}
            />
        </div>
    )
}

export default CampoTexto