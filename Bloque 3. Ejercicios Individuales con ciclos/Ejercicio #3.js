/*
Promedio de edades: mayores vs menores de edad
Descripción:
Dadas las edades de un grupo de personas, obtener el promedio de los mayores de edad (≥ 18 años) y de los menores de edad (< 18 años).
Entrada / Proceso:
Ingresar el número de personas n.
Leer las edades una por una con un ciclo.
Mantener contadores y acumuladores separados para mayores y menores.
Calcular los promedios respectivos.
Salida esperada:
Ingrese número de personas: 5  
Edades: 17, 20, 35, 15, 18  
Promedio de mayores de edad: 24.33  
Promedio de menores de edad: 16.00
*/


/*
ENTRADA: 
    n(leer): sumaMayores(leer);  sumaMenores(leer); cMayores(contador)= 0; cMenores(contador)= 0 edad(leer)

PROCESO:
    leer n = parseInt(prompt("Ingresar la cantidad de personas: "));

    leer sumaMayores = 0;
    leer sumaMenores = 0;
    leer cMayores = 0;
    leer cMenores = 0;

    para i desde 0 hasta cp hacer
        leer edad = parseInt(prompt(`Ingresar la edad de la persona #${i + 1}: `));

        si edad >= 18 entonces
            sumaMayores += edad;
            cMayores + 1;
        si no 
            sumaMenores += edad;
            cMenores + 1;
        fin si 
    fin para

    si cMayores > entonces
        leer pMayores = sumaMayores / contMayores;
        escribir "Promedio de mayores de edad: +pMayores.fijar la cantidad de decimales en 2+ "
    fin si

    si cMenores > 0 entonces
        leer pMenores = sumaMenores / contMenores;
        escribir "Promedio de menores de edad: +pMenores.fijar la cantidad de decimales en 2+ "
 */




function APE() {

    let n = parseInt(prompt("Ingresar la cantidad de personas: "));

    let sumaMayores = 0;
    let sumaMenores = 0;
    let cMayores = 0;
    let cMenores = 0;

    for (let i = 0; i < n; i++) {
        let edad = parseInt(prompt(`Ingresar la edad de la persona #${i + 1}: `));

        if (edad >= 18) {
            sumaMayores += edad;
            cMayores++;
        } else {
            sumaMenores += edad;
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
APE();