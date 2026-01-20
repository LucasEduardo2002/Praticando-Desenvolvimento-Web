contagem = 0;

do{

contagem ++;

if(contagem % 2 == 0){
    document.getElementById("resultado").innerHTML += contagem + "&nbsp"
}

}while(contagem <= 20);