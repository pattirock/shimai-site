# SHIMAI Visual UX Flow & Wireframes

## Overview

Este documento contiene wireframes ASCII para cada página principal de Shimai, anotaciones de colores, placement de logo, y especificaciones de componentes para Figma.

**Legend de Colores:**
- 🟢 Verde #5A8F6F (Primary)
- 🟠 Terracota #C07A5F (Secondary)
- 🟡 Accent Green #7FB069
- ⚪ Blanco/Gris (Backgrounds)
- 🌿 Elementos decorativos (hojas/flores)

---

## 1. Header Navigation Component

### Wireframe

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                   │
│  🟢 LOGO  [Home]  [Cursos]  [Comunidad]  [Mi Cuenta]  [Login]   │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

### Color Specifications

- **Background**: Blanco #FFFFFF
- **Logo**: Verde #5A8F6F (símbolo + texto)
- **Navigation Links**: Texto #1A1A1A, hover Verde #7FB069
- **Active Link**: Verde #5A8F6F con bottom-border 2px
- **Border Bottom**: Gris #808080 (15% opacity), 1px

### Component Specs

| Elemento | Dimensión | Font | Color |
|----------|-----------|------|-------|
| Logo | 48px height | - | Verde #5A8F6F |
| Nav Links | 44px height | Inter 14px / 500 | #1A1A1A |
| Padding | 16px (vert) × 32px (horiz) | - | - |
| Link Spacing | 32px gap | - | - |
| Border | 1px | - | Gris #808080 (15%) |

---

## 2. Hero Section (Home Page)

### Full Page Wireframe

```
┌──────────────────────────────────────────────────────────────────────┐
│                           🌿 (opacity 20%)                           │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ 🟢 Bienvenido a Shimai                                    🌿   │  │
│  │                                                                  │  │
│  │ Transforma tu bienestar a través de mindfulness,               │  │
│  │ movimiento consciente y conexión con la naturaleza.            │  │
│  │                                                                  │  │
│  │ 🟢 [Comenzar Ahora]  [Ver más]                                 │  │
│  │                                                                  │  │
│  │                                     (Hero image/illustration)   │  │
│  │                                     Min 50% width              │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                              🌿 (opacity 15%)        │
└──────────────────────────────────────────────────────────────────────┘
```

### Color Specifications

| Área | Color | Especificación |
|------|-------|----------------|
| Fondo | Verde #5A8F6F | Full-width background |
| Heading | Blanco #FFFFFF | Poppins 52px / 700 Bold |
| Body Text | Blanco #FFFFFF (90% opacity) | Inter 18px / 400 |
| Primary CTA | Verde → Accent Green | Button 44px height |
| Secondary CTA | Blanco background transparente | Border 1px Blanco |
| Elemento decorativo (izq) | Terracota #C07A5F (20% opacity) | Hoja mediana 80px |
| Elemento decorativo (der) | Verde #5A8F6F (15% opacity) | Flor pequeña 60px |

### Component Specifications

**Button Primary (Comenzar Ahora)**
```
Height: 44px
Padding: 12px × 24px
Font: Poppins 14px / 500 Bold
Background: Blanco #FFFFFF
Text Color: Verde #5A8F6F
Border-radius: 6px
Hover: Accent Green #7FB069 background

Button Secondary (Ver más)
Height: 44px
Padding: 12px × 24px
Font: Poppins 14px / 500 Bold
Background: Transparent
Border: 1px Blanco #FFFFFF
Text Color: Blanco #FFFFFF
Border-radius: 6px
Hover: Blanco (10% opacity) background
```

**Spacing**
- Section Padding: 64px (top/bottom), 40px (sides)
- Text to buttons: 24px
- Button gap: 16px
- Image positioning: 50% right side, 40% height

---

## 3. Features Section

