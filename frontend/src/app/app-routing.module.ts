import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { ListComponent } from './features/transactions/list/list.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { AnalyticsComponent } from './features/analytics/analytics.component';
import { LayoutComponent } from './shared/layout/layout.component';
import { AddComponent } from './features/transactions/add/add.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';

const routes: Routes = [

  //Redirect FIRST
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Auth
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Main App
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent},
      { path: 'transactions', component: ListComponent },
      { path: 'add', component: AddComponent },
      { path: 'analytics', component: AnalyticsComponent }
    ]
  },

  // ❌ fallback
  { path: '**', redirectTo: 'login' }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
