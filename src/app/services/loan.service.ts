// src/app/services/loan.service.ts
import { Injectable } from '@angular/core';
import { Loan } from '../models/loan';

@Injectable({
  providedIn: 'root',
})
export class LoanService {
  constructor() {}

  // =========================
  // utilidades internas
  // =========================

  private loadLoans(): Loan[] {
    return JSON.parse(localStorage.getItem('loans') || '[]');
  }

  private saveLoans(loans: Loan[]): void {
    localStorage.setItem('loans', JSON.stringify(loans));
  }

  // =========================
  // crear / actualizar
  // =========================

  create(loan: Loan): void {
    const loans = this.loadLoans();
    loans.push(loan);
    this.saveLoans(loans);
  }

  update(loan: Loan): void {
    const loans = this.loadLoans();
    const index = loans.findIndex(l => l.code === loan.code);
    if (index !== -1) {
      loans[index] = loan;
      this.saveLoans(loans);
    }
  }

  // =========================
  // obtener por filtros
  // =========================

  // Préstamos creados por un usuario (propietario)
  getCreatedBy(email: string): Loan[] {
    const loans = this.loadLoans();
    return loans.filter(l => l.ownerEmail === email);
  }

  // Deudas de un usuario (deudor) que NO estén pagadas
  getMyDebts(name: string): Loan[] {
    const loans = this.loadLoans();
    return loans.filter(l => l.debtorName === name && l.status !== 'Pagado');
  }

  // Obtener préstamo por código
  getByCode(code: string): Loan | undefined {
    const loans = this.loadLoans();
    return loans.find(l => l.code === code);
  }
}
