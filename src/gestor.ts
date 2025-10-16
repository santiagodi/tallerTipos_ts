interface Tarea {
  id: number
  descripcion: string
  completada: boolean
  estado: "pendiente" | "progreso" | "finalizada"
}

function filtrarTareas(tareas: Tarea[]): Tarea[] {
  return tareas.filter(t => t.estado === "pendiente" || t.estado === "progreso")
}

const listaTareas: Tarea[] = [
  { id: 1, descripcion: "Diseñar logo", completada: false, estado: "pendiente" },
  { id: 2, descripcion: "Revisar API", completada: true, estado: "finalizada" },
  { id: 3, descripcion: "Subir cambios", completada: false, estado: "progreso" }
]

console.log(filtrarTareas(listaTareas))
