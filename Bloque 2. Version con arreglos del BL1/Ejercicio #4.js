/*
Comparar longitudes de nombres de ciudades
Dado un arreglo con nombres de ciudades, identificar cuál tiene más letras.
Entrada:
["Milagro", "Guayaquil", "Quito", "Cuenca"]
Salida:
"La ciudad con más letras es 'Guayaquil' (9 letras)."
*/


/*
ENTRADA:
    Cnumc(leer); AnombresC(leer)= []; nomCiudad(leer); nomMayor(leer)

PROCESO:
    leer Cnumc = parseInt(prompt("Ingresar cuantos nombres de ciudades desea comparar: "));
    leer AnombresC = [];

    para i desde 0 hasta Cnumc hacer
        leer nomCiudad = prompt("Ingresar cuantos nombre de ciudades deseas comparar: ");
        AnombresC.empujar(nomCiudad);
    fin para
    escribir "AnombresC"

    leer nomMayor = AnombresC[0];

    para i desde 1 hasta la longitud de AnombresC-1 hacer
        si la longitud de AnombresC[i] > a la longitud de nomMayor entonces
            nomMayor = AnombresC[i];
        fin si 
    fin para
    escribir "La ciudad con más letras es "+nomMayor+" con +la longitud de nomMayor+ caracteres."
    */



    
function ACLC (){

    let Cnumc = parseInt(prompt("Ingresar cuantos nombres de ciudades desea comparar: "));
    let AnombresC = [];

    for(let  i = 0; i < Cnumc; i++){
        let nomCiudad = prompt("Ingresar cuantos nombre de ciudades deseas comparar: ");
        AnombresC.push(nomCiudad);
    }
    console.log(AnombresC)

    let nomMayor = AnombresC[0];

    for (let i = 1; i < AnombresC.length; i++) {
        if (AnombresC[i].length > nomMayor.length) {
            nomMayor = AnombresC[i];
        }
    }
    console.log(`La ciudad con más letras es "${nomMayor}" con ${nomMayor.length} caracteres.`);
}
ACLC()