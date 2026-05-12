import { promocion } from "./descuentos.js";
import { calcularEnvio } from "./envios.js";
import { vip } from "./vip.js";

function colectarDatos (){
let datos = prompt(
    `Hola, ingresa tus Nombre, Productos y Monto total de la siguente manera;
    Juan,5,250`);
    let parte = datos.split(",");

    const datosUsuario ={
        nombre: parte[0],
        productos: Number(parte[1]), 
        total: Number(parte[2])
    }
    
   

    return datosUsuario;
}

function muestreo (){

    const usuario = colectarDatos()


    let envio = calcularEnvio(usuario.productos);

    if (envio === null || usuario.productos < 3) {
        console.error("VENTA CANCELADA: No se cumple con el mínimo de productos.");
        alert("Lo sentimos, no puedes finalizar la compra añade un producto mas para poder comprar.");
        return; 
    }

    let descuento = promocion(usuario.total);
    let usVip = vip(usuario.productos,usuario.total);
    let mensaje = usVip ? `Gracias por tu compra, 
        ¡obtuviste un 20% 
        en tu proxima compra!
        ---------------------` : "Gracias por su compra"

    console.log(`

        ------ Ticket ------
        Cliente: ${usuario.nombre},
        Costo de envio: $${envio.toFixed(1)}
        Descuento: $${usuario.total - descuento}
        Total: $${(envio + descuento).toFixed(1)}

        *********************
        ${mensaje}
        `)

}

muestreo();



