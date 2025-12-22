import { ChangeDetectionStrategy, Component, input, output, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toggle-switch',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toggle-switch.component.html',
  styleUrl: './toggle-switch.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToggleSwitchComponent {
  checked = input<boolean>(false);
  label = input<string>('');
  disabled = input<boolean>(false);

  checkedChange = output<boolean>();

  trackClass = computed(() => ({
    'toggle-track': true,
    'toggle-track--checked': this.checked(),
    'toggle-track--disabled': this.disabled(),
  }));

  toggle() {
    if (!this.disabled()) {
      this.checkedChange.emit(!this.checked());
    }
  }
}
