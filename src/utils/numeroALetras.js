function numeroALetras(n) {
  const espec = {
    1:'uno',2:'dos',3:'tres',4:'cuatro',5:'cinco',6:'seis',7:'siete',8:'ocho',9:'nueve',
    10:'diez',11:'once',12:'doce',13:'trece',14:'catorce',15:'quince',
    16:'dieciséis',17:'diecisiete',18:'dieciocho',19:'diecinueve',
    20:'veinte',21:'veintiuno',22:'veintidós',23:'veintitrés',24:'veinticuatro',
    25:'veinticinco',26:'veintiséis',27:'veintisiete',28:'veintiocho',29:'veintinueve',
  }
  const dec = {
    30:'treinta',40:'cuarenta',50:'cincuenta',
    60:'sesenta',70:'setenta',80:'ochenta',90:'noventa',
  }
  const cent = [
    '','ciento','doscientos','trescientos','cuatrocientos','quinientos',
    'seiscientos','setecientos','ochocientos','novecientos',
  ]

  if (n === 100) return 'cien'
  if (n === 1000) return 'mil'
  if (espec[n]) return espec[n]

  if (n < 100) {
    const d = Math.floor(n / 10) * 10
    const u = n % 10
    return u === 0 ? dec[d] : `${dec[d]} y ${espec[u]}`
  }

  const c = Math.floor(n / 100)
  const r = n % 100
  if (r === 0) return cent[c]
  return `${cent[c]} ${numeroALetras(r)}`
}

export default numeroALetras