### Wireframe

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                   │
│  ¿Por Qué Elegir Shimai?                        🌿 (opacity 10%) │
│                                                                   │
│  ┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐  │
│  │ 🟡 Icono        │   │ 🟡 Icono        │   │ 🟡 Icono        │  │
│  │                 │   │                 │   │                 │  │
│  │ Mindfulness     │   │ Movimiento      │   │ Comunidad       │  │
│  │ Consciente      │   │ Integrado       │   │ Conectada       │  │
│  │                 │   │                 │   │                 │  │
│  │ Lorem ipsum     │   │ Lorem ipsum     │   │ Lorem ipsum     │  │
│  │ dolor sit amet  │   │ dolor sit amet  │   │ dolor sit amet  │  │
│  │                 │   │                 │   │                 │  │
│  └─────────────────┘   └─────────────────┘   └─────────────────┘  │
│                                                                   │
│  ┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐  │
│  │ 🟠 Icono        │   │ 🟠 Icono        │   │ 🟠 Icono        │  │
│  │                 │   │                 │   │                 │  │
│  │ Personalizado   │   │ Accesible       │   │ Sostenible      │  │
│  │ Para Ti         │   │ Siempre         │   │ Enfoque         │  │
│  │                 │   │                 │   │                 │  │
│  │ Lorem ipsum     │   │ Lorem ipsum     │   │ Lorem ipsum     │  │
│  │ dolor sit amet  │   │ dolor sit amet  │   │ dolor sit amet  │  │
│  │                 │   │                 │   │                 │  │
│  └─────────────────┘   └─────────────────┘   └─────────────────┘  │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

### Color Specifications

| Elemento | Color | Dimensiones |
|----------|-------|-------------|
| Fondo Sección | Blanco #FFFFFF | Full-width |
| Heading | Verde #5A8F6F | Poppins 40px / 700 Bold |
| Card Border | Gris #808080 (20% opacity) | 1px |
| Card Background | Blanco #FFFFFF | - |
| Card Shadow | 0 2px 8px rgba(0,0,0,0.08) | - |
| Icon Color (arriba) | Accent Green #7FB069 | 40px × 40px |
| Icon Color (abajo) | Terracota #C07A5F | 40px × 40px |
| Body Text | #1A1A1A | Inter 16px / 400 |

### Component Specifications

**Feature Card**
```
Width: 320px (mobile), flexible grid en desktop
Height: Auto
Padding: 24px
Border: 1px Gris #808080 (20% opacity)
Border-radius: 8px
Box-shadow: 0 2px 8px rgba(0,0,0,0.08)

Icon placement:
  - Top center de card
  - 40px × 40px size
  - 24px margin-bottom

Title:
  - Poppins 20px / 600 SemiBold
  - Color: #1A1A1A
  - Margin-bottom: 12px
  - Center-aligned

Description:
  - Inter 16px / 400 Regular
  - Color: #1A1A1A (70% opacity)
  - Line-height: 1.6
  - Center-aligned
```

**Grid Layout**
- Desktop: 3 columns, 24px gap
- Tablet: 2 columns, 20px gap
- Mobile: 1 column, 16px gap

---

## 4. Courses/Programs Section

### Wireframe

```
┌──────────────────────────────────────────────────────────────────┐
│  Nuestros Programas                                              │
│                                                                   │
│  Explora nuestras rutas de bienestar diseñadas para ti.           │
│                                                                   │
│  ┌─────────────────────────────────┐  ┌──────────────────────┐   │
│  │                                 │  │   🌿 (corner)        │   │
│  │ [Imagen / Color Block Verde]    │  │                      │   │
│  │ 🟠 Principiante                 │  │ Yoga Mindful         │   │
│  │                                 │  │                      │   │
│  │ Yoga Mindful                    │  │ Lorem ipsum dolor    │   │
│  │                                 │  │ sit amet.            │   │
│  │ 4 semanas • 12 lecciones        │  │                      │   │
│  │                                 │  │ [Ver más]            │   │
│  │ 🟢 [Explorar]                   │  │                      │   │
│  └─────────────────────────────────┘  └──────────────────────┘   │
│                                                                   │
│  ┌─────────────────────────────────┐  ┌──────────────────────┐   │
│  │                                 │  │   🌿 (corner)        │   │
│  │ [Imagen / Color Block Terracota]│  │                      │   │
│  │ 🟡 Intermedio                   │  │ Meditación Diaria    │   │
│  │                                 │  │                      │   │
│  │ Meditación Diaria               │  │ Lorem ipsum dolor    │   │
│  │                                 │  │ sit amet.            │   │
│  │ 8 semanas • 56 lecciones        │  │                      │   │
│  │                                 │  │ [Ver más]            │   │
│  │ 🟢 [Explorar]                   │  │                      │   │
│  └─────────────────────────────────┘  └──────────────────────┘   │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

### Color Specifications

| Elemento | Color | Nota |
|----------|-------|------|
| Sección Background | Gris #F5F5F5 | Subtle, not white |
| Heading | Verde #5A8F6F | Poppins 40px / 700 |
| Subtitle | #1A1A1A | Inter 18px / 400 |
| Card Background | Blanco #FFFFFF | - |
| Image Block (Yoga) | Verde #5A8F6F (20% opacity) | Fondo con decoración |
| Image Block (Meditación) | Terracota #C07A5F (20% opacity) | Fondo con decoración |
| Difficulty Badge | Color según nivel | Terracota, Accent Green, etc. |
| Course Title | #1A1A1A | Poppins 24px / 600 |
| Meta Text | #808080 | Inter 14px / 400 |
| Button | Verde #5A8F6F | Poppins 14px / 500 |

### Component Specifications

**Course Card (3-column layout)**
```
Width: 320px
Padding: 0 (image full bleed)

