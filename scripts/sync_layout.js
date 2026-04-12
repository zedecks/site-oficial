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
    const dogmaScripts = getSection(masterHTML, '<!-- Dogma Scripts (v0.0.4) -->', '<!-- End Dogma Scripts -->');
    const dogmaBg = getSection(masterHTML, '<!-- Dogma Background (v0.0.4) -->', '<!-- End Dogma Background -->');

    if (!headerCode) console.warn("Aviso: Falha ao extrair Header Matriz.");
    if (!footerCode) console.warn("Aviso: Falha ao extrair Footer Matriz.");
    if (!dogmaScripts) console.warn("Aviso: Falha ao extrair Dogma Scripts.");
    if (!dogmaBg) console.warn("Aviso: Falha ao extrair Dogma Background.");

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

        // Sincronizar Dogma Scripts (Head)
        if (dogmaScripts) {
            const currentScripts = getSection(content, '<!-- Dogma Scripts', '<!-- End Dogma Scripts -->');
            if (currentScripts && currentScripts !== dogmaScripts) {
                content = content.replace(currentScripts, dogmaScripts);
                modified = true;
            } else if (!currentScripts) {
                // Injetar antes do fechamento do head
                content = content.replace('</head>', `    ${dogmaScripts}\n</head>`);
                modified = true;
            }
        }

        // Sincronizar Dogma Background (Body Start)
        if (dogmaBg) {
            const currentBg = getSection(content, '<!-- Dogma Background', '<!-- End Dogma Background -->');
            if (currentBg && currentBg !== dogmaBg) {
                content = content.replace(currentBg, dogmaBg);
                modified = true;
            } else if (!currentBg) {
                // Injetar logo após a abertura do body
                content = content.replace(/<body[\s\S]*?>/, (match) => `${match}\n\n    ${dogmaBg}`);
                modified = true;
            }
        }

        // Garantir classe Dogma no body em Dark Mode
        if (!content.includes('dogma-bg-animated')) {
            content = content.replace('dark:bg-zedecks-dark', 'dark:dogma-bg-animated');
            modified = true;
        }

        // Atualizar versão do app_motion
        if (content.includes('app_motion.js?v=4.4.1')) {
            content = content.replace('app_motion.js?v=4.4.1', 'app_motion.js?v=4.5.0');
            modified = true;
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
