import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { NgClass } from '@angular/common';

export type CardVariant = 'default' | 'borderless' | 'stacked';
export type CardStatusPosition = 'none' | 'top' | 'bottom' | 'left';
export type CardStatusColor = 'primary' | 'success' | 'warning' | 'danger' | 'info';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [NgClass],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'card',
    '[class.card--borderless]': 'variant() === "borderless"',
    '[class.card--stacked]': 'variant() === "stacked"',
    '[class.card--hover]': 'hoverable()',
    '[class.card--active]': 'active()',
    '[class.card--inactive]': 'inactive()',
  },
})
export class CardComponent {
  variant = input<CardVariant>('default');
  statusPosition = input<CardStatusPosition>('none');
  statusColor = input<CardStatusColor>('primary');
  hoverable = input(false);
  active = input(false);
  inactive = input(false);
}
