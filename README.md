# Ecommerce Application - Front-End Assignment

A modern, fully functional ecommerce application built with Vue 3, Nuxt 4, and TypeScript. This project demonstrates professional-grade frontend development practices including component architecture, state management, API integration, comprehensive testing, and responsive design.

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Setup & Installation](#setup--installation)
- [Development](#development)
- [Project Architecture](#project-architecture)
- [Testing](#testing)
- [Bonus Features](#bonus-features)
- [Challenges & Solutions](#challenges--solutions)
- [Deployment](#deployment)

## Project Overview

This ecommerce application allows users to browse products, search and sort by various criteria, manage a shopping cart with full quantity control, and view cart totals. The application simulates real-world e-commerce functionality with a mock API backend, demonstrating clean code practices and architectural best practices.

### Core Requirements Completed

✅ **Product Listing** - Display products fetched from mock API with pagination, category information, and stock status  
✅ **Search Functionality** - Real-time search filtering across product names and descriptions  
✅ **Sorting** - Sort products by name, price (ascending/descending)  
✅ **Shopping Basket** - Add/remove products, adjust quantities, view totals with responsive UI  
✅ **Mock API** - Server-side API simulation using Nuxt server routes  
✅ **TypeScript** - Full type safety with custom interfaces throughout  
✅ **Unit Tests** - Comprehensive Jest test suite covering components and logic

## Tech Stack

| Layer               | Technology     | Version |
| ------------------- | -------------- | ------- |
| **Framework**       | Vue 3          | ^3.5.29 |
| **Meta Framework**  | Nuxt           | ^4.3.1  |
| **Language**        | TypeScript     | ^5.9.3  |
| **Styling**         | Tailwind CSS   | ^4.2.1  |
| **Package Manager** | npm            | -       |
| **Testing**         | Jest           | ^30.2.0 |
| **Testing Utils**   | Vue Test Utils | ^2.4.6  |
| **Code Quality**    | Prettier       | ^3.8.1  |

## Features

### Product Listing & Filtering

- Paginated product grid (10, 20, or 50 items per page)
- Real-time search across product names and descriptions
- Multi-criteria sorting (name A-Z, price low-to-high, price high-to-low)
- Product category badges and stock status indicators
- Smooth loading states and empty state messages

### Shopping Cart

- Add products with automatic quantity increment for duplicates
- Increment/decrement quantities with intuitive controls
- Remove items with transitioned animations
- Real-time cart total calculation
- Empty cart handling with navigation back to products
- Cart persistence maintained during session

### User Interface

- Responsive design optimized for mobile, tablet, and desktop
- Gradient accents and modern visual hierarchy using Tailwind CSS
- Smooth transitions and hover effects for enhanced UX
- Accessible button components with color variants
- Clean navigation between product listing and cart pages

### API Integration

- Mock server implementation via Nuxt server routes (`/server/api/products.ts`)
- RESTful endpoint supporting pagination, filtering, and sorting
- Proper error handling and query parameter validation
- Realistic API response structure with pagination metadata

## Setup & Installation

### Prerequisites

- Node.js 18+
- npm 9+ (or pnpm/yarn)

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd my-assignment
```

2. **Install dependencies**

```bash
npm install
```

3. **Run development server**

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Available Scripts

```bash
# Development
npm run dev              # Start development server with hot reload

# Testing
npm test                 # Run all tests once
npm run test:watch      # Run tests in watch mode
npm run test:coverage   # Generate coverage report

# Production
npm run build           # Build for production
npm run preview         # Preview production build locally
npm run generate        # Generate static site (SSG)
```

## Project Architecture

### Directory Structure

```
app/
├── components/
│   ├── Feature/              # Feature-specific components
│   │   ├── ProductCard.vue            # Individual product display
│   │   ├── ProductsGridSection.vue    # Grid layout with pagination
│   │   ├── ProductsSearchSection.vue  # Search input and controls
│   │   ├── ProductsEmptyState.vue     # Empty/loading state
│   │   ├── MyPagination.vue           # Pagination controls
│   │   ├── MySort.vue                 # Sorting dropdown
│   │   ├── MySearch.vue               # Search input field
│   ├── layout/              # Layout components
│   │   ├── Header.vue
│   │   └── Footer.vue
│   └── ui/                  # Reusable UI primitives
│       ├── myButton.vue
│       ├── myInput.vue
│       └── mySelect.vue
├── composables/
│   ├── useProducts.ts       # Products API logic and state
│   └── useCart.ts           # Shopping cart logic (Pinia-style)
├── interfaces/
│   ├── ProductType.ts       # Product interface definition
│   └── ApiResponse.ts       # API response types
├── layouts/
│   └── default.vue          # Main layout wrapper
├── pages/
│   ├── index.vue            # Product listing page
│   └── cart.vue             # Shopping cart page
└── assets/
    └── main.css             # Global styles

server/
├── api/
│   ├── products.ts          # Products endpoint
│   └── products/
│       └── [id].ts          # Product detail endpoint
└── utils/
    └── mockData.ts          # Mock product dataset

tests/
├── unit/                    # Unit test files
├── setup.ts                 # Jest configuration
└── __mocks__/               # Mock modules
```

### Architectural Decisions

**Component Composition**

- Separated components into Feature, Layout, and UI layers for clarity and reusability
- Each component has a single responsibility with well-defined props and events
- Feature components are self-contained and know how to fetch their own data

**State Management**

- Used Vue 3 Composition API with `ref` and `computed` for reactive state
- Implemented composable pattern for cart and products logic, avoiding external state management library overhead
- Cart state is maintained at the composable level, accessible throughout the app

**API Design**

- Mock API follows REST conventions with proper HTTP methods
- Query parameters for pagination, filtering, and sorting (`page`, `limit`, `search`, `category`, `sort`)
- Returns structured pagination metadata alongside data
- Built using Nuxt server routes for seamless integration

**Type Safety**

- Defined TypeScript interfaces for Product, Cart items, and API responses
- Full end-to-end type coverage eliminating runtime type errors
- Generic response types for consistent API handling

**Styling Approach**

- Used Tailwind CSS utility-first approach for rapid, maintainable styling
- Gradient backgrounds and color schemes using Tailwind gradient utilities
- Responsive breakpoints (sm, md, lg) for mobile-first design
- Component-level styles scoped within `<style>` blocks where needed

## Testing

### Test Coverage

The application includes comprehensive unit tests for:

- **UI Components**: ProductCard, MyButton, MyInput, MySelect, MyPagination, MySort, MySearch
- **Layout Components**: Header, Footer
- **Feature Components**: ProductsGridSection, ProductsSearchSection, ProductsEmptyState
- **Logic**: Cart operations, product filtering, pagination

### Running Tests

```bash
# Run all tests
npm test

# Run in watch mode (useful during development)
npm run test:watch

# Generate coverage report
npm run test:coverage
```

Coverage report is generated in `/coverage` directory.

### Test Structure

Tests use Jest with Vue Test Utils for component testing. Each test file follows this pattern:

```typescript
- Imports and setup
- Component mounting with props
- Behavior verification
- Event emission testing
- Snapshot validation
```

## Bonus Features

### Advanced Styling & Responsiveness

- **Gradient UI Elements**: Orange-to-red gradients for visual appeal and brand consistency
- **Responsive Grid**: Tailwind's responsive classes (sm:, lg:) adapt layout for all screen sizes
- **Mobile-First Design**: Touch-friendly buttons and spacing for mobile devices
- **Hover Effects**: Scale and shadow transitions on product cards and interactive elements
- **Visual Hierarchy**: Clear typography sizes and color usage for content prioritization

### Sorting Functionality

- Multi-option sorting: name (A-Z), price (low-to-high), price (high-to-low)
- Integrated with pagination - maintains sorting while changing pages
- Dropdown menu with clear option labels

### Pagination

- Multiple items-per-page options (10, 20, 50)
- Smart pagination controls that disable at boundaries
- Page number input for quick navigation
- Total count and current range display

### Vue Transitions & Animations

- `<TransitionGroup>` for smooth cart item add/remove animations
- Scale and opacity transitions on product hover
- Fade transitions between loading and loaded states
- CSS transitions for button interactions

### Cart Management

- Increment/decrement quantity with dedicated buttons
- Automatic duplicate handling (increases quantity instead of adding new item)
- Real-time subtotal and total price calculations
- Empty cart state with clear messaging and CTA to continue shopping

### Product Information Display

- Category badges for product organization
- Stock status indicators (In Stock / Out of Stock)
- Product descriptions with proper truncation
- Price formatting with currency symbol

## Challenges & Solutions

### Challenge 1: Type Safety with API Responses

**Problem**: Ensuring type safety across mock API responses and component props while maintaining flexibility.

**Solution**: Created dedicated `ApiResponse` and `ProductType` interfaces that define the expected shape of API responses. This caught type errors at compile time rather than runtime and made the codebase self-documenting.

### Challenge 2: State Management Without External Library

**Problem**: Managing cart state across multiple pages without Redux/Pinia overhead.

**Solution**: Implemented the composable pattern with Vue ref and computed, creating a shared composable (`useCart`) that maintains state. This kept the solution lightweight while providing necessary reactivity.

### Challenge 3: Responsive Design Complexity

**Problem**: Ensuring the UI looks good and functions well on mobile, tablet, and desktop with different layouts.

**Solution**: Used Tailwind CSS breakpoints (sm:, lg:) extensively and tested on multiple screen sizes. Built mobile-first, then enhanced for larger screens. Button sizes, padding, and grid columns adapt based on viewport.

### Challenge 4: Mock API Pagination

**Problem**: Implementing realistic pagination that filters correctly with search and sorting.

**Solution**: Built the mock data utility to handle pagination logic server-side, calculating total pages and offsets. This simulates real API behavior and keeps the frontend pagination-agnostic.

### Challenge 5: Component Isolation for Testing

**Problem**: Testing components that depend on composables and parent state management.

**Solution**: Created proper mock implementations for composables in the test setup. Props-based communication between components enabled isolated unit testing while maintaining integration through pages.

## Development Workflow

### Adding a New Feature

1. **Create a new component** in the appropriate subdirectory (Feature, Layout, or UI)
2. **Define TypeScript interfaces** for props and emitted events
3. **Write tests** before implementing the component logic
4. **Implement markup** with Tailwind classes
5. **Hook into existing composables** or create new ones for state management

### Code Quality

The project maintains code quality through:

- TypeScript strict mode for type checking
- Consistent code formatting with Prettier
- Jest tests provide confidence in refactoring
- Semantic component and variable naming