Image Section:
  Height: 200px
  Background: Color según curso (Verde/Terracota)
  Overlay: 20% opacity mismo color
  Decoration: 1 hoja/flor corner (80px, opacity 15%)

Content Section:
  Padding: 24px

Badge:
  Display: Inline-block
  Padding: 6px × 12px
  Font: Poppins 12px / 600
  Background: Color course (10% opacity)
  Border-radius: 12px
  Margin-bottom: 12px

Title:
  Font: Poppins 20px / 600
  Color: #1A1A1A
  Margin-bottom: 8px

Description:
  Font: Inter 14px / 400
  Color: #808080
  Margin-bottom: 16px

Meta (weeks/lessons):
  Font: Inter 12px / 400
  Color: #1A1A1A
  Icon: 📅 or ☑️
  Margin-bottom: 16px

Button:
  Width: 100%
  Height: 44px
  Font: Poppins 14px / 500
  Background: Verde #5A8F6F
  Text: Blanco #FFFFFF
  Border-radius: 6px
```

---

## 5. Testimonials Section

### Wireframe

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                   │
│  Lo Que Dicen Nuestros Usuarios                                  │
│                                                                   │
│                🌿 (opacity 10%)                                   │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │ ⭐⭐⭐⭐⭐                                                        │  │
│  │                                                               │  │
│  │ "Shimai transformó mi vida. Por primera vez siento paz       │  │
│  │ y conexión verdadera conmigo misma."                         │  │
│  │                                                               │  │
│  │ — María García                                              │  │
│  │    Alumna desde hace 6 meses 🟢                             │  │
│  └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │ ⭐⭐⭐⭐⭐                                                        │  │
│  │                                                               │  │
│  │ "La combinación de yoga y meditación es perfecta. Siento    │  │
│  │ más energía y claridad mental cada día."                    │  │
│  │                                                               │  │
│  │ — Carlos López                                              │  │
│  │    Alumno desde hace 3 meses 🟠                             │  │
│  └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

### Color Specifications

| Elemento | Color | Especificación |
|----------|-------|----------------|
| Fondo | Blanco #FFFFFF | - |
| Heading | Verde #5A8F6F | Poppins 40px / 700 |
| Card Border | Gris #808080 (15% opacity) | 1px |
| Card Background | #F5F5F5 | Subtle |
| Quote Text | #1A1A1A | Inter 16px / 400 |
| Author Name | #1A1A1A | Inter 14px / 600 |
| Role/Duration | #808080 | Inter 12px / 400 |
| Stars | Terracota #C07A5F | ⭐ emoji o icon |
| Accent Badge | Verde/Terracota | 🟢 🟠 circles |

### Component Specifications

**Testimonial Card**
```
Width: 100% (single column / carousel)
Padding: 32px
Border: 1px Gris #808080 (15% opacity)
Border-radius: 8px
Background: #F5F5F5
Box-shadow: 0 2px 8px rgba(0,0,0,0.06)

Stars:
  Margin-bottom: 16px
  Font-size: 20px
  Color: Terracota #C07A5F (repeat ⭐ 5x)

Quote:
  Font: Inter 16px / 400
  Color: #1A1A1A
  Line-height: 1.6
  Margin-bottom: 20px
  Font-style: italic (optional)

Author Section:
  Name: Inter 14px / 600, #1A1A1A
  Role: Inter 12px / 400, #808080
  Badge: 🟢 o 🟠 (12px circle)
  Display: Flex, gap 12px
