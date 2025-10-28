/*
Contar apariciones de una vocal en un título
Entrada: "Programación avanzada"
Salida: "La vocal 'a' aparece 5 veces."
*/

/*
 ENTRADA: 
        titulo(leer); vocal(leer); contador(asignar)= 0;

    PROCESO:
        leer titulo = prompt("Ingresar el titulo: ");
        leer vocal = prompt("Ingresar vocal a contar: ")
        c = 0;

        para i desde 0 hasta longitud frase-1 hacer
            si titulo[i] == vocal && titulo[i] != ' ' entonces
            c++
            fin si
        fin para

    SALIDA:
        escribir "La vocal +vocal+ aparece +c+ en el titulo +titulo+"
 */



function aparicionV(){

    let titulo = prompt("Ingresar el titulo: ");
    let vocal = prompt("Ingresar vocal a contar: ")
    c = 0;

    for (let i = 0; i < titulo.length; i++){
        if(titulo[i] == vocal && titulo[i] != ' '){
            c++
        }
    }
    console.log(`La vocal ${vocal} aparece ${c} en el titulo ${titulo}`);
}
aparicionV()