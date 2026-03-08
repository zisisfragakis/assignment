# Components Structure

## 📁 `/ui` - Reusable UI Components
Pure presentational components WITHOUT business logic. These are used across the application:
- `Button.vue` - Customizable button with variants and sizes
- `Input.vue` - Form input with validation support
- `Card.vue` - Generic card container
- `Badge.vue` - Status badge component
- etc.

**Usage in templates:**
```vue
<UiButton variant="primary" size="md">Click Me</UiButton>
<UiInput v-model="email" type="email" label="Email" />
```

## 📁 `/Feature` - Feature Components (Logic Components)
Components with business logic and feature-specific functionality:
- `ProductCard.vue` - Product display with add-to-cart logic
- `CartItem.vue` - Individual cart item with remove/update logic
- `SearchBar.vue` - Search functionality
- `UserProfile.vue` - User profile with API integration
- etc.

**Characteristics:**
- May contain component state (reactive data)
- May have API calls or business logic
- Use UI components internally
- Feature-specific, not reusable across projects

**Usage in templates:**
```vue
<FeatureProductCard 
  :product="product" 
  @add-to-cart="handleAddToCart"
/>
```

## Auto-Import
Nuxt automatically imports all components from the `app/components` directory.
Naming convention: `<FolderName><ComponentName />`

### Examples:
- `/ui/Button.vue` → `<UiButton />`
- `/Feature/ProductCard.vue` → `<FeatureProductCard />`
