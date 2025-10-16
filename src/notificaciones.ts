type Notificacion =
  | { tipo: "email"; direccion: string; asunto: string }
  | { tipo: "sms"; numero: string; mensaje: string }
  | { tipo: "push"; titulo: string; cuerpo: string }

function enviarNotificacion(n: Notificacion) {
  if (n.tipo === "email") {
    console.log(`Enviando correo a ${n.direccion}`)
  } else if (n.tipo === "sms") {
    console.log(`Enviando SMS a ${n.numero}`)
  } else {
    console.log(`Enviando push: ${n.titulo}`)
  }
}

enviarNotificacion({ tipo: "email", direccion: "sjs", asunto: "hola" })
