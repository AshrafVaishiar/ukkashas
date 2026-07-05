# Engineering standards

These standards define the baseline conventions for the repository so the product can grow without introducing inconsistent patterns.

## Architecture baseline v1.0

The architecture is frozen and should be treated as the stable foundation for all new work.

Approved structure:

```text
apps/
  web/
    app/
    features/
    components/
    hooks/
    services/
    store/
    types/
    utils/
packages/
  ui/
    src/
      button/
      container/
      header/
      footer/
      ...
  design-system/
    src/
      globals/
      themes/
      tokens/
        colors.ts
        spacing.ts
        typography.ts
        radius.ts
        shadows.ts
        animation.ts
        index.ts
      index.ts
  eslint-config/
  typescript-config/
```

Do not rename folders, move files, or introduce new architectural layers unless a genuine technical limitation is discovered and both parties agree.

## Theme baseline v1.0

The visual system is also frozen for version 1.0.

- Brand: UKKASHA'S
- Tagline: Perfume Boutique
- Heading typeface: Cormorant Garamond
- Body typeface: Manrope
- Core palette: background #050505, surface #101010, gold #C8A96A, gold light #E0C48A, white #F8F8F8, gray #A1A1A1, border #262626

## Naming conventions

- Use PascalCase for React component files and component exports, such as Button.tsx, Header.tsx, and ProductCard.tsx.
- Use camelCase for utilities, hooks, token files, and other non-component modules, such as colors.ts, spacing.ts, and cn.ts.
- Keep folder names aligned with the primary export they contain.

## Component structure

- Keep one public component per folder.
- Each component folder should expose a barrel file named index.ts.
- Prefer a simple layout:

  - ComponentName.tsx
  - index.ts
  - Optional supporting files such as styles or tests

## Styling rules

- Avoid inline styles unless there is a clear and unavoidable reason.
- Prefer utility classes and CSS variables over hardcoded values.
- Pull colors, spacing, typography, and motion values from the design system instead of defining them directly in components.
- If a style needs to be reused, prefer a shared token or shared UI primitive over duplicating values.

## Design system usage

- Components should consume tokens from the design system package rather than embedding hardcoded colors.
- Reuse existing primitives before introducing a new local implementation.
- Keep visual decisions centralized so theming and product updates remain easier to maintain.

## File organization guidance

- Keep domain-specific UI in the relevant feature folder.
- Shared UI should live in the design-system or shared UI packages.
- Avoid mixing component logic with unrelated helpers or data fetching concerns.

## Delivery workflow

Every session should follow the same pattern:

1. State the goal.
2. Implement it.
3. Review it.
4. Commit it.
5. Move to the next feature.

## Product roadmap

- Phase 1: Foundation
- Phase 2: Landing experience
- Phase 3: Commerce
- Phase 4: Backend

## Example

```tsx
// Good
export function Button() {
  return <button className="bg-[var(--gold)] text-black">Click</button>;
}

// Avoid
export function Button() {
  return <button style={{ backgroundColor: "#C8A96A" }}>Click</button>;
}
```
