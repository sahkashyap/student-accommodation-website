<?php
/**
 * GET /api/property.php?id=1
 * Returns: JSON object with full property details + amenities list
 */

header('Content-Type: application/json');
require_once __DIR__ . '/../config/db.php';

$pdo = getDBConnection();

$id = isset($_GET['id']) ? (int) $_GET['id'] : 0;

if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid property ID']);
    exit;
}

try {
    // Fetch main property details
    $stmt = $pdo->prepare("SELECT * FROM properties WHERE id = :id");
    $stmt->execute([':id' => $id]);
    $property = $stmt->fetch();

    if (!$property) {
        http_response_code(404);
        echo json_encode(['success' => false, 'error' => 'Property not found']);
        exit;
    }

    // Fetch linked amenities
    $amenityStmt = $pdo->prepare("
        SELECT a.id, a.name
        FROM amenities a
        INNER JOIN property_amenities pa ON pa.amenity_id = a.id
        WHERE pa.property_id = :id
    ");
    $amenityStmt->execute([':id' => $id]);
    $property['amenities'] = $amenityStmt->fetchAll();

    // Check if the logged-in user has already marked interest
    $property['is_interested'] = false;
    if (isset($_SESSION) === false) {
        session_start();
    }
    if (!empty($_SESSION['user_id'])) {
        $checkStmt = $pdo->prepare("SELECT 1 FROM interested_users WHERE user_id = :uid AND property_id = :pid");
        $checkStmt->execute([':uid' => $_SESSION['user_id'], ':pid' => $id]);
        $property['is_interested'] = (bool) $checkStmt->fetch();
    }

    echo json_encode(['success' => true, 'data' => $property]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
