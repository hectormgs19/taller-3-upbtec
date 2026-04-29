'Taller 3 - Héctor González'
console.log('-----------------APP DE TAREAS-----------------')

// Array donde se van a guardar las tareas
const tareas = []

// Función para crear una tarea
const crearTarea = (lista) => {
  const titulo = prompt("Digite el título de la tarea:")
  const descripcion = prompt("Digite la descripción de la tarea:")

  const nuevaTarea = {
    titulo: titulo,
    descripcion: descripcion,
    completada: false
  }

  lista.push(nuevaTarea)

  console.log("Tarea creada correctamente:")
  console.log(nuevaTarea)

  return lista
}

// Función para listar todas las tareas
const listarTareas = (lista) => {
  console.log('-----Lista de tareas-----')

  lista.forEach((tarea, i) => {
    console.log(`${i + 1}. ${tarea.titulo} - ${tarea.descripcion} - Completada: ${tarea.completada}`)
  })
}

// Función para filtrar tareas por estado
const filtrarTareas = (lista) => {
  const estado = prompt("Digite el estado a filtrar: completada / no completada")

  if (estado === "completada") {
    console.log('-----Filtrar tareas completadas-----')

    const tareasCompletadas = lista.filter(function(t){
      return t.completada === true
    })

    console.log(tareasCompletadas)

  } else if (estado === "no completada") {
    console.log('-----Filtrar tareas no completadas-----')

    const tareasNoCompletadas = lista.filter(function(t){
      return t.completada === false
    })

    console.log(tareasNoCompletadas)

  } else {
    console.log("Estado no válido")
  }
}

// Menú principal
let opcion = ""

while (opcion !== "4") {
  opcion = prompt(
    "Seleccione una opción:\n1. Crear tarea\n2. Listar tareas\n3. Filtrar tarea por estado\n4. Salir"
  )

  if (opcion === "1") {
    crearTarea(tareas)

  } else if (opcion === "2") {
    listarTareas(tareas)

  } else if (opcion === "3") {
    filtrarTareas(tareas)

  } else if (opcion === "4") {
    console.log("Saliendo del programa...")

  } else {
    console.log("Opción no válida")
  }
}