document.querySelectorAll("[data-futura]").forEach((botao) => {
  botao.addEventListener("click", function (evento) {
    evento.preventDefault();

    const tela = this.dataset.futura;

    alert(`A tela de ${tela} será desenvolvida na próxima etapa do protótipo.`);
  });
});

// ===== TELA 2: CADASTRO =====

const formCadastro = document.getElementById("formCadastro");

if (formCadastro) {
  formCadastro.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmar = document.getElementById("confirmarSenha").value;
    const mensagem = document.getElementById("mensagemCadastro");

    function mostrarMensagem(texto, tipo) {
      mensagem.textContent = texto;
      mensagem.className = "mensagem-formulario " + tipo;
    }

    if (!nome || !email || !senha || !confirmar) {
      mostrarMensagem("Preencha todos os campos obrigatórios.", "erro");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      mostrarMensagem("Digite um e-mail válido.", "erro");
      return;
    }

    if (senha.length < 8) {
      mostrarMensagem("A senha deve ter pelo menos 8 caracteres.", "erro");
      return;
    }

    if (senha !== confirmar) {
      mostrarMensagem("As senhas não coincidem.", "erro");
      return;
    }

    mostrarMensagem("Cadastro demonstrativo validado com sucesso!", "sucesso");

    // Protótipo: não armazenamos dados pessoais nem senhas.
    formCadastro.reset();
  });
}

// ===== TELA 3: LOGIN DEMONSTRATIVO =====

const formLogin = document.getElementById("formLogin");

if (formLogin) {
  formLogin.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const senha = document.getElementById("loginSenha").value;
    const mensagem = document.getElementById("mensagemLogin");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      mensagem.textContent = "Digite um e-mail válido.";
      mensagem.className = "mensagem-formulario erro";
      return;
    }

    if (senha.length < 8) {
      mensagem.textContent = "A senha deve ter pelo menos 8 caracteres.";
      mensagem.className = "mensagem-formulario erro";
      return;
    }

    mensagem.textContent = "Acesso demonstrativo autorizado!";
    mensagem.className = "mensagem-formulario sucesso";

    // O Dashboard será criado na próxima etapa.
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);
  });
}

// ===== TELA 5: DISCIPLINAS =====

const formDisciplina = document.getElementById("formDisciplina");

if (formDisciplina) {
  const chave = "edumetrics_disciplinas";

  const campoId = document.getElementById("disciplinaId");
  const campoNome = document.getElementById("nomeDisciplina");
  const campoPeriodo = document.getElementById("periodoDisciplina");
  const campoEscala = document.getElementById("escalaDisciplina");
  const campoMeta = document.getElementById("metaDisciplina");
  const mensagem = document.getElementById("mensagemDisciplina");
  const lista = document.getElementById("listaDisciplinas");
  const cancelar = document.getElementById("cancelarEdicao");

  let disciplinas = JSON.parse(localStorage.getItem(chave) || "[]");

  function salvarDados() {
    localStorage.setItem(chave, JSON.stringify(disciplinas));
  }

  function limparFormulario() {
    formDisciplina.reset();
    campoId.value = "";
    campoMeta.max = 10;
    cancelar.hidden = true;
    document.getElementById("tituloFormulario").textContent =
      "Cadastrar disciplina";
  }

  campoEscala.addEventListener("change", function () {
    campoMeta.max = campoEscala.value;
    campoMeta.value = "";
    campoMeta.placeholder = campoEscala.value === "100" ? "Ex.: 60" : "Ex.: 6";
  });

  function mostrarDisciplinas() {
    lista.innerHTML = "";

    if (disciplinas.length === 0) {
      const linha = document.createElement("tr");
      const celula = document.createElement("td");
      celula.colSpan = 5;
      celula.textContent = "Nenhuma disciplina cadastrada.";
      linha.appendChild(celula);
      lista.appendChild(linha);
      return;
    }

    disciplinas.forEach((d) => {
      const linha = document.createElement("tr");

      [d.nome, d.periodo, "0 a " + d.escala, d.meta].forEach((valor) => {
        const celula = document.createElement("td");
        celula.textContent = valor;
        linha.appendChild(celula);
      });

      const acoes = document.createElement("td");

      const editar = document.createElement("button");
      editar.textContent = "Editar";
      editar.className = "botao-editar";
      editar.addEventListener("click", () => editarDisciplina(d.id));

      const excluir = document.createElement("button");
      excluir.textContent = "Excluir";
      excluir.className = "botao-excluir";
      excluir.addEventListener("click", () => excluirDisciplina(d.id));

      acoes.append(editar, excluir);
      linha.appendChild(acoes);
      lista.appendChild(linha);
    });
  }

  function editarDisciplina(id) {
    const d = disciplinas.find((item) => item.id === id);
    if (!d) return;

    campoId.value = d.id;
    campoNome.value = d.nome;
    campoPeriodo.value = d.periodo;
    campoEscala.value = d.escala;
    campoMeta.max = d.escala;
    campoMeta.value = d.meta;

    document.getElementById("tituloFormulario").textContent =
      "Editar disciplina";
    cancelar.hidden = false;

    formDisciplina.scrollIntoView({ behavior: "smooth" });
  }

  function excluirDisciplina(id) {
    if (!confirm("Deseja realmente excluir esta disciplina?")) return;

    disciplinas = disciplinas.filter((d) => d.id !== id);
    salvarDados();
    mostrarDisciplinas();
    limparFormulario();
  }

  formDisciplina.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = campoNome.value.trim();
    const periodo = campoPeriodo.value.trim();
    const escala = Number(campoEscala.value);
    const metaTexto = campoMeta.value.trim();
    const meta = Number(metaTexto);

    if (
      !nome ||
      !periodo ||
      metaTexto === "" ||
      !Number.isFinite(meta) ||
      meta < 0 ||
      meta > escala
    ) {
      mensagem.textContent = "Verifique os campos informados.";
      mensagem.className = "mensagem-formulario erro";
      return;
    }

    if (campoId.value) {
      const d = disciplinas.find((item) => item.id === campoId.value);
      if (d) {
        d.nome = nome;
        d.periodo = periodo;
        d.escala = escala;
        d.meta = meta;
      }
    } else {
      disciplinas.push({
        id: crypto.randomUUID(),
        nome,
        periodo,
        escala,
        meta,
      });
    }

    salvarDados();
    mostrarDisciplinas();
    limparFormulario();

    mensagem.textContent = "Disciplina salva com sucesso!";
    mensagem.className = "mensagem-formulario sucesso";
  });

  cancelar.addEventListener("click", limparFormulario);

  mostrarDisciplinas();
}

// ===== TELA 6: AVALIAÇÕES E NOTAS =====

const formAvaliacao = document.getElementById("formAvaliacao");

