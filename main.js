// Форма заявки. Чтобы она заработала, укажите адрес обработчика в ENDPOINT
// (например, ссылку на ваш сервер, Formspree, Make или Telegram-бота).
const ENDPOINT = '';

const form = document.getElementById('lead-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));

  if (!ENDPOINT) {
    status.textContent = 'Форма пока не подключена: укажите ENDPOINT в js/main.js.';
    console.log('Заявка:', data);
    return;
  }

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Ошибка отправки');
    status.textContent = 'Спасибо! Мы скоро свяжемся с вами.';
    form.reset();
  } catch (error) {
    status.textContent = 'Не удалось отправить заявку. Позвоните нам по телефону.';
  }
});