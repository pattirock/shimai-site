# SHIMAI Figma Implementation Checklist

## Complete step-by-step guide to recreate the Shimai Design System in Figma

---

## Pre-Setup: File & Organization

### Step 1: Create Figma File Structure

1. **Create Main File**: "SHIMAI Design System v1.0"
2. **Create Pages** (in this order):
   - 📋 Cover & Overview
   - 🎨 Colors & Palette
   - ✍️ Typography
   - 📐 Spacing & Grids
   - 🧩 Components
   - 🎯 Icon Library
   - 📱 Page Templates
   - 📖 Documentation
   - 🔄 Variants & States

3. **Enable Components Library**:
   - File Settings → "Publish library" 
   - Name: "Shimai Design System"
   - Make components shared across team

---

## Phase 1: Color Setup

### Step 2: Create Color Styles

**Action**: Go to Assets panel → Colors → Click "+" to add colors

#### 2.1 Primary Brand Colors

Create these color styles (name exactly as shown):

**COLOR STYLES - PRIMARY**
```
Name: Colors/Brand/Verde-Primary
Hex: #5A8F6F
Description: Primary brand green, use for main CTAs and logo

Name: Colors/Brand/Terracota-Secondary
Hex: #C07A5F
Description: Secondary accent, use for highlights and borders

Name: Colors/Brand/Accent-Green
Hex: #7FB069
Description: Light accent green, use for hover states
```

#### 2.2 Neutral Colors

```
Name: Colors/Neutral/Dark-Main
Hex: #1A1A1A
Description: Primary text color

Name: Colors/Neutral/Dark-Secondary
Hex: #2D2D2D
Description: Secondary text, subtle copy

Name: Colors/Neutral/Gray-Neutral
Hex: #808080
Description: Borders, disabled states, dividers

Name: Colors/Neutral/Gray-Light
Hex: #F5F5F5
Description: Light backgrounds, hover states

Name: Colors/Neutral/White
Hex: #FFFFFF
Description: Primary background, cards, emphasis
```

#### 2.3 Semantic Colors

```
Name: Colors/Semantic/Success
Hex: #4CAF50
Description: Validations, confirmations

Name: Colors/Semantic/Warning
Hex: #FF9800
Description: Alerts, cautions

Name: Colors/Semantic/Error
Hex: #F44336
Description: Errors, form validation failures

Name: Colors/Semantic/Info
Hex: #2196F3
Description: Information, tips, helpful messages
```

### Step 3: Create Color Variables (Optional but Recommended)

**Action**: Assets panel → Variables → Create variable group

**Create Variable Group**: "Colors"

Within this group, create variables:
```
colors/primary = #5A8F6F
colors/secondary = #C07A5F
colors/accent = #7FB069
colors/dark = #1A1A1A
colors/light = #F5F5F5
colors/white = #FFFFFF
colors/gray = #808080
colors/success = #4CAF50
colors/error = #F44336
```

**Benefit**: When you update variables, all components using them update automatically.

---

## Phase 2: Typography Setup

### Step 4: Create Typography Styles

**Action**: Assets panel → Styles → Click "+" to add text styles

#### 4.1 Heading Styles

```
Name: Typography/Display/H1-Large
Font: Poppins Bold (700)
Size: 52px
Line-height: 1.2 (57.6px)
Letter-spacing: -0.5px
Description: Hero/page title

Name: Typography/Heading/H2-Title
Font: Poppins Bold (700)
Size: 40px
Line-height: 1.2 (48px)
Letter-spacing: -0.3px
Description: Section title

Name: Typography/Heading/H3-Section
Font: Poppins SemiBold (600)
Size: 32px
Line-height: 1.3 (41.6px)
Letter-spacing: 0px
Description: Subsection heading

Name: Typography/Heading/H4-Card
Font: Poppins SemiBold (600)
Size: 24px
Line-height: 1.4 (33.6px)
Letter-spacing: 0px
Description: Card title

Name: Typography/Heading/H5-Label
Font: Poppins Medium (500)
Size: 20px
Line-height: 1.5 (30px)
Letter-spacing: 0.3px
Description: Small heading, UI labels
```

#### 4.2 Body Text Styles

