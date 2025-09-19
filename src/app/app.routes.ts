import { Routes } from '@angular/router';
import { ExpensesListComponent } from './pages/expenses-list/expenses-list';
import { ExpenseFormComponent } from './pages/expense-form/expense-form';
import { ExpenseDetailComponent } from './pages/expense-detail/expense-detail';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'expenses' },
  { path: 'expenses', component: ExpensesListComponent },
  { path: 'expenses/new', component: ExpenseFormComponent },
  { path: 'expenses/:id', component: ExpenseDetailComponent },
  { path: '**', redirectTo: 'expenses' },
];
