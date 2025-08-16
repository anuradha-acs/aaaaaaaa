
import { Component, OnInit } from '@angular/core';
import { LeaveTypeService, LeaveType } from '../../services/leave-type.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-leave-type-management',
  templateUrl: './leave-type-management.component.html',
  styleUrls: ['./leave-type-management.component.css']
})
export class LeaveTypeManagementComponent implements OnInit {
  leaveTypes: LeaveType[] = [];
  selectedLeaveType: LeaveType | null = null;
  showForm = false;
  isEditing = false;
  loading = false;
  error = '';

  leaveTypeForm: LeaveType = {
    LEAVETYPE: '',
    LEAVEDETAILS: '',
    DAYLEAVE: 0
  };

  constructor(
    private leaveTypeService: LeaveTypeService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadLeaveTypes();
  }

  loadLeaveTypes(): void {
    this.loading = true;
    this.leaveTypeService.getLeaveTypes().subscribe({
      next: (response) => {
        this.leaveTypes = response.data || [];
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load leave types';
        this.loading = false;
        console.error('Error loading leave types:', error);
      }
    });
  }

  showAddForm(): void {
    this.resetForm();
    this.showForm = true;
    this.isEditing = false;
  }

  editLeaveType(leaveType: LeaveType): void {
    this.leaveTypeForm = { ...leaveType };
    this.showForm = true;
    this.isEditing = true;
  }

  saveLeaveType(): void {
    if (!this.leaveTypeForm.LEAVETYPE.trim() || this.leaveTypeForm.DAYLEAVE <= 0) {
      this.error = 'Leave type name and valid days are required';
      return;
    }

    this.loading = true;

    if (this.isEditing && this.leaveTypeForm.LEAVETYPEID) {
      this.leaveTypeService.updateLeaveType(this.leaveTypeForm.LEAVETYPEID, this.leaveTypeForm).subscribe({
        next: () => {
          this.loadLeaveTypes();
          this.hideForm();
          this.loading = false;
        },
        error: (error) => {
          this.error = 'Failed to update leave type';
          this.loading = false;
          console.error('Error updating leave type:', error);
        }
      });
    } else {
      this.leaveTypeService.createLeaveType(this.leaveTypeForm).subscribe({
        next: () => {
          this.loadLeaveTypes();
          this.hideForm();
          this.loading = false;
        },
        error: (error) => {
          this.error = 'Failed to create leave type';
          this.loading = false;
          console.error('Error creating leave type:', error);
        }
      });
    }
  }

  deleteLeaveType(id: number): void {
    if (confirm('Are you sure you want to delete this leave type?')) {
      this.leaveTypeService.deleteLeaveType(id).subscribe({
        next: () => {
          this.loadLeaveTypes();
        },
        error: (error) => {
          this.error = 'Failed to delete leave type';
          console.error('Error deleting leave type:', error);
        }
      });
    }
  }

  hideForm(): void {
    this.showForm = false;
    this.resetForm();
  }

  resetForm(): void {
    this.leaveTypeForm = {
      LEAVETYPE: '',
      LEAVEDETAILS: '',
      DAYLEAVE: 0
    };
    this.error = '';
  }
}
