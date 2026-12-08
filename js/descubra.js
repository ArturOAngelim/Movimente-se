'use strict';

/* ==========================================================
   Descubra seu Movimente-se — lógica do questionário
   Todas as informações dos projetos (nome, descrição, público,
   foto e link) vêm de https://movimentese.netlify.app/atividades.
   Para editar projetos ou pesos, mexa apenas na lista "projetos".
   ========================================================== */

const URL_ATIVIDADES = 'atividades.html';
const PASTA_FOTOS = 'assets/optimized/Projetos/';

const IDS_ATIVIDADES_SITE = {
  passos: 'passos',
  idosos: 'idosos',
  vibe: 'vibe',
  servidores: 'servidores-vibe',
  mola: 'resistencia-mola',
  coletivos: 'esportes-coletivos',
  xeque: 'xeque-mate',
  agilidade: 'agilidade'
};

function criarUrlAtividadesRecomendadas(recomendacoes, projetoAtual) {
  const slugs = recomendacoes.map(function (item) { return item.projeto.id; });
  const url = new URL(URL_ATIVIDADES, window.location.href);
  url.searchParams.set('recomendados', slugs.join(','));
  const ancora = IDS_ATIVIDADES_SITE[projetoAtual.id];
  if (ancora) url.hash = ancora;
  return url.href;
}

/* ---------- 1. Perguntas ---------- */

const perguntas = [
  {
    id: 'faixa',
    titulo: 'Qual é a sua faixa etária?',
    ajuda: '',
    opcoes: [
      { valor: 'adolescente', rotulo: 'Adolescente' },
      { valor: 'adulto', rotulo: 'Adulto' },
      { valor: 'idoso', rotulo: 'Pessoa idosa' },
      { valor: 'nao_informar', rotulo: 'Prefiro não informar' }
    ]
  },
  {
    id: 'vinculo',
    titulo: 'Qual é a sua relação com a escola ou com o IF?',
    ajuda: 'Alguns projetos são voltados a estudantes ou a servidores.',
    opcoes: [
      { valor: 'estudante', rotulo: 'Sou estudante' },
      { valor: 'servidor', rotulo: 'Sou servidor(a) do IF Sudeste MG' },
      { valor: 'comunidade', rotulo: 'Faço parte da comunidade em geral' }
    ]
  },
  {
    id: 'interesse',
    titulo: 'Qual tipo de atividade mais desperta seu interesse?',
    ajuda: '',
    opcoes: [
      { valor: 'caminhada_corrida', rotulo: 'Caminhada e corrida' },
      { valor: 'esportes_coletivos', rotulo: 'Esportes com outras pessoas' },
      { valor: 'concentracao', rotulo: 'Atividades que trabalham concentração e raciocínio' },
      { valor: 'fortalecimento', rotulo: 'Exercícios de fortalecimento e mobilidade' },
      { valor: 'coordenacao', rotulo: 'Atividades de coordenação e agilidade' },
      { valor: 'indefinido', rotulo: 'Ainda não sei, quero descobrir!' }
    ]
  },
  {
    id: 'procura',
    titulo: 'O que você mais procura em uma atividade?',
    ajuda: '',
    opcoes: [
      { valor: 'condicionamento', rotulo: 'Melhorar meu condicionamento físico' },
      { valor: 'lazer', rotulo: 'Ter momentos de lazer e diversão' },
      { valor: 'socializar', rotulo: 'Socializar e conhecer pessoas' },
      { valor: 'concentracao', rotulo: 'Desenvolver concentração e habilidades' },
      { valor: 'bemestar', rotulo: 'Cuidar do meu bem-estar' }
    ]
  },
  {
    id: 'experiencia',
    titulo: 'Qual dessas experiências você gostaria de experimentar?',
    ajuda: '',
    opcoes: [
      { valor: 'caminhar_correr', rotulo: 'Caminhar ou correr' },
      { valor: 'coletivos', rotulo: 'Jogar esportes coletivos' },
      { valor: 'beach_tennis', rotulo: 'Praticar beach tennis' },
      { valor: 'pilates', rotulo: 'Fazer Pilates' },
      { valor: 'xadrez', rotulo: 'Jogar xadrez' },
      { valor: 'tenis_mesa', rotulo: 'Praticar tênis de mesa' },
      { valor: 'forca_equilibrio', rotulo: 'Fazer exercícios de força, equilíbrio e mobilidade' }
    ]
  }
];

