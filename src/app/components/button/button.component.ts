import { Component, Input } from '@angular/core';

export type ButtonColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'dark' | 'light';
export type ButtonVariant = 'solid' | 'outline' | 'ghost';
export type ButtonShape = 'default' | 'square' | 'pill';

@Component({
  selector: 'app-button',
  standalone: true,
  template: `<ng-content></ng-content>`,
  styleUrl: './button.component.scss',
  host: {
    '[class]': 'hostClasses',
    '[attr.disabled]': 'disabled || null',
    '[class.btn-disabled]': 'disabled'
  }
})
export class ButtonComponent {
  @Input() color: ButtonColor = 'primary';
  @Input() variant: ButtonVariant = 'solid';
  @Input() shape: ButtonShape = 'default';
  @Input() disabled = false;

  get hostClasses(): string {
    return `btn btn-${this.color} btn-${this.variant} btn-${this.shape}`;
  }
}
