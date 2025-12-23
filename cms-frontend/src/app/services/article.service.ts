import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {

  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/articles`;

  // -------------------------
  // CREATE
  // -------------------------
  create(data: FormData | any): Observable<any> {
    return this.http.post(this.baseUrl, data);
  }

  // -------------------------
  // UPDATE
  // -------------------------
  update(id: string, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, data);
  }

  // -------------------------
  // DELETE
  // -------------------------
  delete(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  // -------------------------
  // READ
  // -------------------------
  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }

  getPublished(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}?published=true`);
  }

  getById(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  // -------------------------
  // PUBLISH CONTROL
  // -------------------------
  publish(id: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/${id}/publish`, {});
  }

  unpublish(id: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/${id}/unpublish`, {});
  }
}
