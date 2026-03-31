import { Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  templateUrl: './empty-state.html'
})
export class EmptyStateComponent {
  readonly title = input('Sin datos');
  readonly description = input('Todavía no hay información para mostrar.');
}