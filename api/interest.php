<?php
/**
 * POST /api/interest.php
 * Body (JSON): { "property_id": 3 }
 * Toggles the current logged-in user's "interested" status for a property.
 * Requires an active session (user must be logged in).
 */

session_start();
header('Content-Type: application/json');
require_once __DIR__ . '/../config/db.php';

if (empty($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'error' => 'You must be logged in to shortlist a property.']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
$propertyId = isset($input['property_id']) ? (int) $input['property_id'] : 0;
$userId = $_SESSION['user_id'];

if ($propertyId <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid property ID']);
    exit;
}

$pdo = getDBConnection();

try {
    // Check if already interested
    $check = $pdo->prepare("SELECT 1 FROM interested_users WHERE user_id = :uid AND property_id = :pid");
    $check->execute([':uid' => $userId, ':pid' => $propertyId]);

    if ($check->fetch()) {
        // Already shortlisted -> remove it
        $del = $pdo->prepare("DELETE FROM interested_users WHERE user_id = :uid AND property_id = :pid");
        $del->execute([':uid' => $userId, ':pid' => $propertyId]);
        echo json_encode(['success' => true, 'interested' => false, 'message' => 'Removed from shortlist']);
    } else {
        // Not shortlisted yet -> add it
        $ins = $pdo->prepare("INSERT INTO interested_users (user_id, property_id) VALUES (:uid, :pid)");
        $ins->execute([':uid' => $userId, ':pid' => $propertyId]);
        echo json_encode(['success' => true, 'interested' => true, 'message' => 'Added to shortlist']);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
