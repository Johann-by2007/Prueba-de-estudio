function contarPalabras(oracion) {

    let texto = oracion
        .toLowerCase()
        .replace(/[.,!?¿¡]/g, "");

    let palabras = texto.split(" ");

    let contador = {};

    for (let palabra of palabras) {
        if (contador[palabra]) {
            contador[palabra]++;
        } else {
            contador[palabra] = 1;
        }
    }

    return contador;
}