function desconto(){

    const numero = document.getElementById("numero1").value;
    const desconto = parseFloat(numero) * 0.05;

    return document.getElementById("resultado").value = "Desconto : " + desconto;

}

document.getElementById("desconto").addEventListener("click",desconto);