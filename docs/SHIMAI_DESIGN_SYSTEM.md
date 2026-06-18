# SHIMAI Design System

## Table of Contents
1. [Spacing System](#spacing-system)
2. [Typography](#typography)
3. [Color System](#color-system)
4. [Components](#components)
5. [Elevation & Shadows](#elevation--shadows)
6. [States & Interactions](#states--interactions)
7. [Accessibility](#accessibility)
8. [Responsive Design](#responsive-design)

---

## Spacing System

### 1.1 Spacing Scale (12px Base)

The spacing system is built on a 12px base unit, allowing for harmonious, predictable spacing throughout the design.

```
4px     = 1/3 unit   (minimal gap, very tight)
8px     = 2/3 unit   (tight spacing)
12px    = 1 unit     (base unit - most common)
16px    = 1.33 units (comfortable spacing)
20px    = 1.67 units (section breathing room)
24px    = 2 units    (section separation)
32px    = 2.67 units (larger separation)
40px    = 3.33 units (major section break)
48px    = 4 units    (hero/large elements)
56px    = 4.67 units (large spacing)
64px    = 5.33 units (page-level spacing)
```

### 1.2 Spacing Usage

**Margins (Between Elements)**
- Inline text to text: 4-8px
- Button to button (horizontal): 12px
- Section to section: 40-64px
- Card to card: 16-24px
- Bottom margin on paragraphs: 16px

**Padding (Inside Elements)**
- Button padding: 12px (vertical) × 16px (horizontal)
- Card padding: 24px (all sides)
- Input padding: 12px (vertical) × 16px (horizontal)
- Container padding: 24px (mobile), 32px (tablet), 40px (desktop)
- Navigation padding: 16px (vertical) × 24px (horizontal)

**Gap (Flex/Grid)**
- Form fields gap: 16px
- Grid items: 20-24px
- Flex button groups: 12px
- List items: 12px

### 1.3 Spacing DO's and DON'Ts

✅ **DO**
- Usar valores de la spacing scale
- Mantener consistencia de spacing dentro de secciones
- Aumentar spacing en breakpoints más grandes
- Usar spacing para crear jerarquía visual

❌ **DON'T**
- Crear valores de spacing aleatorios (ej: 13px, 27px)
- Mezclar valores muy dispares (ej: 8px + 40px sin razón)
- Usar padding interno mayor que margin externo
- Reducir espacios de forma inconsistente en responsive

---

## Typography

### 2.1 Type Scale (Completa)

| Level | Elemento | Font | Size | Weight | Line-Height | Letter-Spacing | Margin-Bottom |
|-------|----------|------|------|--------|-------------|-----------------|----------------|
| Display | H1/Hero | Poppins | 52px | 700 Bold | 1.2 | -0.5px | 24px |
| Title 1 | H2/Page | Poppins | 40px | 700 Bold | 1.2 | -0.3px | 20px |
| Title 2 | H3/Section | Poppins | 32px | 600 SemiBold | 1.3 | 0px | 16px |
| Title 3 | H4/Card | Poppins | 24px | 600 SemiBold | 1.4 | 0px | 12px |
| Title 4 | H5/Label | Poppins | 20px | 500 Medium | 1.5 | 0.3px | 8px |
| Subtitle 1 | Secondary heading | Inter | 18px | 600 SemiBold | 1.5 | 0px | 12px |
| Subtitle 2 | Meta text | Inter | 16px | 500 Medium | 1.5 | 0px | 8px |
| Body 1 | Párrafo principal | Inter | 16px | 400 Regular | 1.5 | 0px | 16px |
| Body 2 | Párrafo secundario | Inter | 14px | 400 Regular | 1.6 | 0px | 12px |
| Caption | Label small/Helper | Inter | 12px | 400 Regular | 1.4 | 0.3px | 0px |
| Button | Botones/CTAs | Poppins | 14px | 500 Medium | 1.5 | 0.3px | 0px |
| Overline | Badge/Tag | Poppins | 11px | 600 SemiBold | 1.4 | 0.5px | 0px |

### 2.2 Font Pairing Rules

**Headers Always Use Poppins**
- H1-H6: Poppins Weight 500, 600, o 700 según nivel
- Nunca usar Inter para headings
- Nunca reducir weight por debajo de 500 para headers

**Body Text Always Uses Inter**
- Párrafos, listas, tablas: Inter 400 o 500
- Nunca usar Poppins para body text (muy pesado y lento de leer)
- Form labels pueden ser Poppins 500 (máximo 16px)

### 2.3 Typography Measurements

**Line Height Rules**
- Headings (H1-H5): 1.2-1.4 para compacidad elegante
- Body text: 1.5-1.6 para máxima legibilidad
- Small text: 1.4-1.5
- Lists: 1.6-1.8 para separación

**Letter Spacing**
- Display/Large headings: -0.5px a -0.3px (tracking negativo)
- Regular headings: 0px (neutral)
- Small caps/Overlines: 0.3-0.5px (tracking positivo)
- Body text: 0px (neutral)

---

## Color System

### 3.1 Color Specifications (Hex + RGB)

**Primary Brand Colors**
```
Verde Shimai (Primary)
Hex: #5A8F6F
RGB: 90, 143, 111
HSL: 149°, 23%, 46%
Contrast on white: 6.2:1 ✅ (WCAG AAA)

Terracota (Secondary)
Hex: #C07A5F
RGB: 192, 122, 95
HSL: 16°, 47%, 56%
Contrast on white: 4.9:1 ✅ (WCAG AA)

Accent Green
Hex: #7FB069
RGB: 127, 176, 105
HSL: 100°, 35%, 55%
Contrast on white: 3.8:1 ⚠️ (Low - use carefully)
```

**Neutral Colors**
```
Oscuro Principal
Hex: #1A1A1A
RGB: 26, 26, 26
HSL: 0°, 0%, 10%
Contrast on white: 18:1 ✅ (Best for body text)

Oscuro Secundario
Hex: #2D2D2D
RGB: 45, 45, 45
HSL: 0°, 0%, 18%

Gris Neutral
Hex: #808080
RGB: 128, 128, 128
HSL: 0°, 0%, 50%
Use: Borders, disabled states, helper text

Gris Claro
Hex: #F5F5F5
RGB: 245, 245, 245
HSL: 0°, 0%, 96%
Use: Subtle backgrounds, hover states

Blanco
Hex: #FFFFFF
RGB: 255, 255, 255
Use: Main background, cards, emphasis
```

**Semantic Colors**
```
Success: #4CAF50 (green)
Warning: #FF9800 (orange)
Error: #F44336 (red)
Info: #2196F3 (blue)
Neutral: #9E9E9E (gray)
```

### 3.2 Color Application by Component

**Buttons**

Primary Button
- Background: Verde #5A8F6F
- Text: Blanco #FFFFFF
- Border: None
- Hover: Verde oscuro (darken 15%)
- Active: Verde muy oscuro (darken 25%)
- Disabled: Gris #808080 (50% opacity)

Secondary Button
- Background: Transparent
- Text: Verde #5A8F6F
- Border: 1px Verde #5A8F6F
- Hover: Fondo Gris #F5F5F5
- Active: Fondo Verde (10% opacity)

Tertiary Button
- Background: Transparent
- Text: Terracota #C07A5F
- Border: None
- Hover: Terracota (20% opacity background)
- Active: Terracota (30% opacity background)

**Links**
- Default: Verde #5A8F6F
- Hover: Accent Green #7FB069
- Visited: Terracota #C07A5F
- Underline on hover (optional: 1px)

**Inputs**
- Border: Gris #808080 (30% opacity), 1px
- Background: Blanco #FFFFFF
- Focus border: Verde #5A8F6F, 2px
- Focus background: Blanco (sin cambio)
- Disabled: Gris #F5F5F5 background
- Error border: #F44336, 2px

**Cards**
- Background: Blanco #FFFFFF
- Border: Gris #808080 (20% opacity), 1px
- Shadow: 0 2px 8px rgba(0,0,0,0.08)

**Badges/Tags**
- Background: Verde (10% opacity)
- Text: Verde #5A8F6F (Poppins 11px)
- Border: Optional, 1px Verde (20% opacity)

**Dividers**
- Color: Gris #808080 (30% opacity)
- Thickness: 1px
- Vertical spacing: 24px margin

### 3.3 Color Usage in Sections

**Hero/Header Sections**
- Fondo: Verde #5A8F6F o Blanco
- Heading: Blanco o #1A1A1A (según fondo)
- Elemento decorativo: Terracota (20% opacity)

**Feature Sections**
- Fondo: Blanco o Gris #F5F5F5
- Accents: Verde #5A8F6F + Terracota #C07A5F
- Decoración: Hoja/flor en esquina (opacity 15%)

**Footer**
- Fondo: #1A1A1A o Verde #5A8F6F
- Texto: Blanco #FFFFFF
- Links: Accent Green #7FB069
- Separadores: Terracota #C07A5F (50% opacity)

### 3.4 Color DO's and DON'Ts

✅ **DO**
- Usar hex codes exactos para consistencia
- Aplicar opacity para variaciones (no mezclar colores)
- Considerar accesibilidad (4.5:1 mínimo)
- Mantener coherencia de color por tipo de elemento
- Usar colores semánticos para estados

❌ **DON'T**
- Aproximar colores (ej: #5A8F70 en lugar de #5A8F6F)
- Usar colores no autorizados
- Crear variaciones custom (usar opacity)
- Cambiar significado de colores semánticos
- Usar Accent Green para fondo de texto pequeño

---

## Components

### 4.1 Button Component

**Sizes**
```
Extra Small (32px height)
  Padding: 6px × 12px
  Font: Poppins 12px / 500
  Use: Inline actions, small spaces

Small (36px height)
  Padding: 8px × 16px
  Font: Poppins 13px / 500
  Use: Secondary actions, table rows

Medium (44px height) - DEFAULT
  Padding: 12px × 20px
  Font: Poppins 14px / 500
  Use: Primary actions, most forms

Large (48px height)
  Padding: 14px × 24px
  Font: Poppins 15px / 500
  Use: Hero CTAs, prominent actions

Extra Large (56px height)
  Padding: 16px × 32px
  Font: Poppins 16px / 500
  Use: Page-level CTAs, hero sections
```

**Variants**
- Primary (Verde, filled)
- Secondary (Verde, outline)
- Tertiary (Terracota, ghost)
- Danger (Error color, filled)
- Success (Success color, filled)

**Button States**
- Default: Especificado arriba
- Hover: 5% oscurecimiento
- Active/Pressed: 15% oscurecimiento
- Disabled: 50% opacity, cursor not-allowed
- Loading: Spinner + texto "Cargando..." (opcional)

**Border Radius**
- 6px (subtle, modern)
- Never sharp corners

### 4.2 Input Component

**Text Input**
```
Height: 44px (base), 36px (small), 48px (large)
Padding: 12px × 16px
Border: 1px Gris #808080 (30% opacity)
Border-radius: 6px
Font: Inter 16px / 400
Placeholder: Gris #808080 (60% opacity)

States:
  Focus: Verde border 2px, shadow 0 0 0 4px Verde (10% opacity)
  Error: Rojo #F44336 border 2px
  Disabled: Gris #F5F5F5 background, cursor not-allowed
  Success: Verde check icon en lado derecho
```

**Textarea**
```
Min-height: 120px
Padding: 12px × 16px
Same border/radius as input
Resize: vertical only
```

**Select/Dropdown**
```
Same height and padding as input
Arrow icon en lado derecho (Verde #5A8F6F)
Open state: Focus styling
Placeholder color: Gris #808080
```

### 4.3 Card Component

```
Background: Blanco #FFFFFF
Border: 1px Gris #808080 (20% opacity)
Border-radius: 8px
Padding: 24px
Box-shadow: 0 2px 8px rgba(0,0,0,0.08)
Margin: 16-24px between cards

Hover State (optional):
  Box-shadow: 0 4px 12px rgba(0,0,0,0.12)
  Transform: translateY(-2px) [subtle lift]
```

**Card Variants**
- Basic: Imagen + contenido
- Elevated: Con shadow y hover effect
- Flat: Sin border (fondo color + contenido)
- Image-heavy: Imagen arriba, contenido abajo

### 4.4 Navigation Components

**Top Navigation**
```
Height: 64px
Padding: 16px × 32px (lateral)
Background: Blanco #FFFFFF
Border-bottom: 1px Gris #808080 (15% opacity)
Logo: 48px height
Link style: Verde #5A8F6F (no underline), hover: Accent Green
Active link: Verde con bottom-border 2px
```

**Sidebar Navigation (if applicable)**
```
Width: 280px
Background: Blanco o Gris #F5F5F5
Padding: 24px × 20px
Item height: 44px
Font: Inter 14px / 500
Item spacing: 8px
Active item background: Verde (10% opacity)
Active item border-left: Verde 4px
Hover background: Gris #F5F5F5
```

### 4.5 Form Component

```
Label:
  Font: Poppins 14px / 500
  Color: #1A1A1A
  Margin-bottom: 8px
  Optional indicator: "(Opcional)" en gris

Field:
  Margin-bottom: 16px

Helper Text:
  Font: Inter 12px / 400
  Color: Gris #808080
  Margin-top: 4px

Error Message:
  Font: Inter 12px / 400
  Color: #F44336
  Icon: ⚠️ rojo
  Margin-top: 4px

Required Indicator:
  * (asterisco) en Terracota #C07A5F
  Colocado en label al final
```

### 4.6 Badge/Tag Component

```
Padding: 6px × 12px
Border-radius: 12px (pill shape)
Font: Poppins 11px / 600
Variants:
  Primary: Verde background (20% opacity), texto Verde
  Secondary: Terracota background (20% opacity), texto Terracota
  Neutral: Gris background (20% opacity), texto Gris
  
Outline variant:
  Background: Transparent
  Border: 1px color correspondiente
  Text: color correspondiente
```

### 4.7 Modal/Dialog Component

```
Overlay: Negro (50% opacity)
Container: Blanco #FFFFFF, border-radius 12px
Padding: 32px
Max-width: 480px (small), 640px (medium), 800px (large)
Shadow: 0 20px 60px rgba(0,0,0,0.3)

Header:
  Title: Poppins 28px / 700
  Close button: X en esquina superior derecha (16px × 16px)
  Bottom border: Gris (15% opacity), 1px

Content:
  Padding: 24px 0
  Font: Inter 16px / 400

Footer:
  Padding-top: 24px
  Border-top: Gris (15% opacity), 1px
  Button layout: Flex, gap 12px, justify-end
```

### 4.8 Toast/Notification Component

```
Min-width: 320px
Max-width: 500px
Padding: 16px × 20px
Border-radius: 6px
Font: Inter 14px / 400
Position: Bottom-right, safe area
Animation: Slide-up + fade-in (200ms)

Variants:
  Success: Verde background (10% opacity), border izq 4px Verde
  Error: Rojo background (10% opacity), border izq 4px Rojo
  Warning: Naranja background (10% opacity), border izq 4px Naranja
  Info: Azul background (10% opacity), border izq 4px Azul

Auto-dismiss: 5 segundos (si aplica)
Icon: Lado izquierdo (16px × 16px)
Close: Botón X lado derecho
```

---

## Elevation & Shadows

### 5.1 Shadow System

Shadow es utilizado para crear profundidad y jerarquía visual de manera sutil.

```
Elevation 0 (Flat)
  box-shadow: none
  Use: Flat backgrounds, inactive elements

Elevation 1 (Raised)
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08)
  Use: Cards, buttons default state, minor lift

Elevation 2 (Medium)
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.12)
  Use: Card hover, interactive elements, dropdowns

Elevation 3 (High)
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15)
  Use: Modals, tooltips, popovers

Elevation 4 (Very High)
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.18)
  Use: Modal dialogs, important overlays

Elevation 5 (Maximum)
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.20)
  Use: Top-level modals, critical actions
```

### 5.2 Focus/Focus-Visible

```
Focus Ring:
  Border: 2px Verde #5A8F6F
  Box-shadow: 0 0 0 4px Verde (10% opacity)
  Border-radius: mantener igual al elemento

Para elementos con borde:
  Usar outline en lugar de box-shadow
  Outline: 2px solid Verde #5A8F6F
  Outline-offset: 2px
```

### 5.3 Hover Effects (opcional)

```
Subtle Lift:
  transform: translateY(-2px)
  transition: all 200ms ease-out
  Use: Cards, clickable containers

Color Shift:
  Color cambio a Accent Green #7FB069
  Background cambio a (10% opacity)
  transition: all 150ms ease-out

Shadow Enhancement:
  Shadow 1 → Shadow 2 en hover
  transition: box-shadow 150ms ease-out
```

---

## States & Interactions

### 6.1 Component States

**Button States**
- Default: Especificado en colores/tamaño
- Hover: 5% oscurecimiento + subtle lift
- Active/Pressed: 15% oscurecimiento
- Focus: Verde focus ring
- Disabled: 50% opacity + cursor not-allowed
- Loading: Spinner (centro) + background 50% opacity

**Input States**
- Default: Borde gris, background blanco
- Focus: Verde 2px borde, verde shadow ring
- Filled: Borde gris, contenido visible
- Hover: Sin cambio visual (focus-dependent)
- Error: Rojo 2px borde, error message roja
- Success: Check verde lado derecho
- Disabled: Fondo gris, cursor not-allowed

**Link States**
- Default: Verde #5A8F6F
- Hover: Accent Green #7FB069 + underline (opcional)
- Active: Terracota #C07A5F
- Visited: Terracota #C07A5F
- Focus: Verde focus ring

**Form States**
- Default: Campos en blanco
- Filled: Contenido visible, validación visual
- Invalid: Borde rojo, ícono error, mensaje error
- Disabled: Toda la sección grayed out
- Loading: Spinner + "Cargando..."
- Success: Check verde + success message
- Dirty (changed): Borde sutil naranja o indicador visual

### 6.2 Interaction Patterns

**Transitions/Animations**
```
Button hover: 150ms ease-out (color, shadow, transform)
Input focus: 200ms ease-out (border, shadow)
Modal open: 300ms ease-out (opacity, transform)
Page transition: 300-400ms fade
Loading spinner: Continuous rotation (1.2s)
Notification: Slide-in 300ms ease-out, slide-out on dismiss
```

**Cursor States**
- Clickable: cursor: pointer
- Disabled: cursor: not-allowed
- Draggable: cursor: grab / grabbing
- Text selection: cursor: text
- Default: cursor: auto

### 6.3 Responsive Interactions

- **Mobile**: Tap targets mínimo 44px × 44px
- **Tablet**: Tap targets mínimo 44px × 44px, hover effects reducidos
- **Desktop**: Hover effects completos, cursor pointer visible
- Touch devices: Aumentar padding de botones, separación entre elementos

---

## Accessibility

### 7.1 WCAG 2.1 AA Compliance

**Color Contrast Ratios**
- Texto pequeño (< 14px): Mínimo 4.5:1
- Texto grande (≥ 14px): Mínimo 3:1
- Componentes UI (borders, icons): Mínimo 3:1

**Nuestras combinaciones**
```
Verde #5A8F6F + Blanco: 6.2:1 ✅ AAA
Terracota #C07A5F + Blanco: 4.9:1 ✅ AA
#1A1A1A + Blanco: 18:1 ✅ AAA
#1A1A1A + Verde: 7.2:1 ✅ AAA
#1A1A1A + Terracota: 6.5:1 ✅ AAA
```

### 7.2 Non-Color Dependent Design

- ✅ Usar iconografía además de color
- ✅ Agregar patrón o textura para diferenciación
- ✅ Usar texto descriptivo (no solo color para indicar estado)
- ❌ NO confiar únicamente en color para comunicar

Ejemplo:
```
Incorrecto: Solo rojo significa error
Correcto: Rojo + ícono ⚠️ + texto "Error: campo requerido"
```

### 7.3 Focus Management

- ✅ Visible focus ring en todos los elementos interactivos
- ✅ Tab order lógico (top → bottom, left → right)
- ✅ Focus trapping en modales
- ✅ Focus restoration cuando modal cierra
- ✅ Skip links para navegación

### 7.4 Typography & Readability

- Mínimo 16px en mobile para legibilidad
- Line-height mínimo 1.5 para body text
- Máximo 75 caracteres por línea
- Suficiente contraste de color
- No justificar texto sin hyphenation

### 7.5 Motion & Animation

- ✅ Respetar `prefers-reduced-motion`
- ✅ Animaciones no epilépticas (< 3 flashes/seg)
- ✅ Pausar autoplay en videos/carousels
- ✅ Ofrecer controles claros

### 7.6 Form Accessibility

- ✅ Labels asociados con inputs (`<label for="id">`)
- ✅ Required indicators claramente visibles
- ✅ Error messages cerca del input
- ✅ Helper text descriptivo
- ✅ Validation en tiempo real (con mensajes claros)

### 7.7 Icon Usage

- ✅ SVG iconografía con `role="img"` y `aria-label`
- ✅ Iconografía decorativa: `aria-hidden="true"`
- ✅ Tamaño mínimo 16px × 16px
- ✅ Suficiente contraste

### 7.8 Accessibility Checklist

- [ ] Contraste mínimo 4.5:1 para texto
- [ ] Focus ring visible en tab navigation
- [ ] Botones y links claramente identificables
- [ ] Formularios con labels asociadas
- [ ] Jerarquía de headings correcta (H1 → H2 → H3...)
- [ ] Imágenes con alt text descriptivo
- [ ] Videos con captions y transcripts
- [ ] Colores no el único medio de comunicación
- [ ] Respeto a `prefers-reduced-motion`
- [ ] Screen reader testing completado

---

## Responsive Design

### 8.1 Breakpoints

```
Mobile (XS): 0px - 479px - DEFAULT BASE
Small (SM): 480px - 767px
Tablet (MD): 768px - 1023px
Desktop (LG): 1024px - 1439px
Wide (XL): 1440px+
```

### 8.2 Responsive Padding/Margins

```
Mobile (XS):
  Section padding: 20px
  Container padding: 20px
  Gap between elements: 12px
  Margin bottom sections: 32px

Small (SM):
  Section padding: 24px
  Container padding: 24px
  Gap: 16px
  Margin bottom: 40px

Tablet (MD):
  Section padding: 32px
  Container padding: 32px
  Gap: 20px
  Margin bottom: 48px

Desktop (LG+):
  Section padding: 40px
  Container padding: 40px
  Gap: 24px
  Margin bottom: 64px
```

### 8.3 Typography Responsive

```
H1: 48px (mobile) → 52px (desktop)
H2: 32px (mobile) → 40px (desktop)
H3: 24px (mobile) → 32px (desktop)
Body: 14px (mobile) → 16px (desktop)
```

### 8.4 Component Responsive

**Buttons**
- Mobile: 44px height, 100% width cuando columnar
- Desktop: 44px height, auto width

**Cards**
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3-4 columns

**Navigation**
- Mobile: Hamburger menu, sidebar slide-out
- Desktop: Horizontal navigation

### 8.5 Touch Targets (Mobile)

- Mínimo 44px × 44px para touch
- 8-12px padding alrededor de elementos pequeños
- 12px gap entre botones cercanos

---

## Implementation Checklist for Figma

### Design System Ready Checklist

- [ ] Todos los componentes creados (Button, Input, Card, etc.)
- [ ] Variantes documentadas (sizes, states, colors)
- [ ] Typography scale aplicada a todo texto
- [ ] Spacing system 12px base consistente
- [ ] Colors export como color styles
- [ ] Shadows creadas como effect styles
- [ ] Components anidados correctamente
- [ ] Documentation clara para cada componente
- [ ] Responsive estados documentados
- [ ] Accessibility notes incluidas
- [ ] Ready para hand-off a developers

