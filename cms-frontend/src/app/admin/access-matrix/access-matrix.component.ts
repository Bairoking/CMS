import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoleService, Role } from '../../services/role.service';

@Component({
  standalone: true,
  selector: 'app-access-matrix',
  templateUrl: './access-matrix.component.html',
  styleUrls: ['./access-matrix.component.css'],
  imports: [CommonModule]
})
export class AccessMatrixComponent implements OnInit {

  private roleService = inject(RoleService);

  // Permissions shown as columns
  permissions = ['create', 'edit', 'delete', 'publish', 'view'];

  roles: Role[] = [];

  ngOnInit(): void {
    this.loadRoles();
  }

  // -------------------------
  // LOAD ROLES
  // -------------------------
  loadRoles(): void {
    this.roleService.getRoles().subscribe({
      next: (roles: Role[]) => {
        this.roles = roles;
      },
      error: (err: any) => {
        console.error('Failed to load roles', err);
      }
    });
  }

  // -------------------------
  // CHECK PERMISSION
  // -------------------------
  hasPermission(role: Role, perm: string): boolean {
    return role.permissions?.includes(perm) || false;
  }

  // -------------------------
  // TOGGLE PERMISSION
  // -------------------------
 togglePermission(role: Role, perm: string): void {
  const permissions = new Set(role.permissions || []);

  permissions.has(perm)
    ? permissions.delete(perm)
    : permissions.add(perm);

  const updatedPermissions = Array.from(permissions);

  this.roleService.updateRolePermissions(role.id, updatedPermissions)
    .subscribe({
      next: () => {
        role.permissions = updatedPermissions;
      },
      error: (err) => {
        console.error('Permission update failed', err);
      }
    });
}

}
