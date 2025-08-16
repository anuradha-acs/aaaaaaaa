
<?php
require_once(__DIR__ . '/../config/database.php');
require_once(__DIR__ . '/../../include/leave.php');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    ApiResponse::error('Method not allowed', 405);
}

$input = getJsonInput();

if (empty($input['LEAVE_ID']) || empty($input['action'])) {
    ApiResponse::error('Leave ID and action are required');
}

$leaveId = $input['LEAVE_ID'];
$action = $input['action']; // 'approve' or 'reject'
$remarks = $input['remarks'] ?? '';

try {
    $mydb = new Database();
    
    if ($action === 'approve') {
        $status = 'Approved';
    } elseif ($action === 'reject') {
        $status = 'Rejected';
    } else {
        ApiResponse::error('Invalid action');
    }
    
    $mydb->setQuery("UPDATE tblleave SET LEAVE_STATUS = '$status', LEAVE_REMARKS = '$remarks' WHERE LEAVE_ID = '$leaveId'");
    $mydb->executeQuery();
    
    $response = [
        'success' => true,
        'message' => "Leave $status successfully"
    ];
    
    echo json_encode($response);
} catch (Exception $e) {
    ApiResponse::error('Failed to update leave status: ' . $e->getMessage());
}
?>
