interface Calificacion {
  estudianteId: number
  materia: string
  categoria: "tareas" | "quices" | "examen"
  nota: number
}

function promedioPorCategoria(
  calificaciones: Calificacion[],
  estudianteId: number
) {
  const delEstudiante = calificaciones.filter(c => c.estudianteId === estudianteId)
  const porCategoria: Record<string, number[]> = {}
  delEstudiante.forEach(c => {
    if (!porCategoria[c.categoria]) porCategoria[c.categoria] = []
    porCategoria[c.categoria].push(c.nota)
  })
  const resultado: Record<string, number> = {}
  for (const cat in porCategoria) {
    const notas = porCategoria[cat]
    resultado[cat] = notas.reduce((a, b) => a + b, 0) / notas.length
  }
  return resultado
}

const califs: Calificacion[] = [
  { estudianteId: 1, materia: "Math", categoria: "tareas", nota: 4 },
  { estudianteId: 1, materia: "Math", categoria: "quices", nota: 3 },
  { estudianteId: 1, materia: "Math", categoria: "examen", nota: 5 },
  { estudianteId: 2, materia: "Math", categoria: "tareas", nota: 2 }
]

console.log(promedioPorCategoria(califs, 1))
