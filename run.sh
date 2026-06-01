#!/bin/bash

# FaceInsight - Setup Script
# Este script verifica e inicia a aplicação

echo "🎯 FaceInsight - Verificação e Inicialização"
echo "=============================================="
echo ""

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado"
    exit 1
fi
echo "✅ Node.js: $(node --version)"

# Verificar npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm não está instalado"
    exit 1
fi
echo "✅ npm: $(npm --version)"

# Verificar se package.json existe
if [ ! -f "package.json" ]; then
    echo "❌ package.json não encontrado"
    exit 1
fi
echo "✅ package.json encontrado"

# Verificar se node_modules existe
if [ ! -d "node_modules" ]; then
    echo ""
    echo "📦 Instalando dependências..."
    npm install
fi
echo "✅ Dependências verificadas"

# Verificar se public/js/app.js existe
if [ ! -f "public/js/app.js" ]; then
    echo "❌ public/js/app.js não encontrado"
    exit 1
fi
echo "✅ Ficheiros da aplicação encontrados"

# Verificar se data/history.json existe
if [ ! -f "data/history.json" ]; then
    echo "📁 Criando data/history.json..."
    mkdir -p data
    echo "[]" > data/history.json
fi
echo "✅ Ficheiro de histórico verificado"

echo ""
echo "🚀 Iniciando FaceInsight..."
echo ""
echo "📍 Aceda a: http://localhost:3000"
echo "📍 Teste câmara: http://localhost:3000/test-camera.html"
echo ""

npm start