if (formAvaliacao) {
  const chaveNotas = "edumetrics_avaliacoes";

  const disciplinas = JSON.parse(
    localStorage.getItem("edumetrics_disciplinas") || "[]",
  );

  let avaliacoes = JSON.parse(localStorage.getItem(chaveNotas) || "[]");

  const campoDisciplina = document.getElementById("avaliacaoDisciplina");
  const campoId = document.getElementById("avaliacaoId");
  const mensagem = document.getElementById("mensagemAvaliacao");
  const lista = document.getElementById("listaAvaliacoes");
  const medias = document.getElementById("mediasDisciplinas");
  const cancelar = document.getElementById("cancelarAvaliacao");

  function salvarNotas() {
    localStorage.setItem(chaveNotas, JSON.stringify(avaliacoes));
  }

  function numero(valor) {
    return Number(valor).toFixed(2).replace(".", ",");
  }

  function preencherDisciplinas() {
    campoDisciplina.innerHTML = "";

    if (disciplinas.length === 0) {
      const opcao = document.createElement("option");
      opcao.textContent = "Cadastre uma disciplina primeiro";
      opcao.value = "";
      campoDisciplina.appendChild(opcao);
      return;
    }

    disciplinas.forEach((d) => {
      const opcao = document.createElement("option");
      opcao.value = d.id;
      opcao.textContent = d.nome;
      campoDisciplina.appendChild(opcao);
    });
  }

  function calcularMedia(disciplinaId) {
    const notas = avaliacoes.filter((a) => a.disciplinaId === disciplinaId);

    if (notas.length === 0) return null;

    let somaPonderada = 0;
    let somaPesos = 0;

    notas.forEach((a) => {
      const percentual = a.nota / a.maxima;
      somaPonderada += percentual * a.peso;
      somaPesos += a.peso;
    });

    return somaPonderada / somaPesos;
  }

  function mostrarMedias() {
    medias.innerHTML = "";

    disciplinas.forEach((d) => {
      const mediaNormalizada = calcularMedia(d.id);
      const card = document.createElement("div");
      card.className = "media-card";

      const titulo = document.createElement("h4");
      titulo.textContent = d.nome;

      const valor = document.createElement("strong");
      const situacao = document.createElement("p");

      if (mediaNormalizada === null) {
        valor.textContent = "—";
        situacao.textContent = "Nenhuma avaliação cadastrada";
      } else {
        const mediaEscala = mediaNormalizada * d.escala;
        valor.textContent = numero(mediaEscala) + " / " + d.escala;

        const atingiu = mediaEscala >= d.meta;
        situacao.textContent = atingiu
          ? "Dentro da meta nas avaliações registradas"
          : "Abaixo da meta nas avaliações registradas";

        situacao.className = atingiu ? "nota-ok" : "alerta-nota";
      }

      card.append(titulo, valor, situacao);
      medias.appendChild(card);
    });
  }

  function mostrarAvaliacoes() {
    lista.innerHTML = "";

    if (avaliacoes.length === 0) {
      const linha = document.createElement("tr");
      const celula = document.createElement("td");
      celula.colSpan = 6;
      celula.textContent = "Nenhuma avaliação cadastrada.";
      linha.appendChild(celula);
      lista.appendChild(linha);
    }

    avaliacoes.forEach((a) => {
      const disciplina = disciplinas.find((d) => d.id === a.disciplinaId);

      const linha = document.createElement("tr");

      const valores = [
        disciplina ? disciplina.nome : "Disciplina removida",
        a.titulo,
        a.data,
        numero(a.nota) + " / " + numero(a.maxima),
        a.peso,
      ];

      valores.forEach((valor) => {
        const celula = document.createElement("td");
        celula.textContent = valor;
        linha.appendChild(celula);
      });

      const acoes = document.createElement("td");

      const editar = document.createElement("button");
      editar.textContent = "Editar";
      editar.className = "botao-editar";
      editar.addEventListener("click", () => editarAvaliacao(a.id));

      const excluir = document.createElement("button");
      excluir.textContent = "Excluir";
      excluir.className = "botao-excluir";
      excluir.addEventListener("click", () => excluirAvaliacao(a.id));

      acoes.append(editar, excluir);
      linha.appendChild(acoes);
      lista.appendChild(linha);
    });

    mostrarMedias();
  }

  function limparFormulario() {
    formAvaliacao.reset();
    campoId.value = "";
    cancelar.hidden = true;
    document.getElementById("tituloAvaliacao").textContent =
      "Cadastrar avaliação";
  }

  function editarAvaliacao(id) {
    const a = avaliacoes.find((item) => item.id === id);
    if (!a) return;

    campoId.value = a.id;
    campoDisciplina.value = a.disciplinaId;
    document.getElementById("avaliacaoTitulo").value = a.titulo;
    document.getElementById("avaliacaoTipo").value = a.tipo;
    document.getElementById("avaliacaoData").value = a.data;
    document.getElementById("notaObtida").value = a.nota;
    document.getElementById("notaMaxima").value = a.maxima;
    document.getElementById("pesoAvaliacao").value = a.peso;
    document.getElementById("conteudoAvaliacao").value = a.conteudo;
    document.getElementById("feedbackAvaliacao").value = a.feedback;

    cancelar.hidden = false;
    document.getElementById("tituloAvaliacao").textContent = "Editar avaliação";

    formAvaliacao.scrollIntoView({ behavior: "smooth" });
  }

  function excluirAvaliacao(id) {
    if (!confirm("Deseja excluir esta avaliação?")) return;

    avaliacoes = avaliacoes.filter((a) => a.id !== id);
    salvarNotas();
    mostrarAvaliacoes();
    limparFormulario();
  }

  formAvaliacao.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const disciplinaId = campoDisciplina.value;
    const titulo = document.getElementById("avaliacaoTitulo").value.trim();
    const tipo = document.getElementById("avaliacaoTipo").value;
    const data = document.getElementById("avaliacaoData").value;
    const nota = Number(document.getElementById("notaObtida").value);
    const maxima = Number(document.getElementById("notaMaxima").value);
    const peso = Number(document.getElementById("pesoAvaliacao").value);
    const conteudo = document.getElementById("conteudoAvaliacao").value.trim();
    const feedback = document.getElementById("feedbackAvaliacao").value.trim();

    if (
      !disciplinaId ||
      !titulo ||
      !data ||
      !Number.isFinite(nota) ||
      !Number.isFinite(maxima) ||
      !Number.isFinite(peso) ||
      maxima <= 0 ||
      nota < 0 ||
      nota > maxima ||
      peso <= 0
    ) {
      mensagem.textContent = "Verifique os dados da avaliação.";
      mensagem.className = "mensagem-formulario erro";
      return;
    }

    const dados = {
      disciplinaId,
      titulo,
      tipo,
      data,
      nota,
      maxima,
      peso,
      conteudo,
      feedback,
    };

    if (campoId.value) {
      const indice = avaliacoes.findIndex((a) => a.id === campoId.value);

      if (indice !== -1) {
        avaliacoes[indice] = {
          ...dados,
          id: campoId.value,
        };
      }
    } else {
      avaliacoes.push({
        ...dados,
        id: crypto.randomUUID(),
      });
    }

    salvarNotas();
    mostrarAvaliacoes();
    limparFormulario();

    mensagem.textContent = "Avaliação salva com sucesso!";
    mensagem.className = "mensagem-formulario sucesso";
  });

  cancelar.addEventListener("click", limparFormulario);

  preencherDisciplinas();
  mostrarAvaliacoes();
}

// ===== TELA 7: ANÁLISE INTELIGENTE =====

const botaoAnalise = document.getElementById("gerarAnalise");

