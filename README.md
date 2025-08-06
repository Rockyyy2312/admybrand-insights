# ADmyBRAND Insights Dashboard

A modern, responsive analytics dashboard built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Modern UI/UX**: Beautiful gradient cards with smooth animations
- **Interactive Charts**: Revenue line charts, user distribution bar charts, and conversion donut charts
- **Data Tables**: Sortable and filterable campaign data table
- **Responsive Design**: Works perfectly on all device sizes
- **Dark Mode Support**: Built-in theme switching capability
- **Real-time Data**: Mock data that simulates real analytics

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **Charts**: Recharts
- **UI Components**: Radix UI primitives with custom styling
- **Data Tables**: TanStack Table

## 📊 Dashboard Components

1. **Metric Cards**: Revenue, Users, Conversion Rate, and Growth with animated indicators
2. **User Distribution Chart**: Bar chart showing user growth over time
3. **Revenue Line Chart**: Area chart with gradient fill showing revenue trends
4. **Conversion Sources**: Donut chart displaying traffic sources
5. **Campaign Table**: Interactive table with sorting, filtering, and pagination

## 🌐 Live Deployment

The project is live and can be accessed at:

🔗 [https://admybrand-insights-ruby.vercel.app/dashboard](https://admybrand-insights-ruby.vercel.app/dashboard)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd Frontend
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🔧 Recent Fixes Applied

### Data Structure Issues

- ✅ Fixed `metrics.json` data structure to match component expectations
- ✅ Updated dashboard to load all required data sources
- ✅ Added missing conversion chart and campaign table components

### Component Integration

- ✅ Added ConversionDonutChart component to dashboard
- ✅ Added CampaignTable component with full functionality
- ✅ Ensured all UI components are properly imported and styled

### Data Loading

- ✅ Added proper error handling for data fetching
- ✅ Implemented loading states for all chart components
- ✅ Fixed data format compatibility issues

## 📁 Project Structure

```
Frontend/
├── app/
│   ├── dashboard/
│   │   ├── components/
│   │   │   ├── metric-card.tsx
│   │   │   ├── users-bar-chart.tsx
│   │   │   ├── revenue-line-chart.tsx
│   │   │   ├── conversion-donut-chart.tsx
│   │   │   └── campaign-table.tsx
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── input.tsx
│   │   └── table.tsx
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
├── lib/
│   └── utils.ts
└── public/
    └── mock-data/
        ├── metrics.json
        ├── users-chart.json
        ├── revenue-chart.json
        ├── conversion-chart.json
        └── campaigns.json
```

## 🎨 Design Features

- **Gradient Cards**: Beautiful gradient backgrounds with hover effects
- **Smooth Animations**: Framer Motion animations for all interactions
- **Responsive Layout**: Grid-based layout that adapts to screen size
- **Modern Typography**: Clean, readable fonts with proper hierarchy
- **Interactive Elements**: Hover states, focus indicators, and smooth transitions

## 📈 Data Sources

All data is currently served from mock JSON files in the `public/mock-data/` directory:

- `metrics.json`: Key performance indicators
- `users-chart.json`: Monthly user growth data
- `revenue-chart.json`: Monthly revenue data
- `conversion-chart.json`: Traffic source distribution
- `campaigns.json`: Campaign performance data

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Next Steps

The dashboard is now fully functional with all components displaying correctly. You can:

1. **Customize Data**: Replace mock data with real API endpoints
2. **Add Authentication**: Implement user login and session management
3. **Add More Charts**: Extend with additional analytics visualizations
4. **Real-time Updates**: Implement WebSocket connections for live data
5. **Export Features**: Add PDF/Excel export functionality

## 🐛 Troubleshooting

If you encounter any issues:

1. **Clear cache**: Delete `.next` folder and `node_modules`, then reinstall
2. **Check dependencies**: Ensure all packages are properly installed
3. **Verify data**: Check that all JSON files are properly formatted
4. **Console errors**: Check browser console for any JavaScript errors

## 🤖 AI Assistance Used

This project was developed with the support of multiple AI tools to streamline the process, debug faster, and enhance UI/UX:

- **ChatGPT (GPT-4)** via ChatGPT :
  - Helped in building modular components using TypeScript
  - Debugged complex chart rendering issues
  - Suggested responsive Tailwind CSS styles
  - Wrote code snippets and error-handling logic

- **Google Gemini**:
  - Assisted in optimizing component structure
  - Provided insights on Framer Motion usage
  - Helped simplify nested layout logic

- **Cursor AI (AI Coding Editor)**:
  - Offered live AI pair programming features
  - Refactored code intelligently on the go
  - Auto-completed logic based on project context

> These tools significantly boosted productivity, fixed bugs quickly, and allowed the team to focus more on design, data visualization, and seamless UX.

---

**Status**: ✅ All components are now working correctly and displaying properly!
