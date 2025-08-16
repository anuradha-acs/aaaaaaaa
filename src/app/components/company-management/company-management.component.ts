
import { Component, OnInit } from '@angular/core';
import { CompanyService, Company } from '../../services/company.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-company-management',
  templateUrl: './company-management.component.html',
  styleUrls: ['./company-management.component.css']
})
export class CompanyManagementComponent implements OnInit {
  companies: Company[] = [];
  selectedCompany: Company | null = null;
  showForm = false;
  isEditing = false;
  loading = false;
  error = '';

  companyForm: Company = {
    COMPNAME: '',
    COMPDESC: ''
  };

  constructor(
    private companyService: CompanyService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadCompanies();
  }

  loadCompanies(): void {
    this.loading = true;
    this.companyService.getCompanies().subscribe({
      next: (response) => {
        this.companies = response.data || [];
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load companies';
        this.loading = false;
        console.error('Error loading companies:', error);
      }
    });
  }

  showAddForm(): void {
    this.resetForm();
    this.showForm = true;
    this.isEditing = false;
  }

  editCompany(company: Company): void {
    this.companyForm = { ...company };
    this.showForm = true;
    this.isEditing = true;
  }

  saveCompany(): void {
    if (!this.companyForm.COMPNAME.trim()) {
      this.error = 'Company name is required';
      return;
    }

    this.loading = true;

    if (this.isEditing && this.companyForm.COMPID) {
      this.companyService.updateCompany(this.companyForm.COMPID, this.companyForm).subscribe({
        next: () => {
          this.loadCompanies();
          this.hideForm();
          this.loading = false;
        },
        error: (error) => {
          this.error = 'Failed to update company';
          this.loading = false;
          console.error('Error updating company:', error);
        }
      });
    } else {
      this.companyService.createCompany(this.companyForm).subscribe({
        next: () => {
          this.loadCompanies();
          this.hideForm();
          this.loading = false;
        },
        error: (error) => {
          this.error = 'Failed to create company';
          this.loading = false;
          console.error('Error creating company:', error);
        }
      });
    }
  }

  deleteCompany(id: number): void {
    if (confirm('Are you sure you want to delete this company?')) {
      this.companyService.deleteCompany(id).subscribe({
        next: () => {
          this.loadCompanies();
        },
        error: (error) => {
          this.error = 'Failed to delete company';
          console.error('Error deleting company:', error);
        }
      });
    }
  }

  hideForm(): void {
    this.showForm = false;
    this.resetForm();
  }

  resetForm(): void {
    this.companyForm = {
      COMPNAME: '',
      COMPDESC: ''
    };
    this.error = '';
  }
}
