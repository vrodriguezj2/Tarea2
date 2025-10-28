/*
Mostrar tablas de multiplicar de varios números.
Descripción:
Dada una lista de números, mostrar la tabla de multiplicar del 1 al 10 para cada uno.
Entrada:
numeros = [3, 5]

Proceso:
Ciclo externo: recorrer cada número.
Ciclo interno: multiplicar del 1 al 10.

Salida esperada:
Tabla del 3:
3, 6, 9, 12, 15, 18, 21, 24, 27, 30

Tabla del 5:
5, 10, 15, 20, 25, 30, 35, 40, 45, 50
*/


/*
ENTRADA:
    Cnumero(leer); Anumero(leer)= []; tabla(leer)

PROCESO:
    leer Cnumero = parseInt(prompt("Ingresar cuantos numeros desea saber su tabla de multiplicar: "));
    leer Anumero = [];

    para i desde 0 hasta Cnumero hacer
        leer numero = parseInt(prompt(`Ingresar un numero ${i + 1}: `));
        Anumero.empujar(numero);
    fin para

    para j desde 0 hasta la longitud de Anumero-1 hacer
        leer tabla = ""
        para i desde 1 hasta 10 hacer
            tabla += " +Anumero[j]+ x +i+ = +Anumero[j] * i+ salto de linea";
        fin para
        escribir "La tabla de multiplicar del numero +Anumero[j]+ es: salto de liena +tabla+ "
    fin para
 */




function TMAN() {

    let Cnumero = parseInt(prompt("Ingresar cuantos numeros desea saber su tabla de multiplicar: "));
    let Anumero = [];

    for (let i = 0; i < Cnumero; i++) {
        let numero = parseInt(prompt(`Ingresar un numero ${i + 1}: `));
        Anumero.push(numero);
    }

    for (let j = 0; j < Anumero.length; j++) {
        let tabla = ""
        for (let i = 1; i <= 10; i++) {
            tabla += `${Anumero[j]} x ${i} = ${Anumero[j] * i}\n`;
        }
        console.log(`La tabla de multiplicar del numero ${Anumero[j]} es:\n${tabla}`);
    }
}
TMAN();