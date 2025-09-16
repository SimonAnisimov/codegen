# Публикация npm пакета sanatoium-web-codegen

## Варианты публикации

### 1. GitLab Package Registry (рекомендуется)

#### Автоматическая публикация через GitLab CI/CD:

1. **Коммит в main/develop** - создает версию `0.0.${CI_PIPELINE_ID}`
2. **Создание тега** - использует версию из тега (например, `v1.2.3`)

```bash
# Создание тега для релиза
git tag v1.0.0
git push origin v1.0.0
```

#### Ручная публикация в GitLab Package Registry:

```bash
# Настройка registry
echo "@your-company:registry=https://gitlab.example.com/api/v4/projects/PROJECT_ID/packages/npm/" >> .npmrc
echo "//gitlab.example.com/api/v4/projects/PROJECT_ID/packages/npm/:_authToken=YOUR_TOKEN" >> .npmrc

# Сборка и публикация
npm run prepare-package
npm publish
```

#### Установка из GitLab Package Registry:

```bash
# Настройка для установки
npm config set @your-company:registry https://gitlab.example.com/api/v4/projects/PROJECT_ID/packages/npm/

# Установка пакета
npm install @your-company/sanatoium-web-codegen
```

### 2. Публичный npm registry

#### Настройка:

```bash
# Авторизация (нужен аккаунт на npmjs.com)
npm adduser

# Или через токен
echo "//registry.npmjs.org/:_authToken=YOUR_NPM_TOKEN" >> .npmrc
```

#### Публикация:

```bash
# Сборка и публикация
npm run prepare-package
npm publish --access public
```

#### Установка:

```bash
npm install @your-company/sanatoium-web-codegen
```

### 3. Приватный корпоративный registry

```bash
# Настройка приватного registry
npm config set registry https://your-private-registry.com
npm config set @your-company:registry https://your-private-registry.com

# Авторизация
npm adduser --registry https://your-private-registry.com

# Публикация
npm run prepare-package
npm publish --registry https://your-private-registry.com
```

## Переменные среды для CI/CD

### GitLab CI/CD переменные:
- `CI_COMMIT_TAG` - версия из git тега
- `CI_PIPELINE_ID` - ID пайплайна для автоматической версии
- `CI_JOB_TOKEN` - токен для доступа к GitLab Package Registry
- `CI_PROJECT_ID` - ID проекта в GitLab
- `CI_PROJECT_ROOT_NAMESPACE` - namespace проекта

### Дополнительные переменные:
- `NPM_TOKEN` - токен для публичного npm registry
- `PACKAGE_VERSION` - принудительная установка версии
- `STAND_TARGET` - URL стенда для генерации API

## Использование опубликованного пакета

```typescript
// Установка
npm install @your-company/sanatoium-web-codegen

// Использование
import { types, serviceOptions } from '@your-company/sanatoium-web-codegen/common';
import { types, serviceOptions } from '@your-company/sanatoium-web-codegen/hms';
import { types, serviceOptions } from '@your-company/sanatoium-web-codegen/sanatorium';

// Пример
const user: types.User = {
  id: 1,
  name: 'John Doe'
};

const apiClient = new ApiClient(serviceOptions);
```

## Команды для разработки

```bash
# Генерация API типов
npm run start

# Установка версии
export PACKAGE_VERSION="1.2.3"
npm run set-version

# Сборка пакета
npm run build-package

# Подготовка к публикации
npm run prepare-package

# Публикация
npm run publish-package

# Создание архива без публикации
npm pack
