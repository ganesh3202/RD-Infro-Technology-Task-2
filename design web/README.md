 Dream House Designer – Interactive Home Planning & Interior Visualization Platform

Welcome to **Dream House Designer**, a premium, production-ready React.js and Tailwind CSS application built for homeowners, remodelers, and space planners to design and budget living spaces in real-time.

---

 Technology Stack

- **Frontend Core**: React.js (built on Vite for superfast Hot Module Replacement)
- **Styling**: Vanilla Tailwind CSS v3 with backdrop-blur glassmorphism styles and responsive flex layouts
- **Routing**: React Router DOM (supports transitions & scroll restoration)
- **Animations**: Framer Motion (page transitions, sidebar drawers, modal entries, hover micro-effects)
- **State Management**: React Context API synchronized automatically with browser Local Storage
- **Charts**: Chart.js (via `react-chartjs-2`) for visual financial breakdowns
- **Drag-and-Drop**: Custom pointer-event visual 2D canvas with wall-boundary clipping and pixel-snapping

---

 Core Features

1. **Dashboard**: SaaS-style dashboard displaying active project stats (Spent ratio, Room count, Placed items, Floor area) and dynamic cost doughnuts.
2. **Room Configurator**: Adjust room name, type, width, length, and ceiling height in real-time.
3. **Interactive 2D Canvas**: Drag furniture items from the catalog onto the room canvas, rotate them, adjust their dimensions, and align them to the nearest 0.5-foot grid. Clamps assets inside room bounds to avoid boundary overflow.
4. **Color Studio**: Apply professional color palettes (Scandinavian, Industrial, Bohemian, Cyberpunk) or custom wall colors, estimating cost per square foot in real-time.
5. **Flooring Studio**: Select Carrara Marble, Natural Oak Hardwood, Granite, Ceramic Subway Tiles, or luxury vinyl, applying square-footage calculations.
6. **Smart Suggestions**: AI rules engine checking for overcrowding, missing focal items (e.g. bed in bedroom), and styling synergies.
7. **Budget Calculator**: Comprehensive itemized spreadsheet listing paint, flooring, furniture, electrical, and flat labor markup costs. Supports export to **CSV** and browser-native **PDF Print stylesheet formatting**.
8. **Projects Manager**: Load, duplicate templates, rename, or delete projects stored persistently in Local Storage.

---

 Folder Structure

```
src/
├── assets/
│   └── images/         # Hero preview and textures
├── components/
│   ├── Navbar/         # Floating navigation, theme toggle, profile
│   ├── Footer/         # Corporate styled links and social indicators
│   └── ...
├── context/
│   └── HouseContext.jsx# Core global state (projects, current active selection, theme)
├── data/
│   ├── furniture.js    # Curated catalog of furniture dimensions and prices
│   ├── colors.js       # Wall colors and color theme preset objects
│   ├── flooring.js     # Flooring materials with square-foot pricing
│   └── roomTemplates.js# Default room coordinate layouts
├── pages/
│   ├── Home.jsx        # Landing page with highlights
│   ├── Dashboard.jsx   # Metrics, charts preview, smart tips
│   ├── Designer.jsx    # Visual workspace (Canvas + Studios)
│   ├── Budget.jsx      # Financial sheets & PDF exports
│   ├── Analytics.jsx   # Full charts dashboard
│   ├── Projects.jsx    # Project catalog card manager
│   ├── About.jsx       # Technology stack descriptions
│   └── NotFound.jsx    # Glassmorphism 404 page
├── styles/
│   └── index.css       # Core styling & custom animations
├── App.jsx             # React Router setup & global overlays
└── main.jsx            # React root mount point
```

---

 Installation & Launch

To install dependencies and start the local development server:

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

The application will run on your local network (usually [http://localhost:5173](http://localhost:5173)).

### Build for Production

To compile and optimize the app for production deployment:

```bash
# Compile bundle
npm run build

# Preview build locally
npm run preview
```

---

 Estimator Calculations

- **Paint Area**: Wall perimeter `(2 * (width + length)) * height` + Ceiling area `(width * length)`. Wall paint is estimated at the color preset rate; ceilings are painted at a flat rate of `$1.10/sq.ft`.
- **Flooring Area**: `width * length` multiplied by the unit rate of the selected flooring material.
- **Electrical Estimate**: `(width * length) * $0.60` + flat `$120` per room.
- **Labor Markup**: Flat `20%` markup added on top of all material costs.