```

---

## 6. CTA Section (Call-To-Action)

### Wireframe

```
┌──────────────────────────────────────────────────────────────────┐
│ 🟢 Fondo Verde #5A8F6F                  🌿 (opacity 20%)         │
│                                                                   │
│         ¿Listo Para Transformar Tu Bienestar?                   │
│                                                                   │
│      Únete a miles de personas en su camino hacia la paz        │
│                       y el crecimiento personal.                 │
│                                                                   │
│              🟢 [Comenzar tu Viaje]  [Conocer más]              │
│                                                                   │
│                                     🌿 (opacity 15%)             │
└──────────────────────────────────────────────────────────────────┘
```

### Color Specifications

| Elemento | Color | Especificación |
|----------|-------|----------------|
| Fondo Sección | Verde #5A8F6F | Full-width |
| Heading | Blanco #FFFFFF | Poppins 48px / 700 Bold |
| Subtitle | Blanco #FFFFFF (90% opacity) | Inter 18px / 400 |
| Primary CTA | Blanco background | Verde text, hover Accent Green |
| Secondary CTA | Transparent | Blanco border + text, hover Accent Green |
| Elemento izq | Terracota #C07A5F (20% opacity) | Hoja mediana 80px |
| Elemento der | Verde #5A8F6F (15% opacity) | Flor pequeña 60px |

### Component Specifications

**Button Primary (Comenzar tu Viaje)**
```
Height: 44px
Padding: 12px × 32px
Font: Poppins 14px / 500 Bold
Background: Blanco #FFFFFF
Text Color: Verde #5A8F6F
Border-radius: 6px
Hover: Accent Green #7FB069 text, Blanco background

Button Secondary (Conocer más)
Height: 44px
Padding: 12px × 32px
Font: Poppins 14px / 500 Bold
Background: Transparent
Border: 1px Blanco #FFFFFF
Text Color: Blanco #FFFFFF
Border-radius: 6px
Hover: Blanco (15% opacity) background
```

**Spacing**
- Section: 64px (top/bottom), 40px (sides)
- Heading to subtitle: 12px
- Subtitle to buttons: 32px
- Button gap: 16px

---

## 7. Footer Component

### Wireframe

```
┌──────────────────────────────────────────────────────────────────┐
│ 🟢 Fondo Oscuro #1A1A1A                                           │
│                                                                   │
│  🟢 LOGO         [Link 1]  [Link 2]      [Social Icons]         │
│  (Blanco)        [Link 3]  [Link 4]      🟠 f 𝕏 🔗            │
│                  [Link 5]  [Link 6]                              │
│                                                                   │
│  ─────────────────────────────────────────────────────────────  │
│  Separador Terracota                                             │
│  ─────────────────────────────────────────────────────────────  │
│                                                                   │
│  © 2024 Shimai. Todos los derechos reservados.  |  [Privacidad]  │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

### Color Specifications

| Elemento | Color | Especificación |
|----------|-------|----------------|
| Fondo | Oscuro #1A1A1A | Full-width |
| Logo | Blanco #FFFFFF | 48px height |
| Headings (secciones) | Blanco #FFFFFF | Inter 14px / 600 |
| Links | Accent Green #7FB069 | Inter 14px / 400, hover subrayado |
| Text | Gris #808080 | Inter 14px / 400 |
| Separador | Terracota #C07A5F (50% opacity) | 1px horizontal line |
| Social Icons | Terracota #C07A5F | 20px × 20px, hover Verde |
| Copyright | Gris #808080 | Inter 12px / 400 |

### Component Specifications

**Footer Structure**
```
Padding: 64px 40px 32px 40px

Top Section (Logo + Links):
  Display: Grid / Flex
  Gap: 40px-80px (depending on space)
  
  Logo: 48px height
  
  Link Columns:
    Font: Inter 14px / 500 (heading), 14px / 400 (links)
    Color: Blanco #FFFFFF (heading), Accent Green #7FB069 (links)
    Line-height: 1.8
    
  Social Icons:
    Display: Flex
    Gap: 16px
    Icon size: 20px × 20px
    Color: Terracota #C07A5F
    Hover: Verde #5A8F6F

Divider:
  Margin: 32px 0
  Height: 1px
  Background: Terracota #C07A5F (50% opacity)

Bottom Section (Copyright + Links):
  Display: Flex
  Justify-content: space-between
  Font: Inter 12px / 400
  Color: Gris #808080
  
  Links: Hover Accent Green #7FB069
```

---

## 8. Logo Placement Across Pages

### Header Logo
```
Positioning: Left-aligned
Size: 48px height
Padding: 16px from top/bottom, 24px from left
Background: Blanco #FFFFFF
Logo Color: Verde #5A8F6F
```

### Hero Logo (alternate)
```
Positioning: Top-left corner
Size: 56px height
Padding: 32px from top/left
Background: Verde #5A8F6F
Logo Color: Blanco #FFFFFF (inverted)
```

### Footer Logo
```
Positioning: Left-aligned in footer
Size: 48px height
Padding: 20px from sides
Background: Oscuro #1A1A1A
Logo Color: Blanco #FFFFFF (inverted)
```

