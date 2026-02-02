    document.addEventListener('DOMContentLoaded', function () {
    jogosAlugados = document.querySelectorAll('.dashboard__item__img--rented').length;
    contagemAluguel() })

    function alterarStatus(id) {
    
    let gameClicado = document.getElementById(`game-${id}`);
    let imagem = gameClicado.querySelector('.dashboard__item__img');
    let botao = gameClicado.querySelector('.dashboard__item__button');
    let nomeJogo = gameClicado.querySelector('.dashboard__item__name')
   
    
    if (imagem.classList.contains('dashboard__item__img--rented')) {
    if(confirm(`Voce tem certeza de que deseja devolver o ${nomeJogo.textContent}`))
    imagem.classList.remove('dashboard__item__img--rented');
    botao.classList.remove('dashboard__item__button--return');
    botao.textContent = 'Alugar';
    jogosAlugados--;
    contagemAluguel();
} else {
    confirm(`Tem certeza de que deseja alugar o ${nomeJogo.textContent}`)  
    imagem.classList.add('dashboard__item__img--rented');
    botao.classList.add('dashboard__item__button--return');
    botao.textContent = 'Devolver';
    jogosAlugados++;
    contagemAluguel();
}

}

let jogosAlugados = 0;
function contagemAluguel(){
    console.log(`A quantidade de jogos alugados: ${jogosAlugados}`)


}

