# Premium Blue-Based Theme with Nature Identity

## Overview
Upgraded to a premium blue-based dark theme while maintaining the nature brand identity through green accent buttons and natural elements.

## Color Palette

### Background
- **Main Background**: `linear-gradient(135deg, #0B1E2D, #0F2F44)` - Deep blue gradient
- **Card Background**: `#132A3A` - Rich blue-gray
- **Flash Sale Background**: `linear-gradient(135deg, #0A1824, #0D2638)` - Darker blue for emphasis
- **Shadow**: `0 10px 30px rgba(0,0,0,0.35)` - Soft depth

### Text
- **Primary**: `#F4F7FA` - Crisp light blue-white
- **Muted**: `#9FB3C8` - Soft blue-gray for readability

### Accent Colors
- **Primary Buttons**: `#1F7A5C` (Green - maintains nature identity)
- **Button Hover**: `#24936F` (Lighter green)
- **Gold Badges**: `#C9A14A` with dark blue text `#0B1E2D`

### Special Effects
- **Heart Icon Background**: `rgba(255,255,255,0.08)` with `backdrop-filter: blur(6px)`
- **Button Border Radius**: `16px`
- **Card Shadows**: Enhanced for premium floating effect

## Design Philosophy

### Blue + Nature Harmony
The theme combines:
1. **Premium Blue Base**: Modern, professional, trustworthy
2. **Nature Green Accents**: Maintains brand identity through green buttons
3. **Gold Highlights**: Luxury touch for offers and badges
4. **Deep Shadows**: Creates depth and premium feel

### Why Blue?
- Professional and modern aesthetic
- Better contrast for product images
- Reduces eye strain in dark mode
- Premium luxury feel
- Complements green nature accents perfectly

### Nature Identity Preserved
- All primary action buttons remain green (#1F7A5C)
- Green hover states (#24936F)
- Natural product imagery stands out against blue
- Brand consistency maintained

## Implementation

### Tailwind Config
```javascript
background: {
  dark: '#0B1E2D',
  'dark-card': '#132A3A',
}
text: {
  'dark-primary': '#F4F7FA',
  'dark-muted': '#9FB3C8',
}
gold: {
  dark: '#0B1E2D', // For badge text
}
boxShadow: {
  'dark-card': '0 10px 30px rgba(0, 0, 0, 0.35)',
}
```

### Gradient Backgrounds
- **Main App**: `linear-gradient(135deg, #0B1E2D, #0F2F44)`
- **Flash Sale**: `linear-gradient(135deg, #0A1824, #0D2638)` (darker for emphasis)

## Files Modified
- `tailwind.config.js` - Blue color palette
- `src/App.jsx` - Blue gradient background
- `src/pages/FlashSale.jsx` - Darker blue gradient for flash sales
- `src/components/ProductCard.jsx` - Badge styling (already updated)
- `src/pages/ProductDetails.jsx` - Badge styling (already updated)

## Visual Hierarchy
1. **Background**: Deep blue gradient (foundation)
2. **Cards**: Medium blue (#132A3A) with shadows (content)
3. **Text**: Light blue-white (#F4F7FA) (readability)
4. **Actions**: Green buttons (nature brand identity)
5. **Highlights**: Gold badges (premium offers)

## Benefits
- Modern premium aesthetic
- Better product image contrast
- Reduced eye strain
- Professional appearance
- Nature identity preserved through green CTAs
- Luxury feel with gold accents
- Enhanced depth with shadows