/* ---------- 2. Projetos ----------
   publico / descricao / foto / link: informações do site oficial.
   faixas:   se existir, o projeto só é recomendado a essas faixas etárias.
   vinculos: se existir, o projeto só é recomendado a esses vínculos.
   estudantil: projeto voltado a estudantes/alunos (bônus ou aviso).
   interesse / procura / experiencia: o que cada resposta rende em pontos,
   com o texto da justificativa (baseado na descrição oficial).
   ------------------------------------------------------------ */

const projetos = [
  {
    id: 'passos',
    nome: 'Passos de Resiliência',
    publico: 'Maiores de 18 anos',
    faixas: ['adulto', 'idoso'],
    descricao: 'Caminhadas e corridas que incentivam atividade regular, condicionamento físico, saúde emocional e superação gradual.',
    foto: 'corrida0.webp',
    altFoto: 'Grupo participando de caminhada e corrida',
    link: URL_ATIVIDADES + '#passos',
    interesse: {
      caminhada_corrida: { pontos: 3, texto: 'Você se interessa por caminhada e corrida, que são a base deste projeto.' }
    },
    procura: {
      condicionamento: 'Você busca condicionamento físico, e o projeto incentiva atividade regular e condicionamento.',
      bemestar: 'Você quer cuidar do seu bem-estar, e o projeto trabalha também a saúde emocional.'
    },
    experiencia: {
      caminhar_correr: { pontos: 4, texto: 'Você quer experimentar caminhar ou correr, exatamente o que o projeto propõe.' }
    }
  },
  {
    id: 'idosos',
    nome: 'Treinamento Multicomponente Para Idosos',
    publico: 'Pessoas idosas',
    faixas: ['idoso'],
    descricao: 'Exercícios físicos e cognitivos para autonomia, equilíbrio, força, mobilidade, socialização e qualidade de vida.',
    foto: 'idosos.webp',
    altFoto: 'Pessoas idosas durante exercício orientado',
    link: URL_ATIVIDADES + '#idosos',
    interesse: {
      fortalecimento: { pontos: 3, texto: 'Você gosta de fortalecimento e mobilidade, e o projeto trabalha força, equilíbrio e mobilidade.' },
      concentracao: { pontos: 1, texto: 'O projeto inclui exercícios cognitivos, que dialogam com seu interesse em concentração e raciocínio.' }
    },
    procura: {
      condicionamento: 'Você busca condicionamento físico, e o projeto trabalha equilíbrio, força e mobilidade.',
      socializar: 'Você quer socializar, e a socialização é um dos focos do projeto.',
      concentracao: 'Você quer desenvolver concentração, e o projeto combina exercícios físicos e cognitivos.',
      bemestar: 'Você quer cuidar do seu bem-estar, e o projeto busca autonomia e qualidade de vida.'
    },
    experiencia: {
      forca_equilibrio: { pontos: 4, texto: 'Você quer experimentar exercícios de força, equilíbrio e mobilidade, foco do projeto.' }
    }
  },
  {
    id: 'vibe',
    nome: 'Na Vibe da Areia',
    publico: 'Adolescentes · estudantes de escolas públicas',
    faixas: ['adolescente'],
    estudantil: true,
    descricao: 'Beach tennis para estudantes de escolas públicas, com foco em coordenação, convivência e lazer ativo.',
    foto: 'adolescentes.webp',
    altFoto: 'Adolescentes em atividade de beach tennis',
    link: URL_ATIVIDADES + '#vibe',
    interesse: {
      coordenacao: { pontos: 3, texto: 'Você se interessa por coordenação, e o projeto trabalha coordenação por meio do beach tennis.' }
    },
    procura: {
      lazer: 'Você quer lazer e diversão, e o projeto tem foco em lazer ativo.',
      socializar: 'Você quer conhecer pessoas, e o projeto destaca a convivência.'
    },
    experiencia: {
      beach_tennis: { pontos: 4, texto: 'Você quer experimentar beach tennis, modalidade do projeto.' }
    }
  },
  {
    id: 'servidores',
    nome: 'Servidores na Vibe da Areia',
    publico: 'Servidores',
    vinculos: ['servidor'],
    descricao: 'Beach tennis para servidores, promovendo bem-estar, integração, coordenação motora e lazer ativo.',
    foto: 'beach_tennis.webp',
    altFoto: 'Servidores reunidos em uma quadra de beach tennis',
    link: URL_ATIVIDADES,
    interesse: {
      coordenacao: { pontos: 3, texto: 'Você se interessa por coordenação, e o projeto trabalha a coordenação motora.' }
    },
    procura: {
      lazer: 'Você quer lazer e diversão, e o projeto tem foco em lazer ativo.',
      socializar: 'Você quer conhecer pessoas, e o projeto promove integração.',
      bemestar: 'Você quer cuidar do seu bem-estar, que é um dos objetivos do projeto.'
    },
    experiencia: {
      beach_tennis: { pontos: 4, texto: 'Você quer experimentar beach tennis, modalidade do projeto.' }
    }
  },
  {
    id: 'mola',
    nome: 'Na Resistência da Mola',
    publico: 'Adultos',
    faixas: ['adulto'],
    descricao: 'Pilates em aparelhos para desenvolver força, mobilidade, equilíbrio, consciência corporal e qualidade de vida.',
    foto: 'pilates.webp',
    altFoto: 'Participantes praticando pilates em aparelhos',
    link: URL_ATIVIDADES,
    interesse: {
      fortalecimento: { pontos: 3, texto: 'Você gosta de fortalecimento e mobilidade, e o projeto desenvolve força e mobilidade.' }
    },
    procura: {
      condicionamento: 'Você busca condicionamento físico, e o projeto desenvolve força, mobilidade e equilíbrio.',
      bemestar: 'Você quer cuidar do seu bem-estar, e o projeto trabalha consciência corporal e qualidade de vida.'
    },
    experiencia: {
      pilates: { pontos: 4, texto: 'Você quer experimentar Pilates, modalidade do projeto.' },
      forca_equilibrio: { pontos: 3, texto: 'Você quer exercícios de força, equilíbrio e mobilidade, que o Pilates em aparelhos desenvolve.' }
    }
  },
  {
    id: 'coletivos',
    nome: 'Esportes Coletivos',
    publico: 'Estudantes',
    estudantil: true,
    descricao: 'Vivências em modalidades coletivas para estimular cooperação, condicionamento, disciplina e convivência.',
    foto: 'esportes_coletivos.webp',
    altFoto: 'Estudante segurando uma bola de basquete durante atividade esportiva',
    link: URL_ATIVIDADES,
    interesse: {
      esportes_coletivos: { pontos: 3, texto: 'Você se interessa por esportes com outras pessoas, a proposta central do projeto.' }
    },
    procura: {
      condicionamento: 'Você busca condicionamento físico, e o projeto estimula o condicionamento.',
      socializar: 'Você quer conhecer pessoas, e o projeto estimula cooperação e convivência.'
    },
    experiencia: {
      coletivos: { pontos: 4, texto: 'Você quer experimentar esportes coletivos, o foco do projeto.' }
    }
  },
  {
    id: 'xeque',
    nome: 'Xeque-Mate',
    publico: 'Alunos',
    estudantil: true,
    descricao: 'Xadrez como ferramenta para exercitar concentração, estratégia, tomada de decisão e socialização.',
    foto: 'xeque_mate.webp',
    altFoto: 'Participantes jogando xadrez em sala de aula',
    link: URL_ATIVIDADES,
    interesse: {
      concentracao: { pontos: 3, texto: 'Você se interessa por concentração e raciocínio, e o xadrez exercita concentração, estratégia e tomada de decisão.' }
    },
    procura: {
      concentracao: 'Você quer desenvolver concentração e habilidades, e o projeto exercita concentração e estratégia.',
      socializar: 'Você quer conhecer pessoas, e o projeto trabalha também a socialização.'
    },
    experiencia: {
      xadrez: { pontos: 4, texto: 'Você quer experimentar xadrez, a modalidade do projeto.' }
    }
  },
  {
    id: 'agilidade',
    nome: 'Agilidade em Movimento',
    publico: 'Adolescentes',
    faixas: ['adolescente'],
    descricao: 'Tênis de mesa para desenvolver agilidade, concentração, coordenação, raciocínio, disciplina e integração.',
    foto: 'tenisdemesa.webp',
    altFoto: 'Adolescentes praticando tênis de mesa',
    link: URL_ATIVIDADES,
    interesse: {
      coordenacao: { pontos: 3, texto: 'Você se interessa por coordenação e agilidade, que o projeto desenvolve com o tênis de mesa.' },
      concentracao: { pontos: 3, texto: 'Você se interessa por concentração e raciocínio, que o projeto também desenvolve.' }
    },
    procura: {
      concentracao: 'Você quer desenvolver concentração e habilidades, e o projeto trabalha concentração, coordenação e raciocínio.',
      socializar: 'Você quer conhecer pessoas, e o projeto promove integração.'
    },
    experiencia: {
      tenis_mesa: { pontos: 4, texto: 'Você quer experimentar tênis de mesa, modalidade do projeto.' }
    }
  }
];

