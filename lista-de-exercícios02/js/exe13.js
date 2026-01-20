document.getElementById("cpfPoint").addEventListener("keyup",function(){
    
    const cpfpoint = document.getElementById("cpfPoint").value;
    const cpf = cpfpoint.replace(".", "").replace(".", "").replace("-", "");
    
    document.getElementById("cpf").value = cpf;
});

/* "Porque és precioso a meus olhos,
    porque eu te aprecio e te amo,
    permuto reinos por ti,
    entrego nações em troca de ti
    - Isaías 43, 4" */