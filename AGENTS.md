# Repository guidance for coding agents

Follow the standards in docs/architecture/engineering-standards.md for all new work.

## Architecture freeze v1.0

The architecture is now frozen. Do not rename folders, move files, or redesign the package structure unless a genuine technical limitation is discovered.

Baseline structure:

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

## Theme freeze v1.0

Brand: UKKASHA'S

Tagline: Perfume Boutique

Primary palette:

```text
Background   #050505
Surface      #101010
Gold         #C8A96A
Gold Light   #E0C48A
White        #F8F8F8
Gray         #A1A1A1
Border       #262626
```

Typography:

- Heading: Cormorant Garamond
- Body: Manrope

These visual choices remain the baseline unless a rebrand is explicitly approved.

## Engineering rules

- Do not change folder structures.
- Do not rename packages.
- Do not introduce new architectural layers without explicit agreement.
- Do not change design tokens unless there is a business need.
- Every prompt should answer the question: What is the next feature to build using the existing architecture?

## Product roadmap (locked)

### Phase 1 — Foundation

- Turborepo
- Next.js
- Monorepo
- UI package
- Design system
- Shared components

### Phase 2 — Landing experience (current)

1. Improve header
2. Premium hero
3. Hero image
4. Featured collections
5. Best sellers
6. Brand story
7. Newsletter
8. Footer

### Phase 3 — Commerce

- Product listing
- Product details
- Search
- Filters
- Cart
- Checkout

### Phase 4 — Backend

- Authentication
- APIs
- Admin dashboard
- Inventory
- Orders
- Payments

## Required conventions

- Use PascalCase for React components.
- Use camelCase for utility and token files.
- Keep one component per folder and export it from index.ts.
- Prefer utility classes and CSS variables over inline styles.
- Use the design system tokens instead of hardcoded colors inside components.

## Preferred approach

- Keep changes small and consistent with the existing architecture.
- Reuse shared primitives before introducing new local implementations.
- Favor clear, maintainable structure over one-off shortcuts.
- State the goal, implement it, review it, commit it, and move to the next feature.
