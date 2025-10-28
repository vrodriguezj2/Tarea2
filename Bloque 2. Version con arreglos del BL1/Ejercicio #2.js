/*
Contar apariciones de una vocal en cada título
Dado un arreglo de títulos y una vocal específica, contar cuántas veces aparece esa vocal en cada título.
Entrada:
["Programación avanzada", "Desarrollo web", "Análisis de datos"]
vocal = 'a'
Salida:
"Programación avanzada" → 5 veces la 'a'  
"Desarrollo web" → 1 vez la 'a'  
"Análisis de datos" → 4 veces la 'a'
*/

/*
 ENTRADA: 
        Ctitulos(leer)= []; titulo(leer); vocal(leer); contador(asignar)= 0;

    PROCESO:
        leer Ctitulos = parseInt(prompt("Ingresar cuántos títulos desea contar alguna vocal: "));
        leer Atitulos = [];

        para i desde 0 hasta Ctitulos hacer
        leer titulo = prompt(`Ingresar el título ${i + 1}: `);
        Atitulos.empujar(titulo);
        fin para

        escribir "Atitulos"
    
        leer vocal = prompt("Ingresar vocal a contar: ").minuscula();
        
        para j desde 0 hasta la longitud de Atitulos-1 hacer
        leer c = 0;
        leer titulo = Atitulos[j].minuscula();

            para i desde 0 hasta longitud titulo-1 hacer
                si titulo[i] == vocal && titulo[i] != ' ' entonces
                c + 1            
                fin si
            fin para
            escribir "En el título "+Atitulos[j]+ la vocal "+vocal+" aparece +c+ veces."
        fin para        
 */




function AVT() {

    let Ctitulos = parseInt(prompt("Ingresar cuántos títulos desea contar alguna vocal: "));
    let Atitulos = [];

    for (let i = 0; i < Ctitulos; i++) {
        let titulo = prompt(`Ingresar el título ${i + 1}: `);
        Atitulos.push(titulo);
    }

    console.log(Atitulos);

    let vocal = prompt("Ingresar vocal a contar: ").toLowerCase();

    for (let j = 0; j < Atitulos.length; j++) {
        let c = 0;
        let titulo = Atitulos[j].toLowerCase();

        for (let i = 0; i < titulo.length; i++) {
            if (titulo[i] === vocal && titulo[i] !== ' ') {
                c++;
            }
        }
        console.log(`En el título "${Atitulos[j]}" la vocal "${vocal}" aparece ${c} veces.`);
    }
}
AVT();