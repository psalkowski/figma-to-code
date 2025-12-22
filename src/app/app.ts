import { Component } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterOutlet } from '@angular/router';

interface ColorItem {
  name: string;
  hex: string;
  lightText?: boolean;
}

interface TypographyItem {
  name: string;
  cssClass: string;
  fontSize: string;
  fontWeight: string;
  lineHeight: string;
  sampleText: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgClass],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly headings: TypographyItem[] = [
    { name: 'H1 24', cssClass: 'h1', fontSize: '24', fontWeight: 'Semibold', lineHeight: '32', sampleText: 'This will be the sample text of typograph that we are going to use in this project' },
    { name: 'H2 20', cssClass: 'h2', fontSize: '20', fontWeight: 'Semibold', lineHeight: '28', sampleText: 'This will be the sample text of typograph that we are going to use in this project' },
    { name: 'H3 16', cssClass: 'h3', fontSize: '16', fontWeight: 'Semibold', lineHeight: '24', sampleText: 'This will be the sample text of typograph that we are going to use in this project' },
    { name: 'H4 14', cssClass: 'h4', fontSize: '14', fontWeight: 'Semibold', lineHeight: '20', sampleText: 'This will be the sample text of typograph that we are going to use in this project' },
    { name: 'H5 12', cssClass: 'h5', fontSize: '12', fontWeight: 'Semibold', lineHeight: '16', sampleText: 'This will be the sample text of typograph that we are going to use in this project' },
    { name: 'H6 10', cssClass: 'h6', fontSize: '10', fontWeight: 'Semibold', lineHeight: '16', sampleText: 'This will be the sample text of typograph that we are going to use in this project' },
  ];

  protected readonly bodyStyles: TypographyItem[] = [
    { name: 'Body 16 Regular', cssClass: 'body-16-regular', fontSize: '16px', fontWeight: 'Regular', lineHeight: '32px', sampleText: 'We used to look up at the sky and wonder at our place in the stars.' },
    { name: 'Body 16 Semibold', cssClass: 'body-16-semibold', fontSize: '16px', fontWeight: 'Semibold', lineHeight: '32px', sampleText: 'We used to look up at the sky and wonder at our place in the stars.' },
    { name: 'Body 14 Regular', cssClass: 'body-14-regular', fontSize: '14px', fontWeight: 'Regular', lineHeight: '28px', sampleText: 'We used to look up at the sky and wonder at our place in the stars.' },
    { name: 'Body 14 Semibold', cssClass: 'body-14-semibold', fontSize: '14px', fontWeight: 'Semibold', lineHeight: '28px', sampleText: 'We used to look up at the sky and wonder at our place in the stars.' },
    { name: 'Body 14 Medium', cssClass: 'body-14-medium', fontSize: '14px', fontWeight: 'Medium', lineHeight: '20px', sampleText: 'We used to look up at the sky and wonder at our place in the stars.' },
    { name: 'Body 12 Medium', cssClass: 'body-12-medium', fontSize: '12px', fontWeight: 'Medium', lineHeight: '12px', sampleText: 'We used to look up at the sky and wonder at our place in the stars.' },
    { name: 'Body 10 Medium', cssClass: 'body-10-medium', fontSize: '10px', fontWeight: 'Medium', lineHeight: '16px', sampleText: 'We used to look up at the sky and wonder at our place in the stars.' },
  ];

  protected readonly baseColors: ColorItem[] = [
    { name: 'Blue', hex: '#066fd1', lightText: true },
    { name: 'azure', hex: '#4299e1', lightText: true },
    { name: 'indigo', hex: '#4263eb', lightText: true },
    { name: 'purple', hex: '#ae3ec9', lightText: true },
    { name: 'Pink', hex: '#d6336c', lightText: true },
    { name: 'Red', hex: '#d63939', lightText: true },
    { name: 'Orange', hex: '#f76707', lightText: true },
    { name: 'Yellow', hex: '#f59f00', lightText: true },
    { name: 'Lime', hex: '#74b816', lightText: true },
    { name: 'green', hex: '#2fb344', lightText: true },
    { name: 'teal', hex: '#0ca678', lightText: true },
    { name: 'Cyan', hex: '#17a2b8', lightText: true },
  ];

  protected readonly lightColors: ColorItem[] = [
    { name: 'Blue - Light', hex: '#E6F0FA' },
    { name: 'azure - Light', hex: '#ECF4FB' },
    { name: 'indigo - Light', hex: '#ECEFFC' },
    { name: 'purple - Light', hex: '#F6EBF9' },
    { name: 'Pink - Light', hex: '#FAEAF0' },
    { name: 'Red - Light', hex: '#FAEBEB' },
    { name: 'Orange - Light', hex: '#FEEFE6' },
    { name: 'Yellow - Light', hex: '#FDF5E5' },
    { name: 'Lime - Light', hex: '#F1F7E7' },
    { name: 'Green - Light', hex: '#EAF7EC' },
    { name: 'teal - Light', hex: '#E6F6F1' },
    { name: 'Cyan - Light', hex: '#E7F5F7' },
  ];

  protected readonly grayScale: ColorItem[] = [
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
  ];

  protected readonly textColorExamples = [
    { text: 'This is an example of primary text.', cssClass: 'text-primary' },
    { text: 'This is an example of secondary text.', cssClass: 'text-secondary' },
    { text: 'This is an example of body text.', cssClass: 'text-body' },
    { text: 'This is an example of success text.', cssClass: 'text-success' },
    { text: 'This is an example of info text.', cssClass: 'text-info' },
    { text: 'This is an example of warning text.', cssClass: 'text-warning' },
    { text: 'This is an example of danger text.', cssClass: 'text-danger' },
    { text: 'This is an example of pink text.', cssClass: 'text-pink' },
  ];

  protected readonly listItems = ['lorem ipsum doloret', 'lorem ipsum doloret', 'lorem ipsum doloret', 'lorem ipsum doloret', 'lorem ipsum doloret', 'lorem ipsum doloret'];
}
