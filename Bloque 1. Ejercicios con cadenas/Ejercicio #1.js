/* 
Contar caracteres de una frase publicitaria
Entrada: "La tecnología avanza"
Salida: "La frase tiene 19 caracteres."

*/


/*
    ENTRADA: 
        frase (leer); contador(asignar)= 0;

    PROCESO:
        leer frase: prompt("Ingresar frase  publicitaria: ");
        c = 0;

        para i desde 0 hasta longitud frase-1 hacer
            si frase[i] != ' ' entonces
            c++
            fin si
        fin para

    SALIDA:
        escribir "La frase publicitaria tiene + c + caracteres"

    */




function frase(){

    let frase = prompt("Ingresar frase  publicitaria: ");
    c = 0;

    for (let i = 0; i < frase.length; i++){
        if(frase[i] != ' '){
            c++
        }
    }
    console.log(`La frase publicitaria tiene ${c} caracteres`);

}
frase()