// === REFERENCIAS AL HTML ===
// Guardo todos los elementos del HTML para usarlos fácil sin repetir getElementById
const selectDimension = document.getElementById('select-dimension-arreglo')
const selectOrden = document.getElementById('select-orden')
const btnCargarVector = document.getElementById('btn-cargar-vector')
const btnVaciarVector = document.getElementById('btn-vaciar-vector')
const btnPresentarVector = document.getElementById('btn-presentar-vector')
const tableTbody = document.querySelector('#id-table-vector-numerico > tbody')
const tdColspanTitulo = document.getElementById('id-colspan-titulo')
const tfoot = document.querySelector('#id-table-vector-numerico > tfoot')

// Botones de ordenamiento
const btnOrdenarSeleccion = document.getElementById('btn-ordenar-seleccion')
const btnOrdenarBurbuja = document.getElementById('btn-ordenar-burbuja')
const btnOrdenarInsercion = document.getElementById('btn-ordenar-insercion')
const btnOrdenarFusion = document.getElementById('btn-ordenar-fusion')

// Botones de búsqueda
const btnBusquedaSecuencial = document.getElementById('btn-busqueda-secuencial')
const btnBusquedaBinaria = document.getElementById('btn-busqueda-binaria')

// Botones de transformaciones
const btnInvertirVector = document.getElementById('btn-invertir-vector')
const btnEliminarDuplicados = document.getElementById('btn-eliminar-duplicados')
const btnRotarVector = document.getElementById('btn-rotar-vector')
const btnIntercambiar = document.getElementById('btn-intercambiar')

// Inputs y campos de texto
const txtValorBusqueda = document.getElementById('id-valor-busqueda')
const txtRespuesta = document.getElementById('id-txt-respuesta')
const txtNumRotaciones = document.getElementById('id-num-rotaciones')
const radioIzquierda = document.getElementById('radio-izquierda')
const radioDerecha = document.getElementById('radio-derecha')
const txtPos1 = document.getElementById('id-pos1')
const txtPos2 = document.getElementById('id-pos2')

// === VARIABLES GLOBALES ===
const NUM_MAXIMO_RANDOM = 100 // El número más grande que genero aleatoriamente: del 1 al 100
let vector = [] // Aquí guardo mi vector numérico principal con el que trabajo todo

// === EVENT LISTENERS DE BOTONES ===
// BOTÓN CARGAR: Genera un vector nuevo con números aleatorios
btnCargarVector.addEventListener('click', function () {
    const dimension = parseInt(selectDimension.value) // Leo el tamaño que eligió el usuario
    vector = [] // Vacío el vector por si tenía datos viejos
    cargarVector(dimension) // Lleno el vector con números random
    txtRespuesta.value = "Vector cargado con " + dimension + " elementos. Presiona 'Presentar Vector' para verlo"
})

// BOTÓN VACIAR: Borra todos los elementos y deja el vector vacío
btnVaciarVector.addEventListener('click', function () {
    vector = [] 
    txtRespuesta.value = "Vector vacío. Presiona 'Presentar Vector' para verlo"
})

// BOTÓN PRESENTAR: Dibuja el vector en la tabla para poder verlo en pantalla
btnPresentarVector.addEventListener('click', function () {
    presentarVector() 
})

// BOTÓN SELECCIÓN: Ordena usando el algoritmo de selección
btnOrdenarSeleccion.addEventListener('click', function () {
    if (vector.length == 0) {
        txtRespuesta.value = "Primero carga el vector" // Valido que haya datos antes de ordenar
        return
    }
    ordenarPorSeleccion() 
    presentarVector() 
    txtRespuesta.value = "Vector ordenado por Selección " + selectOrden.value
})

// BOTÓN BURBUJA: Ordena usando el algoritmo burbuja
btnOrdenarBurbuja.addEventListener('click', function () {
    if (vector.length == 0) {
        txtRespuesta.value = "Primero carga el vector"
        return
    }
    ordenarBurbuja() 
    presentarVector()
    txtRespuesta.value = "Vector ordenado por Burbuja " + selectOrden.value
})

