const analysisModel = require('../models/analysisModel');

exports.getHistory = async () => {
  return analysisModel.readHistory();
};

exports.saveRecord = async (record) => {
  const history = await analysisModel.readHistory();
  history.unshift(record);
  return analysisModel.writeHistory(history);
};
