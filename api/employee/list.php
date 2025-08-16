
<?php
require_once(__DIR__ . '/../config/database.php');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    ApiResponse::error('Method not allowed', 405);
}

try {
    $mydb = new Database();
    $mydb->setQuery("SELECT * FROM tblemploye ORDER BY EMPNAME");
    $employees = $mydb->loadResultList();
    
    $response = [
        'success' => true,
        'data' => $employees
    ];
    
    echo json_encode($response);
} catch (Exception $e) {
    ApiResponse::error('Failed to fetch employees: ' . $e->getMessage());
}
?>
