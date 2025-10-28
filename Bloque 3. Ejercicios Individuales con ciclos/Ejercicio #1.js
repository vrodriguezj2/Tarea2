/*
Promedio de calificaciones mayores a 70

Descripción:
Dadas n calificaciones de estudiantes, calcular el promedio solo de aquellas que sean mayores o iguales a 70.

Entrada / Proceso:
Ingresar la cantidad de calificaciones n.
Leer n notas dentro de un ciclo for.
Acumular y contar solo las notas ≥ 70.
Calcular el promedio correspondiente.

Salida esperada:
Ingrese número de calificaciones: 5  
Notas: 65, 80, 90, 50, 75  
Promedio de notas ≥ 70: 81.67

*/


/*
ENTRADA:
    cCali(leer); acu(acumulador)= 0; c(contador)= 0; cali(leer);promedio(calcular)

PROCESO:
    leer cCali = parseInt(prompt("Ingresar cuántas calificaciones desea promediar: "));
    leer acu = 0;
    leer c = 0;

    par i desde 0 hasta cCali hacer
        leer cali = parseInt(prompt("Ingresar la calificación: "));

        si cali >= 70 entonces
            acu += cali;
            c + 1;
        fin si
    fin para

    si c > 0 entonces
        leer promedio = acu / c;
        escribir "El promedio de las calificaciones mayores o iguales a 70 es: +promedio.fijar la cantidad de decimales en 2+ "
    si no 
        escribir "No hay calificaciones mayores o iguales a 70.
*/




function PC() {

    let cCali = parseInt(prompt("Ingresar cuántas calificaciones desea promediar: "));
    let acu = 0;
    let c = 0;

    for (let i = 0; i < cCali; i++) {
        let cali = parseInt(prompt("Ingresar la calificación: "));

        if (cali >= 70) {
            acu += cali;
            c++;
        }
    }

    if (c > 0) {
        let promedio = acu / c;
        console.log(`El promedio de las calificaciones mayores o iguales a 70 es: ${promedio.toFixed(2)}`);
    } else {
        console.log("No hay calificaciones mayores o iguales a 70.");
    }
}
PC();