```
Name: Typography/Body/Body-Large
Font: Inter Regular (400)
Size: 16px
Line-height: 1.5 (24px)
Letter-spacing: 0px
Description: Main paragraph text

Name: Typography/Body/Body-Medium
Font: Inter Regular (400)
Size: 14px
Line-height: 1.6 (22.4px)
Letter-spacing: 0px
Description: Secondary text, smaller content

Name: Typography/Body/Caption
Font: Inter Regular (400)
Size: 12px
Line-height: 1.4 (16.8px)
Letter-spacing: 0px
Description: Small caption, helper text

Name: Typography/Button
Font: Poppins Medium (500)
Size: 14px
Line-height: 1.5 (21px)
Letter-spacing: 0.3px
Description: Button and CTA text

Name: Typography/Overline
Font: Poppins SemiBold (600)
Size: 11px
Line-height: 1.4 (15.4px)
Letter-spacing: 0.5px
Description: Badge, tag labels
```

#### 4.3 Subtitle Styles (optional)

```
Name: Typography/Subtitle/Subtitle-Large
Font: Inter SemiBold (600)
Size: 18px
Line-height: 1.5 (27px)
Letter-spacing: 0px

Name: Typography/Subtitle/Subtitle-Small
Font: Inter Medium (500)
Size: 16px
Line-height: 1.5 (24px)
Letter-spacing: 0px
```

---

## Phase 3: Spacing & Elevation

### Step 5: Create Shadow/Elevation Styles

**Action**: Assets panel → Styles → "+" for shadow styles

```
Name: Elevation/Elevation-1
Shadow: 0 2px 4px rgba(0,0,0,0.08)
Description: Subtle lift, raised elements

Name: Elevation/Elevation-2
Shadow: 0 4px 8px rgba(0,0,0,0.12)
Description: Medium elevation, cards on hover

Name: Elevation/Elevation-3
Shadow: 0 8px 16px rgba(0,0,0,0.15)
Description: High elevation, dropdowns

Name: Elevation/Elevation-4
Shadow: 0 12px 24px rgba(0,0,0,0.18)
Description: Very high, modals

Name: Elevation/Elevation-5
Shadow: 0 20px 40px rgba(0,0,0,0.20)
Description: Maximum elevation, top-level dialogs
```

### Step 6: Create Spacing Tokens (Optional)

**Action**: Assets panel → Variables → Create "Spacing" group

```
spacing/xs = 4px
spacing/sm = 8px
spacing/md = 12px
spacing/lg = 16px
spacing/xl = 20px
spacing/2xl = 24px
spacing/3xl = 32px
spacing/4xl = 40px
spacing/5xl = 48px
spacing/6xl = 64px
```

---

## Phase 4: Component Creation

### Step 7: Create Base Components

#### 7.1 Button Component

**Create Component**: Right-click → "Create component"

**Button/Primary**
```
Frame name: Button/Primary
Size: 44px height × auto width (content)
Padding: 12px (vertical) × 20px (horizontal)

Layers:
  ├─ Background (Rectangle)
  │   ├─ Fill: Colors/Brand/Verde-Primary
  │   ├─ Corner radius: 6px
  │   └─ Stroke: None
  │
  ├─ Label (Text)
      ├─ Text: "Label" (placeholder)
      ├─ Style: Typography/Button
      ├─ Fill: Colors/Neutral/White
      └─ Alignment: Center, Middle

Create Variants:
  • Size: Small (36px), Medium (44px), Large (48px)
  • State: Default, Hover, Active, Disabled, Loading
  • Type: Primary, Secondary, Tertiary
```

**Create Variant Set** (⚙️ icon when component selected):
```
✓ size = small | medium | large
✓ state = default | hover | active | disabled | loading
✓ type = primary | secondary | tertiary
```

