# Senior Architecture Brick Demo

Démonstration d'une **brique fonctionnelle isolée** avec rigueur architecturale senior.

## Objectif

Écraser le code jetable des « vibe coders » par :

- Typage strict (no `any`, discriminated unions, sealed models)
- Séparation claire : types / service pur / composant UI
- Tests unitaires avec couverture 100 % exigée
- Documentation de PR senior

## Structure

```
src/features/product-selector/
  types.ts          # Modèles étanches
  product.service.ts # Logique pure testable
  ProductSelector.tsx # Composant React + Tailwind
  product.service.test.ts # 100% coverage
  index.ts
```

## Lancer les tests

```bash
npm install
npm test
```

Résultat attendu : **100% passed**, coverage thresholds respectés.
