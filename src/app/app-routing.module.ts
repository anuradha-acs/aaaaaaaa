import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LeaveListComponent } from './components/leave-list/leave-list.component';
import { LeaveManagementComponent } from './components/leave-management/leave-management.component';
import { CompanyManagementComponent } from './components/company-management/company-management.component';
import { DepartmentManagementComponent } from './components/department-management/department-management.component';
import { LeaveTypeManagementComponent } from './components/leave-type-management/leave-type-management.component';
import { EmployeeManagementComponent } from './components/employee-management/employee-management.component';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'leaves', component: LeaveListComponent, canActivate: [AuthGuard] },
  { path: 'leave-management', component: LeaveManagementComponent, canActivate: [AuthGuard] },
  { path: 'companies', component: CompanyManagementComponent, canActivate: [AuthGuard] },
  { path: 'departments', component: DepartmentManagementComponent, canActivate: [AuthGuard] },
  { path: 'leave-types', component: LeaveTypeManagementComponent, canActivate: [AuthGuard] },
  { path: 'employees', component: EmployeeManagementComponent, canActivate: [AuthGuard] },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }