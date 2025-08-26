# Production-Ready Next.js Application

Современное веб-приложение, построенное с использованием Next.js 14 и лучших практик разработки.

## 🚀 Технологический стек

- **Framework:** Next.js 14 с App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Animations:** Framer Motion  
- **Icons:** Lucide React
- **Forms:** React Hook Form + Zod
- **i18n:** next-intl (RU/EN)
- **Content:** MDX
- **Code Quality:** ESLint + Prettier

## 🎨 Дизайн система

### Цвета
- **Background:** White
- **Text:** Slate-900
- **Navy:** #0B1220 (основной бренд)
- **Gold:** #CBA135 (акцент)

### Типографика
- **Font:** Inter
- **Display:** 48-64px
- **Headlines:** 28-40px  
- **Body:** 16-18px
- **Line Height:** Просторный (1.5-1.6)

### Отступы
- **Система:** 24/32/48px
- **Радиусы:** xl (16px), 2xl (24px)
- **Тени:** Мягкие для карточек

## 📦 Установка

```bash
# Клонирование
git clone <repository-url>
cd production-nextjs-app

# Установка зависимостей
npm install

# Запуск development сервера
npm run dev
```

## 🛠 Команды

```bash
npm run dev          # Development сервер
npm run build        # Production сборка
npm run start        # Production сервер
npm run lint         # Проверка ESLint
npm run lint:fix     # Исправление ESLint
npm run format       # Форматирование Prettier
npm run type-check   # Проверка TypeScript
```

## 📁 Структура проекта

```
├── app/
│   ├── [locale]/           # Локализованные страницы
│   ├── globals.css         # Глобальные стили
│   └── layout.tsx          # Корневой лэйаут
├── components/
│   ├── ui/                 # shadcn/ui компоненты
│   ├── layout/             # Лэйаут компоненты
│   └── mdx-components.tsx  # MDX компоненты
├── content/
│   ├── ru/                 # Русский контент
│   └── en/                 # Английский контент
├── lib/
│   ├── i18n.ts            # Конфигурация i18n
│   └── utils.ts           # Утилиты
├── public/                # Статические файлы
└── styles/
    └── globals.css        # Дизайн токены
```

## 🌐 Интернационализация

Поддержка русского (по умолчанию) и английского языков:
- `/ru/*` - русские страницы
- `/en/*` - английские страницы

## 🚀 Деплой

Проект готов для деплоя на Vercel:

```bash
# Подключение к Vercel
vercel

# Деплой
vercel --prod
```

## 📝 Лицензия

MIT License - свободное использование для любых проектов.