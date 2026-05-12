function gerarCartela() {
    const board = document.getElementById('bingo-board');
    board.innerHTML = ''; // Limpa a cartela atual
    
    let numeros = [];
    
    // Gera 25 números aleatórios únicos entre 1 e 75
    while(numeros.length < 25) {
        let numAleatorio = Math.floor(Math.random() * 75) + 1;
        if(!numeros.includes(numAleatorio)) {
            numeros.push(numAleatorio);
        }
    }

    // Cria as células no HTML
    numeros.forEach(num => {
        const div = document.createElement('div');
        div.classList.add('cell');
        div.innerText = num;
        
        // Evento para marcar/desmarcar o número
        div.addEventListener('click', function() {
            this.classList.toggle('selected');
        });
        
        board.appendChild(div);
    });
}

// Inicia uma cartela ao carregar a página
window.onload = gerarCartela;