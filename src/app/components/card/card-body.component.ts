import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-card-body',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (title()) {
      <h3 class="card-body__title">{{ title() }}</h3>
    }
    <ng-content></ng-content>
  `,
  styles: `
    :host {
      display: block;
      padding: 16px 20px;
    }

    .card-body__title {
      margin: 0 0 16px 0;
      font-family: var(--font-family-base, 'Inter', sans-serif);
      font-size: 16px;
      font-weight: 600;
      line-height: 24px;
      color: var(--color-gray-700, #374151);
    }

    :host ::ng-deep p {
      margin: 0;
      font-family: var(--font-family-base, 'Inter', sans-serif);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
      color: var(--color-gray-700, #374151);
    }
  `,
})
export class CardBodyComponent {
  title = input<string>();
}
