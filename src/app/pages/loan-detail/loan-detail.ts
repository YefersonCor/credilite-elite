import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LoanService } from '../../services/loan.service';
import { Loan } from '../../models/loan';

// Import NECESARIO para usar *ngIf
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-loan-detail',
  standalone: true,
  imports: [NgIf],  // 👈 IMPORTANTE
  templateUrl: './loan-detail.html',
  styleUrls: ['./loan-detail.css'],
})
export class LoanDetailComponent {

  loan?: Loan;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private loanService: LoanService
  ) {}

  ngOnInit() {
    const code = this.route.snapshot.paramMap.get('code');

    if (code) {
      this.loan = this.loanService.getByCode(code);
    }
  }

  goBack() {
    this.router.navigate(['/history']);
  }
}
