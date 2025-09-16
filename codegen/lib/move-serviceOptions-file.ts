import * as fs from 'fs';
import * as path from 'path';

const removeServiceOptionsFromDist = (distPath: string) => {
  const serviceOptionsPath = path.join(distPath, 'serviceOptions.ts');
  if (fs.existsSync(serviceOptionsPath)) {
    fs.rmSync(serviceOptionsPath);
  }
};

const removeServiceOptionsFromTarget = (targetPath: string) => {
  const generatedServiceOptionsPath = path.join(targetPath, 'generatedServiceOptions.ts');
  if (fs.existsSync(generatedServiceOptionsPath)) {
    fs.rmSync(generatedServiceOptionsPath);
  }
};

export const moveServiceOptionsFile = (outputDir: string, apiName: string, distPath: string) => {
  const sourceFile = path.join(distPath, 'serviceOptions.ts');
  const targetDir = path.join(outputDir, apiName);
  const targetFile = path.join(targetDir, 'generatedServiceOptions.ts');

  try {
    // Создаем директорию для API если не существует
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    if (!fs.existsSync(sourceFile)) {
      console.warn(`⚠️ Исходный файл serviceOptions.ts не найден: ${sourceFile}`);
      return;
    }

    // Читаем содержимое файла serviceOptions.ts
    const serviceOptionsContent = fs.readFileSync(sourceFile, 'utf-8');

    // Удаляем старые файлы
    removeServiceOptionsFromDist(distPath);
    removeServiceOptionsFromTarget(targetDir);

    // Записываем generatedServiceOptions.ts
    fs.writeFileSync(targetFile, serviceOptionsContent);
    console.log(`✅ Файл generatedServiceOptions.ts создан в ${targetDir}`);

  } catch (error) {
    console.error(`❌ Ошибка при перемещении serviceOptions для ${apiName}:`, error);
  }
};
