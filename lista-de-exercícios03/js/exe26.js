var contagem = ["Repetição <br>", "Repetição <br>", "Repetição <br>", "Repetição <br>", "Repetição <br>"];
contagem.forEach(resultado);

function resultado(item) {
  document.getElementById("resultado").innerHTML += item + "<br>";
}
