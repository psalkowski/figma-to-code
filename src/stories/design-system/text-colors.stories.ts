import type { Meta, StoryObj } from '@storybook/angular';
import { Component } from '@angular/core';

@Component({
  selector: 'text-colors',
  standalone: true,
  template: `
    <div class="text-colors">
      <div class="color-row">
        <span class="color-label">Primary</span>
        <p class="color-demo text-primary">This is an example of primary text.</p>
      </div>
      <div class="color-row">
        <span class="color-label">Secondary</span>
        <p class="color-demo text-secondary">This is an example of secondary text.</p>
      </div>
      <div class="color-row">
        <span class="color-label">Body</span>
        <p class="color-demo text-body">This is an example of body text.</p>
      </div>
      <div class="color-row">
        <span class="color-label">Success</span>
        <p class="color-demo text-success">This is an example of success text.</p>
      </div>
      <div class="color-row">
        <span class="color-label">Info</span>
        <p class="color-demo text-info">This is an example of info text.</p>
      </div>
      <div class="color-row">
        <span class="color-label">Warning</span>
        <p class="color-demo text-warning">This is an example of warning text.</p>
      </div>
      <div class="color-row">
        <span class="color-label">Danger</span>
        <p class="color-demo text-danger">This is an example of danger text.</p>
      </div>
      <div class="color-row">
        <span class="color-label">Pink</span>
        <p class="color-demo text-pink">This is an example of pink text.</p>
      </div>
    </div>
  `,
  styles: [`
    .text-colors {
      font-family: var(--font-family-base);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .color-row {
      display: flex;
      align-items: center;
      gap: 24px;
      padding: 8px 0;
    }
    .color-label {
      min-width: 100px;
      font-size: 14px;
      font-weight: 600;
      color: var(--color-gray-700);
    }
    .color-demo {
      margin: 0;
      font-size: 14px;
      line-height: 28px;
    }
    .text-primary {
      color: var(--color-blue);
    }
    .text-secondary {
      color: var(--color-gray-500);
    }
    .text-body {
      color: var(--color-gray-800);
    }
    .text-success {
      color: var(--color-green);
    }
    .text-info {
      color: var(--color-azure);
    }
    .text-warning {
      color: var(--color-yellow);
    }
    .text-danger {
      color: var(--color-red);
    }
    .text-pink {
      color: var(--color-pink);
    }
  `]
})
class TextColorsComponent {}

const meta: Meta<TextColorsComponent> = {
  title: 'Design System/Typography/Text Colors',
  component: TextColorsComponent,
  tags: ['autodocs'],
  parameters: {
    backgrounds: { default: 'white' },
  },
};

export default meta;
type Story = StoryObj<TextColorsComponent>;

export const AllColors: Story = {};
