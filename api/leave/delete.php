
<?php
require_once(__DIR__ . '/../config/database.php');

if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    ApiResponse::error('Method not allowed', 405);
}

$leaveId = $_GET['id'] ?? null;

if (!$leaveId) {
    ApiResponse::error('Leave ID is required');
}

try {
    $mydb = new Database();
    $mydb->setQuery("DELETE FROM tblleave WHERE LEAVE_ID = '$leaveId'");
    $mydb->executeQuery();
    
    $response = [
        'success' => true,
        'message' => 'Leave deleted successfully'
    ];
    
    echo json_encode($response);
} catch (Exception $e) {
    ApiResponse::error('Failed to delete leave: ' . $e->getMessage());
}
?>
