//voy a obtener el elemento de mi bton guardar y de mi input, lo que quiero hacer es que se gurden los valores uno a uno cada vez que se ponga guardar y despues crear un vector
//aqui declaro un arreglo vacio, para que cuando haga click no se vuelva a inicializar vacio, y conserve los datos que guarde al hacer click
let datosEntrada = [];
const btnGuardar = document.querySelector('#btnGuardar').addEventListener('click',function(){
   
    let entrada = Number(document.querySelector('#entrada').value);

    datosEntrada.push(Number(entrada));

     
    entrada = document.querySelector('#entrada').value = ('');
   
});

const btnBuscar = document.querySelector('#btnBuscar').addEventListener('click',function(){

    let resultado = document.querySelector('#resultado');
//inicio un ciclo para que recorra los datos insetados por consola
    for(i = 0; i < datosEntrada.length; i++){
    //valido las posiciones de mi arreglo en las que se encuentren valoresmenores a dos, ya que por defecto no son primos
    if(datosEntrada[i] <2 ) {
        console.log(`${datosEntrada[i]} no es primo`);
        //inserto los datos en la interfaz creando elemento parrafo y adjuntando el texto
        resultado.innerHTML += (`<h4>${datosEntrada[i]} no es primo</h4>`);        
    } else {
        let esPrimo = true; //defino una variable esPrimo para igual a

        //inicio un bucle para verificar si el número tiene divisores
        for (let j = 2; j <= Math.sqrt(datosEntrada[i]); j++) {
            //si el número es divisible por j, entonces no es primo
            if (datosEntrada[i] % j === 0) {
                esPrimo = false; //marco que el número no es primo
                break; //salgo del bucle para no repetir el mensaje
            }
        }

        //después de verificar todos los divisores posibles, muestro el resultado
        if(esPrimo){
            console.log(`${datosEntrada[i]} sí es primo`);
            resultado.innerHTML += (`<h4>${datosEntrada[i]} sí es primo</h4>`);
        } else {
            console.log(`${datosEntrada[i]} no es primo`);
            resultado.innerHTML += (`<h4>${datosEntrada[i]} no es primo</h4>`);
        }
    }
}});

let ntnBorrar = document.querySelector('#ntnBorrar').addEventListener('click',function(){

    let resultado = document.querySelector('#resultado');
    resultado.innerHTML = ('');
});