/* ---------- 3. Pontuação e recomendação ---------- */

const PONTOS_FAIXA = 2;
const PONTOS_VINCULO = 2;
const PONTOS_SERVIDOR = 3;
const PONTOS_PROCURA = 2;
const PENALIDADE_NAO_ESTUDANTE = 2;

// Retorna null se o projeto não é indicado ao perfil (regra de público do site).
function pontuarProjeto(projeto, respostas) {
  const faixa = respostas.faixa;
  const vinculo = respostas.vinculo;

  if (faixa && faixa !== 'nao_informar' && projeto.faixas && !projeto.faixas.includes(faixa)) {
    return null;
  }
  if (projeto.vinculos && !projeto.vinculos.includes(vinculo)) {
    return null;
  }

  let pontos = 0;
  const motivos = [];
  let aviso = '';

  if (faixa && faixa !== 'nao_informar' && projeto.faixas) {
    pontos += PONTOS_FAIXA;
    motivos.push('O público indicado no site (' + projeto.publico.toLowerCase() + ') inclui o seu perfil.');
  }

  if (projeto.vinculos && projeto.vinculos.includes(vinculo)) {
    pontos += PONTOS_SERVIDOR;
    motivos.push('O projeto é voltado a servidores, como você.');
  } else if (projeto.estudantil) {
    if (vinculo === 'estudante') {
      pontos += PONTOS_VINCULO;
      motivos.push('O projeto é voltado a estudantes, como você.');
    } else {
      pontos -= PENALIDADE_NAO_ESTUDANTE;
      aviso = 'Este projeto é apresentado no site como voltado a estudantes. Confira nos canais oficiais se você pode participar.';
    }
  }

  const regraInteresse = projeto.interesse[respostas.interesse];
  if (regraInteresse) {
    pontos += regraInteresse.pontos;
    motivos.push(regraInteresse.texto);
  }

  const textoProcura = projeto.procura[respostas.procura];
  if (textoProcura) {
    pontos += PONTOS_PROCURA;
    motivos.push(textoProcura);
  }

  const regraExperiencia = projeto.experiencia[respostas.experiencia];
  if (regraExperiencia) {
    pontos += regraExperiencia.pontos;
    motivos.push(regraExperiencia.texto);
  }

  return { projeto: projeto, pontos: pontos, motivos: motivos, aviso: aviso };
}

