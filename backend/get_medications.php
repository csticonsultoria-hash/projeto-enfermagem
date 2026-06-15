<?php
require_once 'config.php';

$user_id = $_GET['user_id'];

try {
    $stmt = $pdo->prepare("SELECT * FROM medications 
                           WHERE user_id = ? AND status = 'ativo'
                           ORDER BY horario");
    $stmt->execute([$user_id]);
    $medications = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode(['success' => true, 'medications' => $medications]);
    
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
?>