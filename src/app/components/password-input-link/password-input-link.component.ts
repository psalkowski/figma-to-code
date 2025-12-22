import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-password-input-link',
  standalone: true,
  templateUrl: './password-input-link.component.html',
  styleUrl: './password-input-link.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PasswordInputLinkComponent {
  label = input<string>('');
  value = input<string>('');
  linkText = input<string>('Show password');
  placeholder = input<string>('');

  showPassword = signal(false);
  linkClicked = output<void>();

  onLinkClick(event: Event): void {
    event.preventDefault();
    this.showPassword.update((v) => !v);
    this.linkClicked.emit();
  }
}