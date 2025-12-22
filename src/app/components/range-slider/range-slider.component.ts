import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type SliderColor = 'blue' | 'green';

@Component({
  selector: 'app-range-slider',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './range-slider.component.html',
  styleUrl: './range-slider.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RangeSliderComponent {
  value = input<number>(0);
  minValue = input<number | null>(null);
  maxValue = input<number | null>(null);
  color = input<SliderColor>('blue');
  showFill = input<boolean>(true);

  isRangeSlider = computed(() => this.minValue() !== null && this.maxValue() !== null);

  handlePosition = computed(() => {
    if (this.isRangeSlider()) {
      return 0;
    }
    return (this.value() / 100) * 382;
  });

  minHandlePosition = computed(() => {
    const min = this.minValue();
    if (min === null) return 0;
    return (min / 100) * 382;
  });

  maxHandlePosition = computed(() => {
    const max = this.maxValue();
    if (max === null) return 0;
    return (max / 100) * 382;
  });

  fillWidth = computed(() => {
    if (this.isRangeSlider()) {
      return this.maxHandlePosition() - this.minHandlePosition();
    }
    return this.handlePosition() + 6;
  });

  fillLeft = computed(() => {
    if (this.isRangeSlider()) {
      return this.minHandlePosition() + 6;
    }
    return 0;
  });

  colorHex = computed(() => {
    return this.color() === 'green' ? '#2FB344' : '#066FD1';
  });
}
