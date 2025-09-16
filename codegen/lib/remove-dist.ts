import * as fs from 'fs';
import * as path from 'path';

export const removeDistDirectory = () => {
  const distPath = path.resolve(__dirname, '../dist');
  
  try {
    if (fs.existsSync(distPath)) {
      fs.rmSync(distPath, { recursive: true, force: true });
      console.log('✅ Временная папка dist удалена');
    }
  } catch (error) {
    console.error('❌ Ошибка при удалении папки dist:', error);
  }
};
