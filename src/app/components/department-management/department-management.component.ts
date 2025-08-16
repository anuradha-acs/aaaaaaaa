
import { Component, OnInit } from '@angular/core';
import { DepartmentService, Department } from '../../services/department.service';
import { CompanyService, Company } from '../../services/company.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-department-management',
  templateUrl: './department-management.component.html',
  styleUrls: ['./department-management.component.css']
})
export class DepartmentManagementComponent implements OnInit {
  departments: Department[] = [];
  companies: Company[] = [];
  selectedDepartment: Department | null = null;
  showForm = false;
  isEditing = false;
  loading = false;
  error = '';

  departmentForm: Department = {
    DEPTNAME: '',
    DEPTDESC: '',
    COMPID: undefined
  };

  constructor(
    private departmentService: DepartmentService,
    private companyService: CompanyService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadDepartments();
    this.loadCompanies();
  }

  loadDepartments(): void {
    this.loading = true;
    this.departmentService.getDepartments().subscribe({
      next: (response) => {
        this.departments = response.data || [];
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load departments';
        this.loading = false;
        console.error('Error loading departments:', error);
      }
    });
  }

  loadCompanies(): void {
    this.companyService.getCompanies().subscribe({
      next: (response) => {
        this.companies = response.data || [];
      },
      error: (error) => {
        console.error('Error loading companies:', error);
      }
    });
  }

  showAddForm(): void {
    this.resetForm();
    this.showForm = true;
    this.isEditing = false;
  }

  editDepartment(department: Department): void {
    this.departmentForm = { ...department };
    this.showForm = true;
    this.isEditing = true;
  }

  saveDepartment(): void {
    if (!this.departmentForm.DEPTNAME.trim()) {
      this.error = 'Department name is required';
      return;
    }

    this.loading = true;

    if (this.isEditing && this.departmentForm.DEPTID) {
      this.departmentService.updateDepartment(this.departmentForm.DEPTID, this.departmentForm).subscribe({
        next: () => {
          this.loadDepartments();
          this.hideForm();
          this.loading = false;
        },
        error: (error) => {
          this.error = 'Failed to update department';
          this.loading = false;
          console.error('Error updating department:', error);
        }
      });
    } else {
      this.departmentService.createDepartment(this.departmentForm).subscribe({
        next: () => {
          this.loadDepartments();
          this.hideForm();
          this.loading = false;
        },
        error: (error) => {
          this.error = 'Failed to create department';
          this.loading = false;
          console.error('Error creating department:', error);
        }
      });
    }
  }

  deleteDepartment(id: number): void {
    if (confirm('Are you sure you want to delete this department?')) {
      this.departmentService.deleteDepartment(id).subscribe({
        next: () => {
          this.loadDepartments();
        },
        error: (error) => {
          this.error = 'Failed to delete department';
          console.error('Error deleting department:', error);
        }
      });
    }
  }

  getCompanyName(compId: number): string {
    const company = this.companies.find(c => c.COMPID === compId);
    return company ? company.COMPNAME : 'N/A';
  }

  hideForm(): void {
    this.showForm = false;
    this.resetForm();
  }

  resetForm(): void {
    this.departmentForm = {
      DEPTNAME: '',
      DEPTDESC: '',
      COMPID: undefined
    };
    this.error = '';
  }
}
