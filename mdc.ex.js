///Calculode MDC entre dois numeros
function mdc(a, b){
    while (b !== 0 ) {
        let resto = a % b;
        a = b;
        b = resto;
    }
    return a;
}

console.log(mdc(80, 6));