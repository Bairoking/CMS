import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

export interface Role {
  id: string;
  name: string;
  permissions: string[];
}

@Injectable({
  providedIn: 'root'
})
export class RoleService {

  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/roles`;

  // Get all roles
  getRoles(): Observable<Role[]> {
    return this.http.get<Role[]>(this.base);
  }

  // Update a single permission (existing method)
  update(roleName: string, perm: string, value: boolean): Observable<any> {
    return this.http.put(`${this.base}/${roleName}`, { perm, value });
  }

  // Update all permissions for a role (new method for AccessMatrixComponent)
  updateRolePermissions(roleId: string, permissions: string[]): Observable<any> {
    return this.http.put(`${this.base}/${roleId}/permissions`, { permissions });
  }

  createRole(data: { name: string; permissions: string[] }) {
  return this.http.post(`${environment.apiUrl}/roles`, data);
}
}
