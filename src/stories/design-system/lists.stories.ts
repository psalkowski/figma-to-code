import type { Meta, StoryObj } from '@storybook/angular';
import { Component, Input } from '@angular/core';
import { NgFor, NgSwitch, NgSwitchCase } from '@angular/common';

@Component({
  selector: 'list-component',
  standalone: true,
  imports: [NgFor, NgSwitch, NgSwitchCase],
  template: `
    <div class="list-container">
      <h3 class="list-title">{{ title }}</h3>
      <ng-container [ngSwitch]="type">
        <ul *ngSwitchCase="'unordered'" class="list list--unordered">
          <li *ngFor="let item of items">{{ item }}</li>
        </ul>
        <ol *ngSwitchCase="'ordered'" class="list list--ordered">
          <li *ngFor="let item of items">{{ item }}</li>
        </ol>
        <ul *ngSwitchCase="'unstyled'" class="list list--unstyled">
          <li *ngFor="let item of items">{{ item }}</li>
        </ul>
      </ng-container>
    </div>
  `,
  styles: [`
    .list-container {
      font-family: var(--font-family-base);
    }
    .list-title {
      font-size: 16px;
      font-weight: 600;
      color: var(--color-gray-700);
      margin: 0 0 12px 0;
      line-height: 24px;
    }
    .list {
      margin: 0;
      padding-left: 24px;
      color: var(--color-gray-700);
    }
    .list li {
      font-size: 14px;
      line-height: 28px;
    }
    .list--unordered {
      list-style-type: disc;
    }
    .list--ordered {
      list-style-type: decimal;
    }
    .list--unstyled {
      list-style: none;
      padding-left: 0;
    }
  `]
})
class ListComponent {
  @Input() title = '';
  @Input() type: 'unordered' | 'ordered' | 'unstyled' = 'unordered';
  @Input() items: string[] = [];
}

const meta: Meta<ListComponent> = {
  title: 'Design System/Typography/Lists',
  component: ListComponent,
  tags: ['autodocs'],
  parameters: {
    backgrounds: { default: 'white' },
  },
};

export default meta;
type Story = StoryObj<ListComponent>;

const defaultItems = [
  'lorem ipsum doloret',
  'lorem ipsum doloret',
  'lorem ipsum doloret',
  'lorem ipsum doloret',
  'lorem ipsum doloret',
  'lorem ipsum doloret',
];

export const Unordered: Story = {
  args: {
    title: 'Unordered list',
    type: 'unordered',
    items: defaultItems,
  },
};

export const Ordered: Story = {
  args: {
    title: 'Ordered list',
    type: 'ordered',
    items: defaultItems,
  },
};

export const Unstyled: Story = {
  args: {
    title: 'Unstyled list',
    type: 'unstyled',
    items: defaultItems,
  },
};
