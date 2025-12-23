import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersService } from '../../services/users.service';

@Component({
  standalone: true,
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css'],
  imports: [CommonModule],
})
export class UsersComponent implements OnInit {
  
  users: any[] = [];
  roles = ['viewer', 'contributor', 'manager', 'superadmin'];

  userService = inject(UsersService);

  ngOnInit() {
  this.userService.getUsers().subscribe({
    next: res => this.users = res,
    error: err => console.error(err)
  });
}


  changeRole(userId: string, role: string) {
  this.userService.updateUserRole(userId, role).subscribe(() => {
    alert('Role updated');
  });
}
}
