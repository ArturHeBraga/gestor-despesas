import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { ExpenseService, Expense } from '../../services/expense';
import { CurrencyBrlPipe } from '../../pipes/currency-brl';

@Component({
  selector: 'app-expense-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, CurrencyBrlPipe, DatePipe],
  templateUrl: './expense-detail.html',
  styleUrls: ['./expense-detail.css']
})
export class ExpenseDetailComponent {
  item?: Expense;

  constructor(private route: ActivatedRoute, private svc: ExpenseService, private router: Router) {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) this.item = this.svc.getById(id);
    if (!this.item) this.router.navigate(['/expenses']);
  }
}
