import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RoleService } from '../../services/role.service';

@Component({
  standalone: true,
  selector: 'app-role-create',
  templateUrl: './role-create.component.html',
  imports: [CommonModule, FormsModule]
})
export class RoleCreateComponent {

  name = '';
  permissions: string[] = [];

  allPermissions = ['create', 'edit', 'delete', 'publish', 'view'];

  roleService = inject(RoleService);

  togglePermission(p: string) {
    this.permissions.includes(p)
      ? this.permissions = this.permissions.filter(x => x !== p)
      : this.permissions.push(p);
  }

  createRole() {
    this.roleService.createRole({
      name: this.name,
      permissions: this.permissions
    }).subscribe(() => {
      alert('Role created');
      this.name = '';
      this.permissions = [];
    });
  }
}