// BOTÓN INSERCIÓN: Ordena usando el algoritmo de inserción
btnOrdenarInsercion.addEventListener('click', function () {
    if (vector.length == 0) {
        txtRespuesta.value = "Primero carga el vector"
        return
    }
    ordenarInsercion() 
    presentarVector()
    txtRespuesta.value = "Vector ordenado por Inserción " + selectOrden.value
})

// BOTÓN FUSIÓN: Ordena usando merge sort recursivo
btnOrdenarFusion.addEventListener('click', function () {
    if (vector.length == 0) {
        txtRespuesta.value = "Primero carga el vector"
        return
    }
    vector = ordenarFusion(vector) // Merge sort devuelve un array nuevo, por eso reasigno
    presentarVector()
    txtRespuesta.value = "Vector ordenado por Fusión " + selectOrden.value
})

// BOTÓN BÚSQUEDA SECUENCIAL: Busca elemento por elemento
btnBusquedaSecuencial.addEventListener('click', function () {
    if (vector.length == 0) {
        txtRespuesta.value = "Primero carga el vector"
        return
    }
    let valor = parseInt(txtValorBusqueda.value) 
    if (isNaN(valor)) {
        txtRespuesta.value = "Ingrese un valor a buscar" // Valido que haya puesto un número
        return
    }
    let resultado = busquedaSecuencial(valor) 
    txtRespuesta.value = resultado
})

// BOTÓN BÚSQUEDA BINARIA: Busca partiendo a la mitad, necesita vector ordenado
btnBusquedaBinaria.addEventListener('click', function () {
    if (vector.length == 0) {
        txtRespuesta.value = "Primero carga el vector"
        return
    }
    let valor = parseInt(txtValorBusqueda.value)
    if (isNaN(valor)) {
        txtRespuesta.value = "Ingrese un valor a buscar"
        return
    }
    // Binaria necesita que esté ordenado ASC, así que lo ordeno temporalmente
    let ordenOriginal = selectOrden.value
    selectOrden.value = "ASC"
    ordenarPorSeleccion()
    selectOrden.value = ordenOriginal
    presentarVector()
    let resultado = busquedaBinaria(valor) 
    txtRespuesta.value = resultado
})

// BOTÓN INVERTIR: Le da la vuelta completa al vector
btnInvertirVector.addEventListener('click', function () {
    if (vector.length == 0) {
        txtRespuesta.value = "Primero carga el vector"
        return
    }
    // Guardo copia del original para mostrar el antes y después en el mensaje
    let vectorOriginal = []
    for (let i = 0; i < vector.length; i++) {
        vectorOriginal[i] = vector[i]
    }
    invertirVector() 
    presentarVector()
    txtRespuesta.value = "Vector invertido. Antes: [" + vectorOriginal + "] Ahora: [" + vector + "]"
})

// BOTÓN ELIMINAR DUPLICADOS: Quita números repetidos y deja solo uno de cada uno
btnEliminarDuplicados.addEventListener('click', function () {
    if (vector.length == 0) {
        txtRespuesta.value = "Primero carga el vector"
        return
    }
    let vectorOriginal = []
    for (let i = 0; i < vector.length; i++) {
        vectorOriginal[i] = vector[i]
    }
    let eliminados = eliminarDuplicados() // Me devuelve cuántos quitó
    presentarVector()
    txtRespuesta.value = "Duplicados eliminados: " + eliminados + ". Vector actual: [" + vector + "]"
})

// BOTÓN ROTAR: Mueve todos los elementos N posiciones a la izquierda o derecha
btnRotarVector.addEventListener('click', function () {
    if (vector.length == 0) {
        txtRespuesta.value = "Primero carga el vector"
        return
    }
    let numRotaciones = parseInt(txtNumRotaciones.value)
    // VALIDO: No tiene sentido rotar 0 veces, y rotar 30 veces un vector de 30 lo deja igual
    if (isNaN(numRotaciones) || numRotaciones < 1 || numRotaciones >= vector.length) {
        txtRespuesta.value = "Número de rotaciones debe estar entre 1 y " + (vector.length - 1)
        return
    }
    // Veo qué dirección eligió el usuario con los radios
    let direccion = "IZQ"
    if (radioDerecha.checked) {
        direccion = "DER"
    }
    let vectorOriginal = []
    for (let i = 0; i < vector.length; i++) {
        vectorOriginal[i] = vector[i]
    }
    rotarElementos(numRotaciones, direccion) 
    presentarVector()
    txtRespuesta.value = "Rotado " + numRotaciones + " posiciones a la " + direccion + ". Antes: [" + vectorOriginal + "]"
})

