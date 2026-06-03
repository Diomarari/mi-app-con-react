import { useState } from 'react'
import PaginaInicial   from './pages/PaginaInicial'
import Sumadora        from './pages/Sumadora'
import Traductor       from './pages/Traductor'
import TablaMultiplicar from './pages/TablaMultiplicar'
import Experiencia     from './pages/Experiencia'

const MENU = [
  { id: 'inicio',      icono: '👤', label: 'Inicio' },
  { id: 'sumadora',    icono: '➕', label: 'Suma' },
  { id: 'traductor',   icono: '🔤', label: 'Letras' },
  { id: 'tabla',       icono: '✖️',  label: 'Tabla' },
  { id: 'experiencia', icono: '🎥', label: 'Video' },
]

export default function App() {
  const [pagina, setPagina] = useState('inicio')

  const vistas = {
    inicio:      <PaginaInicial />,
    sumadora:    <Sumadora />,
    traductor:   <Traductor />,
    tabla:       <TablaMultiplicar />,
    experiencia: <Experiencia />,
  }

  return (
    <div style={s.app}>
      <div style={s.header}>
        <span style={s.headerText}>📚 Mi App</span>
      </div>

      <div style={s.content}>
        {vistas[pagina]}
      </div>

      <div style={s.bottomNav}>
        {MENU.map(m => (
          <button
            key={m.id}
            style={{ ...s.navBtn, ...(pagina === m.id ? s.navActivo : {}) }}
            onClick={() => setPagina(m.id)}
          >
            <span style={s.navIcono}>{m.icono}</span>
            <span style={{ ...s.navLabel, ...(pagina === m.id ? { color: '#FEF6E9', fontWeight: 'bold' } : {}) }}>
              {m.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

const s = {
  app: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    backgroundColor: '#FAF0E0',
    fontFamily: "'Segoe UI', system-ui, sans-serif",
    overflow: 'hidden',
  },
  header: {
    backgroundColor: '#3D2314',
    padding: '14px 16px',
    textAlign: 'center',
    flexShrink: 0,
  },
  headerText: {
    color: '#D4A882',
    fontSize: '18px',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    overflowY: 'auto',
    padding: '16px',
    WebkitOverflowScrolling: 'touch',
  },
  bottomNav: {
    display: 'flex',
    backgroundColor: '#3D2314',
    paddingBottom: 'env(safe-area-inset-bottom)',
    flexShrink: 0,
  },
  navBtn: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '8px 2px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    borderRadius: '8px',
    margin: '4px 2px',
  },
  navActivo: {
    backgroundColor: '#7B4228',
  },
  navIcono: {
    fontSize: '20px',
  },
  navLabel: {
    color: '#D4A882',
    fontSize: '10px',
    marginTop: '2px',
  },
}
