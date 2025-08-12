//se debe calcular la comision de los vendedores de una tienda de libros, el salario base de 1.200.000 cop,
//si vende 20 libros la comision es de 100.000 cop, si vende entre 21 y 50 la comision es de 150.000 cop
//si vende mas de 50 libros, la comision es de 300.000 cop, si vende menos de 20 no tiene comision
let salario=1200000;
let comision=0;
let libros=0;
function comision(libros){
    if(libros<20){
        let comision=1200000+0;
        return comision;
    }
    if(libros>20&&libros<=50){
        let comision=1200000+150000
        return comision;
    }
    if(libros>50){
        let comision=1200000+300000
        return comision;
    }
}
let valortotal=comision(23);
document.write("el valor de la comision es: ",valortotal);