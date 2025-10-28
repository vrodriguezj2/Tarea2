/*
Comparar nombres de ciudades por longitud
Entrada: "Milagro" y "Guayaquil"
Salida: "La palabra 'Guayaquil' tiene más letras."
*/

/*
ENTRADA:
    numCiudad(leer); nomMayor(leer)

PROCESO:
    leer numCiudad = prompt("Ingresar cuantos nombre de ciudades deseas comparar: ");
    leer nomMayor = ' '
    
    para i desde 0 hasta numCiudad hacer

        leer nomCiudad = prompt("Ingresar el nombre de las ciudades que deseas comparar: ")

            si longitud de nomCiudad > londitud de nomMayor entonces
                nomMayor = nomCiudad
    
    SALIDA:
        escribir "El nombre de la ciudad +nomMayor+ es mayor con +longitud de nomMayor+ caracteres"
 */



        
function nombreC (){

    let numCiudad = prompt("Ingresar cuantos nombre de ciudades deseas comparar: ");
    let nomMayor = ' '
    
    for(let i = 0; i < numCiudad; i++){

        let nomCiudad = prompt("Ingresar el nombre de las ciudades que deseas comparar: ")

            if(nomCiudad.length > nomMayor.length){
                nomMayor = nomCiudad
            }

    }
    console.log(`El nombre de la ciudad ${nomMayor} es mayor con ${nomMayor.length} caracteres`)
}
nombreC ()