// BOTÓN INTERCAMBIAR: Cambia de lugar dos elementos según las posiciones elegidas
btnIntercambiar.addEventListener('click', function () {
    if (vector.length == 0) {
        txtRespuesta.value = "Primero carga el vector"
        return
    }
    let pos1 = parseInt(txtPos1.value) 
    let pos2 = parseInt(txtPos2.value) 
    if (isNaN(pos1) || isNaN(pos2)) {
        txtRespuesta.value = "Ingrese las dos posiciones"
        return
    }
    // VALIDO: Las posiciones deben existir dentro del vector: de 0 hasta tamaño-1
    if (pos1 < 0 || pos1 >= vector.length || pos2 < 0 || pos2 >= vector.length) {
        txtRespuesta.value = "Posiciones deben estar entre 0 y " + (vector.length - 1)
        return
    }
    // VALIDO: No tiene sentido intercambiar una posición consigo misma
    if (pos1 == pos2) {
        txtRespuesta.value = "Las posiciones deben ser diferentes"
        return
    }
    let val1 = vector // Guardo valores antes de cambiar para mostrar en el mensaje
    let val2 = vector
    intercambiarPosiciones(pos1, pos2) 
    presentarVector()
    txtRespuesta.value = "Intercambiado: pos" + pos1 + " tenía " + val1 + " ahora " + val2 + ", pos" + pos2 + " tenía " + val2 + " ahora " + val1
})

// === FUNCIONES BASE ===
// FUNCIÓN CARGAR: Llena el vector con números aleatorios del 1 al 100
function cargarVector(dimension) {
    for (let i = 0; i < dimension; i++) {
        let numero = Math.ceil(Math.random() * NUM_MAXIMO_RANDOM) // Math.random da 0-1, lo multiplico y redondeo arriba
        vector[i] = numero 
    }
    // AJUSTE DE CONTROLES: Esto es clave para evitar que el usuario meta valores inválidos
    // Para rotar: el máximo es tamaño-1 porque rotar N veces un vector de N lo deja igual
    document.getElementById("id-num-rotaciones").max = vector.length - 1;
    document.getElementById("id-num-rotaciones").value = 1;
    document.getElementById("id-num-rotaciones").min = 1;
    // Para intercambiar: las posiciones válidas van de 0 hasta tamaño-1
    document.getElementById("id-pos1").max = vector.length - 1;
    document.getElementById("id-pos2").max = vector.length - 1;
    document.getElementById("id-pos1").value = 0; // Por defecto sugiero intercambiar pos 0
    document.getElementById("id-pos2").value = 1; // con pos 1
}

// FUNCIÓN PRESENTAR: Dibuja el vector en la tabla HTML para verlo visualmente
function presentarVector() {
    let numColumnas = 10 // Por defecto muestro en filas de 10
    if (vector.length > 10) {
        numColumnas = vector.length // Si es más grande, ajusto
    }
    if (numColumnas > 30) {
        numColumnas = 30 // Máximo 30 columnas para que no se deforme la tabla
    }

    // Ajusto el colspan del título y botones para que abarquen todas las columnas
    tdColspanTitulo.colSpan = numColumnas
    let filasFoot = tfoot.querySelectorAll('tr')
    for (let i = 0; i < filasFoot.length; i++) {
        let celdas = filasFoot[i].querySelectorAll('td')
        if (celdas.length == 1) {
            celdas[0].colSpan = numColumnas
        } else if (celdas.length == 2) {
            let mitad = Math.floor(numColumnas / 2)
            celdas[0].colSpan = mitad
            celdas[1].colSpan = numColumnas - mitad
        }
    }

    // Construyo la tabla: primera fila índices 0,1,2... segunda fila los valores
    let str = ''
    let contador = 0
    while (contador < 2) {
        str += '<tr>'
        for (let i = 0; i < numColumnas; i++) {
            if (contador == 0) {
                str += '<td>' + i + '</td>' // Fila de índices
            } else {
                if (i < vector.length) {
                    str += '<td bgcolor="#00FF00">' + vector[i] + '</td>' // Fila de valores en verde
                } else {
                    str += '<td></td>' // Celda vacía si no hay más elementos
                }
            }
        }
        str += '</tr>'
        contador++
    }
    tableTbody.innerHTML = str // Pinto la tabla en el HTML
}

