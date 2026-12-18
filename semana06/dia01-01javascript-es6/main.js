console.log('hola JS')

// historia

// ES20215 --> ES6 (ES: ECMAScript), Vamos a encontrar let/const, arrow functions, clases, modulos, template strings, .....
// JS -> es el lenguaje que la implementan los navegadores
// 2015 -> ES2015 (ES6) Es una especificación
// 2016 -> ES2016, Es2017 (includes, async/await, ?., ??)
// DESTRUCTURING DE ARREGLOS Y OBJETOS 
// Un forma de extraer las propiedaes(elementos) de un objeto o de un arreglo en nuevas variables

const miObjeto = {
    nombre: 'Victor',
    apellidos: 'Villazon',
    colorFavorito: 'verde',
    edad: 40,
}

// Sin destructuring

const nombre = miObjeto.nombre
const apellido = miObjeto.apellidos
const edad = miObjeto.edad

console.log(nombre, apellido, edad)

// Con destructuring

const { colorFavorito } = miObjeto

console.log(colorFavorito)

// Alias en destructuring de objetos

const { edad: miEdad } =miObjeto

console.log(edad)
console.log(miEdad)

// DESTRUCTURIN EN ARRAYS

const amigos = ['leo', 'marcial', 'samy', 'mateo', 'andre', 'victor']

// Sin destructuring

const amigoLeo = amigos[0]
const amigoSamy = amigos[1]
const amigoAndre = amigos[2]

console.log(amigoLeo, amigoSamy, amigoAndre)

// Con destructuring

const [amigo1, amigo2, amigo3, amigo4, , amigo6] = amigos

console.log(amigo1, amigo2, amigo3, amigo4, amigo6)

// DESTRUCTURING + SPREAD OPERATOR (...)

// Extrae las propiedades de un objeto de un objeto/arreglo para reutilizar en otros objetos/arreglos

const producto = {
    nombre: 'Laptop',
    precio: '7899',
    categoria: 'tech',
}

const cliente = {
    nombre: 'jorge',
    isVip: 'true',
}

// ¿Como juntamos las propiedades producto y cliente en un solo objeto?
 
console.log(producto + cliente) // ❌❤️😒 [object Object][object Object]

const nuevoObjeto1 = { producto: producto, cliente: cliente }

console.log(nuevoObjeto1)

const nuevoObjeto2 = { ...producto, ...cliente }

console.log(nuevoObjeto2) // El nombre del producto fue sobreescrito ? !CUIDADO!

// SPREAD OPERATOR EVITANDO "COLICIONIES DE PROPIEDADES"

const nuevoObjetoSinColisiones = {
    producto: producto,
    cliente: cliente
}

console.log(nuevoObjetoSinColisiones)
console.log(nuevoObjetoSinColisiones.producto.nombre)
console.log(nuevoObjetoSinColisiones.cliente.nombre)

// OTROS MÉTODOS DE OBJETOS

console.log(Object.keys(producto)) // Obtenemos solo las claves(keys) del objeto y son devueltos en un arreglo
console.log(Object.values(producto)) // Obtenemos solo las valores(Values) del objeto y son devueltos en un arreglo
console.log(Object.entries(producto)) // Obtenemos un objeto en un arreglo y lo que devuelve es un arreglo de arreglo

// Arrow function, let, const, template string, clases, módulos, promesas

// ARROW FUNTION: () => {}

// Es una forma corta de escribir una función

// forma larga

function nombreDeLafuncion(parametro1, parametro2) {
    return 'Hola a todos'
}

console.log(nombreDeLafuncion())

// forma corta con Arrow funtiond

const nombreDeLafuncion2 = () => console.log('hola a todos nuevamente')

console.log(nombreDeLafuncion2())

// Funciones con parámetros en multiples líneas

const saludoEnMayusculasArrowFn = (nombre) => {
    const nombreEnMayuscula = nombre.toUpperCase()

    return 'Hola ' + nombreEnMayuscula
}

console.log(saludoEnMayusculasArrowFn('victor'))

// Funciones con parámetros en una linea con retorno implicito

const sumaArrowFn = (numero1, numero2) => numero1 + numero2

console.log(sumaArrowFn(3, 4))

// Funciones con valores por defecto

const otroSaludoEnMayusculasArrowFn = (nombre = 'Anónimo') => {
    const nombreEnMayuscula = nombre.toUpperCase()

    return 'Hola ' + nombreEnMayuscula + '!!'
}

console.log(otroSaludoEnMayusculasArrowFn('Victor'))
console.log(otroSaludoEnMayusculasArrowFn())

// Template string (template literals)
// Otra forma de crear cadenas de texto
// backticks (') <- alt gr + }

const unNombre = 'Victor'
const unaEdad = 40

console.log('Hola, me llamo ' + unNombre + ' y tengo ' + unaEdad + ' años.')

const mensaje = `Hola, me llamo ${unNombre} y tengo ${unaEdad} años. Y la suma de 49 + 96 es ${49 + 96}`

console.log(mensaje)

// Otro ejemplo

const listaDenumeros2 = [25, 8, 288, 65, 76, 189, 66]

console.log(Math.max(25, 8, 288, 65, 76, 189, 66))
console.log(Math.max(listaDenumeros2)) //NaN
console.log(Math.max(...listaDenumeros2)) // 288
console.log(Math.min(...listaDenumeros2)) // 8
