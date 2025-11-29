export interface Loan {
  code: string;
  amount: number;
  interestRate: number;
  totalToPay: number;
  dueDate: string;
  createdAt: string;
  status: string;

  debtorName: string;
  debtorEmail: string;
  ownerEmail: string;
}
