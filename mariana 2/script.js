const series = {
  dark: {
    titulo: "Dark",
    descricao: "Uma trama alemã intensa e cerebral sobre viagens no tempo, destino e um loop temporal onde passado, presente e futuro se conectam de forma sombria e emocionante."
  },
  breaking: {
    titulo: "Breaking Bad",
    descricao: "Walter White, um professor de química, entra no mundo do crime para sustentar sua família após um diagnóstico de câncer. Uma das melhores séries de todos os tempos."
  },
  wandavision: {
    titulo: "WandaVision",
    descricao: "A série mistura sitcoms clássicas com o universo Marvel, enquanto Wanda Maximoff molda a realidade ao seu redor em uma cidade fictícia cheia de segredos e dor."
  }
};

function mostrarDetalhes(nome) {
  const detalhe = series[nome];
  document.getElementById("titulo-detalhe").innerText = detalhe.titulo;
  document.getElementById("descricao-detalhe").innerText = detalhe.descricao;
  document.getElementById("detalhes").style.display = "block";
}
