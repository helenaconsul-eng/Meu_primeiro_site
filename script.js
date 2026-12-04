const botaoMensagem = document.getElementById("botao-mensagem");
const mensagem = document.getElementById("mensagem");

botaoMensagem.addEventListener("click", function () {
  mensagem.textContent = "Olá! Que bom ver você no meu cantinho!";
});

const botoes = document.querySelectorAll('#botao-mensagem, nav a');

const cores = [
  '#8b0000', // Vermelho escuro
  '#4b0082', // Roxo
  '#1f1f1f', // Preto/cinza escuro
  '#004d40', // Verde escuro
  '#1a237e'  // Azul escuro
];

const fundos = [
  'https://i.pinimg.com/1200x/f6/64/d9/f664d9a022d38271c57db28140b54c23.jpg',
  'https://i.pinimg.com/736x/82/82/1e/82821e9c8da88d79d82c130d2f8ff03c.jpg',
  'https://i.pinimg.com/1200x/ab/2e/69/ab2e691ee502bf9ced790348aec5a821.jpg',
  'https://i.pinimg.com/736x/0d/29/b1/0d29b16cfc90c89fed557f45e8c42961.jpg',
  'https://i.pinimg.com/736x/cc/a0/a3/cca0a368fb985d55ec1bc0d730da3fdc.jpg',
  'https://i.pinimg.com/736x/8c/55/08/8c55087fd3a702e7d9a9443e50db44dd.jpg'
];

let indiceFundo = 0;

// Configura o estilo base do fundo
document.body.style.backgroundSize = 'cover';
document.body.style.backgroundPosition = 'center';
document.body.style.backgroundAttachment = 'fixed';
document.body.style.transition = 'background-image 0.4s ease';

botoes.forEach((botao) => {
  let indice = 0;

  botao.addEventListener('click', () => {
    // Muda a cor do botão
    botao.style.backgroundColor = cores[indice];
    botao.style.color = '#ffffff';
    indice = (indice + 1) % cores.length;

    // Muda a imagem de fundo com transparência escura (0.65)
    const imagemAtual = fundos[indiceFundo];
    document.body.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.65)), url('${imagemAtual}')`;
    document.body.style.color = '#ffffff';

    indiceFundo = (indiceFundo + 1) % fundos.length;
  });
});
const fotoPerfil = document.getElementById("foto-perfil");

const imagens = [
  "https://i.pinimg.com/736x/90/d5/9c/90d59cc1dbdf4afacad1a14104a3262e.jpg",
  "https://i.pinimg.com/736x/4c/c9/d0/4cc9d0767b7d80a0e73759cb2f9b5388.jpg",
  "https://i.pinimg.com/736x/cf/8b/50/cf8b507624b2d586721ff84d58e4ef72.jpg",
  "https://i.pinimg.com/736x/ac/e5/c5/ace5c5e7f405d3f05135d648a7410a0a.jpg",
  "https://i.pinimg.com/736x/38/9b/82/389b822cfd7fc30fd820b655ee7ee8d2.jpg",
  "https://i.pinimg.com/736x/d2/72/9c/d2729c52fb8788875d81f588b8034715.jpg",
  "https://i.pinimg.com/736x/3a/e4/61/3ae4610a174b6bbbe024910d6f05d754.jpg",
  "https://i.pinimg.com/736x/0c/fd/96/0cfd96fe82eb90dcb9fe257a98109c73.jpg"
];

let indiceAtual = 0;

setInterval(() => {
  indiceAtual = (indiceAtual + 1) % imagens.length;
  fotoPerfil.src = imagens[indiceAtual];
}, 3000); // Troca a imagem a cada 3000 milissegundos (3 segundos)

let player;
let tocando = false;

// Função chamada automaticamente pela API do YouTube quando carrega
function onYouTubeIframeAPIReady() {
  player = new YT.Player('player-invisivel', {
    height: '0',
    width: '0',
    videoId: '3YxaaGgTQYM', // ID da música do YouTube
    events: {
      'onReady': configurarBotao
    }
  });
}

function configurarBotao() {
  const btnMusica = document.getElementById('btn-musica');

  btnMusica.addEventListener('click', () => {
    if (!tocando) {
      player.playVideo();
      btnMusica.textContent = '⏸ Pausar Música';
      tocando = true;
    } else {
      player.pauseVideo();
      btnMusica.textContent = '▶ Tocar Música';
      tocando = false;
    }
  });
}



