export function initContactForm() {
  const form = document.getElementById("contact-form");
  const planSelect = document.getElementById("user-plan");
  const planButtons = document.querySelectorAll("[data-plan]");
  const submitBtn = document.getElementById("submit-btn");
  const successBox = document.getElementById("form-success");

  // 1. Автовыбор тарифа при клике на карточку в секции Pricing
  planButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedPlan = btn.dataset.plan;
      if (planSelect && selectedPlan) {
        planSelect.value = selectedPlan;
      }
    });
  });

  if (!form) return;

  const setError = (input, message) => {
    const group = input.closest(".form-group");
    const errorEl = group?.querySelector(".form-error");
    input.classList.toggle("is-invalid", Boolean(message));
    if (errorEl) errorEl.textContent = message;
  };

  const validateField = (input) => {
    const value = input.value.trim();

    if (input.name === "name") {
      if (!value) {
        setError(input, "Пожалуйста, укажите ваше имя");
        return false;
      }
      if (value.length < 2) {
        setError(input, "Имя должно содержать минимум 2 символа");
        return false;
      }
    }

    if (input.name === "contact") {
      if (!value) {
        setError(input, "Укажите телефон, email или ник в Telegram");
        return false;
      }
      if (value.length < 5) {
        setError(input, "Слишком короткие контактные данные");
        return false;
      }
    }

    if (input.type === "checkbox" && input.required && !input.checked) {
      setError(input, "Необходимо согласие на обработку данных");
      return false;
    }

    setError(input, "");
    return true;
  };

  // Проверка при вводе
  const requiredFields = form.querySelectorAll("[required]");
  requiredFields.forEach((field) => {
    field.addEventListener("input", () => validateField(field));
    field.addEventListener("change", () => validateField(field));
  });

  // Отправка формы
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isFormValid = true;
    requiredFields.forEach((field) => {
      if (!validateField(field)) {
        isFormValid = false;
      }
    });

    if (!isFormValid) return;

    // Имитация отправки запроса на сервер
    const originalBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Отправляем заявку...";

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
      form.reset();
      successBox.hidden = false;

      // Скрываем плашку успеха через 6 секунд
      setTimeout(() => {
        successBox.hidden = true;
      }, 6000);
    }, 800);
  });
}
