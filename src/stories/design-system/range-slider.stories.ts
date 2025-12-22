import type { Meta, StoryObj } from '@storybook/angular';
import { RangeSliderComponent } from '../../app/components/range-slider/range-slider.component';

const meta: Meta<RangeSliderComponent> = {
  title: 'Design System/RangeSlider',
  component: RangeSliderComponent,
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 0.01 } },
    minValue: { control: { type: 'number' } },
    maxValue: { control: { type: 'number' } },
    color: {
      control: 'select',
      options: ['blue', 'green'],
    },
    showFill: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<RangeSliderComponent>;

export const Default: Story = {
  args: {
    value: 50,
    showFill: true,
    color: 'blue',
  },
};

export const NoFill: Story = {
  args: {
    value: 38.22,
    showFill: false,
    color: 'blue',
  },
};

export const BlueFilled: Story = {
  args: {
    value: 17.28,
    showFill: true,
    color: 'blue',
  },
};

export const GreenFilled: Story = {
  args: {
    value: 40.84,
    showFill: true,
    color: 'green',
  },
};

export const RangeSelection: Story = {
  args: {
    minValue: 61.78,
    maxValue: 82.20,
    showFill: true,
    color: 'blue',
  },
};
