import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-card-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ng-content></ng-content>`,
  styles: `
    :host {
      display: flex;
      align-items: center;
      padding: 16px 20px;
      border-top: 1px solid var(--color-gray-200, #e5e7eb);
      gap: 12px;
    }

    :host(.card-footer--transparent) {
      border-top: none;
      background: transparent;
    }

    :host(.card-footer--muted) {
      background: var(--color-gray-100, #f3f4f6);
    }

    :host ::ng-deep p {
      margin: 0;
      font-family: var(--font-family-base, 'Inter', sans-serif);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
      color: var(--color-gray-500, #6b7280);
    }
  `,
  host: {
    '[class.card-footer--transparent]': 'transparent()',
    '[class.card-footer--muted]': 'muted()',
    cardFooter: '',
  },
})
export class CardFooterComponent {
  transparent = input(false);
  muted = input(false);
}
