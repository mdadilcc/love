# Commerce Data Model & Types

```typescript
export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: apparel | walk-travel | living | toys | grooming | drops;
  petType: dog | cat | both;
  isNewDrop?: boolean;
  isBestSeller?: boolean;
  rating: number;
  reviewCount: number;
  images: {
    hero: string;
    onPet: string;
    detail: string;
    flatlay: string;
  };
  variants: ProductVariant[];
  materials: string[];
  careInstructions: string[];
  recommendedBreeds: string[];
  sizeFitGuide: {
    breedSize: string;
    weightRange: string;
    neckGirth: string;
    chestGirth: string;
  }[];
}

export interface ProductVariant {
  id: string;
  name: string;
  colorName: string;
  colorHex: string;
  size: XS | S | M | M-Wide | L | XL | XXL;
  inStock: boolean;
  inventoryCount: number;
  sku: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
  customizationText?: string;
}
```
