function corrigirQuiz() {
  const respostasCorretas = {
    q1: "b",
    q2: "c",
    q3: "b",
    q4: "b"
  };

  let pontos = 0;
  const total = Object.keys(respostasCorretas).length;

  for (let pergunta in respostasCorretas) {
    const respostaUsuario = document.querySelector(
      `input[name="${pergunta}"]:checked`
    );

    if (respostaUsuario) {
      if (respostaUsuario.value === respostasCorretas[pergunta]) {
        pontos++;
      }
    }
  }

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = `🎯 Você acertou ${pontos} de ${total} questões!`;

  if (pontos === total) {
    resultado.style.color = "var(--cor-certa)";
    resultado.innerHTML += "<br>🏆 Mandou muito bem!";
  } else {
    resultado.style.color = "var(--cor-errada)";
    resultado.innerHTML += "<br>💡 Revise os conceitos e tente novamente.";
  }
}
