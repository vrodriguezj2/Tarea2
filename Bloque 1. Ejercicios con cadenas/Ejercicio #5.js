/*
Obtener iniciales de un cargo profesional
Entrada: "Director General Académico"
Salida: "D.G.A."
*/

/*
ENTRADA:
    cargoP(leer); iniciales(leer)

PROCESO:
    leer cargoP = prompt("Ingresar cargo: ").trim();
    leer iniciales = "";
    
    para i desde 0 hasta longitud de cargoP hacer
    
        si i === 0 y cargoP[i-1] === ' ' entonces
            iniciales += mayuscula(cargoP[i]) + ".";      
        fin si
    fin para  
   
SALIDA:
    escribir "Las iniciales del nombre del cargo +cargoP+ son +iniciales+ "
 */




function InicialesCP() {

    let cargoP = prompt("Ingresar cargo: ").trim();
    let iniciales = "";

    for (let i = 0; i < cargoP.length; i++) {

        if (i === 0 || cargoP[i - 1] === ' ') {
            iniciales += cargoP[i].toUpperCase() + ".";
        }
    }
    console.log(`Las iniciales del nombre del cargo ${cargoP} son ${iniciales}`)
}
InicialesCP()