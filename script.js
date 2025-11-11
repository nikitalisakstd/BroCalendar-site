document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const form = document.getElementById('waitlist-form');
  const emailInput = document.getElementById('email');
  const messageEl = document.getElementById('form-message');

  function showMessage(text, type = 'info') {
    if (!messageEl) return;
    messageEl.textContent = text;
    messageEl.style.color = type === 'success' ? '#66e2d5' : (type === 'error' ? '#ff7b7b' : '#b5c2d0');
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = (emailInput?.value || '').trim();
      if (!validateEmail(email)) {
        showMessage('Будь ласка, введи коректний email.', 'error');
        emailInput?.focus();
        return;
      }
      // Placeholder waitlist handling. Replace with your backend endpoint.
      // For now, open mail client or emulate success.
      try {
        showMessage('Дякуємо! Ми звʼяжемося, щойно відкриємо доступ.', 'success');
        form.reset();
      } catch {
        showMessage('Сталася помилка. Спробуй пізніше.', 'error');
      }
    });
  }
});


