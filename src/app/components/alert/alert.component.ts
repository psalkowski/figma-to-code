import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type AlertType = 'error' | 'warning' | 'success' | 'info';

@Component({
  selector: 'app-alert',
  standalone: true,
  templateUrl: './alert.component.html',
  styleUrl: './alert.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.alert--error]': 'type() === "error"',
    '[class.alert--warning]': 'type() === "warning"',
    '[class.alert--success]': 'type() === "success"',
    '[class.alert--info]': 'type() === "info"',
  },
})
export class AlertComponent {
  type = input<AlertType>('info');
  message = input.required<string>();
}
