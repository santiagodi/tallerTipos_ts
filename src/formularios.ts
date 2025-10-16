interface CampoFormulario {
  nombre: string
  tipo: "texto" | "numero" | "email"
  valor: string | number
}

function validarCampos(campos: CampoFormulario[]): string[] {
  return campos
    .filter(c => {
      if (c.tipo === "texto") return typeof c.valor !== "string"
      if (c.tipo === "numero") return typeof c.valor !== "number"
      if (c.tipo === "email")
        return typeof c.valor !== "string" || !c.valor.includes("@")
      return true
    })
    .map(c => c.nombre)
}

const formulario: CampoFormulario[] = [
  { nombre: "nombre", tipo: "texto", valor: "Juan" },
  { nombre: "edad", tipo: "numero", valor: "20" },
  { nombre: "correo", tipo: "email", valor: "correo@ejemplo.com" }
]

console.log(validarCampos(formulario))
