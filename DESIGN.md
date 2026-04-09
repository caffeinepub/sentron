# Sentron Design Brief

## Tone & Purpose
Safety-critical IoT monitoring for LPG gas leak detection. Refined minimalism inspired by industrial safety UI (cockpits, dashboards). Every pixel serves function: high contrast, clear hierarchy, zero decoration. Communicate trust, vigilance, and immediate clarity.

## Palette (OKLCH)
| Token | Light | Dark |
|-------|-------|------|
| Primary (Deep Blue) | 0.50 0.18 260 | 0.65 0.18 260 |
| Secondary (Charcoal) | 0.92 0.02 260 | 0.22 0.02 260 |
| Accent Safe (Green) | 0.65 0.20 140 | 0.65 0.20 140 |
| Destructive (Alert Red) | 0.55 0.22 25 | 0.60 0.20 25 |
| Background | 0.98 | 0.10 |
| Foreground | 0.12 | 0.95 |

## Typography
- Display: Space Grotesk (geometric, technical, modern)
- Body: DM Sans (clean, professional, readable)
- Mono: JetBrains Mono (sensor data, precision)

## Structural Zones
| Zone | Treatment |
|------|-----------|
| Header | Charcoal base with blue accent bottom border |
| Main Content | Background base, card surfaces elevated with subtle shadow |
| Sidebar | Elevated card surface, blue accent for active items |
| Emergency Alert | Full-screen overlay, destructive red background |
| Footer | Minimal, muted foreground on secondary bg |

## Component Patterns
- Status badge: color-coded (green=safe, red=leak) with left border accent
- Emergency button: solid red, uppercase text, high weight, shadow
- Gas gauge: circular visualization, green needle (safe) to red (alert)
- Real-time indicator: pulsing accent on device connection
- Device card: elevated shadow, blue-accented left border on active

## Motion & Animation
- Smooth transitions on all interactive elements (0.3s cubic-bezier)
- Alert pulse on leak detected (0.8s cycle, red-to-darker)
- Gauge needle smooth rotation, no bounce
- Device connection pulse on active monitoring

## Constraints
- Accessibility: AA+ contrast on all text (foreground on background)
- Dark mode enforced (single theme, optimized for late-night monitoring)
- No decorative gradients; stripes/patterns only if functional
- Emergency button always visible, high z-index on alert overlay

## Signature Detail
Custom circular gas concentration gauge with real-time needle animation. Full-screen red alert overlay with pulsing intensity on leak detection—immediate visceral communication of danger without distracting decoration.
