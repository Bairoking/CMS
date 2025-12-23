import { Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { NotAuthorizedComponent } from './pages/not-authorized/not-authorized.component';
import { LayoutComponent } from './layout/layout.component';

import { authGuard } from './guards/auth-guard';
import { roleGuard } from './guards/role-guard';

export const routes: Routes = [

  // PUBLIC
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // PROTECTED APP
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [

      { path: 'dashboard', component: DashboardComponent },

      {
        path: 'articles/create',
        loadComponent: () =>
          import('./pages/articles/create-article/create-article.component')
            .then(m => m.CreateArticleComponent),
        canActivate: [roleGuard(['superadmin', 'manager', 'contributor'])]
      },

      {
        path: 'articles/edit/:id',
        loadComponent: () =>
          import('./pages/articles/edit-article/edit-article.component')
            .then(m => m.EditArticleComponent),
        canActivate: [roleGuard(['superadmin', 'manager', 'contributor'])]
      },

      {
        path: 'articles/pending',
        loadComponent: () =>
          import('./pages/articles/pending-articles/pending-articles.component')
            .then(m => m.PendingArticlesComponent),
        canActivate: [roleGuard(['superadmin', 'manager'])]
      },

      {
        path: 'admin/users',
        loadComponent: () =>
          import('./admin/users/users.component')
            .then(m => m.UsersComponent),
        canActivate: [roleGuard(['superadmin', 'manager'])]
      },

      {
        path: 'admin/roles/create',
        loadComponent: () =>
          import('./admin/role-create/role-create.component')
           .then(m => m.RoleCreateComponent),
        canActivate: [roleGuard(['superadmin'])]
      },

    ]
  },

  { path: 'not-authorized', component: NotAuthorizedComponent },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];
