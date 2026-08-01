<?php               #StudentPG123 password
/**
 * Database connection file using PDO.
 * Update the constants below to match your local / hosting environment.
 */

define('DB_HOST', 'localhost');
define('DB_NAME', 'student_accommodation');
define('DB_USER', 'root');       // change for your hosting provider
define('DB_PASS', '');           // change for your hosting provider

function getDBConnection() {
    try {
        $pdo = new PDO(
            "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
            DB_USER,
            DB_PASS,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            ]
        );
        return $pdo;
    } catch (PDOException $e) {
        // In production, log this instead of exposing it directly
        http_response_code(500);
        echo json_encode(['error' => 'Database connection failed: ' . $e->getMessage()]);
        exit;
    }
}
