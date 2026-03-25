const telainicio = document.getElementById("inicio");
const telajogo = document.getElementById("jogo");
const btnsMapa = document.getElementById("btnsMapa")
const mapa = document.getElementById("mapa")


let vida  = 10
let dinheiro = 0
let fama = 0

let linhaVida = document.getElementById("statVida")
let linhaDinheiro = document.getElementById("statDinheiro")
let linhaFama = document.getElementById("statFama")

function atualizarAtributos(){
    linhaVida.textContent = 'Hp: '+vida
    linhaDinheiro.textContent = 'Dinheiro: '+dinheiro
    linhaFama.textContent = 'Fama: '+fama
}



function Começar(){
    telainicio.style.display = 'none'
    telajogo.style.display = 'block'
    alert("Terroristas invadiram o Senai tentando roubar seu avião")
    alert("O lider deles, o cavalo, está te caçando.")
    alert("Você precisa escapar!")
    atualizarAtributos()
}


function voltar(){
    telaRio.style.display = 'none'
    btnsMapa.style.display = 'block'
    mapa.src = 'mapa.jpg'
    cavaloAtaque()


}
////-------- locais: rio
const btnRio = document.getElementById("btnRio")
const telaRio = document.getElementById("rio")

function rio(){
    telaRio.style.display = 'block'
    btnsMapa.style.display = 'none'
    mapa.src = 'casadogustavo.jpg'
}


function nadar(){
    var nadadaMolhada = Math.floor(Math.random() * 100) + 1;
    if (nadadaMolhada < 10)

}









// ----- MINIGAME PEDRA PAPEL TESOURA -----

const minigame = document.getElementById("ataqueCavalo")
const tempoTexto = document.getElementById("tempo")
const resultadoTexto = document.getElementById("resultado")

let tempo = 10
let timer
let jogando = false

function cavaloAtaque(){
    alert("O cavalo te achou!")
    minigame.style.display = "block"
    resultadoTexto.innerText = ""
    tempo = 10
    jogando = true
    tempoTexto.innerText = "Tempo: " + tempo

    clearInterval(timer)
    timer = setInterval(() => {
        tempo--
        tempoTexto.innerText = "Tempo: " + tempo

        if(tempo <= 0){
            clearInterval(timer)
            resultadoTexto.innerText = "⏰ Tempo esgotado! Você perdeu!"
            jogando = false

            setTimeout(() => {
                minigame.style.display = "none"
            }, 2000)
        }
    }, 1000)
}

function escolha(player){
    if(!jogando) return

    clearInterval(timer)
    jogando = false

    const opcoes = ["pedra", "papel", "tesoura"]
    const bot = opcoes[Math.floor(Math.random() * 3)]

    let resultado = ""

    if(player === bot){
        resultado = "Empate!"
    } else if(
        (player === "pedra" && bot === "tesoura") ||
        (player === "papel" && bot === "pedra") ||
        (player === "tesoura" && bot === "papel")
    ){
        resultado = "Você venceu!"
    } else {
        resultado = "Você perdeu!"
    }

    resultadoTexto.innerText = `Você: ${player} | Cavalo: ${bot} → ${resultado}`

    setTimeout(() => {
        minigame.style.display = "none"
    }, 2000)
}