### Favicon
```
Size: 16px × 16px
Style: Logo symbol only (no text)
Colors: Verde #5A8F6F on white
Format: .ico, .png formats
```

---

## 9. Responsive Breakpoints & Layout Changes

### Mobile (XS: 0-479px)

**Header**
- Logo: 40px height
- Navigation: Hamburger menu (collapsed)
- Padding: 12px × 16px

**Hero Section**
- Heading: 36px (instead of 48px)
- Buttons: Stack vertically, 100% width
- Padding: 40px 20px

**Feature Cards**
- 1 column layout
- Card padding: 16px

**Course Cards**
- 1 column layout
- Image height: 160px
- Card padding: 16px

**Footer**
- Stack vertically
- Logo center-aligned
- Links in single column
- Social icons: Flex, center-aligned

### Tablet (MD: 768-1023px)

**Header**
- Logo: 48px height
- Navigation: Visible, some items in menu
- Padding: 16px × 32px

**Feature Cards**
- 2 column layout
- Gap: 20px

**Course Cards**
- 2 column layout
- Image height: 180px

### Desktop (LG: 1024px+)

**Header**
- Logo: 48px height
- Full navigation visible
- Padding: 16px × 40px

**Feature Cards**
- 3 column layout
- Gap: 24px

**Course Cards**
- 3 column layout
- Image height: 200px

---

## 10. Component Interaction States

### Button States Visualization

```
DEFAULT:
┌──────────────────┐
│  Comenzar Ahora  │ (Verde #5A8F6F, Blanco text)
└──────────────────┘

HOVER:
┌──────────────────┐
│  Comenzar Ahora  │ (Accent Green #7FB069, slight lift)
└──────────────────┘
  ↑ transform: translateY(-2px)

ACTIVE/PRESSED:
┌──────────────────┐
│  Comenzar Ahora  │ (Verde oscuro, pressed down)
└──────────────────┘
  ↓ transform: translateY(0)

FOCUS:
┌──────────────────┐
│  Comenzar Ahora  │ (Verde + focus ring)
└──────────────────┘
  🔷 border: 2px Verde + shadow outline
```

### Input Focus State

```
DEFAULT:
┌──────────────────────┐
│ Nombre             │ (Gris border)
└──────────────────────┘

FOCUS:
┌──────────────────────┐
│ Nombre             │ (Verde border 2px)
└──────────────────────┘
  🔷 box-shadow: 0 0 0 4px Verde (10% opacity)

ERROR:
┌──────────────────────┐
│ Nombre             │ (Rojo border 2px)
└──────────────────────┘
  ⚠️ "Este campo es requerido" (Rojo text)
```

---

## 11. Figma Implementation Roadmap

### Phase 1: Foundation
- [ ] Set up artboards/frames for each breakpoint
- [ ] Create color styles (all hex codes)
- [ ] Create typography styles (all text scales)
- [ ] Create spacing tokens (12px grid)
- [ ] Create shadow/elevation styles

### Phase 2: Components
- [ ] Button component (all variants/states)
- [ ] Input component (all states)
- [ ] Card component (variations)
- [ ] Navigation component
- [ ] Badge/Tag component
- [ ] Toast/Notification component

### Phase 3: Pages
- [ ] Header + Footer (reusable)
- [ ] Home page (hero + features + courses + testimonials + CTA)
- [ ] Courses page (course grid + filters)
- [ ] Course detail page
- [ ] User dashboard (basic layout)

### Phase 4: Documentation & Handoff
- [ ] Component documentation
- [ ] Interaction & animation specs
- [ ] Responsive behavior notes
- [ ] Developer handoff file

---

## 12. Notes for Developers

### Key Implementation Details

1. **Spacing**: Always use 12px base unit. No arbitrary values.
2. **Colors**: Use exact hex codes. CSS variables recommended for implementation.
3. **Typography**: Poppins for headers ONLY, Inter for everything else.
4. **Border-radius**: 6px standard (buttons, inputs), 8px for cards, 12px for badges.
5. **Transitions**: 150-200ms ease-out for interactive elements.
6. **Shadows**: Use provided elevation system, not arbitrary values.
7. **Responsive**: Mobile-first approach, test at all breakpoints.
8. **Accessibility**: Always maintain 4.5:1 contrast, focus rings visible.
9. **Images**: Use color overlays (opacity) instead of filters.
10. **Organic Elements**: Place decorations behind content, max 20% opacity.

