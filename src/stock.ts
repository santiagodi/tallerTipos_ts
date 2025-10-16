interface Producto {
  id: number
  nombre: string
  cantidad: number
  categoria: "alimentos" | "tecnología" | "papelería"
}

function bajoStock(p: Producto) {
  if (p.categoria === "alimentos") return p.cantidad < 20
  if (p.categoria === "tecnología") return p.cantidad < 5
  if (p.categoria === "papelería") return p.cantidad < 50
  return false
}

const prod: Producto[] = [
  { id: 1, nombre: "Arroz", cantidad: 10, categoria: "alimentos" },
  { id: 2, nombre: "Laptop", cantidad: 4, categoria: "tecnología" },
  { id: 3, nombre: "Cuadernos", cantidad: 60, categoria: "papelería" }
]

console.log(prod.map(p => ({ ...p, bajoStock: bajoStock(p) })))
