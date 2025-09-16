# Sanatorium Web Codegen

Автоматически генерируемый npm пакет с типами и сервисными опциями для API.

## Установка

```bash
npm install sanatoium-web-codegen
```

## Использование

Пакет экспортирует типы и сервисные опции для трех модулей: `common`, `hms`, и `sanatorium`.

### Импорт типов и сервисных опций

```typescript
// Для common API
import { types, serviceOptions } from 'sanatoium-web-codegen/common';

// Для HMS API
import { types, serviceOptions } from 'sanatoium-web-codegen/hms';

// Для Sanatorium API
import { types, serviceOptions } from 'sanatoium-web-codegen/sanatorium';
```

### Пример использования

```typescript
import { types, serviceOptions } from 'sanatoium-web-codegen/common';

// Использование типов
const user: types.User = {
  id: 1,
  name: 'John Doe'
};

// Использование сервисных опций
const apiClient = new ApiClient(serviceOptions);
```

## Разработка

### Генерация типов

```bash
# Генерация всех API
npm run start

# Генерация отдельных API
npm run generate-api:common
npm run generate-api:hms
npm run generate-api:sanatorium
```

### Сборка пакета

```bash
# Установка версии из переменной среды PACKAGE_VERSION
npm run set-version

# Сборка пакета
npm run build-package

# Подготовка к публикации (установка версии + сборка)
npm run prepare-package

# Публикация пакета
npm run publish-package
```

### Переменные среды

- `STAND_TARGET` - URL стенда для получения Swagger документации
- `PACKAGE_VERSION` - версия пакета для публикации

## Структура пакета

```
dist/
├── common/
│   ├── index.js
│   ├── index.d.ts
│   ├── generatedServiceOptions.js
│   ├── generatedServiceOptions.d.ts
│   ├── types-from-swagger.js
│   └── types-from-swagger.d.ts
├── hms/
│   └── ... (аналогично common)
└── sanatorium/
    └── ... (аналогично common)
```

Каждый модуль экспортирует:
- `types` - все типы из Swagger документации
- `serviceOptions` - настройки для HTTP клиента
