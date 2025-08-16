
<?php
require_once(__DIR__ . '/../config/database.php');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    ApiResponse::error('Method not allowed', 405);
}

try {
    $mydb = new Database();
    $mydb->setQuery("SELECT * FROM tbldepartment ORDER BY DEPTNAME");
    $departments = $mydb->loadResultList();
    
    $response = [
        'success' => true,
        'data' => $departments
    ];
    
    echo json_encode($response);
} catch (Exception $e) {
    ApiResponse::error('Failed to fetch departments: ' . $e->getMessage());
}
?>
