import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-input-group',
  standalone: true,
  templateUrl: './input-group.component.html',
  styleUrl: './input-group.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputGroupComponent {
  prependText = input<string | null>(null);
  appendText = input<string | null>(null);
  placeholder = input<string>('');
}
