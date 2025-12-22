import type { Meta, StoryObj } from '@storybook/angular';
import { Component, Input } from '@angular/core';
import { NgFor, NgStyle, NgClass } from '@angular/common';

interface ColorItem {
  name: string;
  hex: string;
  lightText?: boolean;
}

@Component({
  selector: 'color-palette',
  standalone: true,
  imports: [NgFor, NgStyle, NgClass],
  template: `
    <div class="color-palette">
      <h3 class="palette-title">{{ title }}</h3>
      <div class="color-grid">
        <div
          *ngFor="let color of colors"
          class="color-card"
          [ngStyle]="{ backgroundColor: color.hex }"
        >
          <span class="color-name" [ngClass]="{ 'light-text': color.lightText }">{{ color.name }}</span>
          <span class="color-hex" [ngClass]="{ 'light-text': color.lightText }">{{ color.hex }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .color-palette {
      font-family: var(--font-family-base);
    }
    .palette-title {
      font-size: 18px;
      font-weight: 600;
      color: var(--color-gray-700);
      margin: 0 0 16px 0;
    }
    .color-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }
    .color-card {
      width: 200px;
      height: 80px;
      border-radius: 8px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 12px;
      box-sizing: border-box;
      border: 1px solid var(--color-gray-200);
    }
    .color-name,
    .color-hex {
      font-size: 14px;
      font-weight: 400;
      color: var(--color-gray-950);
    }
    .color-name {
      align-self: flex-start;
    }
    .color-hex {
      align-self: flex-end;
      text-transform: uppercase;
    }
    .light-text {
      color: white;
    }
  `]
})
class ColorPaletteComponent {
  @Input() title = '';
  @Input() colors: ColorItem[] = [];
}

const meta: Meta<ColorPaletteComponent> = {
  title: 'Design System/Colors',
  component: ColorPaletteComponent,
  tags: ['autodocs'],
  parameters: {
    backgrounds: { default: 'white' },
  },
};

export default meta;
type Story = StoryObj<ColorPaletteComponent>;

export const BaseColors: Story = {
  args: {
    title: 'Base Colors',
    colors: [
      { name: 'Blue', hex: '#066fd1', lightText: true },
      { name: 'Azure', hex: '#4299e1', lightText: true },
      { name: 'Indigo', hex: '#4263eb', lightText: true },
      { name: 'Purple', hex: '#ae3ec9', lightText: true },
      { name: 'Pink', hex: '#d6336c', lightText: true },
      { name: 'Red', hex: '#d63939', lightText: true },
      { name: 'Orange', hex: '#f76707', lightText: true },
      { name: 'Yellow', hex: '#f59f00', lightText: true },
      { name: 'Lime', hex: '#74b816', lightText: true },
      { name: 'Green', hex: '#2fb344', lightText: true },
      { name: 'Teal', hex: '#0ca678', lightText: true },
      { name: 'Cyan', hex: '#17a2b8', lightText: true },
    ],
  },
};

export const LightColors: Story = {
  args: {
    title: 'Light Colors',
    colors: [
      { name: 'Blue Light', hex: '#E6F0FA' },
      { name: 'Azure Light', hex: '#ECF4FB' },
      { name: 'Indigo Light', hex: '#ECEFFC' },
      { name: 'Purple Light', hex: '#F6EBF9' },
      { name: 'Pink Light', hex: '#FAEAF0' },
      { name: 'Red Light', hex: '#FAEBEB' },
      { name: 'Orange Light', hex: '#FEEFE6' },
      { name: 'Yellow Light', hex: '#FDF5E5' },
      { name: 'Lime Light', hex: '#F1F7E7' },
      { name: 'Green Light', hex: '#EAF7EC' },
      { name: 'Teal Light', hex: '#E6F6F1' },
      { name: 'Cyan Light', hex: '#E7F5F7' },
    ],
  },
};

export const GrayScale: Story = {
  args: {
    title: 'Gray Scale',
    colors: [
      { name: '50', hex: '#F9FAFB' },
      { name: '100', hex: '#F3F4F6' },
      { name: '200', hex: '#E5E7EB' },
      { name: '300', hex: '#D1D5DB' },
      { name: '400', hex: '#9CA3AF' },
      { name: '500', hex: '#6B7280' },
      { name: '600', hex: '#4B5563', lightText: true },
      { name: '700', hex: '#374151', lightText: true },
      { name: '800', hex: '#1F2937', lightText: true },
      { name: '900', hex: '#111827', lightText: true },
      { name: '950', hex: '#030712', lightText: true },
    ],
  },
};
