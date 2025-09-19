import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type PaymentType = 'Credito' | 'Debito' | 'Pix';

export interface Expense {
  id: string;
  valor: number;
  categoria: 'Alimentação' | 'Transporte' | 'Lazer' | 'Saúde' | 'Educação' | 'Moradia' | 'Outros';
  tipoPagamento: PaymentType;
  data: string;
  descricao: string;
}

const KEY = 'expenses';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private _items = new BehaviorSubject<Expense[]>(this.load());
  items$ = this._items.asObservable();

  private load(): Expense[] {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
    return [];
  }

  private persist(list: Expense[]) {
    localStorage.setItem(KEY, JSON.stringify(list));
    this._items.next(list);
  }

  getAll(): Expense[] { return this._items.value; }

  getById(id: string): Expense | undefined {
    return this._items.value.find(x => x.id === id);
  }

  add(exp: Omit<Expense, 'id'>) {
    const novo: Expense = { ...exp, id: crypto.randomUUID() };
    this.persist([novo, ...this._items.value]);
  }

  update(id: string, patch: Partial<Expense>) {
    const list = this._items.value.map(x => x.id === id ? { ...x, ...patch } : x);
    this.persist(list);
  }

  remove(id: string) {
    this.persist(this._items.value.filter(x => x.id !== id));
  }
}
