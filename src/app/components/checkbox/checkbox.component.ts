import { ChangeDetectionStrategy, Component, input, output, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-checkbox',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './checkbox.component.html',
  styleUrl: './checkbox.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckboxComponent {
  checked = input<boolean>(false);
  label = input<string>('');
  description = input<string>('');
  disabled = input<boolean>(false);

  checkedChange = output<boolean>();

  boxClass = computed(() => ({
    'checkbox-box': true,
    'checkbox-box--checked': this.checked(),
    'checkbox-box--disabled': this.disabled(),
  }));

  toggle() {
    if (!this.disabled()) {
      this.checkedChange.emit(!this.checked());
    }
  }
}
