#!/bin/bash

# FaceInsight - Verification Checklist
# Script que verifica se tudo está funcionando

echo "🔍 FaceInsight - Verificação de Integridade"
echo "==========================================="
echo ""

ERRORS=0
WARNINGS=0

# Função para verificar ficheiro
check_file() {
    if [ -f "$1" ]; then
        echo "✅ $1"
    else
        echo "❌ FALTA: $1"
        ((ERRORS++))
    fi
}

# Função para verificar diretório
check_dir() {
    if [ -d "$1" ]; then
        echo "✅ $1"
    else
        echo "❌ FALTA: $1"
        ((ERRORS++))
    fi
}

# Verificar estrutura
echo "📁 Verificando estrutura..."
check_file "server.js"
check_file "package.json"
check_file "run.sh"
check_dir "routes"
check_dir "controllers"
check_dir "services"
check_dir "models"
check_dir "public"
check_dir "views"
check_dir "data"
echo ""

echo "📄 Verificando ficheiros críticos..."
check_file "routes/mainRoutes.js"
check_file "controllers/analyzeController.js"
check_file "services/historyService.js"
check_file "models/analysisModel.js"
check_file "public/js/app.js"
check_file "public/css/styles.css"
check_file "views/index.ejs"
check_file "views/dashboard.ejs"
check_file "views/404.ejs"
check_file "views/partials/header.ejs"
check_file "views/partials/footer.ejs"
check_file "data/history.json"
echo ""

echo "🛠️  Verificando dependências..."
check_dir "node_modules"
if [ -d "node_modules" ]; then
    check_dir "node_modules/express"
    check_dir "node_modules/ejs"
    check_dir "node_modules/fs-extra"
fi
echo ""

echo "📚 Verificando documentação..."
check_file "QUICK_START_PT.md"
check_file "INSTRUCTIONS_PT.md"
check_file "STATUS_FINAL.md"
echo ""

echo "🧪 Verificando testes..."
check_file "public/test-camera.html"
echo ""

# Verificar conteúdo crítico
echo "🔎 Verificando conteúdo..."

# Verificar se app.js contém waitForFaceApi
if grep -q "waitForFaceApi" public/js/app.js; then
    echo "✅ app.js contém waitForFaceApi"
else
    echo "⚠️  AVISO: app.js sem waitForFaceApi"
    ((WARNINGS++))
fi

# Verificar se app.js contém getUserMedia
if grep -q "getUserMedia" public/js/app.js; then
    echo "✅ app.js contém getUserMedia"
else
    echo "❌ app.js sem getUserMedia"
    ((ERRORS++))
fi

# Verificar se server.js configura Express
if grep -q "express()" server.js; then
    echo "✅ server.js configura Express"
else
    echo "❌ server.js não configura Express corretamente"
    ((ERRORS++))
fi

# Verificar se FaceAPI v0.20.2 está configurado
if grep -q "0.20.2" views/partials/header.ejs; then
    echo "✅ FaceAPI v0.20.2 configurado"
else
    echo "⚠️  AVISO: Versão FaceAPI pode estar incorreta"
    ((WARNINGS++))
fi

echo ""
echo "📊 Resumo"
echo "=========="
if [ $ERRORS -eq 0 ]; then
    echo "✅ Sem erros críticos"
else
    echo "❌ $ERRORS erro(s) encontrado(s)"
fi

if [ $WARNINGS -gt 0 ]; then
    echo "⚠️  $WARNINGS aviso(s)"
fi

echo ""

if [ $ERRORS -eq 0 ]; then
    echo "🎉 Tudo pronto! Execute: npm start"
    exit 0
else
    echo "❌ Corrija os erros acima antes de usar"
    exit 1
fi
