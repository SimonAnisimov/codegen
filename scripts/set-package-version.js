const fs = require('fs');
const path = require('path');

// Получаем версию из переменной среды
const packageVersion = process.env.PACKAGE_VERSION;

if (!packageVersion) {
  console.error('❌ Переменная среды PACKAGE_VERSION не установлена');
  process.exit(1);
}

// Читаем package.json
const packageJsonPath = path.join(__dirname, '..', 'package.json');
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

// Обновляем версию
packageJson.version = packageVersion;

// Записываем обратно
fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2) + '\n');

console.log(`✅ Версия пакета установлена: ${packageVersion}`);