if (botaoAnalise) {
  const seletor = document.getElementById("disciplinaAnalise");

  const disciplinasAnalise = JSON.parse(
    localStorage.getItem("edumetrics_disciplinas") || "[]",
  );

  const avaliacoesAnalise = JSON.parse(
    localStorage.getItem("edumetrics_avaliacoes") || "[]",
  );

  disciplinasAnalise.forEach((d) => {
    const opcao = document.createElement("option");
    opcao.value = d.id;
    opcao.textContent = d.nome;
    seletor.appendChild(opcao);
  });

  function formatar(valor) {
    return valor.toFixed(2).replace(".", ",");
  }

  function obterDados(disciplina) {
    const notas = avaliacoesAnalise.filter(
      (a) =>
        a.disciplinaId === disciplina.id &&
        Number.isFinite(Number(a.nota)) &&
        Number(a.maxima) > 0 &&
        Number(a.peso) > 0,
    );

    if (!notas.length) {
      return { ...disciplina, notas, media: null };
    }

    const somaPesos = notas.reduce((soma, a) => soma + Number(a.peso), 0);

    const soma = notas.reduce(
      (total, a) =>
        total + (Number(a.nota) / Number(a.maxima)) * Number(a.peso),
      0,
    );

    const media = (soma / somaPesos) * Number(disciplina.escala);

    return { ...disciplina, notas, media };
  }

  function escrever(id, paragrafos) {
    const destino = document.getElementById(id);
    destino.replaceChildren();

    paragrafos.forEach((frase) => {
      const p = document.createElement("p");
      p.textContent = frase;
      destino.appendChild(p);
    });
  }

  function tendencia(dados) {
    // Agrupa avaliações por data para não criar
    // uma ordem artificial entre notas do mesmo dia.
    const porData = {};

    dados.notas.forEach((a) => {
      if (!a.data) return;
      if (!porData[a.data]) porData[a.data] = [];

      porData[a.data].push(Number(a.nota) / Number(a.maxima));
    });

    const datas = Object.keys(porData).sort();

    if (datas.length < 3) {
      return (
        "Dados insuficientes para identificar uma tendência. " +
        "Cadastre avaliações em pelo menos três datas diferentes."
      );
    }

    const valores = datas.map((data) => {
      const notas = porData[data];
      return notas.reduce((a, b) => a + b, 0) / notas.length;
    });

    const inicio = valores[0];
    const fim = valores[valores.length - 1];
    const diferenca = (fim - inicio) * 100;

    if (diferenca > 5) {
      return (
        "A pontuação proporcional da última data está " +
        "acima da primeira em " +
        formatar(diferenca) +
        " pontos percentuais. Isso sugere melhora entre " +
        "essas datas, mas não comprova evolução contínua."
      );
    }

    if (diferenca < -5) {
      return (
        "A pontuação proporcional da última data está " +
        "abaixo da primeira em " +
        formatar(Math.abs(diferenca)) +
        " pontos percentuais. Vale acompanhar as próximas avaliações."
      );
    }

    return (
      "As pontuações da primeira e da última data " +
      "apresentam uma diferença pequena, de " +
      formatar(Math.abs(diferenca)) +
      " pontos percentuais."
    );
  }

  botaoAnalise.addEventListener("click", function () {
    const escolha = seletor.value;

    const selecionadas = disciplinasAnalise.filter(
      (d) => escolha === "geral" || d.id === escolha,
    );

    const dados = selecionadas.map(obterDados);
    const comNotas = dados.filter((d) => d.media !== null);

    document.getElementById("resultadoAnalise").hidden = false;

    document.getElementById("subtituloAnalise").textContent =
      escolha === "geral"
        ? "Análise geral das disciplinas cadastradas."
        : "Análise da disciplina selecionada.";

    if (!comNotas.length) {
      const mensagem = [
        "Ainda não existem avaliações suficientes para calcular médias.",
        "Cadastre pelo menos uma avaliação para começar.",
      ];

      [
        "resumoAnalise",
        "melhoresResultados",
        "pontosAtencao",
        "evolucaoNotas",
        "recomendacoesEstudo",
        "planoMelhoria",
      ].forEach((id) => escrever(id, mensagem));

      return;
    }

    const dentro = comNotas.filter((d) => d.media >= Number(d.meta));
    const abaixo = comNotas.filter((d) => d.media < Number(d.meta));

    const mediaNormalizada =
      comNotas.reduce(
        (soma, d) => soma + (d.media / Number(d.escala)) * 10,
        0,
      ) / comNotas.length;

    escrever("resumoAnalise", [
      "Disciplinas analisadas com avaliações: " + comNotas.length + ".",
      "Média das médias das disciplinas: " +
        formatar(mediaNormalizada) +
        "/10.",
      "Dentro da meta registrada: " + dentro.length + ".",
      "Abaixo da meta registrada: " + abaixo.length + ".",
      "Esses resultados consideram apenas avaliações cadastradas.",
    ]);

    const ordenadas = [...comNotas].sort(
      (a, b) => b.media / Number(b.escala) - a.media / Number(a.escala),
    );

    escrever(
      "melhoresResultados",
      ordenadas
        .slice(0, 3)
        .map((d) => d.nome + ": " + formatar(d.media) + "/" + d.escala + "."),
    );

    escrever(
      "pontosAtencao",
      abaixo.length
        ? abaixo.map(
            (d) =>
              d.nome +
              ": média " +
              formatar(d.media) +
              ", abaixo da meta " +
              d.meta +
              " (escala 0 a " +
              d.escala +
              ").",
          )
        : [
            "Nenhuma disciplina com avaliações está abaixo " +
              "da meta registrada.",
          ],
    );

    escrever(
      "evolucaoNotas",
      comNotas.map((d) => d.nome + ": " + tendencia(d)),
    );

    const recomendacoes = [];

    abaixo.forEach((d) => {
      recomendacoes.push(
        "Priorize a revisão de " +
          d.nome +
          " e acompanhe os resultados das próximas avaliações.",
      );
    });

    comNotas.forEach((d) => {
      const assuntos = [
        ...new Set(
          d.notas.map((a) => (a.conteudo || "").trim()).filter(Boolean),
        ),
      ];

      if (assuntos.length) {
        recomendacoes.push(
          "Em " +
            d.nome +
            ", considere revisar os conteúdos registrados: " +
            assuntos.join(", ") +
            ".",
        );
      }
    });

    if (!recomendacoes.length) {
      recomendacoes.push(
        "Mantenha uma rotina de revisão e registre " +
          "os conteúdos das próximas avaliações.",
      );
    }

    escrever("recomendacoesEstudo", recomendacoes);

    const prioridades = abaixo.length ? abaixo : comNotas;

    escrever("planoMelhoria", [
      "1. Organize sessões de estudo para: " +
        prioridades.map((d) => d.nome).join(", ") +
        ".",
      "2. Revise os conteúdos das avaliações registradas.",
      "3. Resolva exercícios e confira as correções disponíveis.",
      "4. Registre novas avaliações e acompanhe a evolução.",
      "5. Procure orientação do professor quando precisar " +
        "esclarecer dúvidas sobre o conteúdo.",
    ]);

    document
      .getElementById("resultadoAnalise")
      .scrollIntoView({ behavior: "smooth" });
  });
}

