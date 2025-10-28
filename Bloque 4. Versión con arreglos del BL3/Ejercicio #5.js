/*
Promedio de números pares e impares.
Descripción:
Dada una lista de números, calcular el promedio de los pares y de los impares.

Entrada:
numeros = [2, 5, 8, 9, 4, 7]

Proceso:
Recorrer el arreglo con un ciclo for.
Sumar y contar pares e impares por separado.
Calcular los promedios respectivos.

Salida esperada:
Promedio de pares: 4.67  
Promedio de impares: 7.00
*/


/*
ENTRADA: 
    n(leer); sumaPARES(leer); sumaIMPARES(leer); cPARES(leer); cIMPARES(leer); pPARES(leer); pIMPARES(leer); arregloN(leer)= []

PROCESO:
    leer n = parseInt(prompt("Ingresar la cantidad de numeros: "));

    leer sumaPARES = 0;
    leer sumaIMPARES = 0;
    leer cPARES = 0;
    leer cIMPARES = 0;
    leer arregloN = []

    para i desde 0 hasta n hacer
        leer num = parseInt(prompt(`Ingresar el numero ${i + 1}: `));
        arregloN.empujar(num);
    fin para
    escribir +arregloN+;

    para i desde 0 hasta lalongitud de arregloN-1 entonces

        si arregloN[i] % 2 == 0 entonces
            sumaPARES += arregloN[i]
            cPARES + 1;
        si no
            sumaIMPARES += arregloN[i];
            cIMPARES++;
        fin si
    fin para

    si cPARES > 0 entonces
        leer pPARES = sumaPARES / cPARES;
        escribir "Promedio de los numeros pares: +pPARES.fijar la cantidad de decimal en 2+ ";
    fin si

    si cIMPARES > 0 entonces
        leer pIMPARES = sumaIMPARES / cIMPARES;
        escribir "Promedio de los numeros  impares: +pIMPARES.fijar la cantidad de decimal en 2+ ";
    fin si
 */




function PNAPI(){

   let n = parseInt(prompt("Ingresar la cantidad de numeros: "));

    let sumaPARES = 0;
    let sumaIMPARES = 0;
    let cPARES = 0;
    let cIMPARES = 0;
    let arregloN = []

    for (let i = 0; i < n; i++) {
        let num = parseInt(prompt(`Ingresar el numero ${i + 1}: `));
        arregloN.push(num);
    }
    console.log(arregloN);

    for(let i = 0; i < arregloN.length; i++){

        if (arregloN[i] % 2 == 0 ) {
            sumaPARES += arregloN[i]
            cPARES++;
        } else {
            sumaIMPARES += arregloN[i];
            cIMPARES++;
        }
    }

    if (cPARES > 0) {
        let pPARES = sumaPARES / cPARES;
        console.log(`Promedio de los numeros pares: ${pPARES.toFixed(2)}`);
    }

    if (cIMPARES> 0) {
        let pIMPARES = sumaIMPARES / cIMPARES;
        console.log(`Promedio de los numeros  impares: ${pIMPARES.toFixed(2)}`);
    }
}
PNAPI();