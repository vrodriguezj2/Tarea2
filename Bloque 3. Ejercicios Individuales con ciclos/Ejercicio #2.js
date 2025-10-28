/*
Contar cuántos números negativos se ingresan

Descripción:
Ingresar n números y contar cuántos son negativos.

Entrada / Proceso:
Leer n.
Usar un ciclo for o while para pedir los números.
Contar los valores menores a 0.

Salida esperada:
Ingrese cuántos números desea ingresar: 6  
Valores: 3, -5, 0, 7, -1, -8  
Cantidad de negativos: 3
*/


/*
ENTRADA:
    cNUM(leer): c(contador)= 0

PROCESO:
    leer cNUM = parseInt(prompt("Ingresar la cantidad de números: "));
    leer c = 0;

    para i desde 0 hasta cNUM hacer
        leer num = parseFloat(prompt(`Ingresar el número #${i + 1}:`));

        si num < 0 entonces
            c + 1;
        fin si
    fin par
    escribir "La cantidad de números negativos es: +c+"
*/




function CNN() {
    let cNUM = parseInt(prompt("Ingresar la cantidad de números: "));
    let c = 0;

    for (let i = 0; i < cNUM; i++) {
        let num = parseFloat(prompt(`Ingresar el número #${i + 1}:`));

        if (num < 0) {
            c++;
        }
    }
    console.log(`La cantidad de números negativos es: ${c}`);
}
CNN();