// ===== TELA 8: PLANO DE ESTUDOS =====

const formTarefa = document.getElementById("formTarefa");

if (formTarefa) {
  const chaveTarefas = "edumetrics_tarefas";

  let tarefas = JSON.parse(localStorage.getItem(chaveTarefas) || "[]");

  const disciplinas = JSON.parse(
    localStorage.getItem("edumetrics_disciplinas") || "[]",
  );

  const avaliacoes = JSON.parse(
    localStorage.getItem("edumetrics_avaliacoes") || "[]",
  );

  const campoId = document.getElementById("tarefaId");
  const campoNome = document.getElementById("nomeTarefa");
  const campoDisciplina = document.getElementById("disciplinaTarefa");
  const campoData = document.getElementById("dataTarefa");
  const campoPrioridade = document.getElementById("prioridadeTarefa");
  const campoDescricao = document.getElementById("descricaoTarefa");
  const mensagem = document.getElementById("mensagemTarefa");
  const cancelar = document.getElementById("cancelarTarefa");

  // Preencher as disciplinas cadastradas

  const opcaoInicial = document.createElement("option");
  opcaoInicial.value = "";
  opcaoInicial.textContent = "Selecione uma disciplina";
  campoDisciplina.appendChild(opcaoInicial);

  disciplinas.forEach((d) => {
    const opcao = document.createElement("option");
    opcao.value = d.id;
    opcao.textContent = d.nome;
    campoDisciplina.appendChild(opcao);
  });

  function salvarTarefas() {
    localStorage.setItem(chaveTarefas, JSON.stringify(tarefas));
  }

  function limparTarefa() {
    formTarefa.reset();
    campoId.value = "";
    cancelar.hidden = true;

    document.getElementById("tituloTarefa").textContent =
      "Nova tarefa de estudo";
  }

  // Cadastrar e editar tarefas

  formTarefa.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = campoNome.value.trim();
    const disciplinaId = campoDisciplina.value;
    const data = campoData.value;
    const prioridade = campoPrioridade.value;
    const descricao = campoDescricao.value.trim();

    if (!nome || !disciplinaId || !data) {
      mensagem.textContent = "Preencha os campos obrigatórios.";
      mensagem.className = "mensagem-formulario erro";
      return;
    }

    const dados = {
      nome,
      disciplinaId,
      data,
      prioridade,
      descricao,
    };

    if (campoId.value) {
      const indice = tarefas.findIndex((t) => t.id === campoId.value);

      if (indice !== -1) {
        tarefas[indice] = {
          ...tarefas[indice],
          ...dados,
        };
      }
    } else {
      tarefas.push({
        ...dados,
        id: crypto.randomUUID(),
        concluida: false,
      });
    }

    salvarTarefas();
    limparTarefa();
    mostrarTarefas();

    mensagem.textContent = "Tarefa salva com sucesso!";
    mensagem.className = "mensagem-formulario sucesso";
  });

  // Editar tarefa

  function editarTarefa(id) {
    const tarefa = tarefas.find((t) => t.id === id);

    if (!tarefa) return;

    campoId.value = tarefa.id;
    campoNome.value = tarefa.nome;
    campoDisciplina.value = tarefa.disciplinaId;
    campoData.value = tarefa.data;
    campoPrioridade.value = tarefa.prioridade;
    campoDescricao.value = tarefa.descricao;

    cancelar.hidden = false;

    document.getElementById("tituloTarefa").textContent = "Editar tarefa";

    formTarefa.scrollIntoView({ behavior: "smooth" });
  }

  // Excluir tarefa

  function excluirTarefa(id) {
    if (!confirm("Deseja realmente excluir esta tarefa?")) {
      return;
    }

    tarefas = tarefas.filter((t) => t.id !== id);

    salvarTarefas();
    limparTarefa();
    mostrarTarefas();
  }

  // Concluir ou reabrir tarefa

  function alterarSituacao(id) {
    const tarefa = tarefas.find((t) => t.id === id);

    if (!tarefa) return;

    tarefa.concluida = !tarefa.concluida;

    salvarTarefas();
    mostrarTarefas();
  }

  // Atualizar indicadores

  function atualizarIndicadores() {
    const total = tarefas.length;

    const concluidas = tarefas.filter((t) => t.concluida).length;

    const pendentes = total - concluidas;

    const progresso = total ? Math.round((concluidas / total) * 100) : 0;

    document.getElementById("totalTarefas").textContent = total;

    document.getElementById("tarefasPendentes").textContent = pendentes;

    document.getElementById("tarefasConcluidas").textContent = concluidas;

    document.getElementById("progressoEstudos").textContent = progresso + "%";

    document.getElementById("barraEstudos").style.width = progresso + "%";

    document.getElementById("textoProgresso").textContent = total
      ? "Você concluiu " + concluidas + " de " + total + " tarefas."
      : "Nenhuma tarefa cadastrada.";
  }

  // Criar os cards das tarefas

  function criarCard(tarefa) {
    const disciplina = disciplinas.find((d) => d.id === tarefa.disciplinaId);

    const card = document.createElement("article");

    card.className = "tarefa-card";

    if (tarefa.concluida) {
      card.classList.add("tarefa-concluida");
    }

    const topo = document.createElement("div");
    topo.className = "tarefa-topo";

    const titulo = document.createElement("h4");
    titulo.textContent = tarefa.nome;

    const prioridade = document.createElement("span");

    const classes = {
      Alta: "alta",
      Média: "media",
      Baixa: "baixa",
    };

    prioridade.className =
      "prioridade prioridade-" + classes[tarefa.prioridade];

    prioridade.textContent = tarefa.prioridade;

    topo.append(titulo, prioridade);

    const materia = document.createElement("p");

    materia.textContent =
      "Disciplina: " + (disciplina ? disciplina.nome : "Disciplina removida");

    const prazo = document.createElement("p");

    prazo.textContent = "Prazo: " + tarefa.data.split("-").reverse().join("/");

    const descricao = document.createElement("p");
    descricao.textContent = tarefa.descricao;

    const acoes = document.createElement("div");
    acoes.className = "tarefa-acoes";

    const concluir = document.createElement("button");
    concluir.className = "botao-concluir";

    concluir.textContent = tarefa.concluida
      ? "Reabrir tarefa"
      : "✓ Concluir tarefa";

    concluir.onclick = () => alterarSituacao(tarefa.id);

    const editar = document.createElement("button");
    editar.className = "botao-editar";
    editar.textContent = "Editar";
    editar.onclick = () => editarTarefa(tarefa.id);

    const excluir = document.createElement("button");
    excluir.className = "botao-excluir";
    excluir.textContent = "Excluir";
    excluir.onclick = () => excluirTarefa(tarefa.id);

    acoes.append(concluir, editar, excluir);

    card.append(topo, materia, prazo, descricao, acoes);

    return card;
  }

  // Exibir tarefas pendentes e concluídas

  function mostrarTarefas() {
    const listaPendentes = document.getElementById("listaPendentes");

    const listaConcluidas = document.getElementById("listaConcluidas");

    listaPendentes.replaceChildren();
    listaConcluidas.replaceChildren();

    const ordem = {
      Alta: 1,
      Média: 2,
      Baixa: 3,
    };

    const ordenadas = [...tarefas].sort(
      (a, b) =>
        ordem[a.prioridade] - ordem[b.prioridade] ||
        a.data.localeCompare(b.data),
    );

    ordenadas.forEach((tarefa) => {
      const card = criarCard(tarefa);

      if (tarefa.concluida) {
        listaConcluidas.appendChild(card);
      } else {
        listaPendentes.appendChild(card);
      }
    });

    if (!listaPendentes.children.length) {
      listaPendentes.textContent = "Nenhuma tarefa pendente.";
    }

    if (!listaConcluidas.children.length) {
      listaConcluidas.textContent = "Nenhuma tarefa concluída.";
    }

    atualizarIndicadores();
  }

  // Sugestões baseadas nas médias acadêmicas

  function gerarSugestoesPlano() {
    const destino = document.getElementById("sugestoesPlano");

    destino.replaceChildren();

    let quantidade = 0;
    let disciplinasComNotas = 0;

    disciplinas.forEach((d) => {
      const notas = avaliacoes.filter(
        (a) =>
          a.disciplinaId === d.id && Number(a.maxima) > 0 && Number(a.peso) > 0,
      );

      if (!notas.length) return;

      disciplinasComNotas++;

      const somaPesos = notas.reduce((soma, a) => soma + Number(a.peso), 0);

      const somaNotas = notas.reduce(
        (soma, a) =>
          soma + (Number(a.nota) / Number(a.maxima)) * Number(a.peso),
        0,
      );

      const media = (somaNotas / somaPesos) * Number(d.escala);

      if (media < Number(d.meta)) {
        const sugestao = document.createElement("div");

        sugestao.className = "sugestao-estudo";

        sugestao.textContent =
          "Prioridade alta: considere reservar um tempo para revisar " +
          d.nome +
          ". Sua média atual é " +
          media.toFixed(2).replace(".", ",") +
          " de " +
          d.escala +
          ", abaixo da meta de " +
          d.meta +
          ".";

        destino.appendChild(sugestao);

        quantidade++;
      }
    });

    if (quantidade === 0) {
      const sugestao = document.createElement("div");

      sugestao.className = "sugestao-estudo";

      sugestao.textContent = disciplinasComNotas
        ? "Nenhuma disciplina com notas está abaixo da meta. Mantenha uma rotina de revisão."
        : "Cadastre avaliações para receber sugestões baseadas no seu desempenho.";

      destino.appendChild(sugestao);
    }
  }

  cancelar.addEventListener("click", limparTarefa);

  mostrarTarefas();
  gerarSugestoesPlano();
}

