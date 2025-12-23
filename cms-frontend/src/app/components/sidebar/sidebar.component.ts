import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  imports: [CommonModule, RouterLink]
})
export class SidebarComponent implements OnInit {

  role: string | null = null;

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.role = this.auth.getRole();
  }

  can(permission: string): boolean {
    return this.auth.hasPermission(permission);
  }

  //  LOGOUT (THIS IS THE FIX)
  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
