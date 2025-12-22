import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import {
  CardComponent,
  CardHeaderComponent,
  CardBodyComponent,
  CardFooterComponent,
} from '../../app/components/card';
import { ButtonComponent } from '../../app/components/button/button.component';

const meta: Meta<CardComponent> = {
  title: 'Design System/Card',
  component: CardComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [CardHeaderComponent, CardBodyComponent, CardFooterComponent, ButtonComponent],
    }),
  ],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'borderless', 'stacked'],
      description: 'Card style variant',
      table: { defaultValue: { summary: 'default' } },
    },
    statusPosition: {
      control: 'select',
      options: ['none', 'top', 'bottom', 'left'],
      description: 'Position of the status bar',
      table: { defaultValue: { summary: 'none' } },
    },
    statusColor: {
      control: 'select',
      options: ['primary', 'success', 'warning', 'danger', 'info'],
      description: 'Color of the status bar',
      table: { defaultValue: { summary: 'primary' } },
    },
    hoverable: {
      control: 'boolean',
      description: 'Enable hover effect',
      table: { defaultValue: { summary: 'false' } },
    },
    active: {
      control: 'boolean',
      description: 'Active state with highlighted border',
      table: { defaultValue: { summary: 'false' } },
    },
    inactive: {
      control: 'boolean',
      description: 'Inactive/disabled state',
      table: { defaultValue: { summary: 'false' } },
    },
  },
};

export default meta;
type Story = StoryObj<CardComponent>;

export const SimpleCard: Story = {
  render: () => ({
    template: `
      <app-card style="max-width: 414px;">
        <app-card-header title="Card title"></app-card-header>
        <app-card-body>
          <p>Simple card</p>
        </app-card-body>
      </app-card>
    `,
  }),
};

export const CardWithTitleAndSubtitle: Story = {
  render: () => ({
    template: `
      <app-card style="max-width: 414px;">
        <app-card-header title="Card title" subtitle="Subtitle"></app-card-header>
        <app-card-body>
          <p>Card with title and subtitle</p>
        </app-card-body>
      </app-card>
    `,
  }),
};

export const CardWithHeaderBackground: Story = {
  render: () => ({
    template: `
      <app-card style="max-width: 414px;">
        <app-card-header title="Card title" [background]="true"></app-card-header>
        <app-card-body>
          <p>Card with header background</p>
        </app-card-body>
      </app-card>
    `,
  }),
};

export const CardWithoutBorder: Story = {
  render: () => ({
    template: `
      <app-card variant="borderless" style="max-width: 414px;">
        <app-card-body title="Card title">
          <p>Card without border</p>
        </app-card-body>
      </app-card>
    `,
  }),
};

export const HoverableCard: Story = {
  render: () => ({
    template: `
      <app-card [hoverable]="true" style="max-width: 414px;">
        <app-card-body>
          <p>Default hover effect</p>
        </app-card-body>
      </app-card>
    `,
  }),
};

export const ActiveCard: Story = {
  render: () => ({
    template: `
      <app-card [active]="true" style="max-width: 414px;">
        <app-card-body>
          <p>This is a card with active state.</p>
        </app-card-body>
      </app-card>
    `,
  }),
};

export const InactiveCard: Story = {
  render: () => ({
    template: `
      <app-card [inactive]="true" style="max-width: 414px;">
        <app-card-body>
          <p>This is some text inactive state.</p>
        </app-card-body>
      </app-card>
    `,
  }),
};

export const CardWithTopStatus: Story = {
  render: () => ({
    template: `
      <app-card statusPosition="top" statusColor="primary" style="max-width: 414px;">
        <app-card-body title="Card with top status">
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto at consectetur culpa ducimus eum fuga fugiat, ipsa iusto, modi nostrum recusandae reiciendis saepe.</p>
        </app-card-body>
      </app-card>
    `,
  }),
};

export const CardWithBottomStatus: Story = {
  render: () => ({
    template: `
      <app-card statusPosition="bottom" statusColor="success" style="max-width: 414px;">
        <app-card-body title="Card with bottom status">
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto at consectetur culpa ducimus eum fuga fugiat, ipsa iusto, modi nostrum recusandae reiciendis saepe.</p>
        </app-card-body>
      </app-card>
    `,
  }),
};

export const CardWithLeftStatus: Story = {
  render: () => ({
    template: `
      <app-card statusPosition="left" statusColor="warning" style="max-width: 414px;">
        <app-card-body title="Card with left status">
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto at consectetur culpa ducimus eum fuga fugiat, ipsa iusto, modi nostrum recusandae reiciendis saepe.</p>
        </app-card-body>
      </app-card>
    `,
  }),
};

export const CardWithFooter: Story = {
  render: () => ({
    template: `
      <app-card style="max-width: 414px;">
        <app-card-body title="Card with footer">
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto at consectetur culpa ducimus eum fuga fugiat, ipsa iusto, modi nostrum recusandae reiciendis saepe.</p>
        </app-card-body>
        <app-card-footer>
          <p>This is standard card footer</p>
        </app-card-footer>
      </app-card>
    `,
  }),
};

