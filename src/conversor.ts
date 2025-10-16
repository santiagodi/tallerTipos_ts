type Unidad = "cm" | "m" | "km" | "in" | "ft"

function convertir(valor: number, desde: Unidad, hacia: Unidad): number | null {
  const factores: Record<Unidad, number> = {
    cm: 0.01,
    m: 1,
    km: 1000,
    in: 0.0254,
    ft: 0.3048
  }
  if (!factores[desde] || !factores[hacia]) return null
  return (valor * factores[desde]) / factores[hacia]
}

console.log(convertir(100, "cm", "m"))
console.log(convertir(2, "km", "ft"))
