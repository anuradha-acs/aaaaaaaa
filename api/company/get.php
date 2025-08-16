
<?php
require_once(__DIR__ . '/../config/database.php');
require_once(__DIR__ . '/../../include/company.php');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    ApiResponse::error('Method not allowed', 405);
}

$session = validateSession();

if (empty($_GET['id'])) {
    ApiResponse::error('Company ID is required');
}

$companyId = intval($_GET['id']);

try {
    $company = new Company();
    $companyData = $company->single_company($companyId);
    
    if (!$companyData) {
        ApiResponse::notFound('Company not found');
    }
    
    ApiResponse::success($companyData, 'Company retrieved successfully');
} catch (Exception $e) {
    ApiResponse::error('Failed to retrieve company: ' . $e->getMessage());
}
?>