**Hover Variant Changes**:
- Background: Darken 5% (Verde → #527A63)
- Transform: translateY(-2px)

**Active Variant Changes**:
- Background: Darken 15% (Verde → #466255)
- Transform: translateY(0)

**Disabled Variant Changes**:
- Background: Colors/Neutral/Gray-Neutral
- Opacity: 50%
- Label: Opacity 50%

**Loading Variant Changes**:
- Background: Colors/Brand/Verde-Primary (50% opacity)
- Replace label with spinner animation

---

#### 7.2 Input Component

**Create Component**: Input/Text-Default

```
Frame name: Input/Text
Size: auto width × 44px height
Padding: 12px (vertical) × 16px (horizontal)

Layers:
  ├─ Border (Rectangle)
  │   ├─ Fill: None
  │   ├─ Stroke: Colors/Neutral/Gray-Neutral
  │   ├─ Stroke width: 1px
  │   ├─ Stroke opacity: 30%
  │   └─ Corner radius: 6px
  │
  ├─ Background (Rectangle)
  │   ├─ Fill: Colors/Neutral/White
  │   └─ Corner radius: 6px
  │
  ├─ Label (Text - optional, above frame)
  │   ├─ Text: "Label"
  │   ├─ Style: Typography/Button
  │   └─ Fill: Colors/Neutral/Dark-Main
  │
  ├─ Input Text (Text)
      ├─ Text: "Placeholder text"
      ├─ Style: Typography/Body/Body-Large
      ├─ Fill: Colors/Neutral/Dark-Main
      └─ Opacity: 60% (for placeholder appearance)

Create Variants:
  ✓ state = default | focus | filled | error | disabled | success
```

**Focus State Changes**:
- Border: Colors/Brand/Verde-Primary
- Border width: 2px
- Add shadow: 0 0 0 4px Verde (10% opacity)

**Error State Changes**:
- Border: Colors/Semantic/Error
- Border width: 2px
- Add error icon (right side)

---

#### 7.3 Card Component

**Create Component**: Card/Default

```
Frame name: Card
Size: 320px width × auto height
Padding: 24px

Layers:
  ├─ Background (Rectangle)
  │   ├─ Fill: Colors/Neutral/White
  │   ├─ Stroke: Colors/Neutral/Gray-Neutral
  │   ├─ Stroke width: 1px
  │   ├─ Stroke opacity: 20%
  │   ├─ Corner radius: 8px
  │   └─ Shadow: Elevation/Elevation-1
  │
  ├─ Content Group
      ├─ Heading (Text)
      │   ├─ Style: Typography/Heading/H4-Card
      │   └─ Fill: Colors/Neutral/Dark-Main
      │
      └─ Description (Text)
          ├─ Style: Typography/Body/Body-Large
          ├─ Fill: Colors/Neutral/Dark-Main
          └─ Opacity: 70%

Create Variants:
  ✓ type = basic | elevated | flat
  ✓ with_image = true | false
```

**Hover Variant** (if elevated):
- Shadow: Elevation/Elevation-2
- Transform: translateY(-2px)

---

#### 7.4 Badge Component

**Create Component**: Badge/Default

```
Frame name: Badge
Size: auto width × 24px height
Padding: 6px × 12px

Layers:
  ├─ Background (Rectangle)
  │   ├─ Fill: Colors/Brand/Verde-Primary
  │   ├─ Fill opacity: 20%
  │   └─ Corner radius: 12px (pill shape)
  │
  └─ Label (Text)
      ├─ Text: "Badge"
      ├─ Style: Typography/Overline
      ├─ Fill: Colors/Brand/Verde-Primary
      └─ Alignment: Center

Create Variants:
  ✓ color = green | terracota | gray
  ✓ style = filled | outline
```

---

#### 7.5 Navigation Component

**Create Component**: Navigation/Header

```
Frame name: Navigation
Size: 100% width × 64px height
Padding: 16px × 32px (horizontal)
Background: Colors/Neutral/White
Border-bottom: 1px Gris (15% opacity)

Layers:
  ├─ Logo (Component ref)
  │   └─ Size: 48px height
  │
  ├─ Nav Links Group
  │   ├─ Link 1 (Text/Button component)
  │   ├─ Link 2 (Text/Button component)
  │   ├─ Link 3 (Text/Button component)
  │   └─ Link 4 (Text/Button component)
  │       All: Inter 14px / 500, Colors/Brand/Verde-Primary
  │
  └─ CTA Button (Component ref)
      └─ Type: Secondary or Primary
```

---

### Step 8: Create Logo Component

**Create Component**: Logo/Default

```
Frame name: Logo
Size: 48px width × 48px height (1:1 ratio)

Layers:
  ├─ Symbol (SVG or shape)
  │   ├─ Fill: Colors/Brand/Verde-Primary
  │   └─ Center aligned
  │
  └─ Text (if horizontal version)
      ├─ Text: "Shimai"
      ├─ Font: Poppins Bold (700)
      ├─ Size: 20px
      ├─ Fill: Colors/Neutral/Dark-Main
      └─ Gap: 12px from symbol

Create Variants:
  ✓ type = symbol_only | with_text
  ✓ color = primary | white | dark
  ✓ size = small | medium | large
```

---

### Step 9: Create Form Component (Optional Composite)

**Create Component**: Form/Text-Field

```
Frame name: Form/Text-Field
Size: auto width × auto height
Auto-layout: Vertical, gap 8px

Layers:
  ├─ Label (Text component)
  ├─ Input (Input component reference)
  ├─ Helper Text (Text, optional)
  └─ Error Message (Text, optional)
      └─ Fill: Colors/Semantic/Error
```

---

## Phase 5: Page Templates

### Step 10: Create Page Layouts

Go to "📱 Page Templates" page

#### 10.1 Create Header & Footer Components

**Header**: Already created in Navigation (Step 7.5)

**Footer**: Create as component
```
Frame name: Footer/Default
Size: 100% width × auto height
Background: Colors/Neutral/Dark-Main
Padding: 64px 40px 32px 40px

Layers:
  ├─ Logo (White variant)
  ├─ Link columns (organized by category)
  ├─ Divider
  └─ Copyright section
```

---

#### 10.2 Create Page Frames

**Create Artboard** for each page:

1. **Home Page (Desktop)**
   - Frame: 1440px × 2400px
   - Add sections:
     - Header component
     - Hero section (with elements from design)
     - Features section (3-column card grid)
     - Courses section (course cards)
     - Testimonials
     - CTA section
     - Footer component

2. **Courses Page**
   - Frame: 1440px × 2000px
   - Add: Header + Course grid (3 cols) + Footer

3. **Course Detail**
   - Frame: 1440px × 1600px
   - Add: Hero + Content sections

4. **Mobile Home** (375px width)
   - Show responsive behavior
   - Single column layouts
   - Stacked components

5. **Tablet Home** (768px width)
   - Show tablet responsiveness

---

### Step 11: Add Responsive Design Documentation

In "📱 Page Templates":
- Create frames for each breakpoint
- Label clearly: "Mobile (375px)", "Tablet (768px)", "Desktop (1440px)"
- Use "Responsive Resize" settings on frames

**For each component**:
- Set constraints to auto-layout with fills
- Document how elements reflow

---

## Phase 6: Icon Library

### Step 12: Create Icon Component Set

**Create Component**: Icons/Icon-24

```
Frame name: Icons/[Icon Name]
Size: 24px × 24px

Create icons for:
  ✓ navigation (home, settings, menu)
  ✓ actions (search, add, delete, edit)
  ✓ status (success, error, warning, info)
  ✓ wellness (leaf, flower, heart, energy)

Create Variants:
  ✓ size = 16 | 20 | 24 | 32 | 48
  ✓ color = primary | secondary | error | success | disabled
```

**Recommendation**: Use Figma's built-in icons or import from Material Design Icons

---

## Phase 7: Documentation & Handoff

### Step 13: Create Documentation Pages

On "📖 Documentation" page, create frames with:

1. **Color Documentation**
   - Color swatches with hex codes
   - Usage guidelines
   - Contrast ratios

2. **Typography Documentation**
   - Type scale showcase
   - Sample text in each style
   - Line-height and letter-spacing specs

3. **Component Documentation**
   - Each component's states
   - Do's and don'ts
   - Accessibility notes

4. **Spacing Guidelines**
   - 12px grid visualization
   - Padding & margin examples
   - Grid layouts

5. **Accessibility Notes**
   - Contrast requirements
   - Focus states
   - Motion preferences

---

### Step 14: Create Handoff Documentation

**Add to "📖 Documentation" page**:

#### Development Guidelines
```
Frame: Development Guidelines
Content:
  • Color hex codes (copy-paste ready)
  • Typography values (with @font-face)
  • Spacing scale (12px base unit)
  • Component variant specifications
  • Interaction/animation timings
  • Responsive breakpoints
  • Focus states and accessibility requirements
```

#### Code Variables Template
```
Frame: CSS Variables Template

Include:
  --color-primary: #5A8F6F;
  --color-secondary: #C07A5F;
  --color-accent: #7FB069;
  --spacing-base: 12px;
  --font-heading: 'Poppins', sans-serif;
  --font-body: 'Inter', sans-serif;
  --border-radius: 6px;
  --shadow-1: 0 2px 4px rgba(0,0,0,0.08);
  ... etc
```

---

## Phase 8: Final QA & Publishing

### Step 15: Quality Assurance

**Checklist**:
- [ ] All color styles created with correct hex codes
- [ ] All typography styles match specifications
- [ ] All components created with variants
- [ ] Component naming consistent (Colors/, Typography/, etc.)
- [ ] All components have descriptions
- [ ] Shadows applied to all elevation levels
- [ ] Logo component has all variants
- [ ] Button component has all states (default, hover, active, disabled, loading)
- [ ] Input component has all states (default, focus, error, disabled)
- [ ] Card component hover states defined
- [ ] Page templates show responsive behavior
- [ ] Icons created and organized
- [ ] Documentation complete and clear
- [ ] No loose elements (everything should be components or styles)

### Step 16: Publish Library

**Action**: File settings → "Publish Library"
```
Library name: SHIMAI Design System
Description: Complete design system for Shimai wellness platform
Version: 1.0
```

**Share with Team**:
1. Get shareable link
2. Set permissions (View, Edit, Manage)
3. Add to team library
4. Document in Figma team workspace

---

## Step 17: Create Handoff Notes

**Add to Documentation**:

### For Developers
- [ ] Component API (props/variants)
- [ ] CSS/Tailwind utility classes mapping
- [ ] Interactive states & animations
- [ ] Mobile-first responsive behavior
- [ ] Accessibility compliance notes
- [ ] Font file links (Google Fonts: Poppins, Inter)

### For Design Team
- [ ] How to use components
- [ ] When to create new variants
- [ ] Updating library (sync process)
- [ ] Deprecation process
- [ ] Feedback mechanism

### For Product Team
- [ ] Design decisions documented
- [ ] Brand voice guidelines
- [ ] Accessibility standards
- [ ] Performance considerations

---

## Phase 9: Version Control & Updates

### Step 18: Setup Update Process

**Document Process**:
```
When updating components:
1. Make changes in SHIMAI Design System file
2. Bump version number (v1.0 → v1.1)
3. Document changes in "Version History" frame
4. Publish library
5. Notify team of updates
6. Contributors acknowledge and update local files
```

**Track Changes**:
- Create frame titled "🔄 Version History"
- Log all updates with dates and what changed

---

## Complete Component Checklist

### Components Created
- [ ] Button (all variants & states)
- [ ] Input/Text Field (all states)
- [ ] Card (all variants)
- [ ] Badge/Tag
- [ ] Navigation/Header
- [ ] Footer
- [ ] Logo
- [ ] Form/Text-Field
- [ ] Toast/Notification
- [ ] Modal/Dialog
- [ ] Icon set
- [ ] Toggle
- [ ] Checkbox
- [ ] Radio Button
- [ ] Select/Dropdown
- [ ] Textarea
- [ ] Link

### Styles Created
- [ ] All color styles (primary, neutral, semantic)
- [ ] All typography styles (H1-H5, body, caption, button, overline)
- [ ] All shadow/elevation styles
- [ ] All spacing tokens

### Documentation Created
- [ ] Color documentation with contrast ratios
- [ ] Typography scale showcase
- [ ] Component usage guidelines
- [ ] Accessibility notes
- [ ] Responsive behavior documentation
- [ ] Development handoff file

---

## Final Deliverables Checklist

- [ ] Design system file published as team library
- [ ] All components have detailed descriptions
- [ ] Variants clearly labeled (size, state, color, type)
- [ ] Handoff documentation complete
- [ ] Version history tracked
- [ ] Team trained on using design system
- [ ] Regular audit schedule established (monthly/quarterly)

---

## Tips for Success

✅ **DO**
- Keep components modular and reusable
- Name components consistently
- Document everything clearly
- Maintain version history
- Get team feedback regularly
- Test components at all breakpoints
- Use auto-layout for responsive behavior

❌ **DON'T**
- Create too many variants (keep it simple)
- Forget to document changes
- Skip accessibility considerations
- Leave components without descriptions
- Mix different naming conventions
- Overengineer simple components
- Publish without testing

---

## Support & Resources

**Figma Resources**:
- Components documentation: figma.com/design-systems
- Variables guide: help.figma.com/variables
- Shared libraries: help.figma.com/libraries

**Next Steps**:
1. Share design system with developers
2. Train team on component usage
3. Set up feedback mechanism
4. Plan regular audits
5. Iterate based on feedback

---

**Generated for SHIMAI Design Team**
Last updated: 2024
Version: 1.0

