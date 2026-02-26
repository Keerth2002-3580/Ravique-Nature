# Currency Update Guide - INR (₹) to LKR

## IMPORTANT: Files Currently Corrupted
The following files were corrupted during an automated replacement attempt:
- src/components/Navbar.jsx
- src/components/HeroSlider.jsx  
- src/components/ProductCard.jsx
- src/features/products/ProductCard.jsx
- src/pages/Cart.jsx
- src/pages/Checkout.jsx
- src/pages/Login.jsx
- src/pages/Register.jsx
- src/pages/Rewards.jsx
- src/pages/Wallet.jsx

## Steps to Fix

### 1. Restore Original Files
Please restore these files from your original source/backup/download.

### 2. Manual Currency Replacement
Once files are restored, use your code editor's Find & Replace feature:

**Find:** `₹`  
**Replace:** `LKR `  
(Note: LKR followed by a space)

**Files to update:**
- src/components/Navbar.jsx (2 instances)
- src/components/HeroSlider.jsx (2 instances)
- src/components/ProductCard.jsx (2 instances)
- src/features/products/ProductCard.jsx (2 instances)
- src/pages/Cart.jsx (1 instance)
- src/pages/Checkout.jsx (8 instances)
- src/pages/Login.jsx (1 instance)
- src/pages/Register.jsx (1 instance)
- src/pages/Rewards.jsx (5 instances)
- src/pages/Wallet.jsx (7 instances)
- src/shared/ui/PriceRangeSlider.jsx (2 instances)
- src/pages/FlashSale.jsx (2 instances)
- src/data/coupons.json (8 instances)

### 3. Update Helper Function
In `src/utils/helpers.js`, change:
```javascript
export const formatPrice = (price) => {
  return `₹${price.toLocaleString('en-IN')}`
}
```

To:
```javascript
export const formatPrice = (price) => {
  return `LKR ${price.toLocaleString('en-LK')}`
}

export const currencySymbol = 'LKR'
```

### 4. Safe Find & Replace in VS Code
1. Press Ctrl+Shift+H (Find & Replace in Files)
2. In "Find" box: type `₹`
3. In "Replace" box: type `LKR ` (with space)
4. Click "Replace All" or review each replacement

### 5. Verify Changes
After replacement, check that prices display as:
- Before: ₹1,500
- After: LKR 1,500

## DO NOT Use PowerShell Replace
The PowerShell `-replace` operator caused the corruption. Always use your code editor's built-in Find & Replace feature instead.
