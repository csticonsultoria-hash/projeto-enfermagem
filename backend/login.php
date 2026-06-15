<?php
require_once 'config.php';

$data = json_decode(file_get_contents('php://input'), true);

$email = $data['email'];
$senha = $data['password'];

$stmt = $pdo->prepare("SELECT id, nome, senha FROM users WHERE email = ?");
$stmt->execute([$email]);
$user = $stmt->fetch();

if ($user && password_verify($senha, $user['senha'])) {
    $_SESSION['user_id'] = $user['id'];
    echo json_encode([
        'success' => true,
        'user_id' => $user['id'],
        'user_name' => $user['nome']
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Email ou senha inválidos'
    ]);
}
?>