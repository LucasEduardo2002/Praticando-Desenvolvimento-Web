const cpf = document.getElementById("cpf");

cpf.addEventListener("keyup",function(){
  let value = cpf.value.replace(/^([\d]{3})([\d]{3})([\d]{3})([\d]{2})$/, "$1.$2.$3-$4");
  
  document.getElementById("cpf-Point").value = value;
});