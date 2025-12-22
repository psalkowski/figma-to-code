import type { Meta, StoryObj } from '@storybook/angular';
import { argsToTemplate } from '@storybook/angular';
import { ButtonComponent } from '../../app/components/button/button.component';

const meta: Meta<ButtonComponent> = {
  title: 'Design System/Button',
  component: ButtonComponent,
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'warning', 'danger', 'info', 'dark', 'light'],
      description: 'Button color variant',
      table: {
        defaultValue: { summary: 'primary' },
      },
    },
    variant: {
      control: 'select',
      options: ['solid', 'outline', 'ghost'],
      description: 'Button style variant',
      table: {
        defaultValue: { summary: 'solid' },
      },
    },
    shape: {
      control: 'select',
      options: ['default', 'square', 'pill'],
      description: 'Button shape',
      table: {
        defaultValue: { summary: 'default' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `<app-button ${argsToTemplate(args)}>Button</app-button>`,
  }),
};

export default meta;
type Story = StoryObj<ButtonComponent>;

export const Primary: Story = {
  args: {
    color: 'primary',
    variant: 'solid',
    shape: 'default',
    disabled: false,
  },
};

export const Secondary: Story = {
  args: {
    color: 'secondary',
    variant: 'solid',
    shape: 'default',
  },
};

export const Success: Story = {
  args: {
    color: 'success',
    variant: 'solid',
    shape: 'default',
  },
};

export const Warning: Story = {
  args: {
    color: 'warning',
    variant: 'solid',
    shape: 'default',
  },
};

export const Danger: Story = {
  args: {
    color: 'danger',
    variant: 'solid',
    shape: 'default',
  },
};

export const Info: Story = {
  args: {
    color: 'info',
    variant: 'solid',
    shape: 'default',
  },
};

export const Dark: Story = {
  args: {
    color: 'dark',
    variant: 'solid',
    shape: 'default',
  },
};

export const Light: Story = {
  args: {
    color: 'light',
    variant: 'solid',
    shape: 'default',
  },
};

export const Outline: Story = {
  args: {
    color: 'primary',
    variant: 'outline',
    shape: 'default',
  },
};

export const Ghost: Story = {
  args: {
    color: 'primary',
    variant: 'ghost',
    shape: 'default',
  },
};

export const Square: Story = {
  args: {
    color: 'primary',
    variant: 'solid',
    shape: 'square',
  },
};

export const Pill: Story = {
  args: {
    color: 'primary',
    variant: 'solid',
    shape: 'pill',
  },
};

export const Disabled: Story = {
  args: {
    color: 'primary',
    variant: 'solid',
    shape: 'default',
    disabled: true,
  },
};

export const AllColors: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
        <app-button color="primary">Primary</app-button>
        <app-button color="secondary">Secondary</app-button>
        <app-button color="success">Success</app-button>
        <app-button color="warning">Warning</app-button>
        <app-button color="danger">Danger</app-button>
        <app-button color="info">Info</app-button>
        <app-button color="dark">Dark</app-button>
        <app-button color="light">Light</app-button>
      </div>
    `,
  }),
};

export const AllOutline: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
        <app-button color="primary" variant="outline">Primary</app-button>
        <app-button color="secondary" variant="outline">Secondary</app-button>
        <app-button color="success" variant="outline">Success</app-button>
        <app-button color="warning" variant="outline">Warning</app-button>
        <app-button color="danger" variant="outline">Danger</app-button>
        <app-button color="info" variant="outline">Info</app-button>
        <app-button color="dark" variant="outline">Dark</app-button>
        <app-button color="light" variant="outline">Light</app-button>
      </div>
    `,
  }),
};

export const AllGhost: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
        <app-button color="primary" variant="ghost">Primary</app-button>
        <app-button color="secondary" variant="ghost">Secondary</app-button>
        <app-button color="success" variant="ghost">Success</app-button>
        <app-button color="warning" variant="ghost">Warning</app-button>
        <app-button color="danger" variant="ghost">Danger</app-button>
        <app-button color="info" variant="ghost">Info</app-button>
        <app-button color="dark" variant="ghost">Dark</app-button>
        <app-button color="light" variant="ghost">Light</app-button>
      </div>
    `,
  }),
};

export const AllShapes: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
        <app-button shape="default">Default</app-button>
        <app-button shape="square">Square</app-button>
        <app-button shape="pill">Pill</app-button>
      </div>
    `,
  }),
};

export const DisabledStates: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
        <app-button color="primary" [disabled]="true">Primary</app-button>
        <app-button color="secondary" [disabled]="true">Secondary</app-button>
        <app-button color="success" [disabled]="true">Success</app-button>
        <app-button color="primary" variant="outline" [disabled]="true">Outline</app-button>
        <app-button color="primary" variant="ghost" [disabled]="true">Ghost</app-button>
      </div>
    `,
  }),
};
