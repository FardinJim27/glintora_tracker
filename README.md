<div align="center">
  <img src="/glintora-logo.svg" alt="GLINTORA Logo" width="200" height="200" />
</div>

# ✨ GLINTORA - Dress Inventory & Cost Tracker

A modern, elegant React-based inventory management system for tracking dress inventory, calculating costs, managing sales, and billing. Built with TypeScript, Tailwind CSS, and Vite.

## Features

### 📊 **Inventory Management**

- Track dresses by brand, product name, and sizes (XS, S, M, L)
- Real-time quantity tracking across all sizes
- Product status management (Ordered, Paid, Shipped, Arrived BD, In Stock, Partially Sold, Sold Out)
- CSV export functionality for data analysis

### 💰 **Cost Calculation**

- PKR to BDT currency conversion
- Automatic shipping cost calculation (per kg)
- Landed cost computation
- Profit margin calculation and visualization
- Suggested selling price based on margin percentage

### 🛒 **Sales Tracking**

- Track sold items separately
- Calculate total profit per product
- View comprehensive sales analytics
- Monitor revenue by product

### 🏷️ **Brand Management**

- Create and manage multiple brands
- Edit brand names
- Track products per brand
- Remove brands and associated products

### 🔧 **Utility & Billing Management**

- Track utility items (bags, packaging, etc.)
- Manage billing charges
- Low stock alerts for critical items (default: 50 units for bags)

### 🎨 **User Experience**

- Beautiful dark-themed login page with animated gradient background
- Floating particle animations
- Glowing logo with pulse effects
- Responsive design for desktop and tablet
- Smooth transitions and hover effects

### 🧮 **Built-in Calculator**

- Full-featured calculator with keyboard support
- Number input, decimal support
- Operations: +, −, ×, ÷, %
- Keyboard shortcuts (Enter for equals, Escape to close, C to clear)
- Mobile-optimized interface with red close button

## Tech Stack

- **Frontend Framework:** React 18+ with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS + Custom CSS animations
- **Storage:** Browser localStorage for data persistence
- **UI Alerts:** SweetAlert2
- **State Management:** React Hooks (useState, useEffect, useMemo)

## Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/FardinJim27/Glintora_Tracker_App.git
   cd Glintora_Tracker_App
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

## Usage

### Login

- **Username:** `glintora`
- **Password:** `glintora@2026`

### Navigation

- **Brands:** Main dashboard - manage brands and view overview
- **Inventory:** Track stock levels, costs, and product details
- **Sell Inventory:** View and manage sold items
- **Utility Management:** Track supplies and billing

### Key Actions

- **Add Brand:** Click "Add Brand" to create a new brand
- **Add Product:** Select a brand, then click "Add Product"
- **Edit Product:** Click on any field to edit inline
- **Track Sales:** Decrease quantity or use the sell inventory page
- **Export Data:** Click "Export CSV" to download inventory data

### Calculator

- Open calculator from any page
- **Keyboard support:** Type numbers, use `+`, `-`, `*`, `/`, `%`, `Enter` (equals), `Backspace` (delete), `Escape` (close), `C` (clear)
- Close with red button or press `Escape`

## Project Structure

```
Glintora_Tracker_App/
├── components/
│   ├── Calculator.tsx      # Calculator component with keyboard support
│   ├── Login.tsx           # Animated login page
│   └── HamburgerMenu.tsx   # Navigation menu
├── index.tsx               # Main inventory tracker component
├── App.tsx                 # Root app component
├── main.tsx                # Entry point
├── main.css                # Global styles and animations
├── tailwind.config.js      # Tailwind configuration
├── vite.config.ts          # Vite configuration
├── package.json            # Dependencies
└── README.md               # This file
```

## Data Storage

All data is stored in browser **localStorage**, meaning:

- Data persists across browser sessions
- Data is only stored locally on your device
- Clearing browser data will delete all records
- No cloud sync (intentional for privacy)

**Pro Tip:** Export to CSV regularly for backups!

## Color Scheme

- **Primary Gold:** #C9A96E (brand accent)
- **Light Cream:** #F5EDE0 (backgrounds)
- **Dark Theme:** Black/Gray (forms and panels)
- **Brand Purple:** #592989 (table headers)

## Animations

The app features smooth CSS animations:

- **Logo animations:** Glow pulse + floating effect
- **Particle system:** 20 floating particles on login page
- **Text reveals:** Staggered animation on form load
- **Background gradients:** Animated gradient shifts
- **Button effects:** Hover states and transitions

## Browser Compatibility

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge

## Tips & Tricks

1. **Quick Calculations:** Use the built-in calculator for shipping cost estimates
2. **Bulk Import:** Manually edit fields for quick data entry
3. **Profit Analysis:** Adjust margin % to see updated selling prices
4. **Currency:** Default conversion is 0.44 PKR to BDT (adjust as needed)
5. **Low Stock Alerts:** Set bag quantity triggers in utility management

## Features Coming Soon

- Cloud sync option
- Multi-user support
- Advanced analytics dashboard
- Barcode scanning
- Mobile app

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Author

**Fardin Jim** - [GitHub](https://github.com/FardinJim27)

## Support

For issues or feature requests, please open an issue on GitHub.

---

Built with ❤️ for elegant inventory management
