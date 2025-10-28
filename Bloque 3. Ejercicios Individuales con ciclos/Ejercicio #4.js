/*
Mostrar la tabla de multiplicar de un número.

Descripción:
Dado un solo número, mostrar su tabla de multiplicar del 1 al 10.

Entrada / Proceso:
Ingresar el número.
Usar un ciclo for desde 1 hasta 10.
Mostrar el producto en cada iteración.

Salida esperada:
Ingrese un número: 4  
Tabla del 4:
4 × 1 = 4  
4 × 2 = 8  

4 × 3 = 12  
......
*/


/*
ENTRADA:
    numero(leer); tabla(leer);

PROCESO:
    leer numero = parseInt(prompt("Ingresar un numero: "));
    leer tabla = ""

    para i desde 1 hasta 10 hacer
        tabla += "+numero+ x +i+ = +numero * i+ saltos de linea";
    fin para
    escribir "La tabla de multiplicar del numero +numero+ es: saltos de linea +tabla+ ";
 */


    

function TMN (){

    let numero = parseInt(prompt("Ingresar un numero: "));
    let tabla = ""

    for(let i = 1; i <= 10; i++){
        tabla += `${numero} x ${i} = ${numero * i}\n`;
    }
    console.log(`La tabla de multiplicar del numero ${numero} es:\n${tabla}`);
}
TMN ()