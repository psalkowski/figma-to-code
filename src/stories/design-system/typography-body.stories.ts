import type { Meta, StoryObj } from '@storybook/angular';
import { Component, Input } from '@angular/core';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'typography-body',
  standalone: true,
  imports: [NgStyle],
  template: `
    <div class="typography-item">
      <div class="typography-info">
        <span class="typography-name">{{ name }}</span>
        <span class="typography-specs">{{ size }} / {{ weightLabel }} / {{ lineHeight }}</span>
      </div>
      <p class="typography-sample" [ngStyle]="styles">{{ sampleText }}</p>
    </div>
  `,
  styles: [`
    .typography-item {
      display: flex;
      align-items: center;
      gap: 24px;
      padding: 16px 0;
      border-bottom: 1px solid var(--color-gray-200);
    }
    .typography-info {
      min-width: 200px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .typography-name {
      font-family: var(--font-family-base);
      font-size: 14px;
      font-weight: var(--font-weight-semibold);
      color: var(--color-gray-700);
    }
    .typography-specs {
      font-family: var(--font-family-base);
      font-size: 12px;
      color: var(--color-gray-500);
    }
    .typography-sample {
      margin: 0;
      font-family: var(--font-family-base);
      color: var(--color-gray-950);
    }
  `]
})
class TypographyBodyComponent {
  @Input() name = '';
  @Input() size = '';
  @Input() weight = '';
  @Input() weightLabel = '';
  @Input() lineHeight = '';
  @Input() sampleText = 'We used to look up at the sky and wonder at our place in the stars.';

  get styles() {
    return {
      fontSize: this.size,
      fontWeight: this.weight,
      lineHeight: this.lineHeight
    };
  }
}

const meta: Meta<TypographyBodyComponent> = {
  title: 'Design System/Typography/Body',
  component: TypographyBodyComponent,
  tags: ['autodocs'],
  parameters: {
    backgrounds: { default: 'white' },
  },
};

export default meta;
type Story = StoryObj<TypographyBodyComponent>;

export const Body16Regular: Story = {
  args: {
    name: 'Body 16 Regular',
    size: '16px',
    weight: '400',
    weightLabel: 'Regular',
    lineHeight: '32px',
  },
};

export const Body16Semibold: Story = {
  args: {
    name: 'Body 16 Semibold',
    size: '16px',
    weight: '600',
    weightLabel: 'Semibold',
    lineHeight: '32px',
  },
};

export const Body14Regular: Story = {
  args: {
    name: 'Body 14 Regular',
    size: '14px',
    weight: '400',
    weightLabel: 'Regular',
    lineHeight: '28px',
  },
};

export const Body14Semibold: Story = {
  args: {
    name: 'Body 14 Semibold',
    size: '14px',
    weight: '600',
    weightLabel: 'Semibold',
    lineHeight: '28px',
  },
};

export const Body14Medium: Story = {
  args: {
    name: 'Body 14 Medium',
    size: '14px',
    weight: '500',
    weightLabel: 'Medium',
    lineHeight: '20px',
  },
};

export const Body12Medium: Story = {
  args: {
    name: 'Body 12 Medium',
    size: '12px',
    weight: '500',
    weightLabel: 'Medium',
    lineHeight: '12px',
  },
};

export const Body10Medium: Story = {
  args: {
    name: 'Body 10 Medium',
    size: '10px',
    weight: '500',
    weightLabel: 'Medium',
    lineHeight: '16px',
  },
};
