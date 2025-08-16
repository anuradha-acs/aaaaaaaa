<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

require_once(__DIR__ . '/../../include/config.php');
require_once(__DIR__ . '/../../include/database.php');

class ApiResponse {
    public static function success($data = null, $message = 'Success') {
        echo json_encode([
            'success' => true,
            'message' => $message,
            'data' => $data
        ]);
        exit;
    }

    public static function error($message = 'Error', $code = 400) {
        http_response_code($code);
        echo json_encode([
            'success' => false,
            'message' => $message
        ]);
        exit;
    }

    public static function unauthorized($message = 'Unauthorized') {
        self::error($message, 401);
    }

    public static function notFound($message = 'Not found') {
        self::error($message, 404);
    }
}

function getJsonInput() {
    $input = json_decode(file_get_contents('php://input'), true);
    if (json_last_error() !== JSON_ERROR_NONE) {
        ApiResponse::error('Invalid JSON input');
    }
    return $input ?? [];
}

function validateSession() {
    session_start();
    if (!isset($_SESSION['EMPID'])) {
        ApiResponse::unauthorized('Please login first');
    }
    return $_SESSION;
}
?>