// === ALGORITMOS DE ORDENAMIENTO ===
// === ORDENAMIENTO BURBUJA ===
// IDEA: Compara elementos vecinos y los intercambia si están desordenados. El más grande "burbujea" al final.
// EJEMPLO: [5,1,4,2] → [1,5,4,2] → [1,4,5,2] → [1,4,2,5] → [1,2,4,5]
// CUÁNDO USAR: Cuando el vector es pequeño. Es fácil de entender pero lento: O(n²)
function ordenarBurbuja() {
    let orden = selectOrden.value // Veo si el usuario quiere ASC o DESC
    for (let i = 0; i < vector.length; i++) { // Repito n veces para asegurar que todo quede ordenado
        for (let j = 0; j < vector.length - 1; j++) { // Recorro hasta el penúltimo comparando con el siguiente
            if (orden == "ASC") {
                if (vector[j] > vector[j + 1]) { // Si el de la izq es mayor, los cambio
                    let temp = vector[j]
                    vector[j] = vector[j + 1]
                    vector[j + 1] = temp
                }
            } else {
                if (vector[j] < vector[j + 1]) { // Si es DESC, cambio si el izq es menor
                    let temp = vector[j]
                    vector[j] = vector[j + 1]
                    vector[j + 1] = temp
                }
            }
        }
    }
}

// === ORDENAMIENTO SELECCIÓN ===
// IDEA: Busco el elemento MENOR de todo el vector y lo pongo al inicio. Repito con el resto.
// EJEMPLO: [5,1,4,2] → Busco menor=1 → [1,5,4,2] → Busco menor de [5,4,2]=2 → [1,2,5,4] → [1,2,4,5]
// CUÁNDO USAR: Hace pocos intercambios. También O(n²) pero mejor que burbuja si intercambiar es costoso
function ordenarPorSeleccion() {
    let orden = selectOrden.value 
    for (let i = 0; i < vector.length; i++) {
        let pos = i // Asumo que el menor/mayor está en i
        for (let j = i + 1; j < vector.length; j++) { // Busco en el resto del vector
            if (orden == "ASC") {
                if (vector[j] < vector[pos]) { // Si encuentro uno menor, guardo su posición
                    pos = j
                }
            } else {
                if (vector[j] > vector[pos]) { // Si es DESC busco el mayor
                    pos = j
                }
            }
        }
        if (pos!= i) { // Si encontré uno mejor, los intercambio
            let temp = vector[i]
            vector[i] = vector[pos]
            vector[pos] = temp
        }
    }
}

// === ORDENAMIENTO INSERCIÓN ===
// IDEA: Como ordenar cartas en la mano. Tomo cada elemento y lo inserto en su lugar entre los anteriores ya ordenados.
// EJEMPLO: [5,1,4,2] → [5] → [1,5] → [1,4,5] → [1,2,4,5]
// CUÁNDO USAR: El mejor si el vector ya está casi ordenado. O(n) en mejor caso, O(n²) peor caso
function ordenarInsercion() {
    let orden = selectOrden.value
    for (let i = 1; i < vector.length; i++) { // Empiezo desde el segundo elemento
        let actual = vector[i] // Guardo el elemento que voy a insertar
        let j = i - 1 // Comparo con los anteriores
        if (orden == "ASC") {
            // Corro a la derecha todos los que sean mayores que 'actual'
            while (j >= 0 && vector[j] > actual) {
                vector[j + 1] = vector[j]
                j = j - 1
            }
        } else {
            // Si es DESC, corro los que sean menores
            while (j >= 0 && vector[j] < actual) {
                vector[j + 1] = vector[j]
                j = j - 1
            }
        }
        vector[j + 1] = actual // Inserto 'actual' en el hueco que quedó
    }
}

