import type { Meta, StoryObj } from '@storybook/angular';
import { ToggleSwitchComponent } from '../../app/components/toggle-switch/toggle-switch.component';

const meta: Meta<ToggleSwitchComponent> = {
  title: 'Design System/ToggleSwitch',
  component: ToggleSwitchComponent,
  argTypes: {
    checked: { control: 'boolean' },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<ToggleSwitchComponent>;

export const Default: Story = {
  args: {
    checked: false,
    label: 'Toggle option',
  },
};

export const Checked: Story = {
  args: {
    checked: true,
    label: 'Enabled option',
  },
};

export const Unchecked: Story = {
  args: {
    checked: false,
    label: 'Disabled option',
  },
};

export const WithoutLabel: Story = {
  args: {
    checked: true,
    label: '',
  },
};

export const Disabled: Story = {
  args: {
    checked: false,
    label: 'Disabled toggle',
    disabled: true,
  },
};

export const FigmaMatch: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  render: () => ({
    template: `
      <div style="
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 394px;
        height: 112px;
        padding: 0;
        font-family: 'Inter', sans-serif;
      ">
        <div style="
          display: flex;
          align-items: center;
          height: 20px;
        ">
          <span style="
            font-family: 'Inter', sans-serif;
            font-weight: 500;
            font-size: 14px;
            line-height: 20px;
            color: #374151;
          ">Toggle switches</span>
        </div>
        <div style="
          display: flex;
          flex-direction: column;
          gap: 12px;
        ">
          <app-toggle-switch [checked]="true" label="Option 1"></app-toggle-switch>
          <app-toggle-switch [checked]="false" label="Option 2"></app-toggle-switch>
          <app-toggle-switch [checked]="false" label="Option 3"></app-toggle-switch>
        </div>
      </div>
    `,
  }),
};
