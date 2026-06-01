# 🎯 GUIA RÁPIDO - FACEINSIGHT

## 1️⃣ INSTALAÇÃO (2 minutos)

```bash
cd /workspaces/BP_RATER
npm install
npm start
```

Quando ver isto, está pronto:
```
FaceInsight server running on http://localhost:3000
```

## 2️⃣ USAR A APLICAÇÃO

1. Abra **http://localhost:3000** no navegador
2. Clique em **"Iniciar Análise"**
3. **Permita a câmara** (diálogo do navegador)
4. Aguarde "Modelos carregados"
5. Clique em **"Capturar Foto"**
6. Clique em **"Analisar Foto"**
7. Veja os resultados e o histórico

## 3️⃣ TESTAR APENAS A CÂMARA

Se tiver problemas de câmara:
- Aceda a **http://localhost:3000/test-camera.html**
- Teste se a câmara funciona isoladamente

## ⚠️ PROBLEMAS COMUNS

| Problema | Solução |
|----------|---------|
| "Permissão negada" | Verifique definições de câmara do navegador |
| "Câmara não encontrada" | Verifique se câmara está conectada |
| "Falha ao carregar modelos" | Aguarde 3-5s, verifique internet |
| Página em branco | Recarregue F5 |

## 📊 RECURSOS

✅ Câmara em tempo real
✅ Detecção automática de rosto
✅ Análise de 3 métricas (simetria, proporção, harmonia)
✅ Histórico persistente
✅ Dashboard com estatísticas

## 🔗 NAVEGAÇÃO

- **Início**: http://localhost:3000
- **Histórico**: http://localhost:3000/dashboard
- **Teste Câmara**: http://localhost:3000/test-camera.html

---

**Está tudo pronto! Bom uso!** 🚀
