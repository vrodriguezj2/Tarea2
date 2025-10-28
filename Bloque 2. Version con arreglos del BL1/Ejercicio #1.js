/*
Contar caracteres de varias frases publicitarias
Dado un arreglo con frases publicitarias, contar cuántos caracteres tiene cada una.

Entrada:
["La tecnología avanza", "Innovar para crecer", "Calidad garantizada"]

Salida:
"La tecnología avanza" → 19 caracteres  
"Innovar para crecer" → 20 caracteres  
"Calidad garantizada" → 21 caracteres
*/


/*
    ENTRADA: 
        nFrases(leer); frases(leer)= []; frase(leer); contador(asignar)= 0;

    PROCESO:
        lerr nFrases = parseInt(prompt("¿Cuántas frases publicitarias deseas ingresar?"));
        leer frases = [];

        para i desde 0 hasta nFrases hacer
        leer frase = prompt(`Ingresar la frase publicitaria ${i + 1}: `);
        frases.empujar(frase);
        fin para
        escribir "frases"

        para i desde 0 hasta lalongitud de frases -1 hacer
        leer c = 0;
        leer frase = frases[i];

            para i desde 0 hasta longitud frase-1 hacer
                si frase[i] != ' ' entonces
                c + 1
                fin si
            fin para
            escribir "La frase +i + 1+ ("+frase+") tiene +c+ caracteres."
        fin para
    */




function CFP() {
    let nFrases = parseInt(prompt("¿Cuántas frases publicitarias deseas ingresar?"));
    let frases = [];

    for (let i = 0; i < nFrases; i++) {
        let frase = prompt(`Ingresar la frase publicitaria ${i + 1}: `);
        frases.push(frase);
    }
    console.log(frases)

    for (let i = 0; i < frases.length; i++) {
        let c = 0;
        let frase = frases[i];

        for (let j = 0; j < frase.length; j++) {
            if (frase[j] != ' ') {
                c++;
            }
        }

        console.log(`La frase ${i + 1} ("${frase}") tiene ${c} caracteres.`);
    }
}
CFP();