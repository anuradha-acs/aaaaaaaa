
import { Component, OnInit } from '@angular/core';
import { EmployeeService, Employee } from '../../services/employee.service';
import { DepartmentService, Department } from '../../services/department.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-employee-management',
  templateUrl: './employee-management.component.html',
  styleUrls: ['./employee-management.component.css']
})
export class EmployeeManagementComponent implements OnInit {
  employees: Employee[] = [];
  departments: Department[] = [];
  selectedEmployee: Employee | null = null;
  showForm = false;
  isEditing = false;
  loading = false;
  error = '';

  employeeForm: Employee = {
    EMPNAME: '',
    EMPUSERNAME: '',
    EMPPOSITION: 'Normal user',
    EMPEMAIL: '',
    DEPTID: undefined,
    EMPSTATUS: 'Active'
  };

  positions = [
    'Normal user',
    'Supervisor user', 
    'Manager user',
    'Administrator'
  ];

  constructor(
    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
    this.loadDepartments();
  }

  loadEmployees(): void {
    this.loading = true;
    this.employeeService.getEmployees().subscribe({
      next: (response) => {
        this.employees = response.data || [];
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load employees';
        this.loading = false;
        console.error('Error loading employees:', error);
      }
    });
  }

  loadDepartments(): void {
    this.departmentService.getDepartments().subscribe({
      next: (response) => {
        this.departments = response.data || [];
      },
      error: (error) => {
        console.error('Error loading departments:', error);
      }
    });
  }

  showAddForm(): void {
    this.resetForm();
    this.showForm = true;
    this.isEditing = false;
  }

  editEmployee(employee: Employee): void {
    this.employeeForm = { ...employee };
    this.showForm = true;
    this.isEditing = true;
  }

  saveEmployee(): void {
    if (!this.employeeForm.EMPNAME.trim() || !this.employeeForm.EMPUSERNAME.trim()) {
      this.error = 'Employee name and username are required';
      return;
    }

    this.loading = true;

    if (this.isEditing && this.employeeForm.EMPLOYID) {
      this.employeeService.updateEmployee(this.employeeForm.EMPLOYID, this.employeeForm).subscribe({
        next: () => {
          this.loadEmployees();
          this.hideForm();
          this.loading = false;
        },
        error: (error) => {
          this.error = 'Failed to update employee';
          this.loading = false;
          console.error('Error updating employee:', error);
        }
      });
    } else {
      this.employeeService.createEmployee(this.employeeForm).subscribe({
        next: () => {
          this.loadEmployees();
          this.hideForm();
          this.loading = false;
        },
        error: (error) => {
          this.error = 'Failed to create employee';
          this.loading = false;
          console.error('Error creating employee:', error);
        }
      });
    }
  }

  deleteEmployee(id: number): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(id).subscribe({
        next: () => {
          this.loadEmployees();
        },
        error: (error) => {
          this.error = 'Failed to delete employee';
          console.error('Error deleting employee:', error);
        }
      });
    }
  }

  getDepartmentName(deptId: number): string {
    const department = this.departments.find(d => d.DEPTID === deptId);
    return department ? department.DEPTNAME : 'N/A';
  }

  hideForm(): void {
    this.showForm = false;
    this.resetForm();
  }

  resetForm(): void {
    this.employeeForm = {
      EMPNAME: '',
      EMPUSERNAME: '',
      EMPPOSITION: 'Normal user',
      EMPEMAIL: '',
      DEPTID: undefined,
      EMPSTATUS: 'Active'
    };
    this.error = '';
  }
}
