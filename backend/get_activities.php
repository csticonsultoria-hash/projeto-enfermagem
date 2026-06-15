<?php
require_once 'config.php';

$user_id = $_GET['user_id'];

try {
    $stmt = $pdo->prepare("SELECT * FROM daily_activities 
                           WHERE user_id = ? 
                           ORDER BY data DESC, id DESC 
                           LIMIT 10");
    $stmt->execute([$user_id]);
    $activities = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode(['success' => true, 'activities' => $activities]);
    
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
?>