// Открытие модального окна
function openModal() {
  document.getElementById('modal').style.display = 'block';
}

// Закрытие модального окна
function closeModal() {
  document.getElementById('modal').style.display = 'none';
}

// Отправка формы
document.querySelector('.modal form').addEventListener('submit', function(event) {
  event.preventDefault();
  alert('Спасибо за обращение! Мы свяжемся с вами в ближайшее время.');
  closeModal();
});

// Анимация для модального окна
document.getElementById('modal').addEventListener('transitionend', function() {
  if (document.getElementById('modal').style.display === 'block') {
    document.getElementById('modal').style.opacity = 1;
  } else {
    document.getElementById('modal').style.opacity = 0;
  }
});

// Анимация для страницы услуг
document.querySelectorAll('.service-card').forEach(function(card) {
  card.style.opacity = 0;
  card.style.transform = 'translateY(50px)';
  setTimeout(function() {
    card.style.opacity = 1;
    card.style.transform = 'translateY(0)';
  }, 500);
});

// Анимация для страницы контактов
document.querySelector('.contact-details').style.opacity = 0;
document.querySelector('.contact-details').style.transform = 'translateX(-50px)';
document.querySelector('.map').style.opacity = 0;
document.querySelector('.map').style.transform = 'translateX(50px)';
setTimeout(function() {
  document.querySelector('.contact-details').style.opacity = 1;
  document.querySelector('.contact-details').style.transform = 'translateX(0)';
  document.querySelector('.map').style.opacity = 1;
  document.querySelector('.map').style.transform = 'translateX(0)';
}, 500);