console.log('Hola javascript desde main.js')

// COMENTARIO DE UNA LINEA
// 
/* COMENTARIOS DE 
MULTIPLES LINEAS */

// ALGORITMO

// TODO: Cuales son los pasos para preparar un ceviche

// VARIABLES

// Sirven  para guardar valores (numeros, nombres, estado civil, fechas , etc.)

// Crear variables con "let" y "const"

// CONST = un valor fijo

const nombre = "Ruben"
const apellidos = "Zevallos" // no se puede modifcar durante el programa
const edad = 30 //Si es modificable durante el programa

// edad = 25 // ❌ Uncaught TypeError: Assignment to constant variable.
// const hola // ❌ declaracions must be initialized.
// console.log('hola a todos .........')

// LET = un valor que puede cambiar

let puntos = 0
console.log(puntos)

puntos = 10
console.log(puntos)

puntos = puntos + 5
console.log(puntos)

// Regla: Siempre usen const al principio y despues si necesitan cambiar el valor, cámbienlo por let.

// Variables sin valores

let contenido
console.log(contenido) //undefined = sin valores no definido

// Cómo nombrarlas: buenos nnombres

// Reglas:
// 1. Siempre empiezan con letras, _ o $
const precio = 22.90
const _subtotal = 199.90
const $subtotal = 199.90

// 2. No deben contener espacio ni guiones
// const precio total = 222 // ❌
// const precio_total = 222 // ❌

// 3. No debemos usar palabras reservadas
// const let = 999
// const const = 999
// const class = 999
// const void = '999'
const public = 'ola'

// 4. Si distingue mayusculas y minusculas
const miedad = 90
const Miedad = 40

// TIP: Por convencion, los nombres de variables se escriben en cameCase  ( la primera palabra va en minusculas y las demas empiezan con mayuscula) Ejemplo: precioConDescuento o nombreCompleto
// CONSEJO: Eviten poner nombres muy cortos que no expliquen para que sirve la variable

const x = 3.1415 // pi
const p = 34.78 // precioUnitario

// TODO: Crea las variables que faltan y muestra el resultado.

// 1. Una constante con el nombre de un producto.
// 2. Una constante con su precio.
// 3. Una variable "stock" con 10 unidades
// 4. Se venden 3: resta 3 al stock y muestralo.
const producto = "Polo"

// TIPOS DE DATOS

//  Tipos de datos primitivos

// 1. Nombre (numeros)
// Ejemplos: 123, 34.59,, *67

console.log(20)
console.log(typeof 20) // number
console.log(123)
console.log(typeof 123) // number
console.log(34.59)
console.log(typeof 34.59) // number
console.log(-67)
console.log(typeof -67) // number
console.log(Number.MAX_SAFE_INTEGER)
console.log(Number.MIN_SAFE_INTEGER)

// 2. String (texto)
console.log("Victor")
console.log(typeof "Victor") // string
console.log('Victor')
console.log(typeof 'Victor') // string

// 3. boolean (verdadero (true) o falso (false))
console.log(true)
console.log(typeof true) // boolean
console.log(false)
console.log(typeof false) // boolean

// 4. undefine, no tiene valor aún y le define el motor de js

let z // Estoy declarando una variable
console.log(z) // undefined

//  5. null, intencionalmente esta vacio
let miVariable = null
console.log(miVariable)

// 6. bigint, son numeros enteros de gran tamaño
const numeroGrande = 12345678901234567890n
console.log(numeroGrande)

// 7. symbol, identificadores unicos
const id = Symbol("id")
const otroid = Symbol("id")

console.log(id === otroid) // false

// Cambiar el tipo de un dato

const cantidad = "3"
const precioUmitario = 20

console.log(cantidad * precioUmitario) // 60 ???
console.log(cantidad + precioUmitario) // 320 ???
console.log(Number(cantidad) + Number(precioUmitario)) // 23
console.log(Number(333))
console.log(typeof Number(333))
console.log(Number(42.5))
console.log(Number(-42.5))
console.log(Number("42 soles")) // NaN - Not a Number

// Operadores matematicos

console.log(1 + 3)
console.log(6 - 5)
console.log(2 * 8)
console.log(2 / 8)
console.log(10 / 2)
console.log(7 % 2) // Residuo
console.log(2 ** 2) // Exponente
console.log(2 ** 4) // Exponente
console.log(Math.pow(3, 2)) // Exponente

// TODO: Ejercicio: Dadas las variables, a con valor 10 y b con valor 3. realiza una operacion que permite obtener el residuo de la division entre a y b. Luego muestra le resultado en consola.

const valorA = 10
const valorB = 3
console.log(valorA % valorB)

// Comparar: === y no ==
// Para saber si dos valores son iguales, y siempre devuelve un boolean(false o tru)
// === (Igualdad estricta): comparar el valor y el tipo de datos
// == (Igualdad debil): convierte los tipos antesde comparar

console.log(5 === 5) // true
console.log(5 === "5") // false

console.log(5 == 5) // true
console.log(5 == "5") // true

const cadena = "Jose"
console.log(cadena === "Jose") // tru


// TODO: Ejercicio: Las dos notas llegaron como texto de un formulario.
const nota1 = "14";
const nota2 = "17";

// Operadores lógicos (AND, OR, NEGACIÓN)

console.log(true && false) // false
console.log(true && true) // true

console.log(true || false) // true
console.log(false || true) // true
console.log(false || false) // false

console.log(!true) // false
console.log(!false) // true

// 1. Muestra el promedio correcto (debe dar 15.5).
// 2. Muestra si nota1 es igual al número 14 usando ===.
console.log((nota1 + nota2) / 2); // Este cálculo está mal: arréglalo

// TODO: Ejercicio: Definir las variables para hallar el área de un triángulo. Base = 10, Altura = 5. Imprimir el resultado en la consola.

