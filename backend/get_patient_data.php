<?php
require_once 'config.php';

$user_id = $_GET['user_id'];

try {
    $stmt = $pdo->prepare("SELECT * FROM medical_records WHERE user_id = ?");
    $stmt->execute([$user_id]);
    $data = $stmt->fetch(PDO::FETCH_ASSOC);
    
    echo json_encode(['success' => true, 'data' => $data]);
    
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
?>