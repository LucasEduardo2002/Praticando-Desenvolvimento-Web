function maioridade(){

    const ano_nascimento = document.getElementById("ano-nascimento").value
    const verificar = 2021 - parseInt(ano_nascimento);

    if(verificar >= 18){
        return document.getElementById("resultado").value = "Maior de Idade";
    }else{
        return document.getElementById("resultado").value = "Menor de Idade";
    }
}

document.getElementById("desconto").addEventListener("click",maioridade);

