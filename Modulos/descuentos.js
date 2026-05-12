export function promocion(total){
    let descuento = 0;
if(total < 200){
    console.log(`Tu total de compras es ${total}MXN, sigue añadiendo al carrito para conseguir una oferta ;)`);
    descuento = total;
}
else if( total >= 200 && total <= 500){
    descuento= total* 0.95;
    console.log(`Felicidades tienes un descuento del 5% tu total de compras es ${descuento}Mxn.`)
}
else if(total > 500){
    descuento = total * 0.88;
    console.log(`Felicidades tienes un descuento del 12% tu total de compras es ${descuento}Mxn.`)

}
return descuento;
}