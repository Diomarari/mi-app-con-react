import { useState } from 'react'
import s from '../styles'

export default function Sumadora() {
  const [n1, setN1] = useState('')
  const [n2, setN2] = useState('')
  const [resultado, setResultado] = useState(null)

  function sumar() {
    const a = parseFloat(n1)
    const b = parseFloat(n2)
    if (isNaN(a) || isNaN(b)) {
      setResultado('⚠️ Ingresa números válidos')
    } else {
      setResultado(`${a} + ${b} = ${a + b}`)
    }
  }

  return (
    <div style={s.card}>
      <p style={s.titulo}>Sumadora</p>
      <input style={s.input} type="number" placeholder="Primer número"
        value={n1} onChange={e => setN1(e.target.value)} />
      <input style={s.input} type="number" placeholder="Segundo número"
        value={n2} onChange={e => setN2(e.target.value)} />
      <button style={s.btn} onClick={sumar}>Sumar</button>
      {resultado && <div style={s.resultado}>{resultado}</div>}
    </div>
  )
}
