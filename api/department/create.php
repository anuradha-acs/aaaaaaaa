
<?php
require_once(__DIR__ . '/../config/database.php');
require_once(__DIR__ . '/../../include/department.php');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    ApiResponse::error('Method not allowed', 405);
}

$session = validateSession();

if ($session['EMPPOSITION'] !== 'Administrator') {
    ApiResponse::unauthorized('Only administrators can create departments');
}

$input = getJsonInput();

if (empty($input['DEPTNAME'])) {
    ApiResponse::error('Department name is required');
}

try {
    $department = new Department();
    $department->DEPTNAME = $input['DEPTNAME'];
    $department->DEPTDESC = $input['DEPTDESC'] ?? '';
    $department->COMPID = $input['COMPID'] ?? null;
    
    $result = $department->create();
    
    if ($result) {
        ApiResponse::success($department, 'Department created successfully');
    } else {
        ApiResponse::error('Failed to create department');
    }
} catch (Exception $e) {
    ApiResponse::error('Failed to create department: ' . $e->getMessage());
}
?>
