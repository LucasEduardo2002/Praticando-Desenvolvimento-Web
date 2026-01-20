function impaoupar(){

    const numero = document.getElementById("numero").value;

    if(parseInt(numero) % 2 == 0){
        return document.getElementById("resultado").value = "Par";
    }else{
        return document.getElementById("resultado").value = "Impar";
    }
   
}

document.getElementById("verificar").addEventListener("click",impaoupar);