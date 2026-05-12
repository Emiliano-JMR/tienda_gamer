export function vip(productos, total) {
if(productos >20 && total > 1000){
console.log("Felicidades ahora eres vip");
return true
}else{
console.log("Eres un usuario estandar");
}
return false
}