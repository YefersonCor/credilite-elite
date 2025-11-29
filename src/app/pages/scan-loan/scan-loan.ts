import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoanService } from '../../services/loan.service';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-scan-loan',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './scan-loan.html',
  styleUrls: ['./scan-loan.css'],
})
export class ScanLoan {

  code: string = '';
  error: string = '';

  constructor(
    private loanService: LoanService,
    private router: Router
  ) {}

  search() {
    this.error = '';

    if (this.code.length < 3) {
      this.error = 'Ingresa un código válido.';
      return;
    }

    const loan = this.loanService.getByCode(this.code);

    if (!loan) {
      this.error = 'No se encontró ningún préstamo con ese código.';
      return;
    }

    this.router.navigate(['/loan', this.code]);
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}
