
<?php
require_once(__DIR__ . '/../config/database.php');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    ApiResponse::error('Method not allowed', 405);
}

try {
    $mydb = new Database();
    $mydb->setQuery("SELECT * FROM tblleavetype ORDER BY LEAVETYPE");
    $leaveTypes = $mydb->loadResultList();
    
    $response = [
        'success' => true,
        'data' => $leaveTypes
    ];
    
    echo json_encode($response);
} catch (Exception $e) {
    ApiResponse::error('Failed to fetch leave types: ' . $e->getMessage());
}
?>