function classificarCompatibilidade(pontos) {
  if (pontos >= 9) return 'Compatibilidade alta';
  if (pontos >= 5) return 'Boa compatibilidade';
  return 'Compatibilidade possível';
}

function calcularRecomendacoes(respostas) {
  const elegiveis = projetos
    .map(function (p) { return pontuarProjeto(p, respostas); })
    .filter(function (r) { return r !== null; });

  // sort estável: em empate, mantém a ordem da lista de projetos
  elegiveis.sort(function (a, b) { return b.pontos - a.pontos; });

  const comPontos = elegiveis.filter(function (r) { return r.pontos > 0; });
  let escolhidos;

  if (comPontos.length > 0) {
    const limite = Math.max(1, comPontos[0].pontos * 0.5);
    escolhidos = comPontos.filter(function (r) { return r.pontos >= limite; }).slice(0, 3);
  } else {
    escolhidos = elegiveis.slice(0, 3);
  }

  return escolhidos.map(function (r) {
    return {
      projeto: r.projeto,
      pontos: r.pontos,
      nivel: classificarCompatibilidade(r.pontos),
      motivos: r.motivos.length > 0
        ? r.motivos
        : ['Suas respostas não indicaram uma preferência específica; este é um dos projetos do Movimente-se.'],
      aviso: r.aviso
    };
  });
}

