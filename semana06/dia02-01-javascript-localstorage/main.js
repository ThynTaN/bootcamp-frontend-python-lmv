// LocalStorage

// Es una forma de guardar datos en el navegador
// LocalStorage es para guardar solo cadenas de texto
// Limite: -5MB

// Guardar datos
localStorage.setItem('nombre', 'Ruben')
localStorage.setItem('color', 'rojo')

// Obtener o recuperar los datos de LS
console.log(localStorage.getItem('nombre'))
console.log(localStorage.getItem('color'))
console.log(localStorage.getItem('comidaFavorita')) // null

// Eliminar un dato
localStorage.removeItem('color')

// Limpiar todo
// localStorage.clear()

// Guardar objetos o arreglos

// Importante: tenemos que convertirlos a cadenas de textos si los guardamos

const user = { name: 'Ruben', age: 40 }

// Guardar un objeto/array
localStorage.setItem('user', user) // [object Object] ❓
// El metodo stringify convierte el objeto en objeto/arreglo tipo cadena
localStorage.setItem('user', JSON.stringify(user)) // {"name":"Ruben","age":40}🟩

// Obtener o recuperar un objeto/array
const user2 = localStorage.getItem('user')
// La propiedad parse convierte el objeto tipo cadena en objeto/arreglo
const user3 = JSON.parse(localStorage.getItem('user'))

console.log(typeof user2) // string
console.log(user3, user3.name, user3.age) //{name: 'Victor', age: 40} 'Victor' 40 