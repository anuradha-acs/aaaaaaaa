
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LeaveType {
  LEAVETYPEID?: number;
  LEAVETYPE: string;
  LEAVEDETAILS?: string;
  DAYLEAVE: number;
}

export interface LeaveTypeResponse {
  success: boolean;
  data?: LeaveType[];
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class LeaveTypeService {
  private apiUrl = '/api/leavetype';

  constructor(private http: HttpClient) {}

  getLeaveTypes(): Observable<LeaveTypeResponse> {
    return this.http.get<LeaveTypeResponse>(`${this.apiUrl}/list.php`);
  }

  getLeaveType(id: number): Observable<LeaveType> {
    return this.http.get<LeaveType>(`${this.apiUrl}/get.php?id=${id}`);
  }

  createLeaveType(leaveType: LeaveType): Observable<any> {
    return this.http.post(`${this.apiUrl}/create.php`, leaveType);
  }

  updateLeaveType(id: number, leaveType: LeaveType): Observable<any> {
    return this.http.put(`${this.apiUrl}/update.php?id=${id}`, leaveType);
  }

  deleteLeaveType(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete.php?id=${id}`);
  }
}
