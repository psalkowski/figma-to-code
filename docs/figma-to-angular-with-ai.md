# From Figma to Pixel-Perfect Angular Components with Claude Code

Translating Figma designs into production code is a time-consuming process. Developers spend hours switching between Figma and their IDE, manually copying values, and iterating until the implementation matches the design. What if AI could automate this entire workflow?

In this article, I'll show you how I built an automated pipeline using **Claude Code with Opus 4.5** that takes a Figma design and produces pixel-perfect Angular components with Storybook documentation—complete with visual verification.

## The Problem

The traditional design-to-code workflow has several pain points:

1. **Manual value extraction** - Copying colors, spacing, typography from Figma
2. **Font rendering differences** - Figma's cloud API uses different fonts than your local system
3. **No automated verification** - Visual comparison is done by eye
4. **Context switching** - Constantly jumping between tools breaks flow

## The Solution: AI-Powered Design Implementation

I created a **Claude Code skill** that orchestrates the entire workflow:

```
Figma Design → MCP Screenshot → Angular Component → Storybook Story → Visual Comparison → Iterate
```

The system uses two MCP (Model Context Protocol) servers and custom Go scripts to achieve pixel-perfect results.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        Claude Code                               │
│                    (Opus 4.5 + Skill)                           │
└──────────────┬───────────────────────────────┬──────────────────┘
               │                               │
               ▼                               ▼
┌──────────────────────────┐     ┌──────────────────────────┐
│     Figma Desktop MCP    │     │     Playwright MCP       │
│  (Local font rendering)  │     │   (Browser automation)   │
└──────────────────────────┘     └──────────────────────────┘
               │                               │
               ▼                               ▼
┌──────────────────────────┐     ┌──────────────────────────┐
│   figma-mcp-screenshot   │     │   Storybook Screenshot   │
│        (Go script)       │     │                          │
└──────────────────────────┘     └──────────────────────────┘
               │                               │
               └───────────────┬───────────────┘
                               ▼
                 ┌──────────────────────────┐
                 │   compare-screenshots    │
                 │       (Go script)        │
                 └──────────────────────────┘
                               │
                               ▼
                    Diff Image + Metrics
```

## Key Components

### 1. The Claude Skill

The skill defines a 10-step checklist that Claude follows:

1. Get Figma metadata (structure overview)
2. Get Figma design context (exact specs via MCP)
3. Get Figma screenshot (visual reference)
4. **Capture Figma frame via MCP** (for pixel comparison)
5. Map Figma values to design system variables
6. Implement Angular component
7. Add Storybook story with exact values
8. **Capture Storybook screenshot**
9. **Run pixel comparison**
10. Iterate until major differences < 0.5%

The skill integrates with your existing `CLAUDE.md` instructions, so your coding standards (signals vs decorators, inline styles vs SCSS) are automatically applied.

### 2. Why Custom Go Scripts?

Claude Code's MCP tools return images as inline base64 data—great for viewing, but not for pixel comparison. The Go scripts solve this by:

**`figma-mcp-screenshot.go`** - Captures Figma frames through the local MCP server:

```go
// Communicates with local Figma Desktop MCP
endpoint := "http://127.0.0.1:3845/mcp"