/* ---------- 4. Interface (só roda no navegador) ---------- */


/* ---------- Alternância de tema claro/escuro ---------- */

function iniciarAlternanciaTema() {
  const botao = document.getElementById('botao-tema');
  const texto = document.getElementById('texto-tema');
  const icone = botao ? botao.querySelector('.icone-tema') : null;

  if (!botao || !texto || !icone) return;

  let temaSalvo = 'claro';
  try {
    temaSalvo = localStorage.getItem('movimentese-tema-descubra') || 'claro';
  } catch (erro) {
    // A página continua funcionando mesmo se o armazenamento estiver indisponível.
  }

  function aplicarTema(tema) {
    const escuro = tema === 'escuro';
    document.body.dataset.tema = escuro ? 'escuro' : 'claro';
    botao.setAttribute('aria-pressed', String(escuro));
    botao.setAttribute('aria-label', escuro ? 'Ativar tema claro' : 'Ativar tema escuro');
    texto.textContent = escuro ? 'Tema claro' : 'Tema escuro';
    icone.textContent = escuro ? '☀️' : '🌙';
  }

  aplicarTema(temaSalvo);

  botao.addEventListener('click', function () {
    const novoTema = document.body.dataset.tema === 'escuro' ? 'claro' : 'escuro';
    aplicarTema(novoTema);
    try {
      localStorage.setItem('movimentese-tema-descubra', novoTema);
    } catch (erro) {
      // A alternância permanece ativa nesta visita, mesmo sem persistência.
    }
  });
}

