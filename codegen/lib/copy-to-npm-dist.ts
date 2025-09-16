import * as fs from 'fs';
import * as path from 'path';

const updateServiceOptionsImportPath = (fileOfTypes: string) => {
  const oldPath = './serviceOptions';
  const newPath = './generatedServiceOptions';

  return fileOfTypes.replace(`from '${oldPath}'`, `from '${newPath}'`);
};

export const copyToNpmDist = (apiName: string, distPath: string) => {
  const sourceServiceOptionsFile = path.join(distPath, 'serviceOptions.ts');
  const sourceTypesFile = path.join(distPath, 'index.ts');
  
  const targetDir = path.join('./dist', apiName);
  const targetServiceOptionsFile = path.join(targetDir, 'generatedServiceOptions.ts');
  const targetTypesFile = path.join(targetDir, 'types-from-swagger.ts');

  try {
    // Создаем директорию для API если не существует
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    // Копируем serviceOptions.ts как generatedServiceOptions.ts
    if (fs.existsSync(sourceServiceOptionsFile)) {
      const serviceOptionsContent = fs.readFileSync(sourceServiceOptionsFile, 'utf-8');
      fs.writeFileSync(targetServiceOptionsFile, serviceOptionsContent);
      console.log(`✅ Файл generatedServiceOptions.ts скопирован в ${targetDir}`);
    } else {
      console.warn(`⚠️ Исходный файл serviceOptions.ts не найден: ${sourceServiceOptionsFile}`);
    }

    // Копируем index.ts как types-from-swagger.ts с обновленным импортом
    if (fs.existsSync(sourceTypesFile)) {
      const typesContent = fs.readFileSync(sourceTypesFile, 'utf-8');
      const updatedContent = updateServiceOptionsImportPath(typesContent);
      fs.writeFileSync(targetTypesFile, updatedContent);
      console.log(`✅ Файл types-from-swagger.ts скопирован в ${targetDir}`);
    } else {
      console.warn(`⚠️ Исходный файл index.ts не найден: ${sourceTypesFile}`);
    }

  } catch (error) {
    console.error(`❌ Ошибка при копировании файлов для ${apiName}:`, error);
  }
};
