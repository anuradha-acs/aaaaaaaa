
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LeaveService } from '../../services/leave.service';
import { AuthService } from '../../services/auth.service';
import { Leave } from '../../models/leave.model';

@Component({
  selector: 'app-leave-management',
  templateUrl: './leave-management.component.html',
  styleUrls: ['./leave-management.component.css']
})
export class LeaveManagementComponent implements OnInit {
  leaveForm: FormGroup;
  leaves: Leave[] = [];
  loading = false;
  isAdmin = false;
  showForm = false;
  
  leaveTypes = [
    'Sick Leave',
    'Vacation Leave',
    'Personal Leave',
    'Emergency Leave',
    'Maternity Leave',
    'Paternity Leave'
  ];

  constructor(
    private fb: FormBuilder,
    private leaveService: LeaveService,
    private authService: AuthService
  ) {
    this.leaveForm = this.fb.group({
      LEAVETYPE: ['', Validators.required],
      LEAVE_DATE_FROM: ['', Validators.required],
      LEAVE_DATE_TO: ['', Validators.required],
      LEAVE_REASON: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
    this.loadLeaves();
  }

  loadLeaves(): void {
    this.loading = true;
    this.leaveService.getLeaves().subscribe({
      next: (response) => {
        if (response.success) {
          this.leaves = response.data;
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading leaves:', error);
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.leaveForm.valid) {
      const currentUser = this.authService.getCurrentUser();
      const leaveData = {
        ...this.leaveForm.value,
        EMPID: currentUser?.EMPID
      };

      this.leaveService.applyLeave(leaveData).subscribe({
        next: (response) => {
          if (response.success) {
            alert('Leave application submitted successfully!');
            this.leaveForm.reset();
            this.showForm = false;
            this.loadLeaves();
          }
        },
        error: (error) => {
          console.error('Error applying for leave:', error);
          alert('Failed to submit leave application');
        }
      });
    }
  }

  approveLeave(leaveId: number): void {
    if (confirm('Are you sure you want to approve this leave?')) {
      this.leaveService.approveLeave(leaveId, 'approve').subscribe({
        next: (response) => {
          if (response.success) {
            alert('Leave approved successfully!');
            this.loadLeaves();
          }
        },
        error: (error) => {
          console.error('Error approving leave:', error);
          alert('Failed to approve leave');
        }
      });
    }
  }

  rejectLeave(leaveId: number): void {
    const remarks = prompt('Enter rejection reason (optional):');
    if (remarks !== null) {
      this.leaveService.approveLeave(leaveId, 'reject', remarks).subscribe({
        next: (response) => {
          if (response.success) {
            alert('Leave rejected successfully!');
            this.loadLeaves();
          }
        },
        error: (error) => {
          console.error('Error rejecting leave:', error);
          alert('Failed to reject leave');
        }
      });
    }
  }

  deleteLeave(leaveId: number): void {
    if (confirm('Are you sure you want to delete this leave?')) {
      this.leaveService.deleteLeave(leaveId).subscribe({
        next: (response) => {
          if (response.success) {
            alert('Leave deleted successfully!');
            this.loadLeaves();
          }
        },
        error: (error) => {
          console.error('Error deleting leave:', error);
          alert('Failed to delete leave');
        }
      });
    }
  }

  getStatusClass(status: string): string {
    switch (status?.toLowerCase()) {
      case 'approved': return 'badge bg-success';
      case 'rejected': return 'badge bg-danger';
      case 'pending': return 'badge bg-warning';
      default: return 'badge bg-secondary';
    }
  }
}
