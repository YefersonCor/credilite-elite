import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {

  userName: string = 'Usuario';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {
    const session = this.auth.getSession();
    this.userName = session?.name || 'Usuario';
  }

  goCreateLoan() {
    this.router.navigate(['/create-loan']);
  }

  goHistory() {
    this.router.navigate(['/history']);
  }

  goScan() {
    this.router.navigate(['/scan-loan']);
  }

  logout() {
  console.log("🔥 CLICK EN LOGOUT");
  this.auth.logout();
  this.router.navigate(['/login']);
}

}
