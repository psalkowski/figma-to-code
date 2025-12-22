import type { Meta, StoryObj } from '@storybook/angular';
import { RangeInputShowcaseComponent } from '../../app/components/range-input-showcase/range-input-showcase.component';

const meta: Meta<RangeInputShowcaseComponent> = {
  title: 'Design System/RangeInputShowcase',
  component: RangeInputShowcaseComponent,
};

export default meta;
type Story = StoryObj<RangeInputShowcaseComponent>;

export const Default: Story = {};

export const FigmaMatch: Story = {
  parameters: {
    layout: 'fullscreen',
  },
};