export const CardWithTransparentFooter: Story = {
  render: () => ({
    template: `
      <app-card style="max-width: 414px;">
        <app-card-body title="Card with transparent footer">
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto at consectetur culpa ducimus eum fuga fugiat, ipsa iusto, modi nostrum recusandae reiciendis saepe.</p>
        </app-card-body>
        <app-card-footer [transparent]="true">
          <p>This is standard card footer</p>
        </app-card-footer>
      </app-card>
    `,
  }),
};

export const CardWithFooterButton: Story = {
  render: () => ({
    template: `
      <app-card style="max-width: 414px;">
        <app-card-body title="Card with footer button">
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto at consectetur culpa ducimus eum fuga fugiat, ipsa iusto, modi nostrum recusandae reiciendis saepe.</p>
        </app-card-body>
        <app-card-footer>
          <app-button color="primary">Go somewhere</app-button>
        </app-card-footer>
      </app-card>
    `,
  }),
};

export const CardWithMultipleButtons: Story = {
  render: () => ({
    template: `
      <app-card style="max-width: 414px;">
        <app-card-body title="Card with footer buttons">
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto at consectetur culpa ducimus eum fuga fugiat, ipsa iusto, modi nostrum recusandae reiciendis saepe.</p>
        </app-card-body>
        <app-card-footer>
          <app-button color="secondary" variant="ghost">Cancel</app-button>
          <app-button color="primary">Go somewhere</app-button>
        </app-card-footer>
      </app-card>
    `,
  }),
};

export const StackedCard: Story = {
  render: () => ({
    template: `
      <app-card variant="stacked" style="max-width: 414px;">
        <app-card-body title="Stacked card">
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto at consectetur culpa ducimus eum fuga fugiat, ipsa iusto, modi nostrum recusandae reiciendis saepe.</p>
        </app-card-body>
      </app-card>
    `,
  }),
};

export const CardWithMutedFooter: Story = {
  render: () => ({
    template: `
      <app-card style="max-width: 417px;">
        <app-card-header title="Card title"></app-card-header>
        <app-card-body>
          <p>This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
        </app-card-body>
        <app-card-footer [muted]="true">
          <p>Last updated 3 mins ago</p>
        </app-card-footer>
      </app-card>
    `,
  }),
};

export const AllStatusColors: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 16px;">
        <app-card statusPosition="top" statusColor="primary" style="width: 200px;">
          <app-card-body>
            <p>Primary status</p>
          </app-card-body>
        </app-card>
        <app-card statusPosition="top" statusColor="success" style="width: 200px;">
          <app-card-body>
            <p>Success status</p>
          </app-card-body>
        </app-card>
        <app-card statusPosition="top" statusColor="warning" style="width: 200px;">
          <app-card-body>
            <p>Warning status</p>
          </app-card-body>
        </app-card>
        <app-card statusPosition="top" statusColor="danger" style="width: 200px;">
          <app-card-body>
            <p>Danger status</p>
          </app-card-body>
        </app-card>
        <app-card statusPosition="top" statusColor="info" style="width: 200px;">
          <app-card-body>
            <p>Info status</p>
          </app-card-body>
        </app-card>
      </div>
    `,
  }),
};

export const CardVariants: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start;">
        <div style="width: 280px;">
          <h4 style="margin: 0 0 8px; font-size: 14px; color: #6b7280;">Default</h4>
          <app-card>
            <app-card-body title="Default card">
              <p>Standard card with border</p>
            </app-card-body>
          </app-card>
        </div>
        <div style="width: 280px;">
          <h4 style="margin: 0 0 8px; font-size: 14px; color: #6b7280;">Borderless</h4>
          <app-card variant="borderless">
            <app-card-body title="Borderless card">
              <p>Card without border, with shadow</p>
            </app-card-body>
          </app-card>
        </div>
        <div style="width: 280px;">
          <h4 style="margin: 0 0 8px; font-size: 14px; color: #6b7280;">Stacked</h4>
          <app-card variant="stacked">
            <app-card-body title="Stacked card">
              <p>Card with stacked effect</p>
            </app-card-body>
          </app-card>
        </div>
      </div>
    `,
  }),
};

export const CardStates: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start;">
        <div style="width: 280px;">
          <h4 style="margin: 0 0 8px; font-size: 14px; color: #6b7280;">Normal</h4>
          <app-card>
            <app-card-body>
              <p>Normal card state</p>
            </app-card-body>
          </app-card>
        </div>
        <div style="width: 280px;">
          <h4 style="margin: 0 0 8px; font-size: 14px; color: #6b7280;">Hoverable</h4>
          <app-card [hoverable]="true">
            <app-card-body>
              <p>Hover over me!</p>
            </app-card-body>
          </app-card>
        </div>
        <div style="width: 280px;">
          <h4 style="margin: 0 0 8px; font-size: 14px; color: #6b7280;">Active</h4>
          <app-card [active]="true">
            <app-card-body>
              <p>Active card state</p>
            </app-card-body>
          </app-card>
        </div>
        <div style="width: 280px;">
          <h4 style="margin: 0 0 8px; font-size: 14px; color: #6b7280;">Inactive</h4>
          <app-card [inactive]="true">
            <app-card-body>
              <p>Inactive card state</p>
            </app-card-body>
          </app-card>
        </div>
      </div>
    `,
  }),
};
