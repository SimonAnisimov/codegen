import * as fs from 'fs';
import * as path from 'path';

const removeIndexFileFromDist = (distPath: string) => {
  const indexPath = path.join(distPath, 'index.ts');
  if (fs.existsSync(indexPath)) {
    fs.rmSync(indexPath);
  }
};

const removeTypesFileFromTarget = (targetPath: string) => {
  const typesPath = path.join(targetPath, 'types-from-swagger.ts');
  if (fs.existsSync(typesPath)) {
    fs.rmSync(typesPath);
  }
};

const updateServiceOptionsImportPath = (fileOfTypes: string) => {
  const oldPath = './serviceOptions';
  const newPath = './generatedServiceOptions';

  return fileOfTypes.replace(`from '${oldPath}'`, `from '${newPath}'`);
};

export const moveFileOfTypes = (outputDir: string, apiName: string, distPath: string) => {
  const sourceFile = path.join(distPath, 'index.ts');
  const targetDir = path.join(outputDir, apiName);
  const targetFile = path.join(targetDir, 'types-from-swagger.ts');

  try {
    // Создаем директорию для API если не существует
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    if (!fs.existsSync(sourceFile)) {
      console.warn(`⚠️ Исходный файл index.ts не найден: ${sourceFile}`);
      return;
    }

    // Читаем содержимое файла index.ts
    const fileOfTypes = fs.readFileSync(sourceFile, 'utf-8');

    // Удаляем старые файлы
    removeIndexFileFromDist(distPath);
    removeTypesFileFromTarget(targetDir);

    // Обновляем импорт и записываем types-from-swagger.ts
    const updatedContent = updateServiceOptionsImportPath(fileOfTypes);
    fs.writeFileSync(targetFile, updatedContent);
    console.log(`✅ Файл types-from-swagger.ts создан в ${targetDir}`);

  } catch (error) {
    console.error(`❌ Ошибка при перемещении types для ${apiName}:`, error);
  }
};
