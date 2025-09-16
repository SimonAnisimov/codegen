import * as fs from 'fs';
import * as path from 'path';

export const splitGeneratedFiles = (outputDir: string, apiName: string) => {
  const sourceFile = path.resolve(__dirname, '../dist/serviceOptions.ts');
  const targetDir = path.resolve(outputDir, apiName);
  const typesFile = path.resolve(targetDir, 'types-from-swagger.ts');
  const serviceOptionsFile = path.resolve(targetDir, 'generatedServiceOptions.ts');

  try {
    // Создаем директорию для API если не существует
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    if (!fs.existsSync(sourceFile)) {
      console.warn(`⚠️ Исходный файл не найден: ${sourceFile}`);
      return;
    }

    // Читаем сгенерированный файл
    const content = fs.readFileSync(sourceFile, 'utf-8');

    // Разделяем содержимое на две части
    const { serviceOptionsContent, typesContent } = splitContent(content);

    // Записываем generatedServiceOptions.ts
    fs.writeFileSync(serviceOptionsFile, serviceOptionsContent);
    console.log(`✅ Файл generatedServiceOptions.ts создан в ${targetDir}`);

    // Записываем types-from-swagger.ts
    fs.writeFileSync(typesFile, typesContent);
    console.log(`✅ Файл types-from-swagger.ts создан в ${targetDir}`);

  } catch (error) {
    console.error(`❌ Ошибка при разделении файлов для ${apiName}:`, error);
  }
};

function splitContent(content: string) {
  // Найдем точку разделения между конфигурацией и типами/сервисами
  const lines = content.split('\n');
  
  // Ищем конец функции getConfigs - это последняя конфигурационная функция
  let splitIndex = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('export function getConfigs')) {
      // Найдем закрывающую скобку этой функции
      let braceCount = 0;
      let foundOpenBrace = false;
      for (let j = i; j < lines.length; j++) {
        const line = lines[j];
        for (const char of line) {
          if (char === '{') {
            braceCount++;
            foundOpenBrace = true;
          } else if (char === '}') {
            braceCount--;
            if (foundOpenBrace && braceCount === 0) {
              splitIndex = j + 1;
              break;
            }
          }
        }
        if (splitIndex !== -1) break;
      }
      break;
    }
  }

  if (splitIndex === -1) {
    // Если не нашли функцию getConfigs, используем простое разделение
    splitIndex = Math.floor(lines.length / 2);
  }

  // Разделяем содержимое
  const configLines = lines.slice(0, splitIndex).filter(line => 
    !line.includes('/** Generate by swagger-axios-codegen */') &&
    !line.includes('// @ts-nocheck') &&
    !line.includes('/* eslint-disable */') &&
    !line.includes('import axiosStatic')
  );

  const typeLines = lines.slice(splitIndex).filter(line => line.trim() !== '');

  // Создаем содержимое для generatedServiceOptions.ts
  const serviceOptionsContent = [
    '/** Generate by swagger-axios-codegen */',
    '// @ts-nocheck',
    '/* eslint-disable */',
    "import axiosStatic, { type AxiosInstance, type AxiosRequestConfig } from 'axios';",
    '',
    ...configLines
  ].join('\n');

  // Создаем содержимое для types-from-swagger.ts
  const typesContent = [
    '/** Generate by swagger-axios-codegen */',
    '// @ts-nocheck',
    '/* eslint-disable */',
    "import { axios, getConfigs, IRequestOptions, IRequestConfig } from './generatedServiceOptions';",
    '',
    ...typeLines
  ].join('\n');

  return { serviceOptionsContent, typesContent };
}
