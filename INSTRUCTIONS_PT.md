# 🎯 INSTRUÇÕES PARA USAR O FACEINSIGHT

## ✅ PRÉ-REQUISITOS

1. **Câmara conectada** ao seu computador
2. **Node.js instalado** (v14 ou superior)
3. **Acesso a localhost** (navegador moderno)

## 🚀 COMEÇAR A USAR

### 1. Instalar dependências
```bash
cd /workspaces/BP_RATER
npm install
```

### 2. Iniciar o servidor
```bash
npm start
```

Você verá:
```
FaceInsight server running on http://localhost:3000
```

### 3. Abrir no navegador
- Aceda a: **http://localhost:3000**
- ⚠️ NÃO use um IP externo (ex: 192.168.x.x), apenas localhost

## 📋 FLUXO DE UTILIZAÇÃO

1. **Clique em "Iniciar Análise"**
   - Aparecerá um diálogo pedindo permissão da câmara
   - ✅ Clique em "Permitir" para dar acesso

2. **Aguarde o carregamento dos modelos** (2-5 segundos)
   - Verá a mensagem: "Modelos carregados. Capture a foto."

3. **Clique em "Capturar Foto"**
   - Seu rosto será capturado da câmara

4. **Clique em "Analisar Foto"**
   - FaceAPI.js irá detectar seu rosto
   - Verá três métricas: Simetria, Proporção, Harmonia
   - Um Score geral será calculado

5. **Veja o histórico**
   - Aceda a `/dashboard` para ver todas as análises anteriores

## 🧪 TESTE RÁPIDO DE CÂMARA

Se a câmara não funcionar na versão completa, teste primeiro:
- Aceda a: **http://localhost:3000/test-camera.html**
- Clique em "Iniciar Câmara"
- Isto ajuda a diagnosticar problemas de permissão

## ⚠️ POSSÍVEIS PROBLEMAS

### "Permissão de câmara negada"
- Verifique as definições de privacidade do navegador
- No Chrome/Edge: Definições → Privacidade e segurança → Permissões do site
- Procure por "localhost" e permite câmara

### "Câmara não encontrada"
- Verifique se a câmara está conectada
- Teste com outro aplicativo primeiro (Skype, Zoom)

### "getUserMedia não disponível"
- Use um navegador moderno (Chrome, Firefox, Safari, Edge)
- Certifique-se que está em localhost (não num IP externo)

### "Falha ao carregar modelos"
- Verifique sua conexão com a internet
- Os modelos descarregam do CDN: jsdelivr.net
- Aguarde 3-5 segundos na primeira vez

## 🎨 INTERFACE

- **Webcam**: Mostra o vídeo ao vivo da câmara
- **Score Geral**: Valor de 0-100 baseado na análise
- **Simetria**: Quão simétrica é a face
- **Proporção**: Proporções faciais (nariz, boca, etc.)
- **Harmonia**: Equilíbrio geral entre as proporções
- **Dashboard**: Histórico de todas as análises

## 💾 DADOS

- Todas as análises são guardadas em: `/data/history.json`
- Inclui timestamp, métricas e imagem em base64
- Visualize no Dashboard

## 🐛 DEBUG

Para ver erros no console do navegador:
1. Abra F12 (ou Clique com botão direito → Inspecionar)
2. Vá ao separador "Console"
3. Execute a análise novamente
4. Procure por mensagens de erro em vermelho

## ✨ RECURSOS

- ✅ Câmara em tempo real
- ✅ Detecção de rosto
- ✅ Landmarks faciais
- ✅ Cálculo de métricas
- ✅ Histórico persistente
- ✅ Dashboard de estatísticas
- ✅ Funciona offline (após primeiro carregamento)

---

**Versão**: 1.0.0 | **Desenvolvido com**: Node.js, Express, FaceAPI.js
