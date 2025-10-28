/*
Promedio de edades: mayores vs menores de edad
Descripción:
Dada una lista con edades de personas, obtener el promedio de los mayores de edad (≥ 18) y de los menores de edad (< 18).

Entrada:
edades = [17, 20, 35, 15, 18]
P
roceso:
Recorrer la lista con un ciclo for.
Separar acumuladores y contadores para mayores y menores.
Calcular los promedios correspondientes.

Salida esperada:
Promedio de mayores de edad: 24.33  
Promedio de menores de edad: 16.00
*/


/*
ENTRADA:
    n(leer); sumaMayores(leer);  sumaMenores(leer); cMayores(contador)= 0; cMenores(contador)= 0 edad(leer)

PROCESO:
    leer n = parseInt(prompt("Ingresar la cantidad de personas: "));
    leer sumaMayores = 0;
    leer sumaMenores = 0;
    leer cMayores = 0;
    leer cMenores = 0;
    leer aEDADES = [];

    par i desde 0 hasta n hacer
        leer edad = parseInt(prompt(`Ingresar la edad de la persona #${i + 1}: `));
        aEDADES.empujar(edad)
    fin para

    para i desde 0 hasta la longitud de aEDADES-1 hacer

        si aEDADES[i] >= 18 entonces
            sumaMayores += aEDADES[i];
            cMayores + 1;
        si no
            sumaMenores += aEDADES[i];
            cMenores + 1;
        fin si
    fin para

    si cMayores > 0 entonces
        leer pMayores = sumaMayores / cMayores;
        escribir "Promedio de mayores de edad: +pMayores.fijar la cantidad de decimales en 2+ ";
    fin si

    si cMenores > 0 entonces
        leer pMenores = sumaMenores / cMenores;
        escribri "Promedio de menores de edad: +pMenores.fijar la cantidad de decimales en 2+ ";
    fin si
*/




function APDE(){ 

    let n = parseInt(prompt("Ingresar la cantidad de personas: "));
    let sumaMayores = 0;
    let sumaMenores = 0;
    let cMayores = 0;
    let cMenores = 0;
    let aEDADES = [];

    for (let i = 0; i < n; i++) {
        let edad = parseInt(prompt(`Ingresar la edad de la persona #${i + 1}: `));
        aEDADES.push(edad)
    }

    for(let i = 0; i < aEDADES.length; i++){

        if (aEDADES[i] >= 18) {
            sumaMayores += aEDADES[i];
            cMayores++;
        } else {
            sumaMenores += aEDADES[i];
            cMenores++;
        }
    }

    if (cMayores > 0) {
        let pMayores = sumaMayores / cMayores;
        console.log(`Promedio de mayores de edad: ${pMayores.toFixed(2)}`);
    }

    if (cMenores > 0) {
        let pMenores = sumaMenores / cMenores;
        console.log(`Promedio de menores de edad: ${pMenores.toFixed(2)}`);
    }
}
APDE()