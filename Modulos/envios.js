export function calcularEnvio(productos){
    let envio = 258;
    if (productos >=   10){
        console.log("Felicitaciones tienes envio gratis");
        envio = 0;
    }
    else if (productos < 10 && productos >= 3){
        console.log("Felicitaciones tienes un 15% de descuento en tu envio");
        envio = envio * 0.85;
    }
    else if(productos  < 3){
        console.log("Lo sentimos, no se permite comprar menos de 3 productos :(")
        return null
    }
    return envio;
}