import type { Meta, StoryObj } from '@storybook/angular';
import { InputGroupComponent } from '../../app/components/input-group/input-group.component';

const meta: Meta<InputGroupComponent> = {
  title: 'Design System/InputGroup',
  component: InputGroupComponent,
  argTypes: {
    prependText: { control: 'text' },
    appendText: { control: 'text' },
    placeholder: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<InputGroupComponent>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
};

export const WithPrepend: Story = {
  args: {
    prependText: '@',
    placeholder: 'username',
  },
};

export const WithAppend: Story = {
  args: {
    appendText: '.tabler.io',
    placeholder: 'subdomain',
  },
};

export const WithBoth: Story = {
  args: {
    prependText: 'https://',
    appendText: '.tabler.io',
    placeholder: 'subdomain',
  },
};

export const FigmaMatch: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  render: () => ({
    styles: [`
      .figma-container {
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 399px;
        font-family: 'Inter', sans-serif;
        -webkit-font-smoothing: antialiased;
        text-rendering: geometricPrecision;
        font-kerning: none;
        font-feature-settings: "kern" 0, "liga" 0;
        letter-spacing: 0;
      }
      .figma-label {
        display: flex;
        align-items: center;
        height: 20px;
        font-weight: 500;
        font-size: 14px;
        line-height: 20px;
        color: #374151;
      }
      .figma-row {
        display: flex;
        align-items: center;
        width: 100%;
        box-shadow: 0px 1px 1px 0px rgba(31, 55, 41, 0.06);
      }
      .figma-addon {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 40px;
        padding: 9px 16px;
        background-color: #f9fafb;
        border: 1px solid #e5e7eb;
        box-sizing: border-box;
        flex-shrink: 0;
        margin-left: -1px;
      }
      .figma-addon:first-child {
        margin-left: 0;
      }
      .figma-addon-text {
        font-weight: 400;
        font-size: 14px;
        line-height: 28px;
        color: #374151;
        white-space: nowrap;
      }
      .figma-input {
        flex: 1;
        min-width: 0;
        height: 40px;
        padding: 9px 16px;
        background-color: #ffffff;
        border: 1px solid #e5e7eb;
        box-sizing: border-box;
        font-family: inherit;
        font-weight: 400;
        font-size: 14px;
        line-height: 28px;
        color: #374151;
        outline: none;
        margin-left: -1px;
      }
      .figma-input:first-child {
        margin-left: 0;
      }
      .figma-input::placeholder {
        color: #6b7280;
      }
      .rounded-left {
        border-radius: 4px 0 0 4px;
      }
      .rounded-right {
        border-radius: 0 4px 4px 0;
      }
      .no-radius {
        border-radius: 0;
      }
      .figma-addon + .figma-input,
      .figma-input + .figma-addon {
        border-left: none;
        margin-left: 0;
      }
    `],
    template: `
      <div class="figma-container">
        <div class="figma-label">Input group</div>

        <!-- Row 1: @ | username -->
        <div class="figma-row">
          <div class="figma-addon rounded-left">
            <span class="figma-addon-text">@</span>
          </div>
          <input type="text" class="figma-input rounded-right" placeholder="username" />
        </div>

        <!-- Row 2: subdomain | .tabler.io -->
        <div class="figma-row">
          <input type="text" class="figma-input rounded-left" placeholder="subdomain" />
          <div class="figma-addon rounded-right">
            <span class="figma-addon-text">.tabler.io</span>
          </div>
        </div>

        <!-- Row 3: https:// | subdomain | .tabler.io -->
        <div class="figma-row">
          <div class="figma-addon rounded-left">
            <span class="figma-addon-text">https://</span>
          </div>
          <input type="text" class="figma-input no-radius" placeholder="subdomain" />
          <div class="figma-addon rounded-right">
            <span class="figma-addon-text">.tabler.io</span>
          </div>
        </div>
      </div>
    `,
  }),
};
