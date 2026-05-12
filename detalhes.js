function getQueryParam(name) {
  var searchParams = new URLSearchParams(window.location.search);
  return searchParams.get(name);
}

function getDetailContent(item) {
  var details = {
    'Agenda': {
      title: 'Agenda',
      description: 'Veja o calendário do mês com todos os dias e feriados em destaque.',
      type: 'agenda'
    },
    'Avisos': {
      title: 'Avisos',
      description: 'Mensagens e comunicados importantes da escola.',
      type: 'default',
      items: [
        'Comunicados da direção',
        'Avisos sobre atividades especiais',
        'Informações sobre transporte'
      ]
    },
    'Mensagens': {
      title: 'Mensagens',
      description: 'Converse com professores e receba retornos rápidos.',
      type: 'default',
      items: [
        'Mensagens para pais',
        'Alertas de professores',
        'Informações de contato'
      ]
    },
    'Frequência': {
      title: 'Frequência',
      description: 'Acompanhe a frequência do aluno com o índice de presença em destaque.',
      type: 'frequency',
      attendance: 92
    },
    'Alimentação': {
      title: 'Alimentação',
      description: 'Detalhes do cardápio e orientações nutricionais.',
      type: 'default',
      items: [
        'Menu do dia',
        'Opções saudáveis',
        'Recomendações especiais'
      ]
    },
    'Financeiro': {
      title: 'Financeiro',
      description: 'Informações sobre pagamentos e cobranças.',
      type: 'default',
      items: [
        'Mensalidade',
        'Descontos aplicáveis',
        'Status de pagamento'
      ]
    },
    'Boletos': {
      title: 'Boletos',
      description: 'Acesse seus boletos e datas de vencimento.',
      type: 'default',
      items: [
        'Emitir boleto',
        'Ver vencimentos',
        'Histórico de pagamentos'
      ]
    },
    'Mais': {
      title: 'Mais',
      description: 'Outros recursos e configurações do app.',
      type: 'default',
      items: [
        'Perfil do aluno',
        'Ajuda e suporte',
        'Configurações gerais'
      ]
    }
  };
  return details[item] || {
    title: 'Detalhes indisponíveis',
    description: 'O item selecionado não possui detalhes.',
    type: 'default',
    items: ['Volte e selecione outro item.']
  };
}

var selectedItem = getQueryParam('item');
var detailData = getDetailContent(selectedItem);

var detailTitle = document.getElementById('detailTitle');
var detailSubtitle = document.getElementById('detailSubtitle');
var detailDescription = document.getElementById('detailDescription');
var detailCharacteristics = document.getElementById('detailCharacteristics');
var agendaCalendarContainer = document.getElementById('agendaCalendarContainer');
var agendaMonthLabel = document.getElementById('agendaMonthLabel');
var agendaCalendar = document.getElementById('agendaCalendar');
var frequencyCard = document.getElementById('frequencyCard');
var frequencyPercent = document.getElementById('frequencyPercent');
var frequencyText = document.getElementById('frequencyText');

function getHolidayMap(year, month) {
  var holidays = [
    { date: '2026-01-01', label: 'Confraternização Mundial' },
    { date: '2026-04-21', label: 'Tiradentes' },
    { date: '2026-05-01', label: 'Dia do Trabalho' },
    { date: '2026-06-12', label: 'Corpus Christi' },
    { date: '2026-09-07', label: 'Independência do Brasil' },
    { date: '2026-10-12', label: 'Nossa Senhora Aparecida' },
    { date: '2026-11-02', label: 'Finados' },
    { date: '2026-11-15', label: 'Proclamação da República' },
    { date: '2026-12-25', label: 'Natal' }
  ];
  return holidays.reduce(function(map, item) {
    var date = new Date(item.date);
    if (date.getFullYear() === year && date.getMonth() === month) {
      map[item.date] = item.label;
    }
    return map;
  }, {});
}

function formatTwoDigits(value) {
  return value.toString().padStart(2, '0');
}

function renderAgendaCalendar() {
  if (!agendaCalendar || !agendaMonthLabel) {
    return;
  }

  var today = new Date();
  var year = today.getFullYear();
  var month = today.getMonth();
  var months = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  var weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  var daysInMonth = new Date(year, month + 1, 0).getDate();
  var firstWeekday = new Date(year, month, 1).getDay();
  var holidayMap = getHolidayMap(year, month);

  agendaMonthLabel.textContent = months[month] + ' de ' + year;
  agendaCalendar.innerHTML = '';

  weekDays.forEach(function(day) {
    var header = document.createElement('div');
    header.className = 'agenda-day agenda-day-header';
    header.textContent = day;
    agendaCalendar.appendChild(header);
  });

  for (var i = 0; i < firstWeekday; i++) {
    var empty = document.createElement('div');
    empty.className = 'agenda-day empty';
    agendaCalendar.appendChild(empty);
  }

  for (var day = 1; day <= daysInMonth; day++) {
    var currentDate = new Date(year, month, day);
    var dateKey = currentDate.getFullYear() + '-' + formatTwoDigits(currentDate.getMonth() + 1) + '-' + formatTwoDigits(currentDate.getDate());
    var isToday = currentDate.toDateString() === today.toDateString();
    var holidayLabel = holidayMap[dateKey];

    var cell = document.createElement('div');
    cell.className = 'agenda-day';
    if (holidayLabel) {
      cell.classList.add('holiday');
    }
    if (isToday) {
      cell.classList.add('today');
    }

    var number = document.createElement('span');
    number.className = 'agenda-day-number';
    number.textContent = day;
    cell.appendChild(number);

    if (holidayLabel) {
      var note = document.createElement('span');
      note.className = 'agenda-day-note';
      note.textContent = holidayLabel;
      cell.appendChild(note);
    }

    agendaCalendar.appendChild(cell);
  }
}

function renderFrequencyDetails(attendance) {
  if (!frequencyCard || !frequencyPercent || !frequencyText) {
    return;
  }
  frequencyPercent.textContent = attendance + '%';
  frequencyText.textContent = 'Presença acumulada do aluno no mês atual.';
}

if (detailTitle) {
  detailTitle.textContent = detailData.title;
}

if (detailSubtitle) {
  detailSubtitle.textContent = selectedItem ? 'Você escolheu: ' + selectedItem : 'Nenhum item selecionado.';
}

if (detailDescription) {
  detailDescription.textContent = detailData.description;
}

if (detailCharacteristics) {
  detailCharacteristics.classList.add('hidden');
  detailCharacteristics.innerHTML = '';
}

if (agendaCalendarContainer) {
  agendaCalendarContainer.classList.add('hidden');
}

if (frequencyCard) {
  frequencyCard.classList.add('hidden');
}

if (detailData.type === 'agenda') {
  if (agendaCalendarContainer) {
    agendaCalendarContainer.classList.remove('hidden');
  }
  renderAgendaCalendar();
} else if (detailData.type === 'frequency') {
  if (frequencyCard) {
    frequencyCard.classList.remove('hidden');
  }
  renderFrequencyDetails(detailData.attendance);
} else if (detailCharacteristics) {
  detailCharacteristics.classList.remove('hidden');
  detailData.items.forEach(function(item) {
    var li = document.createElement('li');
    li.textContent = item;
    detailCharacteristics.appendChild(li);
  });
}

var backButton = document.getElementById('backButton');
if (backButton) {
  backButton.addEventListener('click', function() {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = 'index.html#dashboard';
    }
  });
}
