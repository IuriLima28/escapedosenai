const telainicio = document.getElementById("inicio");
const telajogo = document.getElementById("jogo");
const btnsMapa = document.getElementById("btnsMapa")
const mapa = document.getElementById("mapa")
const atributos = document.getElementById("atributos")
const volanteImg = document.getElementById("volante")


let volante = false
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



function comecar(){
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
    if(volante = true){
        volanteImg.style.display = 'block'

    }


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
    console.log(nadadaMolhada)
    if (nadadaMolhada < 5){
        alert("Você mergulhou errado e deu de cabeça com as pedras.")
        alert("Seu crânio quase rachou.")
        vida = vida - 4
    }
    else if (nadadaMolhada >= 6 && nadadaMolhada <= 10){
        alert("Após um mergulhão bem sucedido no rio, você bebeu um pouco da água refrescante.")
        alert("Tinha gosto de fezes.")
        alert("O rio é extremamente poluído.")
        alert("2 reais ou uma doença misteriosa?")
        vida = vida - 2
    }
    else if(nadadaMolhada >= 11 && nadadaMolhada <= 25){
        alert("Enquanto nadava sentiu algo puxando sua perna...")
        alert("Um peixe te atacou!")
        ataquePeixe()
    }
    else if(nadadaMolhada >= 26 && nadadaMolhada <= 35){
        alert("Dentro da água, algo chamou sua atenção...")
        alert("O Michael Phelps estava treinando nataçao lá!")
        alert("Ele se sentiu ofendido por um pobre nadar no mesmo lugar que ele.")
        alert("Ele te bateu e roubou seu dinheiro.")
        Swal.fire({
         title: "michael",
          text: "phelps.",
         imageUrl: "michaeljackson.jpg",
         imageWidth: 400,
          imageHeight: 400,
          imageAlt: "phelps"
        });
        vida = vida - 1
        dinheiro = 0
    }
    else if(nadadaMolhada >= 36 && nadadaMolhada <= 40){
        alert("Enquanto pulava por cima da barreira da ponte...")
        alert("Você bateu o dedo na quina.")
        alert("Não doeu muito, mas a dor psicologica foi enorme.")
        atributos.style.backgroundImage = "url('atributoschoro.jpg')";
    }
    else if(nadadaMolhada >= 41 && nadadaMolhada <= 50){
        alert("Você pulou com tudo na água!")
        alert("CHUAAAC")
        alert("Tava toda suja cagada fedida.")
        alert("Tava marrom, era obvio que isso ia acontecer.")
        alert("Burrão.")
        fama = fama - 1
    }
    else if(nadadaMolhada >= 51 && nadadaMolhada <= 60){
        alert("Seu salto na água foi glamuroso, um mortal carpado triplo!")
        alert("Um NPC proximo gravou e postou no tiktok, o video viralizou.")
        fama = fama +  3
    }
    else if(nadadaMolhada >= 61 && nadadaMolhada <= 70){
        alert("Você se refrescou na lama rejuvenescedora do rio.")
        alert("Saiu com um braço a mais e com muita saúde!")
        vida = vida + 3
    }
    else if(nadadaMolhada >= 71 && nadadaMolhada <= 80){
        alert("Embaixo da água, se escondia um tesouro...")
        alert("Um volante de avião!")
        alert("Não sei pra que será útil...")
        volante = true
        dinheiro = dinheiro + 5
    }
    else if(nadadaMolhada >= 81 && nadadaMolhada <= 90){
        alert("Você bebeu um pouco da água...")
        alert("Ganhou um braço a mais!")
        alert("Além de mais famoso, agora você tem mais durabilidade!")
        vida = vida + 5
        fama = fama + 5
    }
    else if(nadadaMolhada >= 91){
        alert("No meio de seu pulo, você notou que não estava caindo...")
        alert("Algo te puxou pra cima!")
        telajogo.style.display = 'none'
        document.body.style.backgroundImage = "url('https://i.redd.it/da3zpwcohna01.jpg')";
        alert("AAAAAAAAAAAAAAAAAAAAAAAAAA")
        telajogo.style.display = 'block'

        
    }
    atualizarAtributos()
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

// MINIGAME CLIQUE
let tempoRestante = document.getElementById("relogioTempo")
let quantidadeCliques = document.getElementById("quantidadeCliques")
let divPeixe = document.getElementById("ataquePeixe")

let contagemCliques = 0
let contagemTempo = 10
let intervalo = null
let jogoAtivo = false

function ataquePeixe(){
    if (jogoAtivo) return

    jogoAtivo = true
    contagemTempo = 10
    contagemCliques = 0

    divPeixe.style.display = 'block'
    quantidadeCliques.textContent = 'Cliques: 0'
    tempoRestante.textContent = 'Tempo restante: ' + contagemTempo

    intervalo = setInterval(contarTempo, 1000)
}

function contarTempo(){
    if (!jogoAtivo) return

    contagemTempo--
    tempoRestante.textContent = 'Tempo restante: ' + contagemTempo

    if (contagemTempo <= 0){
        clearInterval(intervalo)
        jogoAtivo = false
        alert("Você perdeu, o peixe te deu um mordidão.")
        vida = vida - 5
        divPeixe.style.display = 'none'
    }
}

function contarClique(){
    if (!jogoAtivo) return

    contagemCliques++
    quantidadeCliques.textContent = 'Cliques: ' + contagemCliques

    if (contagemCliques >= 50){
        clearInterval(intervalo)
        jogoAtivo = false
        alert("Você ganhou!")
        divPeixe.style.display = 'none'

    }
}