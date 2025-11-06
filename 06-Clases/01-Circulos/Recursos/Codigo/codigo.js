//obtengo el elemto de mi boton calcular, y realizo un evento clieck, para iniciar con el codigo
let botonCalcular = document.querySelector('#botonCalcular').addEventListener('click',function(){
let primerValor = Number(document.querySelector('#primerValor').value);
 if (isNaN(primerValor) || primerValor <= 0) {
        Swal.fire({
            title: 'Error',
            text: 'Ingresa un número válido mayor que 0',
            icon: 'error',
            confirmButtonText: 'OK'
        });
        return;
    }
console.log(primerValor);
class Circulo {
    constructor(radio){
        this.radio = radio;
    }

    calcularArea(){
        let area = (Math.PI )*(this.radio*this.radio);
        return area;
       // console.log(area);
    }  

    calcularPerimetro(){
        let perimetro = (this.radio) * (Math.PI * 2);
        return perimetro;
       // console.log(perimetro);
    }
    
}


let calculo1 = new Circulo(primerValor);
console.log('Área: ',calculo1.calcularArea().toFixed(2));
console.log('perimetro: ',calculo1.calcularPerimetro().toFixed(2));

let divResultado = document.querySelector('#divResultado');
divResultado.className = ('divResultado');
divResultado.innerHTML = (`<h4> Área: ${calculo1.calcularArea().toFixed(2)}</h4> <br>
                        <h4>Perimetro: ${calculo1.calcularPerimetro().toFixed(2)}</h4>    `);


 // console.log(area1);  
});

let botonBorrar = document.querySelector('#botonBorrar').addEventListener('click',function(){

    primerValor = Number(document.querySelector('#primerValor').value = '');
    divResultado.innerHTML = ('');
    divResultado.className = ('');


});