import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class Register {

  name = '';
  email = '';
  password = '';
  error = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  register() {
    this.error = '';

    const msg = this.auth.register({
      name: this.name,
      email: this.email,
      password: this.password
    });

    if (msg) {
      this.error = msg;
      return;
    }

    this.router.navigate(['/home']);
  }

  goLogin() {
    this.router.navigate(['/']);
  }

}
