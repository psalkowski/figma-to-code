import type { Meta, StoryObj } from '@storybook/angular';
import { Component } from '@angular/core';

@Component({
  selector: 'text-elements',
  standalone: true,
  template: `
    <div class="text-elements">
      <div class="element-row">
        <span class="element-label">Highlight</span>
        <p class="element-demo">You can use the mark tag to <mark>highlight</mark> text.</p>
      </div>
      <div class="element-row">
        <span class="element-label">Deleted</span>
        <p class="element-demo element-demo--deleted">This line of text is meant to be treated as deleted</p>
      </div>
      <div class="element-row">
        <span class="element-label">Underlined</span>
        <p class="element-demo element-demo--underline">This line of text will render as underlined.</p>
      </div>
      <div class="element-row">
        <span class="element-label">Fine print</span>
        <p class="element-demo element-demo--small">This line of text is meant to be treated as fine print.</p>
      </div>
      <div class="element-row">
        <span class="element-label">Bold</span>
        <p class="element-demo">The following snippet of text is <strong>rendered as bold text.</strong></p>
      </div>
      <div class="element-row">
        <span class="element-label">Italic</span>
        <p class="element-demo">The following snippet of text is <em>rendered as italicized text.</em></p>
      </div>
      <div class="element-row">
        <span class="element-label">Keyboard</span>
        <p class="element-demo">Use <kbd>⌘</kbd> + <kbd>C</kbd> or <kbd>ctrl</kbd> + <kbd>C</kbd> to copy.</p>
      </div>
    </div>
  `,
  styles: [`
    .text-elements {
      font-family: var(--font-family-base);
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .element-row {
      display: flex;
      align-items: center;
      gap: 24px;
      padding: 12px 0;
      border-bottom: 1px solid var(--color-gray-200);
    }
    .element-label {
      min-width: 120px;
      font-size: 14px;
      font-weight: 600;
      color: var(--color-gray-700);
    }
    .element-demo {
      margin: 0;
      font-size: 14px;
      line-height: 28px;
      color: var(--color-gray-700);
    }
    .element-demo--deleted {
      text-decoration: line-through;
    }
    .element-demo--underline {
      text-decoration: underline;
    }
    .element-demo--small {
      font-size: 12px;
    }
    mark {
      background-color: var(--color-yellow-light);
      padding: 2px 4px;
    }
    kbd {
      font-family: 'Consolas', monospace;
      font-size: 12px;
      padding: 5px 9px;
      background-color: var(--color-gray-100);
      border: 1px solid var(--color-gray-200);
      border-radius: 6px;
      color: var(--color-gray-700);
    }
    strong {
      font-weight: 600;
    }
    em {
      font-style: italic;
    }
  `]
})
class TextElementsComponent {}

const meta: Meta<TextElementsComponent> = {
  title: 'Design System/Typography/Text Elements',
  component: TextElementsComponent,
  tags: ['autodocs'],
  parameters: {
    backgrounds: { default: 'white' },
  },
};

export default meta;
type Story = StoryObj<TextElementsComponent>;

export const AllElements: Story = {};
