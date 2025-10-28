/*
Invertir los nombres de varios productos
Dado un arreglo con nombres de productos, mostrar cada uno invertido.
Entrada:
["Laptop", "Celular", "Tablet"]
Salida:
"Laptop" → "potpaL"  
"Celular" → "raluleC"  
"Tablet" → "telbaT"
*/


/*
ENTRADA:
   Cnombres(leer); nombrep(leer); Anombres(leer); nombreI(leer);

PROCESO:
    leer Cnombres = parseInt(prompt("Ingresar cuántos nombres de productos deseas invertir: "));
    leer Anombres = [];

    para i desde 0 hasta Cnombres hacer
        leer nombrep = prompt(`Ingresar el nombre del producto ${i + 1}: `);
        Anombres.empujar(nombrep);
    fin para

    escribir +Anombres+

    para i desde 0 hasta la longitud de Anombres-1 hacer
        leer nombrep = Anombres[i];
        leer nombreI = '';

        para i desde longitud de nommbrep hasta 0 con paso -1 hacer
            nombrei = nombrei + nombrep[i]
        fin para
        escribir "El nombre invertido del producto "+nombrep+" es "+nombreI+"."
    fin para
*/




function AIP() {

    let Cnombres = parseInt(prompt("Ingresar cuántos nombres de productos deseas invertir: "));
    let Anombres = [];

    for (let i = 0; i < Cnombres; i++) {
        let nombrep = prompt(`Ingresar el nombre del producto ${i + 1}: `);
        Anombres.push(nombrep);
    }

    console.log(Anombres);

    for (let i = 0; i < Anombres.length; i++) {
        let nombrep = Anombres[i];
        let nombreI = '';

        for (let j = nombrep.length - 1; j >= 0; j--) {
            nombreI += nombrep[j];
        }
        console.log(`El nombre invertido del producto "${nombrep}" es "${nombreI}".`);
    }
}
AIP();