// ===== TELA 9: RELATÓRIOS ACADÊMICOS =====

const filtroRelatorio = document.getElementById("filtroRelatorio");

if (filtroRelatorio) {
  const disciplinas = JSON.parse(
    localStorage.getItem("edumetrics_disciplinas") || "[]",
  );

  const avaliacoes = JSON.parse(
    localStorage.getItem("edumetrics_avaliacoes") || "[]",
  );

  function formatarRelatorio(valor) {
    return Number(valor).toFixed(2).replace(".", ",");
  }

  document.getElementById("dataRelatorio").textContent =
    "Emitido em: " + new Date().toLocaleDateString("pt-BR");

  // Preencher o filtro de disciplinas

  disciplinas.forEach((d) => {
    const opcao = document.createElement("option");
    opcao.value = d.id;
    opcao.textContent = d.nome;
    filtroRelatorio.appendChild(opcao);
  });

  // Calcular a média ponderada de uma disciplina

  function calcularMediaRelatorio(disciplina) {
    const notas = avaliacoes.filter(
      (a) =>
        a.disciplinaId === disciplina.id &&
        Number(a.maxima) > 0 &&
        Number(a.peso) > 0 &&
        Number(a.nota) >= 0 &&
        Number(a.nota) <= Number(a.maxima),
    );

    if (!notas.length) {
      return {
        ...disciplina,
        notas,
        media: null,
        percentual: null,
      };
    }

    const somaPesos = notas.reduce((soma, a) => soma + Number(a.peso), 0);

    const somaNotas = notas.reduce(
      (soma, a) => soma + (Number(a.nota) / Number(a.maxima)) * Number(a.peso),
      0,
    );

    const percentual = (somaNotas / somaPesos) * 100;

    return {
      ...disciplina,
      notas,
      percentual,
      media: (percentual / 100) * Number(disciplina.escala),
    };
  }

  // Gerar gráfico de barras

  function gerarGraficoBarras(dados) {
    const destino = document.getElementById("graficoRelatorio");

    destino.replaceChildren();

    const comNotas = dados.filter((d) => d.media !== null);

    if (!comNotas.length) {
      destino.textContent = "Nenhuma avaliação disponível.";
      return;
    }

    comNotas.forEach((d) => {
      const item = document.createElement("div");
      item.className = "barra-relatorio-item";

      const titulo = document.createElement("div");
      titulo.className = "barra-relatorio-titulo";

      const nome = document.createElement("span");
      nome.textContent = d.nome;

      const valor = document.createElement("strong");
      valor.textContent = formatarRelatorio(d.percentual) + "%";

      titulo.append(nome, valor);

      const fundo = document.createElement("div");
      fundo.className = "barra-relatorio-fundo";

      const barra = document.createElement("div");
      barra.className = "barra-relatorio-valor";
      barra.style.width = d.percentual + "%";

      fundo.appendChild(barra);
      item.append(titulo, fundo);
      destino.appendChild(item);
    });
  }

  // Gerar gráfico de evolução das notas

  function gerarGraficoEvolucao(dados) {
    const destino = document.getElementById("graficoEvolucao");

    destino.replaceChildren();

    const notas = dados.flatMap((d) => d.notas);

    const grupos = {};

    notas.forEach((a) => {
      if (!a.data) return;

      if (!grupos[a.data]) {
        grupos[a.data] = {
          soma: 0,
          pesos: 0,
        };
      }

      grupos[a.data].soma +=
        (Number(a.nota) / Number(a.maxima)) * Number(a.peso);

      grupos[a.data].pesos += Number(a.peso);
    });

    const datas = Object.keys(grupos).sort();

    if (datas.length < 2) {
      destino.textContent =
        "Cadastre avaliações em pelo menos duas datas " +
        "diferentes para visualizar a evolução.";
      return;
    }

    const valores = datas.map(
      (data) => (grupos[data].soma / grupos[data].pesos) * 100,
    );

    const largura = Math.max(600, datas.length * 80);
    const altura = 280;

    const margem = 50;
    const areaLargura = largura - margem * 2;
    const areaAltura = altura - margem * 2;

    const ns = "http://www.w3.org/2000/svg";

    const svg = document.createElementNS(ns, "svg");

    svg.setAttribute("viewBox", `0 0 ${largura} ${altura}`);

    svg.setAttribute("role", "img");
    svg.setAttribute(
      "aria-label",
      "Gráfico de evolução percentual das avaliações",
    );

    function elementoSVG(tipo, atributos) {
      const elemento = document.createElementNS(ns, tipo);

      Object.entries(atributos).forEach(([chave, valor]) => {
        elemento.setAttribute(chave, valor);
      });

      return elemento;
    }

    // Linhas horizontais e escala percentual

    [0, 25, 50, 75, 100].forEach((valor) => {
      const y = margem + areaAltura - (valor / 100) * areaAltura;

      const linha = elementoSVG("line", {
        x1: margem,
        y1: y,
        x2: largura - margem,
        y2: y,
        stroke: "#e2e8f0",
      });

      const texto = elementoSVG("text", {
        x: margem - 8,
        y: y + 4,
        "text-anchor": "end",
        "font-size": 11,
        fill: "#64748b",
      });

      texto.textContent = valor + "%";

      svg.append(linha, texto);
    });

    const pontos = valores.map((valor, i) => {
      const x = margem + (i / (valores.length - 1)) * areaLargura;

      const y = margem + areaAltura - (valor / 100) * areaAltura;

      return { x, y };
    });

    const linhaGrafico = elementoSVG("polyline", {
      points: pontos.map((p) => `${p.x},${p.y}`).join(" "),
      fill: "none",
      stroke: "#6d28d9",
      "stroke-width": 3,
      "stroke-linejoin": "round",
    });

    svg.appendChild(linhaGrafico);

    pontos.forEach((p, i) => {
      const circulo = elementoSVG("circle", {
        cx: p.x,
        cy: p.y,
        r: 5,
        fill: "#6d28d9",
      });

      const nota = elementoSVG("text", {
        x: p.x,
        y: p.y - 12,
        "text-anchor": "middle",
        "font-size": 12,
        fill: "#4c1d95",
      });

      nota.textContent = valores[i].toFixed(1).replace(".", ",") + "%";

      const data = elementoSVG("text", {
        x: p.x,
        y: altura - 18,
        "text-anchor": "middle",
        "font-size": 10,
        fill: "#64748b",
      });

      data.textContent = datas[i].split("-").reverse().join("/");

      svg.append(circulo, nota, data);
    });

    destino.appendChild(svg);
  }

  // Gerar tabela de disciplinas

  function gerarTabelaRelatorio(dados) {
    const tabela = document.getElementById("tabelaRelatorio");

    tabela.replaceChildren();

    if (!dados.length) {
      const linha = document.createElement("tr");
      const celula = document.createElement("td");

      celula.colSpan = 5;
      celula.textContent = "Nenhuma disciplina cadastrada.";

      linha.appendChild(celula);
      tabela.appendChild(linha);

      return;
    }

    dados.forEach((d) => {
      const linha = document.createElement("tr");

      const valores = [
        d.nome,
        d.notas.length,
        d.media === null
          ? "Sem notas"
          : formatarRelatorio(d.media) + " / " + d.escala,
        d.meta + " / " + d.escala,
      ];

      valores.forEach((valor) => {
        const celula = document.createElement("td");
        celula.textContent = valor;
        linha.appendChild(celula);
      });

      const celulaSituacao = document.createElement("td");
      const situacao = document.createElement("span");

      if (d.media === null) {
        situacao.textContent = "Sem avaliações";
      } else if (d.media >= Number(d.meta)) {
        situacao.className = "situacao ok";
        situacao.textContent = "Dentro da meta";
      } else {
        situacao.className = "situacao alerta";
        situacao.textContent = "Abaixo da meta";
      }

      celulaSituacao.appendChild(situacao);
      linha.appendChild(celulaSituacao);
      tabela.appendChild(linha);
    });
  }

  // Gerar alertas e recomendações

  function gerarAlertasRelatorio(dados) {
    const alertas = document.getElementById("alertasRelatorio");

    const recomendacoes = document.getElementById("recomendacoesRelatorio");

    alertas.replaceChildren();
    recomendacoes.replaceChildren();

    const comNotas = dados.filter((d) => d.media !== null);

    const abaixo = comNotas.filter((d) => d.media < Number(d.meta));

    function adicionarTexto(destino, texto, classe) {
      const bloco = document.createElement("div");

      bloco.className = classe;
      bloco.textContent = texto;

      destino.appendChild(bloco);
    }

    if (!comNotas.length) {
      adicionarTexto(
        alertas,
        "Ainda não existem avaliações suficientes.",
        "alerta-relatorio",
      );

      adicionarTexto(
        recomendacoes,
        "Cadastre suas avaliações para receber recomendações.",
        "recomendacao-relatorio",
      );

      return;
    }

    if (!abaixo.length) {
      adicionarTexto(
        alertas,
        "Nenhuma disciplina com avaliações está abaixo da meta.",
        "recomendacao-relatorio",
      );

      adicionarTexto(
        recomendacoes,
        "Mantenha uma rotina de estudos e acompanhe suas próximas notas.",
        "recomendacao-relatorio",
      );
    }

    abaixo.forEach((d) => {
      adicionarTexto(
        alertas,
        d.nome +
          ": média de " +
          formatarRelatorio(d.media) +
          ", abaixo da meta de " +
          d.meta +
          ".",
        "alerta-relatorio",
      );

      adicionarTexto(
        recomendacoes,
        "Priorize a revisão de " +
          d.nome +
          ", resolva exercícios e procure esclarecer suas dúvidas.",
        "recomendacao-relatorio",
      );
    });
  }

  // Atualizar todo o relatório

  function atualizarRelatorio() {
    const escolha = filtroRelatorio.value;

    const selecionadas = disciplinas.filter(
      (d) => escolha === "geral" || d.id === escolha,
    );

    const dados = selecionadas.map(calcularMediaRelatorio);

    const comNotas = dados.filter((d) => d.media !== null);

    const totalAvaliacoes = dados.reduce((soma, d) => soma + d.notas.length, 0);

    const abaixo = comNotas.filter((d) => d.media < Number(d.meta));

    const mediaGeral = comNotas.length
      ? comNotas.reduce((soma, d) => soma + d.percentual / 10, 0) /
        comNotas.length
      : null;

    document.getElementById("relTotalDisciplinas").textContent = dados.length;

    document.getElementById("relTotalAvaliacoes").textContent = totalAvaliacoes;

    document.getElementById("relMediaGeral").textContent =
      mediaGeral === null ? "—" : formatarRelatorio(mediaGeral);

    document.getElementById("relAbaixoMeta").textContent = abaixo.length;

    gerarGraficoBarras(dados);
    gerarGraficoEvolucao(dados);
    gerarTabelaRelatorio(dados);
    gerarAlertasRelatorio(dados);
  }

  filtroRelatorio.addEventListener("change", atualizarRelatorio);

  document.getElementById("exportarPDF").addEventListener("click", function () {
    window.print();
  });

  atualizarRelatorio();
}

