import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RangeSliderComponent } from '../range-slider/range-slider.component';

@Component({
  selector: 'app-range-input-showcase',
  standalone: true,
  imports: [RangeSliderComponent],
  templateUrl: './range-input-showcase.component.html',
  styleUrl: './range-input-showcase.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RangeInputShowcaseComponent {}
