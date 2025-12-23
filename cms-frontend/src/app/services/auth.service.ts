import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { jwtDecode } from 'jwt-decode';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);

  // -------------------------
  // PLATFORM CHECK
  // -------------------------
  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  // -------------------------
  // AUTH API CALLS
  // -------------------------
  login(data: { email: string; password: string }): Observable<any> {
    return this.http.post(`${environment.apiUrl}/auth/login`, data);
  }

  register(data: FormData): Observable<any> {
    return this.http.post(`${environment.apiUrl}/auth/register`, data);
  }

  logout(): void {
    if (!this.isBrowser()) return;
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }

  saveTokens(access: string, refresh: string): void {
    if (!this.isBrowser()) return;
    localStorage.setItem('accessToken', access);
    localStorage.setItem('refreshToken', refresh);
  }

  getAccessToken(): string | null {
    if (!this.isBrowser()) return null;
    return localStorage.getItem('accessToken');
  }

  // -------------------------
  // ROLE + PERMISSIONS
  // -------------------------
  getRole(): string | null {
    const token = this.getAccessToken();
    if (!token) return null;

    try {
      const decoded: any = jwtDecode(token);
      return decoded.role ?? null;
    } catch {
      return null;
    }
  }

  hasPermission(permission: string): boolean {
    const role = this.getRole();
    if (!role) return false;

    const rolePermissions: Record<string, string[]> = {
      superadmin: ['create', 'edit', 'delete', 'publish', 'view'],
      manager: ['create', 'edit', 'delete', 'publish', 'view'],
      contributor: ['create', 'edit', 'delete', 'view'],
      viewer: ['view']
    };

    return rolePermissions[role]?.includes(permission) ?? false;
  }

  isLoggedIn(): boolean {
    return !!this.getAccessToken();
  }
}
