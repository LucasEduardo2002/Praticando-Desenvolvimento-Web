document.getElementById("btn-soma").addEventListener("click",function(){

    const numero1 = document.getElementById("soma1").value
    const numero2 = document.getElementById("soma2").value

    if(!isNaN(numero1) && !isNaN(numero2)){
        
        const soma = parseInt(numero1) + parseInt(numero2);
        document.getElementById("resultado-soma").value = soma

    }else{
        alert("Por favor, digite apenas números!")
    }
     
    
    ;})