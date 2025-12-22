import type { Meta, StoryObj } from '@storybook/angular';
import { BadgeComponent } from '../../app/components/badge/badge.component';

const meta: Meta<BadgeComponent> = {
  title: 'Design System/Badge',
  component: BadgeComponent,
  argTypes: {
    label: { control: 'text' },
    count: { control: 'text' },
    color: {
      control: 'select',
      options: [
        'default',
        'blue',
        'azure',
        'indigo',
        'purple',
        'pink',
        'red',
        'orange',
        'yellow',
        'lime',
        'green',
        'teal',
        'cyan',
        'dark',
        'light',
      ],
    },
  },
};

export default meta;
type Story = StoryObj<BadgeComponent>;

export const Default: Story = {
  args: {
    label: 'Default badge',
    count: '1',
    color: 'default',
  },
};

export const Blue: Story = {
  args: {
    label: 'Blue badge',
    count: '2',
    color: 'blue',
  },
};

export const Azure: Story = {
  args: {
    label: 'Azure badge',
    count: '3',
    color: 'azure',
  },
};

export const Indigo: Story = {
  args: {
    label: 'Indigo badge',
    count: '4',
    color: 'indigo',
  },
};

export const Purple: Story = {
  args: {
    label: 'Purple badge',
    count: '5',
    color: 'purple',
  },
};

export const Pink: Story = {
  args: {
    label: 'Pink badge',
    count: '6',
    color: 'pink',
  },
};

export const Red: Story = {
  args: {
    label: 'Red badge',
    count: '7',
    color: 'red',
  },
};

export const Orange: Story = {
  args: {
    label: 'Orange badge',
    count: '8',
    color: 'orange',
  },
};

export const Yellow: Story = {
  args: {
    label: 'Yellow badge',
    count: '9',
    color: 'yellow',
  },
};

export const Lime: Story = {
  args: {
    label: 'Lime badge',
    count: '10',
    color: 'lime',
  },
};

export const Green: Story = {
  args: {
    label: 'Green badge',
    count: '11',
    color: 'green',
  },
};

export const Teal: Story = {
  args: {
    label: 'Teal badge',
    count: '12',
    color: 'teal',
  },
};

export const Cyan: Story = {
  args: {
    label: 'Cyan badge',
    count: '13',
    color: 'cyan',
  },
};

export const Dark: Story = {
  args: {
    label: 'Dark badge',
    count: '14',
    color: 'dark',
  },
};

export const Light: Story = {
  args: {
    label: 'Light badge',
    count: '15',
    color: 'light',
  },
};

export const FigmaMatch: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    label: 'Blue badge',
    count: '2',
    color: 'blue',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding: 0; margin: 0; display: inline-block;">
        <app-badge [label]="label" [count]="count" [color]="color"></app-badge>
      </div>
    `,
  }),
};
