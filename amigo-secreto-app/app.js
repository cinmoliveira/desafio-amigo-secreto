var listaNomes = []; //Array para armazenar a lista de nomes.

//Função responsável por obter o valor do input e adicionar a uma lista.
function adicionarAmigo(){
    let nome = document.getElementById('amigo').value;
    if(nome == ''){ 
        alert('Insira o nome antes de adicionar.');
    } else {
        listaNomes.push(nome);
        document.getElementById('listaAmigos').innerHTML += '<li>'+ nome +'</li>';
        document.getElementById('amigo').value ='';
    }
}

//Função responsável por sortear aleatoriamente e exibir o nome sorteado.
function sortearAmigo(){
    let tamanhoLista = listaNomes.length; 
    let indiceSorteado = Math.floor(Math.random() * tamanhoLista);
    document.getElementById('resultado').innerHTML = '<li>' + listaNomes[indiceSorteado] + '</li>';
}