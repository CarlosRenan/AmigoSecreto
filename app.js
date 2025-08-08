//Amigo Secreto
let listaDeAmigos = [];
let listaSorteio;
let nome;
let nomeCorrigido;
let indexSorteado;
let sorteado;
let resultado;

//Adicionar amigos para o sorteio
function adicionarAmigo() {
    nome = document.querySelector('input').value;
    if(nome == "") {
        alert('Digite um nome válido')
    } else {
        nomeCorrigido = nome[0].toUpperCase()+nome.toLowerCase().substring(1);
    }
    if (listaDeAmigos.includes(nomeCorrigido)) {
       alert('Este nome já foi adicionado'); 
    }else{
        listaDeAmigos.push(nomeCorrigido);
        console.log(listaDeAmigos);
        let lista = document.getElementById("listaAmigos");
        lista.innerHTML = listaDeAmigos;
    }listaSorteio = listaDeAmigos.slice();
   }

//Sortear e mostrar o amigo secreto
function sortearAmigo() {
    if (listaSorteio.length > 0){
        indexSorteado = Math.floor(Math.random() * listaSorteio.length);
        console.log(indexSorteado);
        sorteado = listaSorteio.splice(indexSorteado,1);
        console.log(sorteado);
        alert(`Seu amigo secreto é ${sorteado}, anote o nome. Caso tenha sorteado o próprio nome responda na próxima tela`)
        let resposta = prompt('Você sorteou a si mesmo? S para sim e N para Não.');
        autoSorteio(resposta);
        console.log(listaSorteio);
    } else {
        alert("Não há nomes para serem sorteados");
        mensagemNaTela("");
    }}

//Resetar o Sorteio
function resetarSorteio() {
    console.log(listaDeAmigos);
    listaSorteio = listaDeAmigos;
    console.log(listaSorteio);
    mensagemNaTela("Pressione Sortear Amigo para o próximo sorteio")
}

    //Reiniciar o Jogo
function resetarJogo() {
    listaSorteio = [];
    listaDeAmigos = [];
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = listaDeAmigos;
    mensagemNaTela("");
}

    //Verificando a possibilidade de auto sorteio
function autoSorteio(resposta){
    if (resposta == "S" || resposta == "s" ){
        if (listaSorteio.length == 0) {
            alert("Seu nome é o último, por favor, reinicie o sorteio");
            mensagemNaTela("Reinicie o Sorteio")
        } else { 
            listaSorteio.push(sorteado);
            mensagemNaTela("Pressione Sortear Amigo para o próximo sorteio");
            sortearAmigo();
        }
    } else if (resposta == 'N' || resposta == 'n') {
    }else {
        alert("Apenas as letras S e N são aceitas como respostas válidas");
        resposta = prompt('Você sorteou a si mesmo? S para sim e N para Não.');
        autoSorteio(resposta);
    }
}

// Mensagem a ser exibida na tela
function mensagemNaTela(texto) {
            resultado = document.getElementById("resultado");
            resultado.innerHTML =  texto;
}