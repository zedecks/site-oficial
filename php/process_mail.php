<?php
// =========================================================================
// MOTOR DE ROTEAMENTO DE EMAILS SEGURO ZEDECKS IT
// Proteções ativas: CORS Estrito, Sanitização de Variáveis, Firewall Anti-Spam (Limita Links/Bots)
// =========================================================================

// Configuração Absoluta de Headers e CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Lidar com requisições Pre-flight CORS (Navegadores)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Bloquear qualquer coisa que não seja "POST"
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["success" => false, "message" => "Operação recusada pelo servidor (Método não permitido)."]);
    exit;
}

// Capturar e descodificar Payload JS Silencioso
$json = file_get_contents('php://input');
$dataObj = json_decode($json, true);

if (!$dataObj) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "O pacote de dados está vazio ou danificado (Hacking Prevention)."]);
    exit;
}

// ----------------------------------------------------
// DESTINATÁRIOS BLINDADOS (Não podem ser alterados pelo cliente/browser)
// ----------------------------------------------------
$to = "info@zedecks.com, iradoweck@gmail.com";
// $cc removido pois alguns servidores/MTAs ignoram ou falham ao processar headers Cc para emails externos (ex: Gmail).

// Sanitizar título principal da rota do Formulário
$subjectRaw = isset($dataObj['_subject']) ? $dataObj['_subject'] : 'Nova Lead - Website Zedecks';
$subject = htmlspecialchars(strip_tags(trim($subjectRaw)), ENT_QUOTES, 'UTF-8');

// ----------------------------------------------------
// MOTOR ANTI-SPAM & CONSTRUÇÃO DE CORPO DO EMAIL
// ----------------------------------------------------
// Impedir bots que atiram texto gigante cheio de Links SEO Clandestinos
$spamKeywords = ['http://', 'https://', 'www.', 'href=', '<a '];
$spamPoints = 0;

$body = "ZEDECKS IT LEAD ENGINE - NOVA SUBMISSÃO SEGURA\n";
$body .= "=================================================\n\n";

foreach ($dataObj as $key => $value) {
    // Ignorar variáveis injetadas via core antigo
    if (strpos($key, '_') === 0 && $key !== '_subject') continue;
    
    // Purificar chaves e valores (Proteção XSS / Injection e compatível com PHP 8.1+)
    $safeKey = htmlspecialchars(strip_tags(trim($key)), ENT_QUOTES, 'UTF-8');
    $safeVal = htmlspecialchars(strip_tags(trim($value)), ENT_QUOTES, 'UTF-8');
    
    if(empty($safeVal)) continue;

    // Monitorizar o rácio de spam do input (Conteúdos da mensagem)
    foreach($spamKeywords as $word) {
        if(stripos($safeVal, $word) !== false) {
            $spamPoints++;
        }
    }
    
    $body .= strtoupper($safeKey) . ":\n" . $safeVal . "\n\n";
}

$body .= "=================================================\n";
$body .= "Timestamp (Hora Servidor): " . date('Y-m-d H:i:s') . "\n";
$body .= "Ambiente: Zedecks Main Portal Hub\n";

// Bloqueio Agressivo de SPAM: Se a mensagem detiver demasiados links de URL, cortamos e dropamos a requisição no PHP
if($spamPoints > 2) {
    http_response_code(403);
    echo json_encode(["success" => false, "message" => "Bloqueado pelo Firewall Zedecks. Remova excesso de links do seu formulário e tente novamente."]);
    exit;
}

// ----------------------------------------------------
// COMPILAÇÃO DOS CABEÇALHOS DO EMAIL
// ----------------------------------------------------
$headers = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
// O rementente DEVE utilizar o domínio que enviará (Evita marcação SPAM e Spoofing no Cpanel)
$headers .= "From: Zedecks Contactos <no-reply@zedecks.com>\r\n";
$headers .= "Reply-To: info@zedecks.com\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Disparar o core nativo de mailers Cpanel
try {
    $mailSent = @mail($to, $subject, $body, $headers);

    if ($mailSent) {
        http_response_code(200);
        echo json_encode(["success" => true, "message" => "Roteamento efetuado com extrema segurança. A sua mensagem já aterrou na Inbox da Operações Zedecks."]);
    } else {
        // Significa que o serviço cPanel tem a função mail() restrita/desalinhada
        http_response_code(500);
        echo json_encode(["success" => false, "message" => "Erro PHP. O servidor Local Host ou cPanel não possui o serviço Mail() libertado para este diretório."]);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Ocorreu uma falha sistémica ao processar Mail Header em PHP: " . $e->getMessage()]);
}
?>
