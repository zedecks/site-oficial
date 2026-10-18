<?php

declare(strict_types=1);

// =========================================================================
// MOTOR DE ROTEAMENTO DE EMAILS SEGURO ZEDECKS IT (PHP 8.4+ Strict Runtime)
// Proteções ativas: CORS Estrito, Sanitização de Variáveis, Firewall Anti-Spam (Limita Links/Bots)
// =========================================================================

// Configuração Absoluta de Headers e CORS
header("Access-Control-Allow-Origin: https://zedecks.com");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Lidar com requisições Pre-flight CORS (Navegadores)
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Bloquear qualquer coisa que não seja "POST"
if (($_SERVER["REQUEST_METHOD"] ?? '') !== "POST") {
    http_response_code(405);
    echo json_encode(["success" => false, "message" => "Operação recusada pelo servidor (Método não permitido)."]);
    exit;
}

// Capturar e descodificar Payload JS Silencioso
$json = (string) file_get_contents('php://input');
$dataObj = json_decode($json, true);

if (!is_array($dataObj) || empty($dataObj)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "O pacote de dados está vazio ou danificado (Hacking Prevention)."]);
    exit;
}

// ----------------------------------------------------
// DESTINATÁRIOS BLINDADOS (Não podem ser alterados pelo cliente/browser)
// ----------------------------------------------------
$to = "info@zedecks.com, iradoweck@gmail.com";

// Sanitizar título principal da rota do Formulário
$subjectRaw = (string) ($dataObj['_subject'] ?? 'Nova Lead - Website Zedecks');
$subject = htmlspecialchars(strip_tags(trim($subjectRaw)), ENT_QUOTES, 'UTF-8');

// ----------------------------------------------------
// MOTOR ANTI-SPAM & CONSTRUÇÃO DE CORPO DO EMAIL
// ----------------------------------------------------
$spamKeywords = ['http://', 'https://', 'www.', 'href=', '<a '];
$spamPoints = 0;

$body = "ZEDECKS IT LEAD ENGINE - NOVA SUBMISSÃO SEGURA\n";
$body .= "=================================================\n\n";

foreach ($dataObj as $key => $value) {
    $keyStr = (string) $key;
    // Ignorar variáveis injetadas via core antigo
    if (str_starts_with($keyStr, '_') && $keyStr !== '_subject') {
        continue;
    }

    $valStr = is_scalar($value) ? (string) $value : '';
    // Purificar chaves e valores (Proteção XSS / Injection em PHP 8.4+)
    $safeKey = htmlspecialchars(strip_tags(trim($keyStr)), ENT_QUOTES, 'UTF-8');
    $safeVal = htmlspecialchars(strip_tags(trim($valStr)), ENT_QUOTES, 'UTF-8');

    // Validações Rígidas de Backend (Segurança Adicional)
    // 1. Limitar Comprimento de Textos Grandes silenciosamente
    if (strlen($safeVal) > 1500) {
        $safeVal = substr($safeVal, 0, 1500);
    }

    $keyLower = strtolower($safeKey);

    // 2. Bloquear números em campos de Nome e capitalizar
    if (str_contains($keyLower, 'nome') && !str_contains($keyLower, 'empresa')) {
        $safeVal = (string) preg_replace('/[0-9]+/', '', $safeVal);
        $safeVal = ucwords(strtolower(trim($safeVal)));
    }

    // 3. Validar Telefone (Apenas números, espaços e +)
    if (str_contains($keyLower, 'telefone') || str_contains($keyLower, 'whatsapp') || str_contains($keyLower, 'phone')) {
        $safeVal = (string) preg_replace('/[^0-9+\s]+/', '', $safeVal);
        if (strlen($safeVal) > 25) {
            $safeVal = substr($safeVal, 0, 25);
        }
    }

    if ($safeVal === '') {
        continue;
    }

    // Monitorizar o rácio de spam do input (Conteúdos da mensagem)
    foreach ($spamKeywords as $word) {
        if (stripos($safeVal, $word) !== false) {
            $spamPoints++;
        }
    }

    $body .= strtoupper($safeKey) . ":\n" . $safeVal . "\n\n";
}

$body .= "=================================================\n";
$body .= "Timestamp (Hora Servidor): " . date('Y-m-d H:i:s') . "\n";
$body .= "Ambiente: Zedecks Main Portal Hub (PHP " . PHP_VERSION . ")\n";

// Bloqueio Agressivo de SPAM: Se a mensagem detiver demasiados links de URL, cortamos e dropamos a requisição no PHP
if ($spamPoints > 2) {
    http_response_code(403);
    echo json_encode(["success" => false, "message" => "Bloqueado pelo Firewall Zedecks. Remova excesso de links do seu formulário e tente novamente."]);
    exit;
}

// ----------------------------------------------------
// COMPILAÇÃO DOS CABEÇALHOS DO EMAIL
// ----------------------------------------------------
$headers = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "From: Zedecks Contactos <no-reply@zedecks.com>\r\n";
$headers .= "Reply-To: info@zedecks.com\r\n";
$headers .= "X-Mailer: PHP/" . PHP_VERSION;

try {
    $mailSent = @mail($to, $subject, $body, $headers);

    if ($mailSent) {
        http_response_code(200);
        echo json_encode(["success" => true, "message" => "Roteamento efetuado com extrema segurança. A sua mensagem já aterrou na Inbox da Operações Zedecks."]);
    } else {
        http_response_code(500);
        echo json_encode(["success" => false, "message" => "Erro PHP. O servidor Local Host ou cPanel não possui o serviço Mail() libertado para este diretório."]);
    }
} catch (\Throwable $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Ocorreu uma falha sistémica ao processar Mail Header em PHP: " . $e->getMessage()]);
}

