import type { Meta, StoryObj } from '@storybook/angular';
import { Component, Input } from '@angular/core';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'typography-heading',
  standalone: true,
  imports: [NgStyle],
  template: `
    <div class="typography-item">
      <div class="typography-info">
        <span class="typography-name">{{ name }}</span>
        <span class="typography-specs">{{ size }} / {{ weight }} / {{ lineHeight }}</span>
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
class TypographyHeadingComponent {
  @Input() name = '';
  @Input() size = '';
  @Input() weight = '';
  @Input() lineHeight = '';
  @Input() sampleText = 'The quick brown fox jumps over the lazy dog';

  get styles() {
    return {
      fontSize: this.size,
      fontWeight: this.weight,
      lineHeight: this.lineHeight
    };
  }
}

const meta: Meta<TypographyHeadingComponent> = {
  title: 'Design System/Typography/Headings',
  component: TypographyHeadingComponent,
  tags: ['autodocs'],
  parameters: {
    backgrounds: { default: 'white' },
  },
};

export default meta;
type Story = StoryObj<TypographyHeadingComponent>;

export const H1: Story = {
  args: {
    name: 'H1',
    size: '24px',
    weight: '600',
    lineHeight: '32px',
    sampleText: 'This is Heading 1 - The largest heading style',
  },
};

export const H2: Story = {
  args: {
    name: 'H2',
    size: '20px',
    weight: '600',
    lineHeight: '28px',
    sampleText: 'This is Heading 2 - Secondary heading style',
  },
};

export const H3: Story = {
  args: {
    name: 'H3',
    size: '16px',
    weight: '600',
    lineHeight: '24px',
    sampleText: 'This is Heading 3 - Tertiary heading style',
  },
};

export const H4: Story = {
  args: {
    name: 'H4',
    size: '14px',
    weight: '600',
    lineHeight: '20px',
    sampleText: 'This is Heading 4 - Smaller heading style',
  },
};

export const H5: Story = {
  args: {
    name: 'H5',
    size: '12px',
    weight: '600',
    lineHeight: '16px',
    sampleText: 'This is Heading 5 - Small heading style',
  },
};

export const H6: Story = {
  args: {
    name: 'H6',
    size: '10px',
    weight: '600',
    lineHeight: '16px',
    sampleText: 'This is Heading 6 - Smallest heading style',
  },
};
