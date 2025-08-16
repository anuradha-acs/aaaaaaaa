
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Department {
  DEPTID?: number;
  DEPTNAME: string;
  DEPTDESC?: string;
  COMPID?: number;
}

export interface DepartmentResponse {
  success: boolean;
  data?: Department[];
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {
  private apiUrl = '/api/department';

  constructor(private http: HttpClient) {}

  getDepartments(): Observable<DepartmentResponse> {
    return this.http.get<DepartmentResponse>(`${this.apiUrl}/list.php`);
  }

  getDepartment(id: number): Observable<Department> {
    return this.http.get<Department>(`${this.apiUrl}/get.php?id=${id}`);
  }

  createDepartment(department: Department): Observable<any> {
    return this.http.post(`${this.apiUrl}/create.php`, department);
  }

  updateDepartment(id: number, department: Department): Observable<any> {
    return this.http.put(`${this.apiUrl}/update.php?id=${id}`, department);
  }

  deleteDepartment(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete.php?id=${id}`);
  }
}
