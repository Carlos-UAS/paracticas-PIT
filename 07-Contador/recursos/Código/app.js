

let suma = parseInt(localStorage.getItem("contador")) || 0;
localStorage.setItem("contador", JSON.stringify(suma));
let datos = document.querySelector('#datos');
datos.innerHTML = suma;
const botonSuma = document.querySelector('#botonSuma').addEventListener('click',function(){
    
    suma++
    datos.innerHTML = (`${suma}`);
    localStorage.setItem("contador", JSON.stringify(suma));
    console.log(suma);
    
});

const botonResta = document.querySelector('#botonResta').addEventListener('click',function(){

    suma--
    datos.innerHTML = (`${suma}`);
    localStorage.setItem("contador", JSON.stringify(suma));
    console.log(suma);

    if(suma <= 0){
Swal.fire({
            title: 'Error',
            text: 'No puede restar más números',
            icon: 'error',
            confirmButtonText: 'OK'
});
        suma = 0
        datos.innerHTML = (`${suma}`);
    }
    
});