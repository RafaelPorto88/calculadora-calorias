function calcular() {
  const nome = document.getElementById("nome").value || "Aluno";
  const sexo = document.getElementById("sexo").value;
  const peso = Number(document.getElementById("peso").value);
  const altura = Number(document.getElementById("altura").value);
  const idade = Number(document.getElementById("idade").value);
  const atividade = Number(document.getElementById("atividade").value);
  const objetivo = document.getElementById("objetivo").value;

  if (!peso || !altura || !idade) {
    alert("Preencha peso, altura e idade.");
    return;
  }

  let tmb;

  if (sexo === "homem") {
    tmb = 10 * peso + 6.25 * altura - 5 * idade + 5;
  } else {
    tmb = 10 * peso + 6.25 * altura - 5 * idade - 161;
  }

  let gastoDiario = tmb * atividade;
  let caloriasFinais = gastoDiario;

  if (objetivo === "emagrecimento") {
    caloriasFinais -= 700;
  }

  if (objetivo === "hipertrofia") {
    caloriasFinais += 500;
  }

  const alturaMetros = altura / 100;
  const imc = peso / (alturaMetros * alturaMetros);

  let classificacaoIMC = "";

  if (imc < 18.5) classificacaoIMC = "Abaixo do peso";
  else if (imc < 25) classificacaoIMC = "Peso adequado";
  else if (imc < 30) classificacaoIMC = "Sobrepeso";
  else classificacaoIMC = "Obesidade";

  const proteina = peso * 1.6;
  const gordura = peso * 0.8;
  const caloriasProteina = proteina * 4;
  const caloriasGordura = gordura * 9;
  const carboidrato = (caloriasFinais - caloriasProteina - caloriasGordura) / 4;

  const resultado = document.getElementById("resultado");

  resultado.innerHTML = `
    <h2>Resultado de ${nome}</h2>

    <div class="bloco">TMB: ${Math.round(tmb)} kcal</div>
    <div class="bloco">Gasto diário estimado: ${Math.round(gastoDiario)} kcal</div>
    <div class="bloco">Calorias para o objetivo: ${Math.round(caloriasFinais)} kcal</div>
    <div class="bloco">IMC: ${imc.toFixed(1)} - ${classificacaoIMC}</div>

    <h2>Macros sugeridos</h2>

    <div class="bloco">Proteínas: ${Math.round(proteina)} g por dia</div>
    <div class="bloco">Carboidratos: ${Math.round(carboidrato)} g por dia</div>
    <div class="bloco">Gorduras: ${Math.round(gordura)} g por dia</div>

    <p>Esses valores são estimativas iniciais. O ideal é ajustar conforme rotina, evolução, exames, treino e objetivo individual.</p>
  `;

  resultado.classList.remove("escondido");

  const mensagem = `Olá, Rafael! Fiz meu cálculo no app e quero um acompanhamento personalizado. Meu resultado foi: TMB ${Math.round(tmb)} kcal, calorias diárias ${Math.round(caloriasFinais)} kcal.`;

  const linkWhatsapp = `https://wa.me/5511913257590?text=${encodeURIComponent(mensagem)}`;

  const whatsapp = document.getElementById("whatsapp");
  whatsapp.href = linkWhatsapp;
  whatsapp.classList.remove("escondido");
}
