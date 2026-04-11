const fs = require('fs');
const path = require('path');

// ==========================================
// ZEDECKS IT - COMPILADOR ESTÁTICO DE LAYOUT
// ==========================================
// Este script clona as Secções vitais (Header e Footer) do index.html para todas as outras páginas.
// Uso: node sync_layout.js

const masterFile = path.join(__dirname, '..', 'index.html');

const htmlFiles = [
    'sobre-nos.html',
    'hosting.html',
    'client-dashboard.html',
    'vitrine.html',
    'portfolio.html'
];

function getSection(content, startTag, endTag) {
    const startIndex = content.indexOf(startTag);
    if (startIndex === -1) return null;
    const endIndex = content.indexOf(endTag, startIndex);
    if (endIndex === -1) return null;
    return content.substring(startIndex, endIndex + endTag.length);
}

function runSync() {
    console.log("=== INICIANDO SINCRONIZADOR GLOBAL DO LAYOUT ZEDECKS ===");

    if (!fs.existsSync(masterFile)) {
        console.error("ERRO CRÍTICO: Matriz [index.html] não encontrada!");
        return;
    }

    const masterHTML = fs.readFileSync(masterFile, 'utf8');

    // Extrair o Header completo do Master (que JÁ INCLUI o Mobile Menu)
    const headerCode = getSection(masterHTML, '<header id="main-header"', '</header>');
    const footerCode = getSection(masterHTML, '<footer', '</footer>');

    if (!headerCode) console.warn("Aviso: Falha ao extrair Header Matriz.");
    if (!footerCode) console.warn("Aviso: Falha ao extrair Footer Matriz.");

    let successCount = 0;

    htmlFiles.forEach(subPage => {
        const filePath = path.join(__dirname, '..', subPage);
        if (!fs.existsSync(filePath)) {
            console.warn(`[SKIP] Apto ignorado: ${subPage} não existe.`);
            return;
        }

        let content = fs.readFileSync(filePath, 'utf8');
        let modified = false;

        if (headerCode) {
            const currentHeader = getSection(content, '<header id="main-header"', '</header>');

            if (currentHeader && currentHeader !== headerCode) {
                // Header está inteiro, apenas desatualizado
                content = content.replace(currentHeader, headerCode);
                modified = true;
            } else if (!currentHeader) {
                // FALLBACK AGRESSIVO: O arquivo alvo perdeu o fechamento </header> (Ex: devido a bug).
                // Regex substitui tudo desde <header id="main-header" até encontrar a primeira <main> ou <section>
                const matchCorrupted = content.match(/<header id="main-header"[\s\S]*?(?=<main|<section)/i);
                if (matchCorrupted) {
                    content = content.replace(/<header id="main-header"[\s\S]*?(?=<main|<section)/i, headerCode + "\n\n    ");
                    modified = true;
                }
            }
        }

        if (footerCode) {
            const currentFooter = getSection(content, '<footer', '</footer>');
            if (currentFooter && currentFooter !== footerCode) {
                content = content.replace(currentFooter, footerCode);
                modified = true;
            }
        }

        if (modified) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`[ATUALIZADO] ${subPage} sofreu override de Layout.`);
            successCount++;
        } else {
            console.log(`[SEM ALTERAÇÕES] ${subPage} já está idêntico à Matriz.`);
        }
    });

    console.log(`\n=== PROCESSO COMPLETO (${successCount} página(s) sincronizadas) ===\n`);
}

runSync();
