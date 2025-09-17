//Ejercicio 2 - Diferencias entre let, const y var

let ciudad = "Montería";
console.log("Ciudad inicial: ", ciudad);
ciudad = "Medellín";
console.log("Ciudad cambiada; ", ciudad);

const pais = "Colombia";
console.log("País: ", pais);

var color = "Rojo";
console.log("Color inicial: ", color);
{
    var color = "Azul";
    console.log("Color dentro del bloque: ", color);
}
console.log("Color fuera del bloque: ", color);
