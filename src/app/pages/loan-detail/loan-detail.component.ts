import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LoanService } from '../../services/loan.service';
import { Loan } from '../../models/loan';

@Component({
  selector: 'app-loan-detail',
  standalone: true,
  templateUrl: './loan-detail.html',
  styleUrls: ['./loan-detail.css']
})
export class LoanDetailComponent {

  loan?: Loan;

  @ViewChild('qrCanvas', { static: false }) qrCanvas!: ElementRef;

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
