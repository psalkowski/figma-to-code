import type { Meta, StoryObj } from '@storybook/angular';
import { AlertComponent, AlertType } from '../../app/components/alert/alert.component';

const meta: Meta<AlertComponent> = {
  title: 'Design System/Alert',
  component: AlertComponent,
  argTypes: {
    type: {
      control: 'select',
      options: ['error', 'warning', 'success', 'info'],
    },
    message: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<AlertComponent>;

export const Error: Story = {
  args: {
    type: 'error',
    message: 'An error occurred!',
  },
};

export const Warning: Story = {
  args: {
    type: 'warning',
    message: 'Some information is missing!',
  },
};

export const Success: Story = {
  args: {
    type: 'success',
    message: 'Completed successfully!',
  },
};

export const Info: Story = {
  args: {
    type: 'info',
    message: 'Just a quick note!',
  },
};

export const FigmaMatch: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 24px; padding: 24px; background: #e5e7eb; width: 640px; height: 328px; box-sizing: border-box;">
        <app-alert type="error" message="An error occurred!"></app-alert>
        <app-alert type="warning" message="Some information is missing!"></app-alert>
        <app-alert type="success" message="Completed successfully!"></app-alert>
        <app-alert type="info" message="Just a quick note!"></app-alert>
      </div>
    `,
    moduleMetadata: {
      imports: [AlertComponent],
    },
  }),
};
