
<?php
require_once(__DIR__ . '/../config/database.php');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    ApiResponse::error('Method not allowed', 405);
}

$empId = $_GET['id'] ?? null;

if (!$empId) {
    ApiResponse::error('Employee ID is required');
}

try {
    $mydb = new Database();
    $mydb->setQuery("SELECT * FROM tblemploye WHERE EMPID = '$empId'");
    $employee = $mydb->loadSingleResult();
    
    if (!$employee) {
        ApiResponse::error('Employee not found', 404);
    }
    
    $response = [
        'success' => true,
        'data' => $employee
    ];
    
    echo json_encode($response);
} catch (Exception $e) {
    ApiResponse::error('Failed to fetch employee: ' . $e->getMessage());
}
?>
