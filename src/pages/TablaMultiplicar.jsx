import { useState } from 'react'
import s from '../styles'

export default function TablaMultiplicar() {
  const [num, setNum] = useState('')
  const [base, setBase] = useState(null)

  function generar() {
    const n = parseInt(num)
    if (!isNaN(n)) setBase(n)
  }

  return (
    <div style={s.card}>
      <p style={s.titulo}>Tabla de Multiplicar</p>
      <input style={s.input} type="number" placeholder="Ingresa un número"
        value={num} onChange={e => setNum(e.target.value)} />
      <button style={s.btn} onClick={generar}>Generar Tabla</button>
      {base !== null && (
        <div style={grid}>
          {Array.from({ length: 13 }, (_, i) => i + 1).map(i => (
            <div key={i} style={fila}>
              <span style={tNum}>{base}</span>
              <span style={tSep}>×</span>
              <span style={tNum}>{i}</span>
              <span style={tSep}>=</span>
              <span style={{ ...tNum, color: '#7B4228', fontWeight: 'bold' }}>{base * i}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const grid = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '6px',
}
const fila = {
  backgroundColor: '#FEF6E9',
  padding: '8px',
  borderRadius: '8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '3px',
  border: '1px solid #E8D5BE',
}
const tNum = {
  color: '#7B4228',
  fontWeight: '600',
  fontSize: '13px',
  minWidth: '24px',
  textAlign: 'center',
}
const tSep = {
  color: '#B8956A',
  fontSize: '12px',
  textAlign: 'center',
}
