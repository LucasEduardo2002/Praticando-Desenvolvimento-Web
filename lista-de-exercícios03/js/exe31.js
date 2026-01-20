
var numero;

var contagem1;
var contagem2;
var contagemlinhas = 0;
var resultado;

for(contagem1 = 1; contagem1 <= 10; contagem1 ++){
    
    for(contagem2 = 1; contagem2 <= 10; contagem2 ++){ 

    numero = contagem1 * contagem2;

        resultado = contagem1 + " * " + contagem2 + " = " + numero;

        if(contagemlinhas <= 10){

        document.getElementById("tabela").innerHTML += "<tr id =" + contagem2 + ">"+"</tr>"
        
        }

        document.getElementById(contagem2).innerHTML += "<td>"+ resultado +"</td>";
    };


};