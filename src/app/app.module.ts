import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LeaveListComponent } from './components/leave-list/leave-list.component';
import { LeaveFormComponent } from './components/leave-form/leave-form.component';
import { EmployeeListComponent } from './components/employee-list/employee-list.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { LeaveManagementComponent } from './components/leave-management/leave-management.component';
import { CompanyManagementComponent } from './components/company-management/company-management.component';
import { DepartmentManagementComponent } from './components/department-management/department-management.component';
import { LeaveTypeManagementComponent } from './components/leave-type-management/leave-type-management.component';
import { EmployeeManagementComponent } from './components/employee-management/employee-management.component';

import { AuthService } from './services/auth.service';
import { LeaveService } from './services/leave.service';
import { EmployeeService } from './services/employee.service';
import { AuthGuard } from './guards/auth.guard';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    LeaveListComponent,
    LeaveFormComponent,
    EmployeeListComponent,
    NavbarComponent,
    LeaveManagementComponent,
    CompanyManagementComponent,
    DepartmentManagementComponent,
    LeaveTypeManagementComponent,
    EmployeeManagementComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule
  ],
  providers: [
    AuthService,
    LeaveService,
    EmployeeService,
    AuthGuard
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }