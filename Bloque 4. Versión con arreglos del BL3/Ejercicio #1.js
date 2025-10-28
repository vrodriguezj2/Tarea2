/*
Promedio de calificaciones mayores a 70
Descripción:
Dada una lista de calificaciones, calcular el promedio solo de aquellas que sean mayores o iguales a 70.

Entrada:
calificaciones = [65, 80, 90, 50, 75]

Proceso:
Recorrer la lista con un ciclo for.
Sumar y contar solo las calificaciones ≥ 70.
Calcular el promedio correspondiente.

Salida esperada:
Promedio de calificaciones ≥ 70: 81.67
*/


/*
ENTRADA:
    cCali(leer); c(contador)= 0; acu(acumulador); Acali(leer)=[];

PROCESO:
    leer cCali = parseInt(prompt("Ingresar cuántas calificaciones desea promediar: "));
    leer c = 0;
    leer acu = 0;
    leer Acali = [];

    para i desde 0 hasta cCali hacer
        leer cali = parseInt(prompt("Ingresar la calificación: "));
        Acali.empujar(cali);
    fin para
    escribir "Acali"

    para i desde 0 hasta lalongitud de Acali-1 hacer
        
        si ali[i] >= 70 entonces
            acu += Acali[i];
            c + 1;
        fin si
    fin para

        si c > 0 entonces
            leer promedio = acu / c;
            escribir "El promedio de las calificaciones mayores o iguales a 70 es: +promedio.fijar la cantidad  de decimal en 2+ ";
        si no
            escribir "No hay calificaciones mayores o iguales a 70."
        fin si
 */




function APC() {

    let cCali = parseInt(prompt("Ingresar cuántas calificaciones desea promediar: "));
    let c = 0;
    let acu = 0;
    let Acali = [];

    for (let i = 0; i < cCali; i++) {
        let cali = parseInt(prompt("Ingresar la calificación: "));
        Acali.push(cali);
    }
    console.log(Acali);

    for (let i = 0; i < Acali.length; i++) {
        
        if (Acali[i] >= 70) {
            acu += Acali[i];
            c++;
        }
    }

        if (c > 0) {
            let promedio = acu / c;
            console.log(`El promedio de las calificaciones mayores o iguales a 70 es: ${promedio.toFixed(2)}`);
        } else {
            console.log(`No hay calificaciones mayores o iguales a 70.`);
        }
    }
APC()