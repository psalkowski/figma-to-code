import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-card-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="card-header__content">
      @if (title()) {
        <h3 class="card-header__title">{{ title() }}</h3>
      }
      @if (subtitle()) {
        <p class="card-header__subtitle">{{ subtitle() }}</p>
      }
    </div>
    <ng-content></ng-content>
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 20px;
      border-bottom: 1px solid var(--color-gray-200, #e5e7eb);
      gap: 12px;
    }

    :host(.card-header--background) {
      background: var(--color-gray-100, #f3f4f6);
    }

    :host(.card-header--no-border) {
      border-bottom: none;
    }

    .card-header__content {
      flex: 1;
      min-width: 0;
    }

    .card-header__title {
      margin: 0;
      font-family: var(--font-family-base, 'Inter', sans-serif);
      font-size: 16px;
      font-weight: 600;
      line-height: 24px;
      color: var(--color-gray-700, #374151);
    }

    .card-header__subtitle {
      margin: 0;
      font-family: var(--font-family-base, 'Inter', sans-serif);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
      color: var(--color-gray-500, #6b7280);
    }
  `,
  host: {
    '[class.card-header--background]': 'background()',
    '[class.card-header--no-border]': 'noBorder()',
    cardHeader: '',
  },
})
export class CardHeaderComponent {
  title = input<string>();
  subtitle = input<string>();
  background = input(false);
  noBorder = input(false);
}
