function calcularDescuento(precios, descuento) {

    if (descuento < 0 || descuento > 100) {
        return null;
    }

    let resultado = [];

    for (let i = 0; i < precios.length; i++) {
        let precio = precios[i];
        let nuevoPrecio = precio - (precio * descuento / 100);
        resultado.push(Number(nuevoPrecio.toFixed(2)));
    }

    return resultado;
}