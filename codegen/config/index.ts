import { codegen } from 'swagger-axios-codegen';
import { CODGEN_DIST_PATH } from '../consts';

type CodegenParams = Parameters<typeof codegen>[0];

export const codegenParams: CodegenParams = {
  methodNameMode: 'operationId',
  sharedServiceOptions: true,
  strictNullChecks: true,
  outputDir: CODGEN_DIST_PATH,
  useCustomerRequestInstance: true,
  // Настройки для React Native
  modelMode: 'interface',
  useClassTransformer: false,
  generateValidationModel: false,
};
