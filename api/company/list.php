
<?php
require_once(__DIR__ . '/../config/database.php');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    ApiResponse::error('Method not allowed', 405);
}

try {
    $mydb = new Database();
    $mydb->setQuery("SELECT * FROM tblcompany ORDER BY COMPNAME");
    $companies = $mydb->loadResultList();
    
    $response = [
        'success' => true,
        'data' => $companies
    ];
    
    echo json_encode($response);
} catch (Exception $e) {
    ApiResponse::error('Failed to fetch companies: ' . $e->getMessage());
}
?>
