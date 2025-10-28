/*
Ingresar n números y calcular el promedio de los números pares y de los números impares por separado.

Entrada / Proceso:
Ingresar n.
Leer cada número dentro de un ciclo for.
Acumular por separado los pares (n % 2 == 0) y los impares (n % 2 != 0).
Calcular los promedios respectivos.

Salida esperada:
Ingrese cantidad de números: 6  
Valores: 2, 5, 8, 9, 4, 7  
Promedio de pares: 4.67  
Promedio de impares: 7.00
*/


/*
ENTRADA: 
    n(leer); sumaPARES(leer); sumaIMPARES(leer); cPARES(leer); cIMPARES(leer); pPARES(leer); pIMPARES(leer);

PROCESO:
    leer n = parseInt(prompt("Ingresar la cantidad de numeros: "));

    leer sumaPARES = 0;
    leer sumaIMPARES = 0;
    leer cPARES = 0;
    leer cIMPARES = 0;

    para i desde 0 hasta n hacer
        leer num = parseInt(prompt(`Ingresar el numero: `));

        si num % 2 == 0 entonces
            sumaPARES += num
            cPARES + 1;
        si no
            sumaIMPARES += num;
            cIMPARES++;
        fin si
    fin para

    si cPARES > 0 entonces
        leer pPARES = sumaPARES / cPARES;
        escribir  "Promedio de los numeros pares: +pPARES.fijar la cantidad de decimales en 2 + "
    fin si

    si cIMPARES> 0 entonces
        leer pIMPARES = sumaIMPARES / cIMPARES;
        escribri "Promedio de los numeros  impares: +pIMPARES.fijar los decimales en 2 + "
    fin si
*/




function PDPI() {

    let n = parseInt(prompt("Ingresar la cantidad de numeros: "));

    let sumaPARES = 0;
    let sumaIMPARES = 0;
    let cPARES = 0;
    let cIMPARES = 0;

    for (let i = 0; i < n; i++) {
        let num = parseInt(prompt(`Ingresar el numero ${i + 1}: `));

        if (num % 2 == 0 ) {
            sumaPARES += num
            cPARES++;
        } else {
            sumaIMPARES += num;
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
PDPI()