<?php
require_once 'config.php';

$data = json_decode(file_get_contents('php://input'), true);

$sql = "INSERT INTO daily_activities (user_id, data, atividade, duracao, calorias, observacoes) 
        VALUES (?, CURDATE(), ?, ?, ?, ?)";

try {
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        $data['user_id'],
        $data['atividade'],
        $data['duracao'],
        $data['calorias'] ?: null,
        $data['observacoes']
    ]);
    
    echo json_encode(['success' => true]);
    
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
?>