// === ORDENAMIENTO FUSIÓN/MERGE ===
// IDEA: "Divide y vencerás". Parto el vector a la mitad recursivamente hasta tener vectores de 1 elemento.
// Luego junto/mezclo esos pedazos ya ordenados comparando elemento por elemento.
// EJEMPLO: [5,1,4,2] → [5,1][4,2] → [5][1][4][2] → [1,5][2,4] → [1,2,4,5]
// CUÁNDO USAR: El más rápido de estos 4 para vectores grandes. Siempre O(n log n)
function ordenarFusion(arr) {
    if (arr.length <= 1) {
        return arr // Caso base: si ya es de 1, ya está ordenado
    }
    let mitad = Math.floor(arr.length / 2)
    let izq = []
    let der = []
    // Divido el array en dos mitades
    for (let i = 0; i < mitad; i++) {
        izq[i] = arr[i]
    }
    for (let i = mitad; i < arr.length; i++) {
        der[i - mitad] = arr[i]
    }
    // Ordeno cada mitad recursivamente y las junto
    return fusionar(ordenarFusion(izq), ordenarFusion(der))
}

// FUNCIÓN AUXILIAR DE FUSIÓN: Junta dos arrays ya ordenados en uno solo ordenado
function fusionar(izq, der) {
    let orden = selectOrden.value
    let resultado = []
    let i = 0 // Índice para recorrer izq
    let j = 0 // Índice para recorrer der
    let k = 0 // Índice para el resultado

    // Comparo los primeros de cada array y meto el menor/mayor al resultado
    while (i < izq.length && j < der.length) {
        if (orden == "ASC") {
            if (izq[i] <= der[j]) {
                resultado[k] = izq[i]
                i++
            } else {
                resultado[k] = der[j]
                j++
            }
        } else {
            if (izq[i] >= der[j]) {
                resultado[k] = izq[i]
                i++
            } else {
                resultado[k] = der[j]
                j++
            }
        }
        k++
    }

    // Si sobraron elementos en izq, los agrego
    while (i < izq.length) {
        resultado[k] = izq[i]
        i++
        k++
    }

    // Si sobraron elementos en der, los agrego
    while (j < der.length) {
        resultado[k] = der[j]
        j++
        k++
    }
    return resultado
}

// === ALGORITMOS DE BÚSQUEDA ===
// === BÚSQUEDA SECUENCIAL ===
// IDEA: Reviso elemento por elemento desde el inicio hasta el final. No necesita que esté ordenado.
// EJEMPLO: Busco 4 en [5,1,4,2] → ¿5? No → ¿1? No → ¿4? Sí, está en pos 2
// CUÁNDO USAR: Cuando el vector está desordenado o es pequeño. O(n)
function busquedaSecuencial(valor) {
    let posiciones = [] // Aquí guardo todas las posiciones donde aparece
    for (let i = 0; i < vector.length; i++) {
        if (vector[i] == valor) {
            posiciones[posiciones.length] = i // Si lo encuentro, guardo la posición
        }
    }
    if (posiciones.length == 0) {
        return "Valor " + valor + " no encontrado"
    } else {
        let str = "Valor " + valor + " encontrado en posición(es): "
        for (let i = 0; i < posiciones.length; i++) {
            str += posiciones[i] + " "
        }
        return str
    }
}

// === BÚSQUEDA BINARIA ===
// IDEA: SOLO FUNCIONA ORDENADO. Parto el vector a la mitad: si el medio es menor busco a la derecha, si es mayor a la izquierda.
// EJEMPLO: Busco 4 en [1,2,4,5] → Medio=2 → 4>2 voy derecha [4,5] → Medio=4 → Encontrado
// CUÁNDO USAR: Vectores grandes YA ORDENADOS. Súper rápido: O(log n)
function busquedaBinaria(valor) {
    let inicio = 0
    let fin = vector.length - 1

    while (inicio <= fin) {
        let medio = Math.floor((inicio + fin) / 2) // Calculo el punto medio
        if (vector[medio] == valor) {
            return "Valor " + valor + " encontrado en posición: " + medio
        } else if (vector[medio] < valor) {
            inicio = medio + 1 // Si el medio es menor, descarto la mitad izquierda
        } else {
            fin = medio - 1 // Si el medio es mayor, descarto la mitad derecha
        }
    }
    return "Valor " + valor + " no encontrado"
}

