document.getElementById("cpfPoint").addEventListener("keyup",function(){
    const cpfpoint = document.getElementById("cpfPoint").value;
    const cpf = cpfpoint.replace(".", "").replace(".", "").replace("-", "");
    
    document.getElementById("cpf").value = cpf;
});