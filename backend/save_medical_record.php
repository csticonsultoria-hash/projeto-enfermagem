<?php
require_once 'config.php';

$data = json_decode(file_get_contents('php://input'), true);

$user_id = $data['user_id'];
$altura = $data['altura'] ?: null;
$peso = $data['peso'] ?: null;
$tipo_sanguineo = $data['tipo_sanguineo'] ?: null;
$alergias = $data['alergias'] ?: null;
$doencas_cronicas = $data['doencas_cronicas'] ?: null;

try {
    // Verificar se já existe registro
    $stmt = $pdo->prepare("SELECT id FROM medical_records WHERE user_id = ?");
    $stmt->execute([$user_id]);
    
    if ($stmt->fetch()) {
        // Update
        $sql = "UPDATE medical_records 
                SET altura = ?, peso = ?, tipo_sanguineo = ?, alergias = ?, doencas_cronicas = ?
                WHERE user_id = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$altura, $peso, $tipo_sanguineo, $alergias, $doencas_cronicas, $user_id]);
    } else {
        // Insert
        $sql = "INSERT INTO medical_records (user_id, altura, peso, tipo_sanguineo, alergias, doencas_cronicas) 
                VALUES (?, ?, ?, ?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$user_id, $altura, $peso, $tipo_sanguineo, $alergias, $doencas_cronicas]);
    }
    
    echo json_encode(['success' => true]);
    
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
?>