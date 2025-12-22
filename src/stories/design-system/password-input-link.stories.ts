import type { Meta, StoryObj } from '@storybook/angular';
import { PasswordInputLinkComponent } from '../../app/components/password-input-link/password-input-link.component';

const meta: Meta<PasswordInputLinkComponent> = {
  title: 'Design System/PasswordInputLink',
  component: PasswordInputLinkComponent,
  argTypes: {
    label: { control: 'text' },
    value: { control: 'text' },
    linkText: { control: 'text' },
    placeholder: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<PasswordInputLinkComponent>;

export const Default: Story = {
  args: {
    label: 'Password',
    value: '12345678',
    linkText: 'Show password',
  },
};

export const FigmaMatch: Story = {
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story:
          '[Figma design](https://www.figma.com/design/Xz1N2FZMo85MQNnnQTzIWA/Tabler-Ui-Kit-v2?node-id=528-356)',
      },
    },
  },
  args: {
    label: 'Input with appended link',
    value: '12345678901234',
    linkText: 'Show password',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width: 400px; padding: 0; background: white; font-kerning: none;">
        <app-password-input-link
          [label]="label"
          [value]="value"
          [linkText]="linkText"
        ></app-password-input-link>
      </div>
    `,
  }),
};