// Concatenación (unir textos)

let nombre2 = "Victor"
let edad2 = 40

console.log("Hola" + nombre2) // HolaVictor
console.log("Hola " + nombre2) // Hola Victor
console.log("Hola " + nombre2 + ", tienes " + edad2 + " años.") // Hola Victor, tienes 40 años.
// Mejor forma de concatenar (template strings) - backtick (altGr + })
console.log(`Hola ${nombre2}, tienes ${edad2} años.`)

// Condiciones (if)

let numero = 4

if (true) {
  console.log('se cumple la condición')
}

if (numero % 2 === 0) { // Si es verdadera la condición se ejecuta el bloque entre las llaves
  console.log('Es par')
}

let nota = 11

if (nota >= 13) {
  console.log('Aprobado')
} else {
  console.log('Desaprobado')
}

let hero = 'Spiderman'

if (hero === 'Batman') {
  console.log('Hola soy Bruce')
} else if (hero === 'Spiderman') {
  console.log('Hola soy Peter')
} else if (hero === 'Ironman') {
  console.log('Hola soy Tony')
} else {
  console.log('No soy un heroe 🤪')
}

// TODO: Investiguen la estructura switch (mdn)

// ESTRUCTURAS REPETITIVAS (for, while, do while)

// for (Sirve para repetir una o varias instrucciones)

// Ejercicio: imprimir en consola los números del 0 al 9

// console.log(0)
// console.log(1)
// console.log(2)
// console.log(3)
// console.log(4)
// console.log(5)
// console.log(6)
// console.log(7)
// console.log(8)
// console.log(9)

console.log('FOR')

for (let i = 0; i < 10; i++) { // i++ <> i = i + 1
  console.log(i)
}

// while

console.log('WHILE')

let j = 0

while (j < 10) {
  console.log(j)

  j++
}

// do while

// TODO: investiguen la diferencia con while

// EJERCICIOS

// 1. Dado un número, mostrar "par y mayor a 10", "par y menor o igual a 10", "Impar"

// 2. Dado un número entero, escribe un programa que:
// - Muestre "fizzbuzz" si el número es divisible entre 3 y 5.
// - Muestre "fizz" si el número es divisible solo entre 3.
// - Muestre "buzz" si el número es divisible solo entre 5.
// - En cualquier otro caso, debe mostrar el mismo número.

// 10. Funciones
console.log('FUNCIONES ------------')
// Una función es un bloque de código reutilizable que hace una tarea.

// ENTRADA -> [LÓGICA] -> SALIDA CON EL RESULTADO

function saludar() {
  // LÓGICA DE LA FUNCIÓN
  console.log('¡Hola a las funciones!')
}

console.log('hola')

saludar() // Ejecutar la función
saludar() // Ejecutar la función
saludar() // Ejecutar la función

// Funciones con parámetros

function saludarConNombre(nombre) {
  console.log('Hola ' + nombre)
}

saludarConNombre('Victor')
saludarConNombre()

// Funciones que retornan valores

function sumar(a, b) {
  // return a + b // Devuelve solo el resulta de lo que se opere
  const suma = a + b

  return suma
}

console.log(sumar(2, 3)) // 5

function esPar(numero) {
  return numero % 2 === 0
}

console.log(esPar(4)) // true
console.log(esPar(7)) // false

// TODO: Ejercicios

// 1. Crear una función que reciba un número y devuelva el doble de ese número por consola

function doble(numero) {
  return numero * 2
}

console.log(doble(8))
console.log(doble(389))

// 2. Crear una función que reciba dos números y devuelva el mayor por consola

function encontrarElMayor(numero1, numero2) {
  if (numero1 > numero2) {
    return numero1
  } else if (numero2 > numero1) {
    return numero2
  } else {
    return "Los números son iguales"
  }
}

console.log(encontrarElMayor(10, 20)) // 20
console.log(encontrarElMayor(78, 8))  // 78
console.log(encontrarElMayor(66, 66)) // Los números son iguales

// 3. Reutilizar el ejercicio de fizzBuzz usando funciones de tal forma que puedan llamarlo de la siguiente manera. Ej. fizzBuzz(15) -> fizzbuzz

// Métodos de cadenas de texto

// Propiedad .length

console.log("Hola".length) // 4

// Acceder a caracteres, cada letra tiene una posición (empieza con 0)

let miNombre = 'Victor'

console.log(miNombre)
console.log(miNombre[0])
console.log(miNombre[1])
console.log(miNombre[2])

// Métodos importantes de las cadenas de texto

console.log(miNombre.toLowerCase())
console.log(miNombre.toUpperCase())
console.log(miNombre.includes('to')) // true
console.log(miNombre.includes('hola')) // false

// TODO: EJERCICIOS

// 1. Dado un string, crear una función llamada evaluarTexto que devuelva: "Largo" si tiene más de 10 caracteres y "Corto" si tiene 10 o menos.

function evaluarTexto(texto) {
  if (texto.length > 10) {
    return "Largo"
  } else {
    return "Corto"
  }
}

console.log(evaluarTexto("Hola mundo")) // Corto
console.log(evaluarTexto("Jvascript me gusta mucho")) // Largo

// 2. Dado un string, crear una función llamada invertirTexto que devuelve el texto invertido. Ej. hola -> aloh

function invertirTextoV1(texto) {
  return texto.split("").reverse().join("")
}

function invertirTextoV2(texto) {
  let textoInvertido = ""

  for (let i = texto.length - 1; i >= 0; i--) {
    textoInvertido = textoInvertido + texto[i]
  }

  return textoInvertido
}

console.log(invertirTextoV2('hola')) // aloh
console.log(invertirTextoV2('rodrigo')) // ogirdor
