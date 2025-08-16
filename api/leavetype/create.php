
<?php
require_once(__DIR__ . '/../config/database.php');
require_once(__DIR__ . '/../../include/leavetype.php');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    ApiResponse::error('Method not allowed', 405);
}

$session = validateSession();

if ($session['EMPPOSITION'] !== 'Administrator') {
    ApiResponse::unauthorized('Only administrators can create leave types');
}

$input = getJsonInput();

if (empty($input['LEAVETYPE']) || empty($input['DAYLEAVE'])) {
    ApiResponse::error('Leave type and days are required');
}

try {
    $leaveType = new LeaveType();
    $leaveType->LEAVETYPE = $input['LEAVETYPE'];
    $leaveType->LEAVEDETAILS = $input['LEAVEDETAILS'] ?? '';
    $leaveType->DAYLEAVE = intval($input['DAYLEAVE']);
    
    $result = $leaveType->create();
    
    if ($result) {
        ApiResponse::success($leaveType, 'Leave type created successfully');
    } else {
        ApiResponse::error('Failed to create leave type');
    }
} catch (Exception $e) {
    ApiResponse::error('Failed to create leave type: ' . $e->getMessage());
}
?>
