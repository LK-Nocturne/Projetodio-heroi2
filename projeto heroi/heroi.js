// Função que calcula o saldo de vitórias
function calcularRank(vitorias, derrotas) {

    let saldoVitorias = vitorias - derrotas
    let nivel = ""

    // Estrutura de decisão
    if (vitorias <= 10) {
        nivel = "Ferro"
    } 
    else if (vitorias <= 20) {
        nivel = "Bronze"
    } 
    else if (vitorias <= 50) {
        nivel = "Prata"
    } 
    else if (vitorias <= 80) {
        nivel = "Ouro"
    } 
    else if (vitorias <= 90) {
        nivel = "Diamante"
    } 
    else if (vitorias <= 100) {
        nivel = "Lendário"
    } 
    else {
        nivel = "Imortal"
    }

    return { saldoVitorias, nivel }
}

// Variáveis
let vitorias = 75
let derrotas = 30

// Laço de repetição (exemplo simples)
for (let i = 0; i < 1; i++) {

    let resultado = calcularRank(vitorias, derrotas)

    console.log(
        "O Herói tem de saldo de " +
        resultado.saldoVitorias +
        " está no nível de " +
        resultado.nivel
    )

}