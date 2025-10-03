const num1 = parseFloat(prompt("Ingresa número 1: "));
const num2 = parseFloat(prompt("Ingresa número 2: "));
const num3 = parseFloat(prompt("Ingresa número 3: "));

let menor;
let mayor;

// menor
if (num1 <= num2 && num1 <= num3){
    menor = num1;
} else if (num2 <= num1 && num2 <= num3){
    menor = num2;
} else {
    menor = num3;
}

// mayor
if (num1 >= num2 && num1 >= num3){
    mayor = num1;
} else if (num2 >= num1 && num2 >= num3){
    mayor = num2;
} else {
    mayor = num3;
}

// Mostrar menor y mayor con alert
alert(`El número menor es: ${menor} y el número mayor es: ${mayor}`);

// Array de los núemro ingresados
let numeros = [num1, num2, num3];

// Ordenar de menor a mayor 
let asc = [...numeros].sort((a, b) => a - b);

// Ordenar de mayor a menor 
let desc = [...numeros].sort((a, b) => b - a);

// Para ver en onsola
console.log("Menor a Mayor:", asc);
console.log("Mayor a Menor:", desc);

document.body.innerHTML += `<p><b>Menor a Mayor:</b> ${asc.join(", ")}</p>`;
document.body.innerHTML += `<p><b>Mayor a Menor:</b> ${desc.join(", ")}</p>`;
