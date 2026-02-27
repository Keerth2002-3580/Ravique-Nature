# Search Autocomplete Feature

## Overview
Added a premium autocomplete search dropdown to the header search bar with real-time product suggestions, keyboard navigation, and seamless integration with the Shop page.

## Features

### 1. Real-Time Search Suggestions
- **Debounced Input**: 250ms delay to prevent excessive filtering
- **Smart Matching**: Searches across:
  - Product name
  - Category
  - Description (optional)
- **Result Limit**: Maximum 6 suggestions displayed
- **Minimum Characters**: Shows dropdown when 1+ characters entered

### 2. Dropdown UI
Each suggestion row displays:
- **Product Thumbnail**: 40×40px rounded image
- **Product Name**: Bold, truncated text
- **Category**: Small muted text below name
- **Price**: 
  - Discounted price in emerald (if applicable)
  - Original price with strikethrough (if discount exists)
  - Formatted in LKR using `formatPrice()`

**Empty State**: "No products found" message when no matches

### 3. User Interactions

#### Mouse
- Click suggestion → Navigate to product details page
- Click outside → Close dropdown
- Hover → Highlight suggestion

#### Keyboard
- **Arrow Down**: Navigate to next suggestion
- **Arrow Up**: Navigate to previous suggestion
- **Enter**: 
  - With selection → Go to selected product
  - Without selection → Search on Shop page with query
- **Escape**: Close dropdown

### 4. Navigation Behavior

#### Selecting a Suggestion
- Navigates to `/product/:id`
- Clears search input
- Closes dropdown
- Resets selection index

#### Pressing Enter (No Selection)
- Navigates to `/shop?search=query`
- Shop page filters products based on query
- Closes dropdown

### 5. Shop Page Integration
- **URL Query Param**: Reads `?search=query` from URL
- **Auto-Filter**: Filters products on page load if search param exists
- **Reactive**: Updates when search param changes
- **Maintains State**: Search query syncs with URL parameter

## Technical Implementation

### State Management
```javascript
const [searchQuery, setSearchQuery] = useState('');
const [showSearchDropdown, setShowSearchDropdown] = useState(false);
const [searchResults, setSearchResults] = useState([]);
const [selectedIndex, setSelectedIndex] = useState(-1);
const searchRef = useRef(null);
const searchTimeoutRef = useRef(null);
```

### Debounced Search
```javascript
useEffect(() => {
  if (searchTimeoutRef.current) {
    clearTimeout(searchTimeoutRef.current);
  }

  if (searchQuery.trim().length > 0) {
    searchTimeoutRef.current = setTimeout(() => {
      const results = productsData
        .filter(p =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 6);
      setSearchResults(results);
      setShowSearchDropdown(true);
    }, 250);
  } else {
    setSearchResults([]);
    setShowSearchDropdown(false);
  }

  return () => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
  };
}, [searchQuery]);
```

### Click Outside Detection
```javascript
useEffect(() => {
  const handleClickOutside = (event) => {
    if (searchRef.current && !searchRef.current.contains(event.target)) {
      setShowSearchDropdown(false);
      setSelectedIndex(-1);
    }
  };

  document.addEventListener('mousedown', handleClickOutside);
  return () => document.removeEventListener('mousedown', handleClickOutside);
}, []);
```

### Keyboard Navigation
```javascript
const handleKeyDown = (e) => {
  if (!showSearchDropdown || searchResults.length === 0) return;

  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault();
      setSelectedIndex(prev => 
        prev < searchResults.length - 1 ? prev + 1 : prev
      );
      break;
    case 'ArrowUp':
      e.preventDefault();
      setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
      break;
    case 'Enter':
      e.preventDefault();
      if (selectedIndex >= 0) {
        handleSelectProduct(searchResults[selectedIndex]);
      } else {
        handleSearch(e);
      }
      break;
    case 'Escape':
      setShowSearchDropdown(false);
      setSelectedIndex(-1);
      break;
  }
};
```

## Styling

### Premium Design
- **Background**: `bg-background-card dark:bg-background-dark-card`
- **Border**: `border-sage/20 dark:border-sage/10`
- **Shadow**: `shadow-dark-card` for depth
- **Rounded**: `rounded-2xl` for premium feel
- **Hover**: `hover:bg-sage/10 dark:hover:bg-sage/5`
- **Selected**: Same background as hover state

### Z-Index
- Dropdown: `z-50` (above most elements)
- Header: `z-50` (same level, no conflicts)
- Proper stacking context maintained

### Responsive
- Full width of search input
- Max height: `400px` with scroll
- Smooth transitions
- Touch-friendly on mobile

## Data Flow

### Search Flow
1. User types in search input
2. Debounce timer starts (250ms)
3. After delay, filter products array
4. Update `searchResults` state
5. Show dropdown with results
6. User selects or presses Enter
7. Navigate to product or shop page
8. Clear input and close dropdown

### Shop Page Flow
1. User arrives at `/shop?search=query`
2. Shop page reads `searchParam` from URL
3. Sets local `searchQuery` state
4. `useMemo` filters products based on query
5. Displays filtered results
6. Query changes → Re-filter automatically

## Files Modified

### src/components/Header.jsx
- Added autocomplete dropdown UI
- Implemented debounced search
- Added keyboard navigation
- Added click outside detection
- Integrated with product navigation

### src/pages/Shop.jsx
- Added `useEffect` to sync search query with URL param
- Existing filter logic already handles search query
- No breaking changes to existing functionality

## Benefits

### User Experience
- Instant feedback while typing
- Quick access to products
- No page reload for suggestions
- Keyboard accessible
- Mobile friendly

### Performance
- Debounced to prevent excessive filtering
- Limited to 6 results
- Efficient array filtering
- No API calls (uses local data)

### Accessibility
- Keyboard navigation support
- ARIA labels on buttons
- Focus management
- Escape key support

## Future Enhancements (Optional)
- Highlight matching text in suggestions
- Show product ratings in dropdown
- Add "View all results" link at bottom
- Category grouping in suggestions
- Recent searches history
- Popular searches suggestions
