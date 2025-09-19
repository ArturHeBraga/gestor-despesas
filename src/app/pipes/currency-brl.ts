import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'currencyBRL', standalone: true })
export class CurrencyBrlPipe implements PipeTransform {
  transform(value?: number): string {
    const v = typeof value === 'number' ? value : 0;
    return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }
}
