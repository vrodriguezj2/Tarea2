/*
Contar números negativos en una lista.
Descripción:
Dada una lista de números, contar cuántos son negativos.

Entrada:
numeros = [3, -5, 0, 7, -1, -8]

Proceso:
Usar un ciclo for para recorrer la lista.
Contar los valores menores a 0.

Salida esperada:
Cantidad de números negativos: 3
*/


/*
ENTRADA: 
    cNUM(leer); c(contador)= 0; Acnum(leer)=[];

PROCESO:
    leer cNUM = parseInt(prompt("Ingresar la cantidad de números: "));
    leer c = 0;
    leer Acnum = [];

    para i desde 0 hasta cNUM hacer
        leer num = parseFloat(prompt(`Ingresar el número #${i + 1}:`));
        Acnum.empujar(num);
    fin para
    escribir "Acnum";

    par i desde 0 hasta la longitud de Acnum-1 hacer
        si Acnum[i] < 0 entonces
            c++;
        fin si
    fin para
    escribir "La cantidad de números negativos es: +c+";
*/





function CNNL() {

    let cNUM = parseInt(prompt("Ingresar la cantidad de números: "));
    let c = 0;
    let Acnum = [];

    for (let i = 0; i < cNUM; i++) {
        let num = parseFloat(prompt(`Ingresar el número #${i + 1}:`));
        Acnum.push(num);
    }
    console.log(Acnum);

    for (let i = 0; i < Acnum.length; i++) {
        if (Acnum[i] < 0) {
            c++;
        }
    }
    console.log(`La cantidad de números negativos es: ${c}`);
}
CNNL();