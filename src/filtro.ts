interface Usuario {
  nombre: string
  edad: number
  activo: boolean
  rol: "admin" | "editor" | "visitante"
}

function filtrarUsuarios(usuarios: Usuario[]) {
  return usuarios.filter(
    u => u.edad >= 18 && u.activo && u.rol !== "visitante"
  )
}

const usuarios: Usuario[] = [
  { nombre: "Ana", edad: 22, activo: true, rol: "editor" },
  { nombre: "Luis", edad: 16, activo: true, rol: "editor" },
  { nombre: "Sofía", edad: 30, activo: false, rol: "admin" },
  { nombre: "Pedro", edad: 28, activo: true, rol: "visitante" }
]

console.log(filtrarUsuarios(usuarios))
