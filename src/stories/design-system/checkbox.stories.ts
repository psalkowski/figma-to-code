import type { Meta, StoryObj } from '@storybook/angular';
import { CheckboxComponent } from '../../app/components/checkbox/checkbox.component';

const meta: Meta<CheckboxComponent> = {
  title: 'Design System/Checkbox',
  component: CheckboxComponent,
  argTypes: {
    checked: { control: 'boolean' },
    label: { control: 'text' },
    description: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<CheckboxComponent>;

export const Default: Story = {
  args: {
    checked: false,
    label: 'Default checkbox',
    description: '',
  },
};

export const Checked: Story = {
  args: {
    checked: true,
    label: 'Checked checkbox',
    description: '',
  },
};

export const WithDescription: Story = {
  args: {
    checked: false,
    label: 'Default checkbox',
    description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.',
  },
};

export const CheckedWithDescription: Story = {
  args: {
    checked: true,
    label: 'Longer checkbox item that wraps on to two separate lines',
    description: 'Ab alias aut, consequuntur cumque esse eveniet incidunt laborum minus molestiae.',
  },
};

export const FigmaMatch: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  render: () => ({
    styles: [`
      .figma-checkbox-container {
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 394px;
        font-family: 'Inter', sans-serif;
      }
      .figma-title {
        font-family: 'Inter', sans-serif;
        font-weight: 500;
        font-size: 14px;
        line-height: 20px;
        color: #374151;
        font-kerning: none;
        transform: translateX(-0.3px);
      }
      .figma-checkbox-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
        width: 394px;
      }
      .figma-checkbox-list app-checkbox {
        width: 394px;
      }
      .figma-checkbox-list app-checkbox ::ng-deep .checkbox-content {
        width: 360px;
      }
    `],
    template: `
      <div class="figma-checkbox-container">
        <div class="figma-title">Checkboxes with description</div>
        <div class="figma-checkbox-list">
          <app-checkbox
            [checked]="false"
            label="Default checkbox"
            description="Lorem ipsum dolor sit amet, consectetur adipisicing elit."
          ></app-checkbox>
          <app-checkbox
            [checked]="true"
            label="Longer checkbox item that wraps on to two separate lines"
            description="Ab alias aut, consequuntur cumque esse eveniet incidunt laborum minus molestiae."
          ></app-checkbox>
          <app-checkbox
            [checked]="false"
            label="Default checkbox without description"
          ></app-checkbox>
        </div>
      </div>
    `,
  }),
};
