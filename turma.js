var turmas = {
  maternal: {
    frequencia: [
      { data: '01/05', status: 'Presente' },
      { data: '02/05', status: 'Presente' },
      { data: '03/05', status: 'Falta' },
      { data: '04/05', status: 'Presente' },
      { data: '05/05', status: 'Presente' },
      { data: '08/05', status: 'Presente' },
      { data: '09/05', status: 'Falta' },
      { data: '10/05', status: 'Presente' },
      { data: '11/05', status: 'Presente' },
      { data: '12/05', status: 'Presente' },
      { data: '15/05', status: 'Presente' },
      { data: '16/05', status: 'Presente' },
      { data: '17/05', status: 'Falta' },
      { data: '18/05', status: 'Presente' },
      { data: '19/05', status: 'Presente' },
      { data: '22/05', status: 'Presente' },
      { data: '23/05', status: 'Presente' },
      { data: '24/05', status: 'Presente' },
      { data: '25/05', status: 'Presente' },
      { data: '26/05', status: 'Presente' },
      { data: '29/05', status: 'Presente' },
      { data: '30/05', status: 'Presente' },
      { data: '31/05', status: 'Presente' }
    ],
    notas: [
      { bimestre: '1º Bimestre', nota: '8.5' },
      { bimestre: '2º Bimestre', nota: '9.0' },
      { bimestre: '3º Bimestre', nota: '9.2' },
      { bimestre: '4º Bimestre', nota: '9.4' }
    ],
    atividades: [
      { titulo: 'Artes com pintura', descricao: 'Atividade de pintura livre para desenvolver coordenação motora e criatividade.' },
      { titulo: 'Contação de história', descricao: 'Roda de leitura com histórias curtas e interação entre as crianças.' },
      { titulo: 'Música e movimento', descricao: 'Cantigas e brincadeiras de expressão corporal para trabalhar ritmo e socialização.' }
    ]
  },
  jardim1: {
    frequencia: [
      { data: '01/05', status: 'Presente' },
      { data: '02/05', status: 'Presente' },
      { data: '03/05', status: 'Presente' },
      { data: '04/05', status: 'Falta' },
      { data: '05/05', status: 'Presente' },
      { data: '08/05', status: 'Presente' },
      { data: '09/05', status: 'Presente' },
      { data: '10/05', status: 'Presente' },
      { data: '11/05', status: 'Falta' },
      { data: '12/05', status: 'Presente' },
      { data: '15/05', status: 'Presente' },
      { data: '16/05', status: 'Presente' },
      { data: '17/05', status: 'Presente' },
      { data: '18/05', status: 'Presente' },
      { data: '19/05', status: 'Presente' },
      { data: '22/05', status: 'Presente' },
      { data: '23/05', status: 'Falta' },
      { data: '24/05', status: 'Presente' },
      { data: '25/05', status: 'Presente' },
      { data: '26/05', status: 'Presente' },
      { data: '29/05', status: 'Presente' },
      { data: '30/05', status: 'Presente' },
      { data: '31/05', status: 'Presente' }
    ],
    notas: [
      { bimestre: '1º Bimestre', nota: '7.8' },
      { bimestre: '2º Bimestre', nota: '8.4' },
      { bimestre: '3º Bimestre', nota: '8.7' },
      { bimestre: '4º Bimestre', nota: '8.9' }
    ],
    atividades: [
      { titulo: 'Jogo de letras', descricao: 'Atividade de reconhecimento de letras com cartões coloridos.' },
      { titulo: 'Ciências da natureza', descricao: 'Observação de plantas e explicação sobre o ciclo da água.' },
      { titulo: 'Brincadeira com números', descricao: 'Contagem de objetos e associação com quantidades de forma lúdica.' }
    ]
  },
  jardim2: {
    frequencia: [
      { data: '01/05', status: 'Presente' },
      { data: '02/05', status: 'Presente' },
      { data: '03/05', status: 'Falta' },
      { data: '04/05', status: 'Presente' },
      { data: '05/05', status: 'Presente' },
      { data: '08/05', status: 'Presente' },
      { data: '09/05', status: 'Presente' },
      { data: '10/05', status: 'Presente' },
      { data: '11/05', status: 'Presente' },
      { data: '12/05', status: 'Falta' },
      { data: '15/05', status: 'Presente' },
      { data: '16/05', status: 'Presente' },
      { data: '17/05', status: 'Presente' },
      { data: '18/05', status: 'Presente' },
      { data: '19/05', status: 'Presente' },
      { data: '22/05', status: 'Presente' },
      { data: '23/05', status: 'Presente' },
      { data: '24/05', status: 'Presente' },
      { data: '25/05', status: 'Presente' },
      { data: '26/05', status: 'Presente' },
      { data: '29/05', status: 'Falta' },
      { data: '30/05', status: 'Presente' },
      { data: '31/05', status: 'Presente' }
    ],
    notas: [
      { bimestre: '1º Bimestre', nota: '8.2' },
      { bimestre: '2º Bimestre', nota: '8.6' },
      { bimestre: '3º Bimestre', nota: '8.8' },
      { bimestre: '4º Bimestre', nota: '9.0' }
    ],
    atividades: [
      { titulo: 'Projeto de natureza', descricao: 'Exploração no jardim e desenho das plantas e insetos observados.' },
      { titulo: 'Teatro de fantoches', descricao: 'Pequena apresentação para estimular linguagem e criatividade.' },
      { titulo: 'Matemática divertida', descricao: 'Jogos com formas geométricas e contagem de objetos.' }
    ]
  }
};

