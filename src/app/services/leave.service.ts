import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Leave, LeaveResponse, LeaveListResponse } from '../models/leave.model';

@Injectable({
  providedIn: 'root'
})
export class LeaveService {
  private apiUrl = '/api/leave';

  constructor(private http: HttpClient) {}

  getLeaves(): Observable<LeaveListResponse> {
    return this.http.get<LeaveListResponse>(`${this.apiUrl}/list.php`);
  }

  getLeave(id: number): Observable<LeaveResponse> {
    return this.http.get<LeaveResponse>(`${this.apiUrl}/get.php?id=${id}`);
  }

  createLeave(leave: Leave): Observable<any> {
    return this.http.post(`${this.apiUrl}/create.php`, leave);
  }

  updateLeave(id: number, leave: Leave): Observable<any> {
    return this.http.put(`${this.apiUrl}/update.php?id=${id}`, leave);
  }

  applyLeave(leaveData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/apply.php`, leaveData);
  }

  approveLeave(leaveId: number, action: string, remarks?: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/approve.php`, {
      LEAVE_ID: leaveId,
      action: action,
      remarks: remarks || ''
    });
  }

  deleteLeave(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete.php?id=${id}`);
  }
}