// ===== TELA 10: MEU PERFIL =====

const formPerfil = document.getElementById("formPerfil");

if (formPerfil) {
  const chavePerfil = "edumetrics_perfil";

  let perfil = JSON.parse(localStorage.getItem(chavePerfil) || "{}");

  const disciplinas = JSON.parse(
    localStorage.getItem("edumetrics_disciplinas") || "[]",
  );

  const avaliacoes = JSON.parse(
    localStorage.getItem("edumetrics_avaliacoes") || "[]",
  );

  const tarefas = JSON.parse(
    localStorage.getItem("edumetrics_tarefas") || "[]",
  );

  const campoNome = document.getElementById("editarNome");
  const campoEmail = document.getElementById("editarEmail");
  const campoCurso = document.getElementById("editarCurso");
  const campoInstituicao = document.getElementById("editarInstituicao");

  const mensagem = document.getElementById("mensagemPerfil");

  // Exibir informações do estudante

  function mostrarPerfil() {
    document.getElementById("nomePerfil").textContent =
      perfil.nome || "Estudante";

    document.getElementById("emailPerfil").textContent =
      perfil.email || "E-mail não informado";

    document.getElementById("cursoPerfil").textContent =
      perfil.curso || "Curso não informado";

    campoNome.value = perfil.nome || "";
    campoEmail.value = perfil.email || "";
    campoCurso.value = perfil.curso || "";
    campoInstituicao.value = perfil.instituicao || "";

    const iniciais = perfil.nome
      ? perfil.nome
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((palavra) => palavra.charAt(0))
          .join("")
          .toUpperCase()
      : "EM";

    document.getElementById("avatarPerfil").textContent = iniciais;
  }

  // Salvar alterações do perfil

  formPerfil.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();
    const curso = campoCurso.value.trim();
    const instituicao = campoInstituicao.value.trim();

    if (!nome || !email) {
      mensagem.textContent = "Preencha o nome e o e-mail.";

      mensagem.className = "mensagem-formulario erro";

      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      mensagem.textContent = "Digite um e-mail válido.";

      mensagem.className = "mensagem-formulario erro";

      return;
    }

    perfil = {
      nome,
      email,
      curso,
      instituicao,
    };

    localStorage.setItem(chavePerfil, JSON.stringify(perfil));

    mostrarPerfil();

    mensagem.textContent = "Perfil atualizado com sucesso!";

    mensagem.className = "mensagem-formulario sucesso";
  });

  // Exibir indicadores acadêmicos

  document.getElementById("perfilDisciplinas").textContent = disciplinas.length;

  document.getElementById("perfilAvaliacoes").textContent = avaliacoes.length;

  document.getElementById("perfilTarefas").textContent = tarefas.length;

  document.getElementById("perfilConcluidas").textContent = tarefas.filter(
    (t) => t.concluida,
  ).length;

  // Encerrar acesso demonstrativo

  document.getElementById("sairPerfil").addEventListener("click", function () {
    if (confirm("Deseja sair da plataforma?")) {
      window.location.href = "login.html";
    }
  });

  // Excluir todos os dados do EduMetrics

  document
    .getElementById("excluirConta")
    .addEventListener("click", function () {
      const confirmacao = prompt(
        "Esta ação é irreversível. " + "Digite EXCLUIR para confirmar.",
      );

      if (confirmacao !== "EXCLUIR") {
        return;
      }

      localStorage.removeItem("edumetrics_perfil");
      localStorage.removeItem("edumetrics_disciplinas");
      localStorage.removeItem("edumetrics_avaliacoes");
      localStorage.removeItem("edumetrics_tarefas");

      alert("Todos os dados do EduMetrics foram excluídos.");

      window.location.href = "index.html";
    });

  mostrarPerfil();
}

