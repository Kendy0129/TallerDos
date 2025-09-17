//Ejercicio 4 - Switch

let dia = "viernes";
switch (dia.toLowerCase()) {
    case "lunes":
        console.log("Es lunes, inicio de semana");
        break;
    case "viernes":
        console.log("Es viernes, casi fin de semana");
        break;
    case "sábado":
    case "sabado":
    case "domingo":
        console.log("Es sábado o domingo, fin de semana");
        break;
    default:
        console.log("Es un día entre semana");
        break;
}
