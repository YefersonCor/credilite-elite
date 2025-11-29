import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';

import { LoanService } from '../../services/loan.service';
    // ✅ IMPORT CORRECTO
import { AuthService } from '../../services/auth';
import { Loan } from '../../models/loan';              // ✅ IMPORT MODELO

@Component({
  selector: 'app-create-loan',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './create-loan.html',
  styleUrls: ['./create-loan.css']
})
export class CreateLoan {

  amount!: number;
  interestRate!: number;
  dueDate!: string;
  debtorName!: string;
  debtorEmail!: string;

  loanCreated = false;
  loanCode = '';
  totalToPay = 0;

  constructor(
    private loanService: LoanService,
    private router: Router
  ) {}

  generateLoan() {
    if (!this.amount || !this.dueDate || !this.debtorName || !this.debtorEmail) return;

    const ownerEmail = localStorage.getItem('userEmail') ?? '';

    const loan: Loan = {
      code: this.generateCode(),
      amount: this.amount,
      interestRate: this.interestRate,
      totalToPay: this.calculateTotal(),
      dueDate: this.dueDate,
      createdAt: new Date().toISOString(),
      debtorName: this.debtorName,
      debtorEmail: this.debtorEmail,
      ownerEmail: ownerEmail,
      status: 'Pendiente'
    };

    this.loanService.create(loan);

    this.loanCreated = true;
    this.loanCode = loan.code;
    this.totalToPay = loan.totalToPay;
  }

  generateCode(): string {
    return 'L' + Math.floor(Math.random() * 90000 + 10000);
  }

  calculateTotal(): number {
    const interest = (this.amount * this.interestRate) / 100;
    return this.amount + interest;
  }

  goHome() {
    this.router.navigate(['/home']);
  }
}
