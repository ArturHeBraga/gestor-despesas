import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { ExpenseService, Expense } from '../../services/expense';

@Component({
  selector: 'app-expense-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './expense-form.html',
  styleUrls: ['./expense-form.css']
})
export class ExpenseFormComponent implements OnInit {
  categorias: Expense['categoria'][] = ['Alimentação','Transporte','Lazer','Saúde','Educação','Moradia','Outros'];
  form!: FormGroup;

  constructor(private fb: FormBuilder, private svc: ExpenseService, private router: Router) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      valor: [null as number | null, [Validators.required, Validators.min(0.01)]],
      categoria: [null as Expense['categoria'] | null, Validators.required],
      tipoPagamento: ['Debito' as Expense['tipoPagamento'], Validators.required],
      data: [new Date().toISOString().slice(0,10), Validators.required],
      descricao: ['',[Validators.maxLength(200)]],
    });
  }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const payload = this.form.value as Omit<Expense,'id'>;
    this.svc.add(payload);
    this.router.navigate(['/expenses']);
  }
}
