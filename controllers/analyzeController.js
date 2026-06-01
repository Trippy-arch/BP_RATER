const historyService = require('../services/historyService');

exports.renderHome = (req, res) => {
  res.render('index', { title: 'FaceInsight' });
};

exports.renderDashboard = async (req, res) => {
  try {
    const history = await historyService.getHistory();
    const total = history.length;
    const average = total
      ? Math.round(history.reduce((sum, item) => sum + (item.results.overall || 0), 0) / total)
      : 0;

    res.render('dashboard', { title: 'Dashboard FaceInsight', history, total, average });
  } catch (error) {
    console.error('Erro ao carregar o dashboard:', error);
    res.status(500).send('Erro ao carregar o histórico.');
  }
};

exports.getHistory = async (req, res) => {
  try {
    const history = await historyService.getHistory();
    res.json({ success: true, history });
  } catch (error) {
    console.error('Erro ao obter histórico:', error);
    res.status(500).json({ success: false, error: 'Erro ao carregar o histórico.' });
  }
};

exports.analyzeImage = async (req, res) => {
  try {
    const { results, imageData } = req.body;

    if (!results || typeof results !== 'object') {
      return res.status(400).json({ success: false, error: 'Dados de análise inválidos.' });
    }

    const record = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      results,
      imageData: imageData || null
    };

    await historyService.saveRecord(record);
    res.json({ success: true, record });
  } catch (error) {
    console.error('Erro ao salvar análise:', error);
    res.status(500).json({ success: false, error: 'Ocorreu um erro ao processar a análise.' });
  }
};
