# TripLedger

A modern expense tracking and group payment management application built with **Next.js 16**, **React 19**, and **TypeScript**. TripLedger helps groups split expenses fairly, track payments, and settle balances during trips or shared activities.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)

## Features

### 💰 Expense Management
- Add and track expenses with multiple split options (equal, percentage, custom)
- Categorize expenses (Food, Transport, Accommodation, etc.)
- Support for recurring expenses (weekly, monthly, yearly)
- Export expense data to CSV with comprehensive reports

### 👥 Group Management
- Add participants with names and optional email addresses
- Track individual balances for each group member
- Visual representation of who owes or is owed money

### 📊 Analytics & Visualization
- Interactive dashboard with key metrics
- Daily expense trends with line charts
- Category breakdown with pie charts
- Real-time balance calculations

### 💳 Payments & Settlements
- Record payments between members
- Smart settlement suggestions to minimize transactions
- Track settlement history

### 🗺️ Trip Organization
- Create and manage multiple trips
- Track trip status (planned, ongoing, completed)
- Set budgets and destinations

### 🔐 Authentication
- Simple login system with name and email
- Protected routes for all main pages
- Session persistence using localStorage

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) primitives
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) v4
- **Charts**: [Recharts](https://recharts.org/)
- **Forms**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/)
- **Date Handling**: [date-fns](https://date-fns.org/)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/awhyshll/TripLedger.git
   cd TripLedger
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
TripLedger/
├── app/                    # Next.js App Router pages
│   ├── analytics/          # Analytics page
│   ├── expenses/           # Expenses management
│   ├── login/              # Authentication page
│   ├── payments/           # Payments tracking
│   ├── settlements/        # Settlement management
│   ├── trips/              # Trip management
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Dashboard (home page)
├── components/             # React components
│   ├── analytics/          # Analytics components
│   ├── dashboard/          # Dashboard components
│   ├── forms/              # Form components
│   ├── modals/             # Modal dialogs
│   ├── pages/              # Page-specific components
│   ├── ui/                 # Reusable UI components
│   ├── header.tsx          # App header with user info
│   ├── sidebar.tsx         # Navigation sidebar
│   └── layout.tsx          # Layout wrapper
├── hooks/                  # Custom React hooks
│   ├── use-auth.ts         # Authentication hook
│   ├── use-mobile.ts       # Mobile detection hook
│   └── use-toast.ts        # Toast notification hook
├── lib/                    # Utility functions
│   ├── calculations.ts     # Balance & settlement calculations
│   ├── export-utils.ts     # CSV export utilities
│   ├── recurring.ts        # Recurring expense logic
│   ├── storage.ts          # localStorage management
│   ├── types.ts            # TypeScript type definitions
│   └── utils.ts            # General utilities
├── public/                 # Static assets
└── styles/                 # Additional styles
```

## Usage

### First Time Setup

1. Navigate to the app - you'll be redirected to the login page
2. Enter your name and email to continue
3. Add participants (group members)
4. Start adding expenses!

### Adding Expenses

1. Click "Add Expense" on the dashboard
2. Fill in the expense details:
   - Description
   - Amount
   - Category
   - Who paid
   - Split type (equal, percentage, or custom)
3. Select which participants to split with

### Viewing Balances

- The dashboard shows each member's balance
- Positive balance = gets money back
- Negative balance = owes money

### Settling Up

- Navigate to the Settlements page
- View recommended settlements to minimize transactions
- Record payments as they happen

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Data Storage

TripLedger uses browser localStorage for data persistence:

- **Trip Data**: `expense-ledger-data`
- **Authentication**: `expense-ledger-auth`

> ⚠️ **Note**: Data is stored locally in your browser. Clearing browser data will reset the application.

### Reset Data

To clear all application data, you can:
- Open browser console and run `clearExpenseData()`
- Or visit `/clear-data.html`

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful UI components
- [Vercel](https://vercel.com/) for the awesome Next.js framework
- [Lucide](https://lucide.dev/) for the icon set
