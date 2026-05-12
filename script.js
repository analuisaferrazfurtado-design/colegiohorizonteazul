var loginForm = document.getElementById('loginForm');
var loginScreen = document.getElementById('loginScreen');
var dashboardScreen = document.getElementById('dashboardScreen');
var welcomeName = document.getElementById('welcomeName');
var profilePhoto = document.getElementById('profilePhoto');
var profileClassText = document.getElementById('profileClass');
var dateToday = document.getElementById('dateToday');
var viewProfileBtn = document.getElementById('viewProfileBtn');
var profileCard = document.getElementById('profileCard');
var profileName = document.getElementById('profileName');
var profileEmail = document.getElementById('profileEmail');
var profileClassValue = document.getElementById('profileClassValue');
var bubbleActionMessage = document.getElementById('bubbleActionMessage');
var bubbleCards = document.querySelectorAll('.bubble-card');

function getInitials(name) {
  var words = name.trim().split(' ').filter(function(word) {
    return word.length > 0;
  });
  if (words.length === 0) {
    return 'AL';
  }
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return (words[0][0] + words[1][0]).toUpperCase();
}

var dateInterval = null;

function formatDateLabel() {
  var date = new Date();
  var weekdays = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
  var months = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  var weekday = weekdays[date.getDay()];
  var day = date.getDate();
  var month = months[date.getMonth()];
  var hours = String(date.getHours()).padStart(2, '0');
  var minutes = String(date.getMinutes()).padStart(2, '0');
  return weekday + ', ' + day + ' de ' + month + ' • ' + hours + ':' + minutes;
}

function startDateTimeUpdate() {
  if (!dateToday || dateInterval !== null) {
    return;
  }
  dateToday.textContent = formatDateLabel();
  dateInterval = setInterval(function() {
    dateToday.textContent = formatDateLabel();
  }, 1000);
}

function showDashboard(name, email, turma) {
  loginScreen.classList.add('hidden');
  dashboardScreen.classList.remove('hidden');
  welcomeName.textContent = name;
  profilePhoto.textContent = getInitials(name);
  profileClassText.textContent = 'Turma: ' + turma;
  profileName.textContent = name;
  profileEmail.textContent = email;
  profileClassValue.textContent = turma;
  saveUserSession(name, email, turma);
  startDateTimeUpdate();
}

function saveUserSession(name, email, turma) {
  localStorage.setItem('savedUserName', name);
  localStorage.setItem('savedUserEmail', email);
  localStorage.setItem('savedUserClass', turma);
}

function getSavedUser() {
  return {
    name: localStorage.getItem('savedUserName'),
    email: localStorage.getItem('savedUserEmail'),
    turma: localStorage.getItem('savedUserClass')
  };
}

function tryRestoreDashboard() {
  var saved = getSavedUser();
  if (window.location.hash === '#dashboard' && saved.name) {
    showDashboard(saved.name, saved.email, saved.turma);
  }
}

function navigateToBubbleDestination(action) {
  var routes = {
    'Agenda': 'detalhes.html?item=Agenda',
    'Avisos': 'detalhes.html?item=Avisos',
    'Mensagens': 'detalhes.html?item=Mensagens',
    'Frequência': 'detalhes.html?item=Frequência',
    'Alimentação': 'detalhes.html?item=Alimentação',
    'Financeiro': 'detalhes.html?item=Financeiro',
    'Boletos': 'detalhes.html?item=Boletos',
    'Mais': 'detalhes.html?item=Mais'
  };
  window.location.href = routes[action] || 'detalhes.html';
}

function toggleProfileCard() {
  profileCard.classList.toggle('hidden');
}

bubbleCards.forEach(function(card) {
  card.addEventListener('click', function() {
    var action = card.dataset.action || card.querySelector('span').textContent;
    navigateToBubbleDestination(action);
  });
});

if (viewProfileBtn) {
  viewProfileBtn.addEventListener('click', function() {
    toggleProfileCard();
  });
}

loginForm.addEventListener('submit', function(event) {
  event.preventDefault();
  var name = document.getElementById('userName').value.trim();
  var email = document.getElementById('userEmail').value.trim();
  var turma = document.getElementById('userClass').value;
  if (!name || !email || !turma) {
    return;
  }
  showDashboard(name, email, turma);
});

tryRestoreDashboard();