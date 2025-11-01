# Login Feature

## Overview
The Expense Ledger now includes a simple authentication system with a login landing page.

## How It Works

### Login Page (`/login`)
- **URL**: `http://localhost:3000/login`
- **Fields**: 
  - Full Name (required)
  - Email Address (required, validates email format)
- **Features**:
  - Beautiful gradient background
  - Form validation
  - Loading state during login
  - Redirects to dashboard after successful login
  - Auto-redirects to dashboard if already logged in

### Dashboard Protection
All main pages are now protected and require authentication:
- Dashboard (`/`)
- Trips (`/trips`)
- Expenses (`/expenses`)
- Payments (`/payments`)
- Settlements (`/settlements`)
- Analytics (`/analytics`)

If you try to access these pages without logging in, you'll be automatically redirected to the login page.

### User Display
- The logged-in user's name is displayed in the header (top right)
- User icon next to the name

### Logout
- Click the **Logout** button (red highlighted on hover) in the top right corner
- You'll be logged out and redirected to the login page
- Success notification confirms logout

## Storage
User authentication data is stored in browser localStorage:
- Key: `expense-ledger-auth`
- Data includes: email, name, and login timestamp

## Usage Flow

1. **First Visit**: 
   - Go to `http://localhost:3000`
   - You'll be redirected to `/login`

2. **Login**:
   - Enter your name and email
   - Click "Continue to Dashboard"
   - You'll be logged in and redirected to the dashboard

3. **Subsequent Visits**:
   - If you're already logged in, you'll go straight to the dashboard
   - Your session persists across browser refreshes

4. **Logout**:
   - Click the logout icon in the header
   - You'll be logged out and redirected to login page

## Features Included

✅ Login landing page with beautiful UI  
✅ Form validation (email format, required fields)  
✅ Protected routes (auto-redirect if not logged in)  
✅ User name display in header  
✅ Functional logout button  
✅ Session persistence (localStorage)  
✅ Auto-redirect if already logged in  
✅ Loading states and success notifications  

## Technical Details

### Files Modified/Created:
- `app/login/page.tsx` - Login page component
- `lib/storage.ts` - Added auth functions (saveAuthUser, getAuthUser, clearAuthUser, isAuthenticated)
- `hooks/use-auth.ts` - Reusable auth check hook
- `components/header.tsx` - Added user display and logout functionality
- `app/page.tsx` - Added auth protection

### Auth Functions:
- `saveAuthUser(user)` - Save user to localStorage
- `getAuthUser()` - Get current logged-in user
- `clearAuthUser()` - Remove user from localStorage (logout)
- `isAuthenticated()` - Check if user is logged in
- `useAuth()` - React hook for auth checking (redirects if not authenticated)

## Notes
- This is a simple client-side authentication for demonstration
- For production, you'd want server-side authentication with proper security
- No password is required (simplified for demo purposes)
- Data persists in localStorage
