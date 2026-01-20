function multiplicar(){

        const numero1 = document.getElementById("numero1").value;
        const numero2 = document.getElementById("numero2").value;

        const multiplicacao = parseFloat(numero1)*parseFloat(numero2);

        return document.getElementById("resultado").value = multiplicacao;
}

document.getElementById("multiplicar").addEventListener("click", multiplicar);