let numero1= parseInt(prompt("digite el primer nombre"));
let numero2= parseInt(prompt("digite el seggundo nombre"));
let numero3= parseInt(prompt("digite su apellido"));
let mayor=0;
let nombre=prompt("escribe tu nombre");
alert(nombre);
if(numero3>numero2){
    console.log('la variable numero3 es mayor:', numero3)
}
if(numero2>numero1){
    console.log('la variable numero2 es mayor:',numero2)
}
if(numero3 == numero2 == numero1){
    console.log('verdadero')
}else{
    console.log('falso')
}
if(mayor==numero3){
    alert(mayor);
}
let contador=0;
while (contador < 10){
    console.log(contador);
    contador = contador + 1;
}
let cont = 0;
do{
    cont = cont + 1
}while(cont < 20);


let cont1=10;
for(let i=0;i < cont1; i++){
    console.log("en el ciclo for i esta incrementado en:",i);
}
let  frutas=["papaya","pitaya","guanabana","melon","durazno"]
for(i=0;i<frutas.length;i++){
    console.log("la fruta es: ",frutas[i]," en la pisicion: ",i)
}