const inputAmigo = document.getElementById ("amigo");
const listNombres = [];
const ullistaAmigos = document.getElementById ("listaAmigos");
const ulresultado = document.getElementById ("resultado");

//Realizar lista de participantes
function agregarAmigo() {
    if (!inputAmigo.value) {
        alert("debes indicar un nombre")
    }
    listNombres.push(inputAmigo.value);
    ullistaAmigos.innerHTML += `<li>${inputAmigo.value}</liZ>`;
};

//Sortear a los participantes
function sortearAmigo() { 
    const random = Math.floor((Math.random() * listNombres.length))
    const amigoSecreto = listNombres[random];
    ulresultado.innerHTML = `<li>Tu amigo secreto es ${amigoSecreto}</li>`;
}