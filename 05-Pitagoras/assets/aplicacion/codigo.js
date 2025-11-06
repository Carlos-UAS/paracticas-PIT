let btncalcular = document.querySelector('#btncalcular').addEventListener('click',function(){
    let catetoA = Number(document.querySelector('#catetoA').value);
    let catetoB = Number(document.querySelector('#catetoB').value);
    
    if(catetoA === 0 || catetoB === 0){
        alert('Ingrese un número mayor a cero');
        catetoA = Number(document.querySelector('#catetoA').value = (''));
        catetoB = Number(document.querySelector('#catetoB').value = (''));
    }else if((catetoA < 0 || catetoB < 0)){
        alert('Ingrese un número positivo');
        catetoA = Number(document.querySelector('#catetoA').value = (''));
        catetoB = Number(document.querySelector('#catetoB').value = (''));
    }else{
        let catetoACuadrado;
        let catetoBCuadrado;
        let ipotenusa;
        let catetoC;
        catetoACuadrado = (catetoA*catetoA);
        catetoBCuadrado = (catetoB * catetoB);
        ipotenusa = catetoACuadrado + catetoBCuadrado;
        catetoC = Math.sqrt(ipotenusa);
        console.log(catetoC);

        let resultado = document.querySelector('#resultado');
        resultado.innerHTML = (`<h4>La madida del cateto c es ${catetoC}</h4>`);

    }
});

let btnBorrar = document.querySelector('#       btnBorrar').addEventListener('click',function(){
    let catetoA = Number(document.querySelector('#catetoA').value = (''));
    let catetoB = Number(document.querySelector('#catetoB').value = (''));  
    let resultado = document.querySelector('#resultado');
    resultado.innerHTML = (``);  
});