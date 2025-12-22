import type { Meta, StoryObj } from '@storybook/angular';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'blockquote-component',
  standalone: true,
  template: `
    <div class="blockquote-container">
      <blockquote class="blockquote">
        <p>{{ quote }}</p>
        <footer>— {{ author }}</footer>
      </blockquote>
    </div>
  `,
  styles: [`
    .blockquote-container {
      font-family: var(--font-family-base);
    }
    .blockquote {
      margin: 0;
      padding: 8px 24px;
      border-left: 2px solid var(--color-gray-200);
    }
    .blockquote p {
      margin: 0 0 8px 0;
      font-size: 16px;
      font-weight: 400;
      line-height: 32px;
      color: var(--color-gray-700);
    }
    .blockquote footer {
      font-size: 14px;
      line-height: 28px;
      color: var(--color-gray-600);
    }
  `]
})
class BlockquoteComponent {
  @Input() quote = '';
  @Input() author = '';
}

const meta: Meta<BlockquoteComponent> = {
  title: 'Design System/Typography/Blockquote',
  component: BlockquoteComponent,
  tags: ['autodocs'],
  parameters: {
    backgrounds: { default: 'white' },
  },
};

export default meta;
type Story = StoryObj<BlockquoteComponent>;

export const Default: Story = {
  args: {
    quote: "I don't want to talk to you no more, you empty-headed animal food trough water! I fart in your general direction! Your mother was a hamster and your father smelt of elderberries! Now leave before I am forced to taunt you a second time! The nose?",
    author: 'Julius Cesar',
  },
};

export const Short: Story = {
  args: {
    quote: 'The only way to do great work is to love what you do.',
    author: 'Steve Jobs',
  },
};
