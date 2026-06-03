import s from '../styles'

export default function Experiencia() {
  return (
    <div style={s.card}>
      <p style={s.titulo}>Mi Experiencia Personal</p>
      <p style={{ color: '#6B7280', fontSize: '14px', margin: 0 }}>
        Video explicando mi experiencia al realizar esta tarea.
      </p>
      <div style={videoBox}>
        <iframe
          width="100%"
          height="215"
          src="https://www.youtube.com/embed/z_F27n3kcIQ"
          title="Experiencia Personal"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ borderRadius: '10px', display: 'block' }}
        />
      </div>
    </div>
  )
}

const videoBox = {
  width: '100%',
  borderRadius: '10px',
  overflow: 'hidden',
}
