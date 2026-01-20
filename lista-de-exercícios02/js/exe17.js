function Soma(){

    const numero1 = document.getElementById("soma1").value
    const numero2 = document.getElementById("soma2").value

    if(numero1 === "" | numero2 === ""){

        return document.getElementById("resultado-soma").value = "0";

    }else if(!isNaN(numero1) && !isNaN(numero2)){
        
        const soma = parseInt(numero1) + parseInt(numero2);
        return document.getElementById("resultado-soma").value = soma;
    }else{

        return alert("Por favor, digite apenas números!");
    }
    
};

document.getElementById("btn-soma").addEventListener("click", Soma);