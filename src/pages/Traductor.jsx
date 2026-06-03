import { useState } from 'react'
import s from '../styles'
import numeroALetras from '../utils/numeroALetras'

export default function Traductor() {
  const [num, setNum] = useState('')
  const [texto, setTexto] = useState('')

  function traducir() {
    const n = parseInt(num)
    if (isNaN(n) || n < 1 || n > 1000) {
      setTexto('⚠️ Ingresa un número entre 1 y 1000')
    } else {
      setTexto(numeroALetras(n))
    }
  }

  return (
    <div style={s.card}>
      <p style={s.titulo}>Número a Letras</p>
      <input style={s.input} type="number" placeholder="Número del 1 al 1000"
        min="1" max="1000" value={num} onChange={e => setNum(e.target.value)} />
      <button style={s.btn} onClick={traducir}>Traducir</button>
      {texto && <div style={s.resultado}>{texto}</div>}
    </div>
  )
}
