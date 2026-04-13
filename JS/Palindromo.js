function esPalindromo(texto) {

    texto = texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s/g, "");

    let izquierda = 0;
    let derecha = texto.length - 1;

    while (izquierda < derecha) {
        if (texto[izquierda] !== texto[derecha]) {
            return false;
        }
        izquierda++;
        derecha--;
    }

    return true;
}