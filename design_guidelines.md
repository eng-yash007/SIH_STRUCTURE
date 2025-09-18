# EnergyNexus Design Guidelines

## Design Approach: Reference-Based (Data Dashboard + Fintech Hybrid)

Drawing inspiration from **Tesla Energy** dashboard aesthetics combined with **Robinhood's** clean trading interface patterns. This approach balances the technical complexity of energy data with the accessibility needed for financial transactions.

**Key Design Principles:**
- **Data Clarity**: Energy metrics must be immediately comprehensible
- **Trust & Transparency**: Financial transactions require clear, confident UI
- **Real-time Responsiveness**: Live data updates without overwhelming users
- **Progressive Disclosure**: Complex energy data revealed contextually

## Core Design Elements

### A. Color Palette
**Light Mode:**
- Primary: `195 100% 20%` (Deep teal - energy/sustainability)
- Secondary: `45 100% 85%` (Warm cream background)
- Success: `142 76% 36%` (Energy generation green)
- Warning: `38 92% 50%` (Energy consumption amber)

**Dark Mode:**
- Primary: `195 85% 60%` (Bright teal)
- Secondary: `220 13% 9%` (Rich dark background)
- Success: `142 84% 47%` (Brighter generation green)
- Warning: `38 100% 60%` (Enhanced amber)

### B. Typography
**Primary**: Inter (Google Fonts) - Clean, technical readability
**Accent**: JetBrains Mono - For numerical data, addresses, transaction IDs
**Sizes**: text-sm/base for body, text-lg/xl for metrics, text-2xl+ for hero numbers

### C. Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12
- `p-4` for card interiors
- `gap-6` for dashboard grid spacing
- `m-8` for section separations
- `p-2` for tight button/input padding

### D. Component Library

**Dashboard Cards**: Elevated surfaces (`shadow-lg`) with subtle borders, featuring large metric displays with contextual icons

**Energy Visualization**: Real-time line charts showing generation vs. consumption curves, with colored fill areas indicating surplus/deficit

**Trading Interface**: Clean list-based marketplace with price per kWh prominently displayed, seller ratings, and one-click purchase buttons

**Transaction History**: Timeline-style layout showing energy transfers with blockchain-inspired transaction hashes

**User Profiles**: Minimal cards showing prosumer capacity, consumer needs, and reputation scores with energy icons

**Navigation**: Sidebar navigation with energy-themed icons (solar panels, battery, lightning bolt, users for P2P)

### E. Animations
**Minimal & Purposeful:**
- Subtle number counter animations for live energy metrics
- Smooth chart transitions for real-time data updates
- Loading states for blockchain transaction confirmations

## Images
**Hero Section**: Large hero image of modern solar panels on residential rooftops with morning sunlight, positioned as background with dark overlay for text readability. Use outline variant buttons with blurred backgrounds over this hero image.

**Dashboard Icons**: Solar panel, battery, lightning bolt, and community icons throughout the interface - use Heroicons or similar icon library.

**Placeholder Graphics**: Abstract energy flow visualizations for empty states in charts and marketplace sections.

## Key UI Patterns
- **Live Data Emphasis**: Bold, large numbers for current energy generation/consumption
- **Marketplace Cards**: Clean seller listings with energy availability, pricing, and quick purchase actions
- **Transaction Confidence**: Clear confirmation flows with estimated completion times
- **Mobile Dashboard**: Simplified metric overview with swipe navigation between energy, marketplace, and profile sections