import { DEFAULT_OUTPUT_DIR, CODGEN_DIST_PATH } from './consts';
import * as lib from './lib';

const generateTypesFromSwagger = async (
  remoteUrl: string,
  outputDir: string = DEFAULT_OUTPUT_DIR,
  apiName: string = 'api',
  include?: string[]
) => {
  console.log(`🚀 Начинаем генерацию API из ${remoteUrl}`);
  
  const generatedIsSuccessfully = await lib.generateAndSaveTypesToDist(remoteUrl, include);

  if (!generatedIsSuccessfully) {
    console.error('❌ Генерация не удалась');
    return;
  }

  // Копируем в npm dist структуру ПЕРЕД удалением временной папки
  lib.copyToNpmDist(apiName, CODGEN_DIST_PATH);
  
  // Копируем в обычную структуру src
  lib.moveServiceOptionsFile(outputDir, apiName, CODGEN_DIST_PATH);
  lib.moveFileOfTypes(outputDir, apiName, CODGEN_DIST_PATH);
  
  lib.removeDistDirectory();
  
  console.log('✅ Генерация API завершена успешно!');
};

// Запуск генерации с параметрами командной строки
// Аргументы: remoteUrl, outputDir, fileName, ...include
generateTypesFromSwagger(
  process.argv[2], 
  process.argv[3], 
  process.argv[4],
  process.argv.slice(5)
);
