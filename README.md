# FlowSpace — SaaS Landing Page

![HTML5](https://shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![BEM](https://shields.io/badge/BEM-000000?style=for-the-badge&logo=bem&logoColor=white)
![License](https://shields.io/badge/License-MIT-green?style=for-the-badge)

Современный адаптивный лендинг для облачной платформы онлайн-записи и автоматизации малого бизнеса (**FlowSpace**). Проект разработан без использования сторонних фреймворков и сборщиков с упором на чистую архитектуру, семантику, доступность (A11y) и высокую скорость загрузки.

🔗 **[Посмотреть Live Demo](https://tut-e.github.io/flowspace-landing/)**

---

## ✨ Ключевые особенности

- **Адаптивность (Mobile-First):** корректное отображение на любых экранах — от смартфонов (320px) до широких мониторов.
- **Дизайн-система на CSS Variables:** единые токены цветов, теней, отступов и резиновая типографика на базе `clamp()`.
- **Модульный JavaScript:** разделение логики на независимые ES-модули (мобильное меню, переключение тарифов, слайдер, валидация форм).
- **Производительность:** отсутствие тяжелых библиотек, оптимизированная графика, нативный `Intersection Observer` для анимаций.

---

## 📁 Структура проекта

```text
flowspace-landing/
├── index.html              # Семантическая разметка страницы
├── README.md               # Документация проекта
├── .gitignore              # Исключение системных файлов
├── assets/
│   ├── images/             # Графика и иллюстрации
│   └── icons/              # SVG-иконки
├── css/
│   ├── reset.css           # Сброс стандартных стилей браузера
│   ├── variables.css       # Дизайн-токены (цвета, шрифты, сетка)
│   └── main.css            # Базовые компоненты и утилиты
└── js/
    ├── main.js             # Точка входа
    └── modules/            # Модули интерактивности
```

---

## 🚀 Дорожная карта разработки (Roadmap)

- [x] Инициализация репозитория, настройка дизайн-токенов и базовой сетки
- [ ] **Header & Hero:** адаптивная навигация с бургер-меню и первый экран
- [ ] **Features:** сетка преимуществ продукта на CSS Grid
- [ ] **Pricing:** карточки тарифов с интерактивным переключателем «Месяц / Год»
- [ ] **Testimonials:** слайдер отзывов клиентов на CSS Scroll Snap + JS
- [ ] **Contact & Footer:** форма обратной связи с клиентской валидацией
- [ ] Финальный аудит производительности и доступности в Google Lighthouse

---

## 🛠 Локальный запуск

1. Клонируйте репозиторий:
   ```bash
   git clone https://github.com
   ```
2. Откройте файл `index.html` в браузере или запустите через расширение **Live Server** в VS Code.