// ===== DASHBOARD DINÂMICO FINAL =====

if (document.getElementById("tabelaDisciplinas")) {
  const disciplinas = JSON.parse(
    localStorage.getItem("edumetrics_disciplinas") || "[]",
  );

  const avaliacoes = JSON.parse(
    localStorage.getItem("edumetrics_avaliacoes") || "[]",
  );

  const tarefas = JSON.parse(
    localStorage.getItem("edumetrics_tarefas") || "[]",
  );

  const perfil = JSON.parse(localStorage.getItem("edumetrics_perfil") || "{}");

  function atualizarTexto(id, valor) {
    document.getElementById(id).textContent = valor;
  }

  function formatar(valor) {
    return valor.toFixed(2).replace(".", ",");
  }

  // Personalizar boas-vindas

  if (perfil.nome && perfil.nome.trim()) {
    const nomes = perfil.nome.trim().split(/\s+/);

    atualizarTexto("saudacaoDashboard", "Olá, " + nomes[0] + "!");

    atualizarTexto(
      "avatarDashboard",
      nomes
        .slice(0, 2)
        .map((n) => n.charAt(0))
        .join("")
        .toUpperCase(),
    );
  }

  // Selecionar avaliações válidas

  const notasValidas = avaliacoes.filter(
    (a) =>
      disciplinas.some((d) => d.id === a.disciplinaId) &&
      Number(a.maxima) > 0 &&
      Number(a.peso) > 0 &&
      Number(a.nota) >= 0 &&
      Number(a.nota) <= Number(a.maxima),
  );

  // Calcular médias das disciplinas

  const dados = disciplinas.map((d) => {
    const notas = notasValidas.filter((a) => a.disciplinaId === d.id);

    if (!notas.length) {
      return {
        ...d,
        media: null,
        percentual: null,
      };
    }

    const somaPesos = notas.reduce((soma, a) => soma + Number(a.peso), 0);

    const somaNotas = notas.reduce(
      (soma, a) => soma + (Number(a.nota) / Number(a.maxima)) * Number(a.peso),
      0,
    );

    const percentual = (somaNotas / somaPesos) * 100;

    return {
      ...d,
      percentual,
      media: (percentual / 100) * Number(d.escala),
    };
  });

  const comNotas = dados.filter((d) => d.media !== null);

  const dentro = comNotas.filter((d) => d.media >= Number(d.meta));

  const abaixo = comNotas.filter((d) => d.media < Number(d.meta));

  const mediaGeral = comNotas.length
    ? comNotas.reduce((soma, d) => soma + d.percentual / 10, 0) /
      comNotas.length
    : null;

  // Atualizar indicadores

  atualizarTexto("totalDisciplinas", disciplinas.length);

  atualizarTexto(
    "mediaGeral",
    mediaGeral === null ? "—" : formatar(mediaGeral),
  );

  atualizarTexto("dentroMeta", dentro.length);
  atualizarTexto("abaixoMeta", abaixo.length);

  // Gráfico de desempenho por disciplina

  const grafico = document.getElementById("graficoDisciplinas");

  grafico.replaceChildren();

  if (!comNotas.length) {
    grafico.textContent = "Cadastre avaliações para visualizar seu desempenho.";
  }

  comNotas.forEach((d) => {
    const item = document.createElement("div");
    item.className = "barra-relatorio-item";

    const titulo = document.createElement("div");
    titulo.className = "barra-relatorio-titulo";

    const nome = document.createElement("span");
    nome.textContent = d.nome;

    const valor = document.createElement("strong");
    valor.textContent = formatar(d.percentual) + "%";

    titulo.append(nome, valor);

    const fundo = document.createElement("div");
    fundo.className = "barra-relatorio-fundo";

    const barra = document.createElement("div");
    barra.className = "barra-relatorio-valor";

    barra.style.width = d.percentual + "%";

    if (d.media < Number(d.meta)) {
      barra.style.background = "#f59e0b";
    }

    fundo.appendChild(barra);
    item.append(titulo, fundo);
    grafico.appendChild(item);
  });

  // Resumo inteligente

  const resumo = document.getElementById("resumoAcademico");

  resumo.replaceChildren();

  function adicionarResumo(texto) {
    const p = document.createElement("p");
    p.textContent = texto;
    resumo.appendChild(p);
  }

  if (!comNotas.length) {
    adicionarResumo(
      "Registre suas primeiras avaliações para receber " +
        "orientações sobre seu desempenho.",
    );
  } else {
    adicionarResumo(
      "Sua média geral atual é " + formatar(mediaGeral) + " de 10.",
    );

    const melhor = [...comNotas].sort((a, b) => b.percentual - a.percentual)[0];

    adicionarResumo(
      "Seu maior desempenho proporcional está em " +
        melhor.nome +
        ", com média de " +
        formatar(melhor.media) +
        " de " +
        melhor.escala +
        ".",
    );

    if (abaixo.length) {
      adicionarResumo(
        "Considere priorizar a revisão de: " +
          abaixo.map((d) => d.nome).join(", ") +
          ".",
      );
    } else {
      adicionarResumo(
        "Todas as disciplinas com avaliações estão " +
          "dentro das metas cadastradas.",
      );
    }
  }

  // Função auxiliar para preencher tabelas

  function adicionarLinha(tabela, valores) {
    const linha = document.createElement("tr");

    valores.forEach((valor) => {
      const celula = document.createElement("td");
      celula.textContent = valor;
      linha.appendChild(celula);
    });

    tabela.appendChild(linha);

    return linha;
  }

  function tabelaVazia(tabela, mensagem) {
    const linha = document.createElement("tr");
    const celula = document.createElement("td");

    celula.colSpan = 4;
    celula.textContent = mensagem;

    linha.appendChild(celula);
    tabela.appendChild(linha);
  }

  // Tabela de disciplinas

  const tabela = document.getElementById("tabelaDisciplinas");

  tabela.replaceChildren();

  if (!dados.length) {
    tabelaVazia(tabela, "Nenhuma disciplina cadastrada.");
  }

  dados.forEach((d) => {
    const linha = adicionarLinha(tabela, [
      d.nome,
      d.media === null ? "Sem notas" : formatar(d.media) + " / " + d.escala,
      d.meta + " / " + d.escala,
    ]);

    const celula = document.createElement("td");
    const situacao = document.createElement("span");

    if (d.media === null) {
      situacao.textContent = "Sem avaliações";
    } else if (d.media >= Number(d.meta)) {
      situacao.className = "situacao ok";
      situacao.textContent = "Dentro da meta";
    } else {
      situacao.className = "situacao alerta";
      situacao.textContent = "Abaixo da meta";
    }

    celula.appendChild(situacao);
    linha.appendChild(celula);
  });

  // Últimas cinco avaliações por data

  const tabelaRecentes = document.getElementById("ultimasAvaliacoes");

  tabelaRecentes.replaceChildren();

  const recentes = [...notasValidas]
    .sort((a, b) => String(b.data || "").localeCompare(String(a.data || "")))
    .slice(0, 5);

  if (!recentes.length) {
    tabelaVazia(tabelaRecentes, "Nenhuma avaliação registrada.");
  }

  recentes.forEach((a) => {
    const disciplina = disciplinas.find((d) => d.id === a.disciplinaId);

    adicionarLinha(tabelaRecentes, [
      a.titulo,
      disciplina.nome,
      a.data ? a.data.split("-").reverse().join("/") : "—",
      formatar(Number(a.nota)) + " / " + a.maxima,
    ]);
  });

  // Gráfico de evolução das notas

  const destino = document.getElementById("evolucaoDashboard");

  destino.replaceChildren();

  const grupos = {};

  notasValidas.forEach((a) => {
    if (!a.data) return;

    if (!grupos[a.data]) {
      grupos[a.data] = { soma: 0, pesos: 0 };
    }

    grupos[a.data].soma += (Number(a.nota) / Number(a.maxima)) * Number(a.peso);

    grupos[a.data].pesos += Number(a.peso);
  });

  const datas = Object.keys(grupos).sort();

  if (datas.length < 2) {
    destino.textContent =
      "Cadastre avaliações em pelo menos duas datas " +
      "diferentes para visualizar este gráfico.";
  } else {
    const valores = datas.map(
      (data) => (grupos[data].soma / grupos[data].pesos) * 100,
    );

    const largura = Math.max(600, datas.length * 85);
    const altura = 280;
    const margem = 50;

    const ns = "http://www.w3.org/2000/svg";

    const svg = document.createElementNS(ns, "svg");

    svg.setAttribute("viewBox", `0 0 ${largura} ${altura}`);

    svg.setAttribute("role", "img");

    svg.setAttribute("aria-label", "Evolução percentual das avaliações");

    function criarSVG(tipo, atributos) {
      const elemento = document.createElementNS(ns, tipo);

      Object.entries(atributos).forEach(([chave, valor]) => {
        elemento.setAttribute(chave, valor);
      });

      return elemento;
    }

    [0, 25, 50, 75, 100].forEach((valor) => {
      const y = altura - margem - (valor / 100) * (altura - margem * 2);

      svg.appendChild(
        criarSVG("line", {
          x1: margem,
          x2: largura - margem,
          y1: y,
          y2: y,
          stroke: "#e2e8f0",
        }),
      );

      const texto = criarSVG("text", {
        x: margem - 8,
        y: y + 4,
        "text-anchor": "end",
        "font-size": 11,
        fill: "#64748b",
      });

      texto.textContent = valor + "%";
      svg.appendChild(texto);
    });

    const pontos = valores.map((valor, i) => ({
      x: margem + (i / (valores.length - 1)) * (largura - margem * 2),
      y: altura - margem - (valor / 100) * (altura - margem * 2),
    }));

    svg.appendChild(
      criarSVG("polyline", {
        points: pontos.map((p) => `${p.x},${p.y}`).join(" "),
        fill: "none",
        stroke: "#6d28d9",
        "stroke-width": 3,
      }),
    );

    pontos.forEach((p, i) => {
      svg.appendChild(
        criarSVG("circle", {
          cx: p.x,
          cy: p.y,
          r: 5,
          fill: "#6d28d9",
        }),
      );

      const nota = criarSVG("text", {
        x: p.x,
        y: p.y - 12,
        "text-anchor": "middle",
        "font-size": 12,
        fill: "#4c1d95",
      });

      nota.textContent = valores[i].toFixed(1) + "%";

      const data = criarSVG("text", {
        x: p.x,
        y: altura - 18,
        "text-anchor": "middle",
        "font-size": 10,
        fill: "#64748b",
      });

      data.textContent = datas[i].split("-").reverse().join("/");

      svg.append(nota, data);
    });

    destino.appendChild(svg);
  }

  // Progresso do plano de estudos

  const totalTarefas = tarefas.length;

  const concluidas = tarefas.filter((t) => t.concluida).length;

  const progresso = totalTarefas
    ? Math.round((concluidas / totalTarefas) * 100)
    : 0;

  atualizarTexto(
    "resumoTarefas",
    totalTarefas
      ? "Você concluiu " +
          concluidas +
          " de " +
          totalTarefas +
          " tarefas (" +
          progresso +
          "%)."
      : "Nenhuma tarefa de estudo cadastrada.",
  );

  document.getElementById("barraTarefasDashboard").style.width =
    progresso + "%";
}
