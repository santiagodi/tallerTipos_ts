type Cambio = { tipo: "nombre" | "correo" | "contraseña"; fecha: string }

function resumenCambios(cambios: Cambio[]) {
  return cambios.reduce(
    (res, c) => {
      res[c.tipo]++
      return res
    },
    { nombre: 0, correo: 0, contraseña: 0 }
  )
}

const historial: Cambio[] = [
  { tipo: "nombre", fecha: "2025-01-01" },
  { tipo: "correo", fecha: "2025-02-15" },
  { tipo: "nombre", fecha: "2025-03-10" },
  { tipo: "contraseña", fecha: "2025-04-01" }
]

console.log(resumenCambios(historial))
