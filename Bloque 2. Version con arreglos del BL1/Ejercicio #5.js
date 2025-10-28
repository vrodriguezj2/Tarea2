/*
Obtener iniciales de varios cargos profesionales
Dado un arreglo con nombres de cargos profesionales, obtener las iniciales de cada uno.
Entrada:
["Director General Académico", "Jefe de Laboratorio", "Asistente Administrativo"]
Salida:
"Director General Académico" → D.G.A.  
"Jefe de Laboratorio" → J.D.L.  
"Asistente Administrativo" → A.A.
 */


/*
ENTRADA:
    Ccargosp(leer); Acargosp(leer)= []; cargop(leer); iniciales(leer)

PROCESO:
    leer Ccargosp = parseInt(prompt("Ingresar cuántos cargos profesionales desea saber sus iniciales: "));
    leer Acargosp = [];

    para i desde 0 hasta Ccargosp hacer
        leer cargoP = prompt(`Ingresar el cargo profesional ${i + 1}:`).trim();
        Acargosp.empujar(cargoP);
    fin para

    console.log(Acargosp);

    para i desde 0 hasta la longitud de Acargosp hacer
        leer cargoP = Acargosp[i];
        leer iniciales = ""; 

        para j desde 0 hasta lalongitud de cargoP
            si j === 0 o cargoP[j - 1] === ' ' entonces
                iniciales += cargoP[j].mayuscula() + ".";
            fin si
        fin para
        escribir "Las iniciales del cargo "+cargoP+" son +iniciales+ "
        fin para
 */




function AinicialesCP() {

    let Ccargosp = parseInt(prompt("Ingresar cuántos cargos profesionales desea saber sus iniciales: "));
    let Acargosp = [];

    for (let i = 0; i < Ccargosp; i++) {
        let cargoP = prompt(`Ingresar el cargo profesional ${i + 1}:`).trim();
        Acargosp.push(cargoP);
    }

    console.log(Acargosp);

    for (let i = 0; i < Acargosp.length; i++) {
        let cargoP = Acargosp[i];
        let iniciales = ""; 

        for (let j = 0; j < cargoP.length; j++) {
            if (j === 0 || cargoP[j - 1] === ' ') {
                iniciales += cargoP[j].toUpperCase() + ".";
            }
        }
        console.log(`Las iniciales del cargo "${cargoP}" son ${iniciales}`);
    }
}
AinicialesCP();