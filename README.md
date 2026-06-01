# FaceInsight 🎭

**Análise Facial Inteligente com Node.js, Express e FaceAPI.js**

[![Status](https://img.shields.io/badge/Status-✅%20Completo-brightgreen)]()
[![Node.js](https://img.shields.io/badge/Node.js-v14+-brightgreen)]()
[![Express](https://img.shields.io/badge/Express-4.18.4-blue)]()

FaceInsight é uma aplicação web moderna que analisa características faciais em tempo real usando câmara, detecção de rosto e machine learning no navegador.

## 🎯 Funcionalidades

- ✅ Captura da face pela webcam em tempo real
- ✅ Análise facial com detecção automática de rosto e landmarks (68 pontos)
- ✅ Cálculo de 3 métricas: **Simetria**, **Proporção**, **Harmonia**
- ✅ Score geral (0-100%)
- ✅ Visualização com landmarks desenhados na imagem
- ✅ Resultados em barras de progresso e cartões visuais
- ✅ Histórico completo guardado em JSON local
- ✅ Dashboard com estatísticas (média, total, última análise)
- ✅ Tema escuro responsivo com transições suaves
- ✅ Tratamento robusto de erros com mensagens claras
- ✅ Teste isolado de câmara para diagnóstico

## 🚀 Começar Rápido (2 minutos)

### 1. Instalar
```bash
cd /workspaces/BP_RATER
npm install
```

### 2. Iniciar
```bash
npm start
```

Verá:
```
FaceInsight server running on http://localhost:3000
```

### 3. Usar
1. Abra `http://localhost:3000` no navegador
2. Clique em "Iniciar Análise"
3. Permita acesso à câmara
4. Clique em "Capturar Foto"
5. Clique em "Analisar Foto"
6. Veja os resultados!

## 📋 Requisitos

- ✅ Node.js v14 ou superior
- ✅ npm ou yarn
- ✅ Câmara conectada
- ✅ Navegador moderno (Chrome, Firefox, Safari, Edge)
- ✅ Acesso a localhost (http://localhost:3000)
- ✅ Internet para descarregar modelos FaceAPI (1ª vez)

## 📁 Estrutura do Projeto

```
BP_RATER/
├── server.js                    # Servidor Express (porta 3000)
├── package.json                 # Dependências
├── run.sh                       # Script de inicialização
├── verify.sh                    # Script de verificação
│
├── routes/
│   └── mainRoutes.js            # Definição de rotas HTTP
│
├── controllers/
│   └── analyzeController.js     # Lógica dos endpoints
│
├── services/
│   └── historyService.js        # Orquestração de dados
│
├── models/
│   └── analysisModel.js         # Persistência em JSON
│
├── public/
│   ├── js/
│   │   └── app.js               # Lógica frontend (câmara, FaceAPI)
│   ├── css/
│   │   └── styles.css           # Estilos dark theme
│   └── test-camera.html         # Teste isolado de câmara
│
├── views/
│   ├── index.ejs                # Página principal (câmara)
│   ├── dashboard.ejs            # Histórico e estatísticas
│   ├── 404.ejs                  # Página de erro
│   └── partials/
│       ├── header.ejs           # HTML head + scripts
│       └── footer.ejs           # HTML footer
│
├── data/
│   └── history.json             # Base de dados JSON
│
└── docs/
    ├── QUICK_START_PT.md        # Guia rápido
    ├── INSTRUCTIONS_PT.md       # Instruções completas
    └── STATUS_FINAL.md          # Estado técnico
```

## 🎨 Interface

### Página Principal (/)
- 📹 Vídeo ao vivo da câmara
- 📸 Botão "Capturar Foto"
- ⏹️ Botão "Parar Câmara"
- 📊 Painel de resultados com barras de progresso
- 💬 Mensagens de status em tempo real

### Dashboard (/dashboard)
- 📈 Estatísticas: Total, Média, Última análise
- 🖼️ Grelha com histórico completo
- 🎯 Miniaturas das fotos
- 📊 Métricas individuais

## 📊 Métricas Calculadas

| Métrica | Escala | O que mede |
|---------|--------|-----------|
| **Simetria** | 0-100% | Equilíbrio lado esquerdo/direito da face |
| **Proporção** | 0-100% | Proporções ideais (nariz, boca, etc.) |
| **Harmonia** | 0-100% | Equilíbrio geral entre features |
| **Score Geral** | 0-100% | Média das 3 métricas |

## 🔧 Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| **Backend** | Node.js v18, Express 4.18.4 |
| **Frontend** | HTML5, CSS3, JavaScript Vanilla |
| **ML/AI** | FaceAPI.js v0.20.2 (TensorFlow.js) |
| **Templating** | EJS 3.1.9 |
| **Persistência** | JSON local (fs-extra) |
| **Estilo** | Dark theme, responsivo, CSS Grid/Flexbox |

## 🌐 Endpoints HTTP

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/` | Página principal (câmara) |
| GET | `/dashboard` | Histórico e estatísticas |
| GET | `/history` | JSON com histórico completo |
| POST | `/analyze` | Salva análise nova |
| GET | `/test-camera.html` | Teste isolado de câmara |

## 💾 Persistência de Dados

Formato de registo em `data/history.json`:
```json
[
  {
    "id": 1700000000000,
    "timestamp": "2026-06-01T15:30:00.000Z",
    "results": {
      "symmetry": 85,
      "proportion": 78,
      "harmony": 82,
      "overall": 81
    },
    "imageData": "data:image/jpeg;base64,..."
  }
]
```

## ⚙️ Configuração

- **Porta**: 3000 (ajustável via `process.env.PORT`)
- **Limite JSON**: 10MB (para imagens base64)
- **Versão FaceAPI**: 0.20.2
- **Base de modelos**: https://cdn.jsdelivr.net/npm/face-api.js@0.20.2/weights

## 🔒 Contexto Seguro

`getUserMedia` requer contexto seguro:
- ✅ http://localhost:3000
- ✅ http://127.0.0.1:3000
- ✅ https://qualquer-domínio

## 🐛 Troubleshooting

### "Permissão de câmara negada"
```
1. Verifique definições do navegador
2. Aceda a localhost:3000 → Definições → Permissões
3. Permita câmara para localhost
```

### "Câmara não encontrada"
```
1. Verifique se câmara está conectada
2. Teste com outro programa (Skype, Zoom)
3. Reinicie o navegador
```

### "Falha ao carregar modelos"
```
1. Verifique conexão com internet
2. Aguarde 3-5 segundos (1ª descarregamento)
3. Verifique console (F12) para erros
4. Tente http://localhost:3000/test-camera.html
```

### "Nenhum rosto detectado"
```
1. Certifique-se que rosto está visível
2. Bom iluminação (frente à câmara)
3. Tente outra captura
```

### Teste Isolado de Câmara
```
Aceda a: http://localhost:3000/test-camera.html
Diagnostica permissões e problemas de câmara
```

## 📚 Documentação Adicional

- **[QUICK_START_PT.md](QUICK_START_PT.md)** - Guia rápido de 2 minutos
- **[INSTRUCTIONS_PT.md](INSTRUCTIONS_PT.md)** - Instruções completas
- **[STATUS_FINAL.md](STATUS_FINAL.md)** - Estado técnico detalhado

## 🧪 Scripts Disponíveis

```bash
# Iniciar aplicação
npm start

# Verificar integridade (opcional)
bash run.sh       # Com verificações
bash verify.sh    # Checklist técnico
```

## 🚢 Deployment

### Localhost (Desenvolvimento)
```bash
npm start
```

### Variável de Porta
```bash
PORT=8080 npm start
```

### Docker (opcional)
```bash
docker build -t faceinsight .
docker run -p 3000:3000 faceinsight
```

## 🎯 Fluxo de Utilização Completo

1. **Iniciar**
   - npm start → http://localhost:3000

2. **Ativar Câmara**
   - Clique "Iniciar Análise"
   - Navegador pede permissão
   - Permita acesso
   - Modelos carregam (2-5s)

3. **Capturar**
   - Clique "Capturar Foto"
   - Frame capturado da câmara

4. **Analisar**
   - Clique "Analisar Foto"
   - FaceAPI detecta rosto
   - Calcula 3 métricas
   - Desenha landmarks

5. **Visualizar**
   - Resultados exibidos em tempo real
   - Dados guardados no servidor

6. **Histórico**
   - Clique "Histórico" ou aceda /dashboard
   - Veja estatísticas gerais
   - Visualize análises anteriores

## 🎊 Checklist de Funcionalidades

- [x] Acesso a câmara (getUserMedia)
- [x] Captura de fotografia
- [x] Detecção de rosto (FaceAPI)
- [x] Landmarks (68 pontos faciais)
- [x] Cálculo de 3 métricas
- [x] Desenho de landmarks
- [x] Backend Express
- [x] Rotas HTTP
- [x] Persistência JSON
- [x] Dashboard
- [x] Dark theme CSS
- [x] Responsivo (mobile/desktop)
- [x] Tratamento de erros
- [x] Mensagens claras
- [x] Teste isolado câmara

## 📈 Próximos Passos (Opcional)

- [ ] Autenticação de utilizadores
- [ ] Base de dados (PostgreSQL/MongoDB)
- [ ] API REST avançada
- [ ] Exportação de relatórios PDF
- [ ] Comparação entre análises
- [ ] Gráficos de evolução temporal
- [ ] Notificações
- [ ] Aplicação mobile nativa

## 📝 Dependências

- **express**: 4.18.4 - Framework web
- **ejs**: 3.1.9 - Templating
- **fs-extra**: 11.1.1 - Operações de ficheiros
- **face-api.js**: 0.20.2 - Detecção de rosto (via CDN)

## 📄 Licença

MIT - Uso livre para projetos pessoais e comerciais

## 👥 Suporte

### Verificação de Integridade
```bash
bash verify.sh
```

### Debug
1. Abra F12 no navegador
2. Vá ao separador "Console"
3. Procure por mensagens de erro

### Teste Isolado
```
Aceda a: http://localhost:3000/test-camera.html
```

## ✨ Destaques

- 🎬 Câmara em tempo real com latência mínima
- 🤖 ML no navegador (sem servidor backend para análise)
- 🎨 Interface moderna e intuitiva
- ⚡ Carregamento rápido
- 📱 Responsivo (desktop, tablet, mobile)
- 🔒 Contexto seguro automaticamente
- 💾 Dados persistentes localmente
- 🌙 Dark theme premium

## 🎉 Pronto para Usar!

```bash
npm install && npm start
```

**Aceda a**: http://localhost:3000

---

**FaceInsight © 2026** — Análise Facial Moderna com Node.js + Express + FaceAPI.js

✅ **Status**: Completo e 100% Funcional
