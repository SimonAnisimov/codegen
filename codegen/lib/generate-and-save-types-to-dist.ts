import * as swaggerAxiosCodegen from 'swagger-axios-codegen';
import { codegenParams } from '../config';

export const generateAndSaveTypesToDist = async (remoteUrl: string, include?: string[]) => {
  try {
    await swaggerAxiosCodegen.codegen({
      ...codegenParams,
      remoteUrl,
      include,
    });

    return true;
  } catch (e) {
    console.error(`Не удалось сгенерировать типы. ${e}`);
    return false;
  }
};
