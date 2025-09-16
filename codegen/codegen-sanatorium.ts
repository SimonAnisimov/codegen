import { exec } from 'child_process';
import { resolve } from 'node:path';
import { config } from 'dotenv';

config();

// Получение пути к Swagger файлу из .env
const swaggerUrl = `${process.env.STAND_TARGET}/swagger/sanatorium-api/swagger.json`;
// Локальный путь куда добавляем типы
const outputDir = './src';
const apiName = 'sanatorium';
// Путь к скрипту codegen
const codegenScript = resolve(__dirname, './index.ts');

// Команда для выполнения
const command = `npx ts-node --project tsconfig.node.json ${codegenScript} ${swaggerUrl} ${outputDir} ${apiName}`;

console.log('🚀 Генерация Sanatorium API...');
console.log(`📡 Swagger URL: ${swaggerUrl}`);

// Выполняем команду
exec(command, { cwd: resolve(__dirname, '..') }, (error, stdout, stderr) => {
    if (error) {
        console.error(`❌ Ошибка генерации Sanatorium API: ${error.message}`);
        return;
    }
    if (stderr) {
        console.error(`⚠️ Предупреждения Sanatorium API: ${stderr}`);
    }
    console.log(`✅ Sanatorium API: ${stdout}`);
});
