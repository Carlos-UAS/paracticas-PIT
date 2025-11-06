//obtengo mi elemnto del boton
let btnInicio = document.querySelector('#btnInicio');
//hago un evento para el boton
btnInicio.addEventListener('click',function(){
    //obtengo el valor de mi campo input
let entrada = document.querySelector('#entrada').value;  

//inicio con la validacion
//declari un arreglo con las vocales
//let vocales = ['a','e','i','o','u'];
//recorro mi arreglo de las vocales
//estas son para contar el total de vocales y consonantes
let suma1 = 0, suma2 = 0;

//obtengo el elmento de mi div para mostrar el resultado
let resultado = document.querySelector('#resultado');

//valido cada posicion de la palabra ingresada y la comparo con cada vocal
for(j = 0; j < entrada.length; j++){
   if(entrada[j] === 'a' || entrada[j] === 'e' || entrada[j] === 'i' || entrada[j] === 'o' || entrada[j] === 'u') {
    //si es vocal incrementa uno
    suma1 = suma1 + 1;
    //imprime el resultado de cada letra
    resultado.innerHTML += (`<h4>${entrada[j]} es vocal</h4>`);
    console.log(`${entrada[j]} es vocal`);
    //lo mismo pero a la inversa
   }else if(entrada[j] !== 'a' || entrada[j] !== 'e' || entrada[j] !== 'i' || entrada[j] !== 'o' || entrada[j] !== 'u') {
    suma2 = suma2 + 1;
    resultado.innerHTML += (`<h4>${entrada[j]} no es vocal</h4>`);
    console.log(`${entrada[j]} no es vocal`);
}
   
}
//aqui pongo la suma total de cada caracter
resultado.innerHTML += (`<h4>hay ${suma1} vacales y  ${suma2} consonantes</h4>`);
console.log(` `);});

//este bton borra el contenido del input y del div, como tal no lo boraa solo inserta un vacio
let btnborrar = document.querySelector('#btnborrar');
btnborrar.addEventListener('click',function(){
    resultado.innerHTML = ('');
  entrada.value = ('');  
})