// === ALGORITMOS DE TRANSFORMACIÓN ===
// === INVERTIR VECTOR ===
// IDEA: Uso dos apuntadores: uno al inicio y otro al final. Los intercambio y me voy acercando al centro.
// EJEMPLO: [1,2,3,4] → Cambio 1↔️4 → [4,2,3,1] → Cambio 2↔️3 → [4,3,2,1]
// POR QUÉ HASTA LA MITAD: Si sigo, los vuelvo a voltear y quedan igual. O(n)
function invertirVector() {
    let inicio = 0 // Empiezo desde la izquierda
    let fin = vector.length - 1 // Y desde la derecha
    while (inicio < fin) { // Me detengo cuando se crucen en el centro
        let temp = vector[inicio] // Guardo el de la izquierda
        vector[inicio] = vector[fin] // El de la derecha pasa a la izquierda
        vector[fin] = temp // El guardado pasa a la derecha
         inicio++ // Avanzo hacia el centro
        fin-- // Retrocedo hacia el centro
    }
}

// === ELIMINAR DUPLICADOS ===
// IDEA: Creo un vector nuevo y solo meto los números que no he visto antes.
// EJEMPLO: [1,2,2,3,1] → Nuevo=[] → ¿1 existe? No → [1] → ¿2 existe? No → [1,2] → ¿2 existe? Sí, lo salto → [1,2,3]
// CUÁNDO USAR: Para limpiar datos repetidos. O(n²) porque por cada elemento reviso el nuevo vector
function eliminarDuplicados() {
    let contadorEliminados = 0
    let nuevoVector = [] // Aquí guardo solo los únicos
    for (let i = 0; i < vector.length; i++) {
        let existe = 0 // Bandera para saber si ya lo vi
        for (let j = 0; j < nuevoVector.length; j++) {
            if (vector[i] == nuevoVector[j]) {
                existe = 1 // Si ya está en el nuevo, marco que existe
            }
        }
        if (existe == 0) {
            nuevoVector[nuevoVector.length] = vector[i] // Si no existe, lo agrego
        } else {
            contadorEliminados++ // Si existe, cuento que eliminé uno
        }
    }
    vector = nuevoVector // Reemplazo el vector original por el sin duplicados
    return contadorEliminados
}

// === ROTAR ELEMENTOS ===
// IDEA DERECHA: Guardo el último, corro todos una pos a la derecha, pongo el último al inicio.
// EJEMPLO DER 1 vez: [1,2,3,4] → Guardo 4 → [1,1,2,3] → [4,1,2,3]
// IDEA IZQUIERDA: Guardo el primero, corro todos una pos a la izquierda, pongo el primero al final.
// O(n * rotaciones)
function rotarElementos(numRotaciones, direccion) {
    for (let r = 0; r < numRotaciones; r++) { // Repito el proceso N veces
        if (direccion == "DER") {
            // ROTACIÓN DERECHA: El último pasa al inicio
            let ultimo = vector[vector.length - 1] // 1. Guardo el último
            for (let i = vector.length - 1; i > 0; i--) {
                vector[i] = vector[i - 1] // 2. Corro todos una posición a la derecha
            }
            vector[0] = ultimo // 3. El último lo pongo al inicio
        } else {
            // ROTACIÓN IZQUIERDA: El primero pasa al final
            let primero = vector[0] // 1. Guardo el primero
            for (let i = 0; i < vector.length - 1; i++) {
                vector[i] = vector[i + 1] // 2. Corro todos una posición a la izquierda
            }
            vector[vector.length - 1] = primero // 3. El primero lo pongo al final
        }
    }
}

// === INTERCAMBIAR POSICIONES ===
// IDEA: Uso una variable temporal para no perder valores al cambiar de lugar dos elementos.
// EJEMPLO: Intercambiar pos 0 y 3 en [10,20,30,40] → temp=10 → pos0=40 → pos3=10 → [40,20,30,10]
// O(1) porque solo hago 3 asignaciones
function intercambiarPosiciones(pos1, pos2) {
    let temp = vector[pos1] // 1. Guardo lo que hay en pos1
    vector[pos1] = vector[pos2] // 2. En pos1 pongo lo de pos2
    vector[pos2] = temp // 3. En pos2 pongo lo que había guardado
}