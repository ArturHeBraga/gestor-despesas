import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { ExpenseService, Expense } from '../../services/expense';
import { CurrencyBrlPipe } from '../../pipes/currency-brl';

@Component({
  selector: 'app-expenses-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, CurrencyBrlPipe, DatePipe],
  templateUrl: './expenses-list.html',
  styleUrls: ['./expenses-list.css']
})
export class ExpensesListComponent implements OnInit, OnDestroy {
  private sub?: Subscription;
  all: Expense[] = [];
  filtered: Expense[] = [];

  categorias: Expense['categoria'][] = ['Alimentação','Transporte','Lazer','Saúde','Educação','Moradia','Outros'];
  categoria: Expense['categoria'] | 'Todas' = 'Todas';
  start?: string;
  end?: string;
  search = '';

  constructor(private svc: ExpenseService) {}

  ngOnInit(): void {
    this.sub = this.svc.items$.subscribe(list => { this.all = list; this.applyFilters(); });
  }
  ngOnDestroy(): void { this.sub?.unsubscribe(); }

  applyFilters() {
    let data = [...this.all];
    if (this.categoria !== 'Todas') data = data.filter(x => x.categoria === this.categoria);
    if (this.start) data = data.filter(x => x.data >= this.start!);
    if (this.end)   data = data.filter(x => x.data <= this.end!);
    if (this.search.trim()) {
      const q = this.search.toLowerCase();
      data = data.filter(x =>
        (x.descricao || '').toLowerCase().includes(q) ||
        x.tipoPagamento.toLowerCase().includes(q)
      );
    }
    data.sort((a,b) => b.data.localeCompare(a.data));
    this.filtered = data;
  }

  remove(id: string) {
    if (confirm('Excluir esta despesa?')) this.svc.remove(id);
  }
}
