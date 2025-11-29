import { Routes } from '@angular/router';

// PAGES
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Home } from './pages/home/home';
import { CreateLoan } from './pages/create-loan/create-loan';
import { LoanDetailComponent } from './pages/loan-detail/loan-detail';
import { ScanLoan } from './pages/scan-loan/scan-loan';
import { HistoryComponent } from './pages/history/history';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'login', component: Login },   // ✅ AÑADIR ESTO
  { path: 'register', component: Register },
  { path: 'home', component: Home },
  { path: 'create-loan', component: CreateLoan },
  { path: 'loan/:code', component: LoanDetailComponent },
  { path: 'scan-loan', component: ScanLoan },
  { path: 'history', component: HistoryComponent },
];

