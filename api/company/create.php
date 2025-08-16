
<?php
require_once(__DIR__ . '/../config/database.php');
require_once(__DIR__ . '/../../include/company.php');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    ApiResponse::error('Method not allowed', 405);
}

$session = validateSession();

if ($session['EMPPOSITION'] !== 'Administrator') {
    ApiResponse::unauthorized('Only administrators can create companies');
}

$input = getJsonInput();

if (empty($input['COMPNAME'])) {
    ApiResponse::error('Company name is required');
}

try {
    $company = new Company();
    $company->COMPNAME = $input['COMPNAME'];
    $company->COMPDESC = $input['COMPDESC'] ?? '';
    
    $result = $company->create();
    
    if ($result) {
        ApiResponse::success($company, 'Company created successfully');
    } else {
        ApiResponse::error('Failed to create company');
    }
} catch (Exception $e) {
    ApiResponse::error('Failed to create company: ' . $e->getMessage());
}
?>
