
<?php
require_once(__DIR__ . '/../config/database.php');
require_once(__DIR__ . '/../../include/leave.php');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    ApiResponse::error('Method not allowed', 405);
}

$input = getJsonInput();

$required = ['EMPID', 'LEAVETYPE', 'LEAVE_DATE_FROM', 'LEAVE_DATE_TO', 'LEAVE_REASON'];
foreach ($required as $field) {
    if (empty($input[$field])) {
        ApiResponse::error("$field is required");
    }
}

try {
    $leave = new Leave();
    $leave->EMPID = $input['EMPID'];
    $leave->LEAVETYPE = $input['LEAVETYPE'];
    $leave->LEAVE_DATE_FROM = $input['LEAVE_DATE_FROM'];
    $leave->LEAVE_DATE_TO = $input['LEAVE_DATE_TO'];
    $leave->LEAVE_REASON = $input['LEAVE_REASON'];
    $leave->LEAVE_STATUS = 'Pending';
    $leave->APPLIED_DATE = date('Y-m-d H:i:s');
    
    $leave->create();
    
    $response = [
        'success' => true,
        'message' => 'Leave application submitted successfully'
    ];
    
    echo json_encode($response);
} catch (Exception $e) {
    ApiResponse::error('Failed to apply for leave: ' . $e->getMessage());
}
?>