// Converts Figma URL node-id format
// "528-304" → "528:304"
nodeId = strings.ReplaceAll(nodeId, "-", ":")
```

This is critical because **Figma's REST API uses cloud-based font rendering**, which may differ from fonts installed on your system. Both Figma Desktop and browsers use your local fonts—the MCP approach ensures they match.

**`compare-screenshots.go`** - Intelligent pixel comparison:

```go
// Multi-level tolerance analysis
const (
    minorThreshold  = 0.25  // <25% - font antialiasing (yellow)
    mediumThreshold = 0.50  // 25-50% - needs investigation (orange)
    // >50% - actual layout issues (red)
)
```

The script produces:
- **Numeric metrics** - percentage of minor/medium/major differences
- **Visual diff image** - color-coded overlay showing exactly where differences occur

### 3. Playwright MCP Configuration

The Playwright MCP server is configured for consistent rendering:

```json
{
  "browser": {
    "browserName": "chromium",
    "launchOptions": {
      "channel": "chrome",
      "headless": false,
      "args": [
        "--disable-font-subpixel-positioning",
        "--force-device-scale-factor=1"
      ]
    }
  }
}
```

Key settings:
- **Real Chrome** instead of Chromium (font rendering differences)
- **Headed mode** for consistent font rendering
- **Disabled subpixel positioning** to match Figma's integer-only rendering

## The Workflow in Action

### Step 1: Invoke the Skill

Copy the Figma frame link and tell Claude:

```
Implement this Figma design: https://figma.com/design/abc123?node-id=528-304
```

### Step 2: Claude Extracts Design Specs

Claude uses the Figma MCP to get exact values:

```
Typography: Inter Medium 14px, line-height 20px
Colors: #066fd1 (primary), #374151 (text)
Spacing: padding 12px 16px, gap 8px
Border: 1px solid #d1d5db, radius 6px
```

### Step 3: Implementation with Your Standards

Claude generates Angular code following your `CLAUDE.md`:

```typescript
@Component({
  selector: 'app-checkbox',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckboxComponent {
  checked = input<boolean>(false);
  label = input<string>('');
  checkedChange = output<boolean>();

  boxClass = computed(() => ({
    'checkbox-box': true,
    'checkbox-box--checked': this.checked(),
  }));
}
```

### Step 4: Visual Verification

Claude captures screenshots from both Figma and Storybook, then runs comparison:

```
Minor  <25%  (yellow):  1234 pixels (1.70%) - font antialiasing
Medium 25-50% (orange): 1210 pixels (1.67%) - investigate
Major  >50%  (red):      645 pixels (0.89%) - definite issues

RESULT: WARNING - medium >= 1%
```

### Step 5: Iteration

Claude can see the diff image and understands what needs fixing. It iterates until reaching the threshold: **major < 0.5% AND medium < 1%**.

## Results

Components produced by this workflow:
- **Pixel-perfect** - Verified against original design
- **Accessible** - Semantic HTML with proper ARIA
- **Documented** - Storybook stories with all variants
- **Modern Angular** - Signals, OnPush, standalone

## Key Insights

### 1. Local Font Rendering Matters

The biggest "aha" moment: Figma's REST API uses cloud-based font rendering that may differ from your local fonts. Since both Figma Desktop and browsers use your system fonts, capturing screenshots via the local MCP server ensures consistent comparison.

### 2. Tolerance Levels Prevent False Positives

Font antialiasing creates minor pixel differences that are acceptable. The three-tier tolerance system (minor/medium/major) prevents chasing phantom issues while catching real layout bugs.

### 3. Skills + CLAUDE.md = Customizable AI

The skill defines *what* to do (the workflow), while `CLAUDE.md` defines *how* (coding standards). This separation means the same skill works across different teams with different preferences.

## Caveats & Challenges

While this workflow gets you 90% of the way to pixel-perfect, there are inherent differences between Figma's rendering engine and browser CSS that you should be aware of.

### Font Rendering Differences

Even with local MCP screenshots and matching font versions, subtle differences remain:

- **Antialiasing algorithms** - Figma and browsers use different text antialiasing. This creates 1-2px "halos" around text that show up as minor differences.
- **Subpixel rendering** - Browsers may apply subpixel font rendering that Figma doesn't. Disabling `font-subpixel-positioning` in Chrome helps but doesn't eliminate it entirely.
- **Font weight interpretation** - "Medium" (500) can render slightly differently between Figma and CSS.

**Mitigation:** The tolerance system accounts for this—minor differences (<25% per pixel) are expected and acceptable.

### Border Rendering

CSS borders behave differently than Figma strokes:

- **Border position** - CSS `border` is always painted *outside* the content box by default, while Figma allows inside, outside, or center strokes. A 1px inside stroke in Figma needs `box-sizing: border-box` and adjusted dimensions in CSS.
- **Border radius + border width** - When combining border-radius with borders, the inner radius calculation differs slightly. Figma uses exact geometry; browsers approximate.
- **Fractional borders** - Figma allows 0.5px borders; browsers round to whole pixels.

**Mitigation:** Always check the stroke position in Figma (inside/outside/center) and adjust your CSS box model accordingly. Prefer `box-sizing: border-box` for predictable sizing.

### Margin and Offset Issues

Position calculations can drift between Figma and browser:

- **Auto-layout vs Flexbox** - Figma's auto-layout and CSS flexbox have subtle differences in gap distribution, especially with wrapped content.
- **Absolute positioning** - Figma positions elements from the frame's top-left; CSS positioning depends on the nearest positioned ancestor.
- **Centering calculations** - Figma uses exact center points; CSS may round differently, causing 1px shifts.
- **Line-height impact** - Different line-height handling affects vertical alignment of text within containers.

**Mitigation:** Use the diff image to identify offset issues—they typically appear as "shadow" artifacts where the same element is slightly displaced. Check your flexbox `align-items` and `justify-content` values match Figma's auto-layout settings.

### Practical Thresholds

After implementing several components, these thresholds proved practical:

| Difference Level | Threshold | Typical Cause | Action |
|-----------------|-----------|---------------|--------|
| Minor (<25%) | Accept any | Font antialiasing | Ignore |
| Medium (25-50%) | < 1% | Border/shadow rendering | Investigate if clustered |
| Major (>50%) | < 0.5% | Layout/color issues | Must fix |

**Reality check:** Achieving 0% difference is nearly impossible due to rendering engine differences. The goal is *visually indistinguishable*, not mathematically identical.

## Try It Yourself

The implementation requires:
- Claude Code with Opus 4.5
- Figma Desktop with local MCP server
- Playwright MCP server
- Go (for building the comparison scripts)

The skill and scripts are available in the repository. Simply copy your Figma link and let Claude handle the rest.

---

*This article was written with assistance from Claude Code, the AI that also built the components described above.*
