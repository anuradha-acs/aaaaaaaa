
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Company {
  COMPID?: number;
  COMPNAME: string;
  COMPDESC?: string;
}

export interface CompanyResponse {
  success: boolean;
  data?: Company[];
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CompanyService {
  private apiUrl = '/api/company';

  constructor(private http: HttpClient) {}

  getCompanies(): Observable<CompanyResponse> {
    return this.http.get<CompanyResponse>(`${this.apiUrl}/list.php`);
  }

  getCompany(id: number): Observable<Company> {
    return this.http.get<Company>(`${this.apiUrl}/get.php?id=${id}`);
  }

  createCompany(company: Company): Observable<any> {
    return this.http.post(`${this.apiUrl}/create.php`, company);
  }

  updateCompany(id: number, company: Company): Observable<any> {
    return this.http.put(`${this.apiUrl}/update.php?id=${id}`, company);
  }

  deleteCompany(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete.php?id=${id}`);
  }
}
