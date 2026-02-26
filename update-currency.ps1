# PowerShell script to update currency from ₹ to LKR

$files = @(
  "src/components/Navbar.jsx",
  "src/components/HeroSlider.jsx",
  "src/components/ProductCard.jsx",
  "src/features/products/ProductCard.jsx",
  "src/shared/ui/PriceRangeSlider.jsx",
  "src/pages/Wallet.jsx",
  "src/pages/Rewards.jsx",
  "src/pages/FlashSale.jsx",
  "src/pages/Checkout.jsx",
  "src/pages/Cart.jsx",
  "src/pages/Login.jsx",
  "src/pages/Register.jsx",
  "src/pages/ProductDetails.jsx",
  "src/pages/Shop.jsx",
  "src/data/coupons.json",
  "README.md",
  "FLASH_SALE_SYSTEM.md"
)

foreach ($file in $files) {
  if (Test-Path $file) {
    Write-Host "Processing $file..."
    $content = [System.IO.File]::ReadAllText($file, [System.Text.UTF8Encoding]::new($false))
    $newContent = $content.Replace('₹', 'LKR ')
    [System.IO.File]::WriteAllText($file, $newContent, [System.Text.UTF8Encoding]::new($false))
  }
}

Write-Host "Currency updated successfully!"
