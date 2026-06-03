import s from '../styles'

export default function PaginaInicial() {
  return (
    <div style={s.card}>
      <img src="./mi_foto.jpg" alt="Foto Diomar Arianny" style={avatar} />
      <p style={{ ...s.titulo, textAlign: 'center' }}>Diomar Arianny Fleming Díaz</p>
      <div style={s.infoBox}>
        <p style={s.infoRow}><span style={s.label}>Nombre: </span>Diomar Arianny</p>
        <p style={s.infoRow}><span style={s.label}>Apellido: </span>Fleming Díaz</p>
        <p style={s.infoRow}><span style={s.label}>Matrícula: </span>20241872</p>
        <p style={s.infoRow}><span style={s.label}>Correo: </span>diomararianny@gmail.com</p>
      </div>
    </div>
  )
}

const avatar = {
  width: '100px',
  height: '100px',
  borderRadius: '50%',
  objectFit: 'cover',
  alignSelf: 'center',
  border: '3px solid #7B4228',
  boxShadow: '0 4px 14px rgba(123,66,40,.25)',
}
