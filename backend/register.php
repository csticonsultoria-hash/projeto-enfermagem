<?php
require_once 'config.php';

$data = json_decode(file_get_contents('php://input'), true);

$nome = $data['name'];
$email = $data['email'];
$senha = password_hash($data['password'], PASSWORD_DEFAULT);

try {
    $stmt = $pdo->prepare("INSERT INTO users (nome, email, senha) VALUES (?, ?, ?)");
    $stmt->execute([$nome, $email, $senha]);
    
    echo json_encode([
        'success' => true,
        'message' => 'Usuário cadastrado com sucesso'
    ]);
} catch(PDOException $e) {
    if ($e->errorInfo[1] == 1062) {
        echo json_encode([
            'success' => false,
            'message' => 'Email já cadastrado'
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Erro ao cadastrar usuário'
        ]);
    }
}
?>