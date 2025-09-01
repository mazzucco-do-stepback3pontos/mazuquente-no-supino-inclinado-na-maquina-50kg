const url = "https://api.api-futebol.com.br/v1/campeonatos/26/fases/659
async function visualizarInformacoesGlobais() {
const res = await fetch (url)
const dados = await res.json()
console.log(dados);



}

const palmeirasGol = (dados.)