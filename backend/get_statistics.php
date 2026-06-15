<?php
require_once 'config.php';

$user_id = $_GET['user_id'];

try {
    // Estatísticas de atividades dos últimos 7 dias
    $stmt = $pdo->prepare("SELECT COUNT(*) as total, SUM(calorias) as calorias, AVG(duracao) as avg_duration 
                           FROM daily_activities 
                           WHERE user_id = ? AND data >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)");
    $stmt->execute([$user_id]);
    $activityStats = $stmt->fetch(PDO::FETCH_ASSOC);
    
    // Total de medicamentos ativos
    $stmt = $pdo->prepare("SELECT COUNT(*) as total FROM medications 
                           WHERE user_id = ? AND status = 'ativo'");
    $stmt->execute([$user_id]);
    $medicationCount = $stmt->fetch(PDO::FETCH_ASSOC);
    
    echo json_encode([
        'success' => true,
        'stats' => [
            'total_activities' => $activityStats['total'] ?: 0,
            'total_calories' => $activityStats['calorias'] ?: 0,
            'total_medications' => $medicationCount['total'] ?: 0,
            'avg_duration' => round($activityStats['avg_duration'] ?: 0)
        ]
    ]);
    
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
?>