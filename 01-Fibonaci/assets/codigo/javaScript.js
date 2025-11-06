

//Primero obtengo el elmento de el boton y ahora creeo un evento para que el boton extraiga el dato del input
let btnCalcular = document.querySelector('#btnCalcular').addEventListener('click',function(){
//Primero obtengo el elemento de mi input
let numeroEntrada = Number(document.querySelector('#numeroEntrada').value);

//aqui crearé todo mi codigo y recursividad necesaria
//valido que no ingresen el campo vacio
if(numeroEntrada === 0 || numeroEntrada === 1){
    alert('Ingrese un valor mayor a cero o uno');
    numeroEntrada = Number(document.querySelector('#numeroEntrada').value = (''));
}else if(numeroEntrada % 1 !== 0){
    alert('Ingrese un numero entero');
    numeroEntrada = Number(document.querySelector('#numeroEntrada').value = (''));
}else if(numeroEntrada < 0){
    alert('Ingrese un numero positivo');
    numeroEntrada = Number(document.querySelector('#numeroEntrada').value = (''));
}else{

    //aqui puedo empezar a trabajar el algoritmo con la validacion de fibonacci
    //creeo una array vacio  y defino el array el valor de las posiciones 0 y uno ya que no se ocupan para el fibonacci
    let listaFibonacci = [];
        listaFibonacci[0] = 0;
        listaFibonacci[1] = 1;
    //este for se encarga de recorrer de 0 a el valor de numeroEntrada
    for( let i = 2; i <= numeroEntrada; i++){
        //en el arreglo se recorre desde 0  n posicion(numero entrada lo cual es igual a la suma de el arreglo con los valores -1 y -2)
       listaFibonacci[i] = listaFibonacci[i-1] + listaFibonacci[i-2];
       //aqui muestro la secuencia
       console.log(`La suma de ${listaFibonacci[i-1]} mas  ${listaFibonacci[i-2]} = ${listaFibonacci[i]}`);
       //obtengo el elemento de mi parrafo en el que mostraré el resultado
        let mostrarResultado = document.querySelector('#mostrarResultado');
        //aqui se cambia el contendio de mi parrafo y pongo el valor de mi input y el resultado de la operacion
       mostrarResultado.innerText = (`El fibonacci de ${numeroEntrada} es ${listaFibonacci[i]}`); 
    }

//con esta linea accedo al valor del input y le digo que cambie el valor por un vacio para limpiar el input
numeroEntrada = Number(document.querySelector('#numeroEntrada').value = (''));

}

});

