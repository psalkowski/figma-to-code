# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**FigmaToCode** - Angular 21 application for translating Figma designs to code. Uses Storybook 10 for design system documentation.

## Development Commands

```bash
npm start           # Start dev server (ng serve)
npm run build       # Production build
npm test            # Run tests with Vitest
npm run watch       # Build with watch mode
npm run storybook   # Start Storybook dev server
npm run build-storybook  # Build Storybook static site
```

## Architecture

Standard Angular standalone application structure:

- `src/app/app.ts` - Root component
- `src/app/app.config.ts` - Application configuration (providers)
- `src/app/app.routes.ts` - Route definitions
- `src/main.ts` - Application bootstrap

### Component Guidelines

- **Standalone components only** - no NgModules
- Component should have template and scss file (if needed)
- Avoid using native SVG elements for simple shapes, use HTML elements with proper styles
- **OnPush change detection** - all components must use `changeDetection: ChangeDetectionStrategy.OnPush`
- **Signals over decorators** - use signal-based inputs/outputs instead of `@Input()` and `@Output()`:
  ```typescript
  // ✅ Correct - use signals
  color = input<ButtonColor>('primary');
  disabled = input(false);
  clicked = output<void>();

  // ❌ Wrong - do not use decorators
  @Input() color: ButtonColor = 'primary';
  @Output() clicked = new EventEmitter<void>();
  ```
- **Signal-based state** - use `signal()` for component state, `computed()` for derived values

## Design System

Design tokens defined in `.storybook/main.ts` as CSS custom properties:
- Typography: Inter font family with Regular/Medium/Semibold weights
- Colors: Base colors (blue, azure, green, etc.), light variants, and grayscale
- Text semantic colors: `--text-primary`, `--text-secondary`, `--text-success`, etc.

Stories location: `src/stories/design-system/`

## Important Notes

- Do not use `index.ts` files as entry points
- Use CSS variables for design tokens
- Be DRY, always explore for reusable components or styles
