# Premium Luxury Dark Nature Theme

## Overview
Upgraded dark theme with premium luxury dark nature palette for an elegant, sophisticated experience.

## Color Palette

### Background
- **Main Background**: `#0B1F18` with gradient to `#0F2E22` (135deg)
- **Card Background**: `#132E25`
- **Shadow**: `0 8px 30px rgba(0,0,0,0.4)` for depth

### Text
- **Primary**: `#F5F7F4` (crisp white-green)
- **Muted**: `#9FB7AA` (soft sage for better readability)

### Accent Colors
- **Primary Button**: `#1F7A5C`
- **Button Hover**: `#24936F`
- **Gold Badge**: `#C9A14A` with dark text `#0B1F18`

### Special Effects
- **Heart Icon Background**: `rgba(255,255,255,0.08)` with `backdrop-filter: blur(6px)` for glass effect
- **Button Border Radius**: `16px` for modern premium feel

## Key Features

1. **Gradient Background**: Subtle linear gradient creates depth without being overwhelming
2. **Enhanced Shadows**: Deep shadows on cards create floating effect
3. **Glass Morphism**: Heart/wishlist icons use frosted glass effect
4. **Soft Gold Badges**: Elegant gold discount badges with proper contrast
5. **Improved Readability**: Optimized text colors for comfortable reading

## Implementation

### Tailwind Config
```javascript
background: {
  dark: '#0B1F18',
  'dark-card': '#132E25',
}
text: {
  'dark-primary': '#F5F7F4',
  'dark-muted': '#9FB7AA',
}
emerald: {
  light: '#24936F', // Updated hover state
}
gold: {
  DEFAULT: '#C9A14A',
  dark: '#0B1F18', // For badge text
}
```

### CSS Classes
- `.card` - Includes dark shadow support
- `.btn-primary` - 16px border-radius
- Glass effect on wishlist buttons with backdrop-filter

## Files Modified
- `tailwind.config.js` - Color palette updates
- `src/styles/index.css` - Button border-radius
- `src/App.jsx` - Gradient background implementation
- `src/components/ProductCard.jsx` - Badge and heart icon styling
- `src/pages/ProductDetails.jsx` - Badge styling

## Design Philosophy
The premium dark theme maintains the nature-inspired aesthetic while adding luxury through:
- Deep, rich backgrounds that feel premium
- Subtle gradients for depth
- Glass morphism for modern touch
- Soft gold accents for elegance
- Enhanced shadows for dimension
