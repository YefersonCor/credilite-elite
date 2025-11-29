import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgIf, NgFor, NgClass, DatePipe, DecimalPipe } from '@angular/common';
import { Loan } from '../../models/loan';
import { LoanService } from '../../services/loan.service';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-history',
  standalone: true,
  templateUrl: './history.html',
  styleUrls: ['./history.css'],
  imports: [
    NgIf,
    NgFor,
    NgClass,
    DatePipe,
    DecimalPipe
  ]
})
export class HistoryComponent {

  createdLoans: Loan[] = [];
  myDebts: Loan[] = [];

  constructor(
    private router: Router,
    private loanService: LoanService,
    private auth: AuthService
  ) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    const session = this.auth.getSession();
    const email = session?.email || '';
    const name = session?.name || '';

    this.createdLoans = this.loanService.getCreatedBy(email);
    this.myDebts = this.loanService.getMyDebts(name);
  }

  goBack() {
    this.router.navigate(['/home']);
  }

  openDetail(code: string) {
    this.router.navigate(['/loan', code]);
  }
}
