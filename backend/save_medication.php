<?php
require_once 'config.php';

$data = json_decode(file_get_contents('php://input'), true);

$sql = "INSERT INTO medications (user_id, nome_medicamento, dosagem, horario, data_inicio, data_fim, status) 
        VALUES (?, ?, ?, ?, ?, ?, 'ativo')";

try {
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        $data['user_id'],
        $data['nome_medicamento'],
        $data['dosagem'],
        $data['horario'],
        $data['data_inicio'],
        $data['data_fim']
    ]);
    
    echo json_encode(['success' => true]);
    
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
?>