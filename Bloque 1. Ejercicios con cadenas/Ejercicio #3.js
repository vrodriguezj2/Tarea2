/*
Invertir un nombre de producto
Entrada: "Laptop"
Salida: "potpaL"
*/

/*
ENTRADA:
    nombre del producto(leer); nombrei(leer)

PROCESO:
    leer nombre del producto = prompt("Ingresar el nombre del producto: ");
    leer nombre invertido = '';

    para i desde longitud de nommbre del producto hasta 0 con paso -1 hacer
        nombre invertido = nombre invertido + nombre del producto[i]
    fin para

SALIDA:
    escribir "El nombre invertido del producto es +nombre invertido+ "
*/




function invertirP(){

    let nombrep = prompt("Ingresar el nombre del producto: ");
    let nombreI = '';

    for (let i = nombrep.length-1; i >= 0; i--){
        nombreI += nombrep[i]
    }
    console.log(`El nombre invertido del producto es ${nombreI}`);
    
}
invertirP()