function iniciarInterface() {
  const estado = { indice: 0, respostas: {} };

  const telaApresentacao = document.getElementById('tela-apresentacao');
  const telaQuestionario = document.getElementById('tela-questionario');
  const telaResultado = document.getElementById('tela-resultado');

  const botaoComecar = document.getElementById('botao-comecar');
  const botaoVoltar = document.getElementById('botao-voltar');
  const botaoProxima = document.getElementById('botao-proxima');
  const botaoRefazer = document.getElementById('botao-refazer');

  const tituloPergunta = document.getElementById('titulo-pergunta');
  const ajudaPergunta = document.getElementById('pergunta-ajuda');
  const listaOpcoes = document.getElementById('lista-opcoes');
  const progressoTexto = document.getElementById('progresso-texto');
  const progressoBarra = document.getElementById('progresso-barra');
  const progressoContainer = progressoBarra.parentElement;

  function mostrarTela(tela) {
    [telaApresentacao, telaQuestionario, telaResultado].forEach(function (t) {
      const ativa = t === tela;
      t.hidden = !ativa;
      t.classList.toggle('ativa', ativa);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function mostrarPergunta(direcao) {
    const pergunta = perguntas[estado.indice];
    const total = perguntas.length;
    const numero = estado.indice + 1;

    tituloPergunta.textContent = pergunta.titulo;
    ajudaPergunta.textContent = pergunta.ajuda;
    progressoTexto.textContent = 'Pergunta ' + numero + ' de ' + total;

    // a barra mostra quantas perguntas já foram concluídas, incluindo a atual
    const porcentagem = Math.round((numero / total) * 100);
    progressoBarra.style.width = porcentagem + '%';
    progressoContainer.setAttribute('aria-valuenow', String(porcentagem));

    listaOpcoes.textContent = '';
    pergunta.opcoes.forEach(function (opcao, i) {
      const rotulo = document.createElement('label');
      rotulo.className = 'opcao';

      const entrada = document.createElement('input');
      entrada.type = 'radio';
      entrada.name = 'resposta';
      entrada.value = opcao.valor;
      entrada.id = 'opcao-' + pergunta.id + '-' + i;
      entrada.checked = estado.respostas[pergunta.id] === opcao.valor;
      entrada.addEventListener('change', function () {
        estado.respostas[pergunta.id] = opcao.valor;
        botaoProxima.disabled = false;
      });

      const caixa = document.createElement('span');
      caixa.className = 'opcao-caixa';
      const marcador = document.createElement('span');
      marcador.className = 'opcao-marcador';
      const texto = document.createElement('span');
      texto.textContent = opcao.rotulo;
      caixa.appendChild(marcador);
      caixa.appendChild(texto);

      rotulo.appendChild(entrada);
      rotulo.appendChild(caixa);
      listaOpcoes.appendChild(rotulo);
    });

    botaoProxima.disabled = !estado.respostas[pergunta.id];
    botaoProxima.textContent = numero === total ? 'Ver resultado' : 'Próxima';
    botaoVoltar.textContent = 'Voltar';

    // transição suave entre perguntas
    const cartao = document.getElementById('formulario-pergunta');
    cartao.classList.remove('pergunta-animada-avancar', 'pergunta-animada-voltar');
    void cartao.offsetWidth; // reinicia a animação
    cartao.classList.add(direcao === 'voltar' ? 'pergunta-animada-voltar' : 'pergunta-animada-avancar');
  }

  function criarCartao(recomendacao, posicao) {
    const projeto = recomendacao.projeto;

    const cartao = document.createElement('article');
    cartao.className = 'cartao-projeto' + (posicao === 0 ? ' destaque' : '');
    cartao.style.animationDelay = (posicao * 0.1) + 's';

    const foto = document.createElement('div');
    foto.className = 'cartao-foto';
    const imagem = document.createElement('img');
    imagem.src = PASTA_FOTOS + projeto.foto;
    imagem.alt = projeto.altFoto;
    imagem.loading = 'lazy';
    imagem.addEventListener('error', function () { imagem.classList.add('imagem-falhou'); });
    const selo = document.createElement('span');
    selo.className = 'selo-compatibilidade';
    selo.textContent = (posicao === 0 ? 'Mais compatível · ' : '') + recomendacao.nivel;
    foto.appendChild(imagem);
    foto.appendChild(selo);

    const corpo = document.createElement('div');
    corpo.className = 'cartao-corpo';

    const publico = document.createElement('p');
    publico.className = 'cartao-publico';
    publico.textContent = 'Público: ' + projeto.publico;

    const nome = document.createElement('h3');
    nome.textContent = projeto.nome;

    const descricao = document.createElement('p');
    descricao.className = 'cartao-descricao';
    descricao.textContent = projeto.descricao;

    const motivos = document.createElement('div');
    motivos.className = 'cartao-motivos';
    const tituloMotivos = document.createElement('h4');
    tituloMotivos.textContent = 'Por que recomendamos';
    const listaMotivos = document.createElement('ul');
    recomendacao.motivos.forEach(function (m) {
      const item = document.createElement('li');
      item.textContent = m;
      listaMotivos.appendChild(item);
    });
    motivos.appendChild(tituloMotivos);
    motivos.appendChild(listaMotivos);
    if (recomendacao.aviso) {
      const aviso = document.createElement('p');
      aviso.style.margin = '8px 0 0';
      aviso.textContent = recomendacao.aviso;
      motivos.appendChild(aviso);
    }

    const link = document.createElement('a');
    link.className = 'botao botao-secundario';
    link.href = criarUrlAtividadesRecomendadas(estado.recomendacoesAtuais || [], projeto);
    link.textContent = 'Ver atividade no site';

    corpo.appendChild(publico);
    corpo.appendChild(nome);
    corpo.appendChild(descricao);
    corpo.appendChild(motivos);
    corpo.appendChild(link);

    cartao.appendChild(foto);
    cartao.appendChild(corpo);
    return cartao;
  }

  function mostrarResultado() {
    const recomendacoes = calcularRecomendacoes(estado.respostas);
    estado.recomendacoesAtuais = recomendacoes;
    const lista = document.getElementById('lista-recomendacoes');
    lista.textContent = '';
    recomendacoes.forEach(function (r, i) { lista.appendChild(criarCartao(r, i)); });

    const botaoVerRecomendacoes = document.getElementById('botao-ver-recomendacoes');
    if (botaoVerRecomendacoes) {
      botaoVerRecomendacoes.href = criarUrlAtividadesRecomendadas(recomendacoes, recomendacoes[0].projeto);
      botaoVerRecomendacoes.textContent = 'Ver ' + recomendacoes.length + (recomendacoes.length === 1 ? ' atividade recomendada' : ' atividades recomendadas');
    }

    document.getElementById('resultado-resumo').textContent =
      recomendacoes.length === 1
        ? 'Encontramos 1 projeto com o seu perfil.'
        : 'Encontramos ' + recomendacoes.length + ' projetos com o seu perfil, do mais para o menos compatível.';

    mostrarTela(telaResultado);
    document.getElementById('titulo-resultado').focus({ preventScroll: true });
  }

  botaoComecar.addEventListener('click', function () {
    estado.indice = 0;
    mostrarTela(telaQuestionario);
    mostrarPergunta('avancar');
    tituloPergunta.focus({ preventScroll: true });
  });

  botaoProxima.addEventListener('click', function () {
    const pergunta = perguntas[estado.indice];
    if (!estado.respostas[pergunta.id]) return; // não avança sem responder

    if (estado.indice < perguntas.length - 1) {
      estado.indice += 1;
      mostrarPergunta('avancar');
      tituloPergunta.focus({ preventScroll: true });
    } else {
      mostrarResultado();
    }
  });

  botaoVoltar.addEventListener('click', function () {
    if (estado.indice === 0) {
      mostrarTela(telaApresentacao);
      return;
    }
    estado.indice -= 1;
    mostrarPergunta('voltar');
    tituloPergunta.focus({ preventScroll: true });
  });

  botaoRefazer.addEventListener('click', function () {
    estado.indice = 0;
    estado.respostas = {};
    mostrarTela(telaQuestionario);
    mostrarPergunta('avancar');
    tituloPergunta.focus({ preventScroll: true });
  });

  document.getElementById('formulario-pergunta').addEventListener('submit', function (e) {
    e.preventDefault();
  });
}

if (typeof document !== 'undefined') {
  iniciarAlternanciaTema();
  iniciarInterface();
}

if (typeof module !== 'undefined') {
  module.exports = { perguntas: perguntas, projetos: projetos, calcularRecomendacoes: calcularRecomendacoes };
}
