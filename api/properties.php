<?php
/**
 * GET /api/properties.php
 * Optional query params: city, gender, min_price, max_price
 * Returns: JSON array of properties matching the filters
 */

header('Content-Type: application/json');
require_once __DIR__ . '/../config/db.php';

$pdo = getDBConnection();

try {
    $sql = "SELECT id, name, city, price, gender, rating, image_url FROM properties WHERE 1=1";
    $params = [];

    if (!empty($_GET['city'])) {
        $sql .= " AND city = :city";
        $params[':city'] = $_GET['city'];
    }

    if (!empty($_GET['gender'])) {
        $sql .= " AND gender = :gender";
        $params[':gender'] = $_GET['gender'];
    }

    if (!empty($_GET['min_price'])) {
        $sql .= " AND price >= :min_price";
        $params[':min_price'] = (float) $_GET['min_price'];
    }

    if (!empty($_GET['max_price'])) {
        $sql .= " AND price <= :max_price";
        $params[':max_price'] = (float) $_GET['max_price'];
    }

    $sql .= " ORDER BY rating DESC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $properties = $stmt->fetchAll();

    echo json_encode(['success' => true, 'data' => $properties]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
