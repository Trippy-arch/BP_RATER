const fs = require('fs-extra');
const path = require('path');

const historyPath = path.join(__dirname, '..', 'data', 'history.json');

exports.readHistory = async () => {
  try {
    const exists = await fs.pathExists(historyPath);
    if (!exists) {
      await fs.writeJson(historyPath, []);
      return [];
    }
    return await fs.readJson(historyPath);
  } catch (error) {
    console.error('Falha ao ler histórico:', error);
    return [];
  }
};

exports.writeHistory = async (history) => {
  return fs.writeJson(historyPath, history, { spaces: 2 });
};