function formatFrequenciaTabela(frequencia) {
  var rows = frequencia.map(function(item) {
    var statusClass = item.status === 'Presente' ? 'status-presente' : 'status-falta';
    return '<tr><td>' + item.data + '</td><td class="' + statusClass + '">' + item.status + '</td></tr>';
  });
  return '<h3>Frequência do mês</h3>' +
    '<p>Veja todas as datas do mês e se o aluno compareceu ou faltou.</p>' +
    '<table>' +
    '<thead><tr><th>Data</th><th>Status</th></tr></thead>' +
    '<tbody>' + rows.join('') + '</tbody>' +
    '</table>';
}

function formatNotasTabela(notas) {
  var rows = notas.map(function(item) {
    return '<tr><td>' + item.bimestre + '</td><td>' + item.nota + '</td></tr>';
  });
  return '<h3>Notas por bimestre</h3>' +
    '<p>Confira as notas do 1º ao 4º bimestre.</p>' +
    '<table>' +
    '<thead><tr><th>Bimestre</th><th>Nota</th></tr></thead>' +
    '<tbody>' + rows.join('') + '</tbody>' +
    '</table>';
}

function formatAtividadesLista(atividades) {
  var items = atividades.map(function(item) {
    return '<div><strong>' + item.titulo + '</strong><p>' + item.descricao + '</p></div>';
  });
  return '<h3>Atividades</h3>' +
    '<p>Veja o que foi planejado para a turma.</p>' +
    '<div>' + items.join('') + '</div>';
}

function mostrarConteudo(turma, aba) {
  var painel = document.getElementById('tab-panel');
  var dados = turmas[turma];
  if (!dados) {
    painel.innerHTML = '<p>Turma não encontrada.</p>';
    return;
  }

  if (aba === 'frequencia') {
    painel.innerHTML = formatFrequenciaTabela(dados.frequencia);
  } else if (aba === 'notas') {
    painel.innerHTML = formatNotasTabela(dados.notas);
  } else if (aba === 'atividades') {
    painel.innerHTML = formatAtividadesLista(dados.atividades);
  }
}

function ativarAba(button) {
  document.querySelectorAll('.tab-btn').forEach(function(el) {
    el.classList.remove('active');
  });
  button.classList.add('active');
}

document.addEventListener('DOMContentLoaded', function() {
  var turma = document.body.dataset.turma;
  var botoes = document.querySelectorAll('.tab-btn');

  botoes.forEach(function(botao) {
    botao.addEventListener('click', function() {
      ativarAba(botao);
      mostrarConteudo(turma, botao.dataset.tab);
    });
  });

  if (botoes.length) {
    mostrarConteudo(turma, botoes[0].dataset.tab);
  }
});